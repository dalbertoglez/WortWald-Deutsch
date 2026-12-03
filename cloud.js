/* WortWald Deutsch 154. Per-UID cloud snapshots, content-based reconciliation and durable write intent. */
(function(root){'use strict';
const VERSION=1,CHUNK=240000,MAX_CHUNKS=28,MAX_RAW=16000000;
const sha=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),b=>b.toString(16).padStart(2,'0')).join('');
// Canonical comparison ignores JSON object key order only. Arrays, values, fields and types remain significant.
function canonical(text){return JSON.stringify(JSON.parse(text),(_key,value)=>value&&typeof value==='object'&&!Array.isArray(value)?Object.fromEntries(Object.keys(value).sort().map(k=>[k,value[k]])):value);}
const canonicalHash=text=>sha(canonical(text));
function b64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
async function pack(text){const raw=new TextEncoder().encode(text);if(raw.length>MAX_RAW)throw Error('La copia es demasiado grande; exporta el progreso.');let bytes=raw,encoding='utf8';if(typeof CompressionStream!=='undefined'){const zipped=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());if(zipped.length<raw.length){bytes=zipped;encoding='gzip';}}const data=b64(bytes),chunks=[];for(let i=0;i<data.length;i+=CHUNK)chunks.push(data.slice(i,i+CHUNK));if(!chunks.length||chunks.length>MAX_CHUNKS)throw Error('La copia supera el límite de sincronización; exporta el progreso.');return {hash:await sha(text),encoding,chunks};}
function validHead(h){return h?.schema===VERSION&&Number.isInteger(h.count)&&h.count>=1&&h.count<=MAX_CHUNKS&&typeof h.revision==='string'&&h.revision.length>0&&h.revision.length<=128&&['utf8','gzip'].includes(h.encoding)&&/^[a-f0-9]{64}$/.test(h.hash||'');}
async function unpack(head,chunks){if(!validHead(head)||!Array.isArray(chunks)||chunks.length!==head.count||chunks.some((c,i)=>!c||c.revision!==head.revision||c.index!==i||typeof c.data!=='string'||c.data.length>CHUNK))throw Error('Copia de nube incompleta; no se ha cambiado el progreso.');let bytes=Uint8Array.from(atob(chunks.map(x=>x.data).join('')),c=>c.charCodeAt(0));if(head.encoding==='gzip'){if(typeof DecompressionStream==='undefined')throw Error('Este navegador no puede abrir la copia comprimida.');const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();let parts=[],n=0;try{for(;;){const r=await reader.read();if(r.done)break;n+=r.value.length;if(n>MAX_RAW)throw Error('Copia demasiado grande.');parts.push(r.value);}}finally{await reader.cancel().catch(()=>{});}bytes=new Uint8Array(n);let at=0;for(const p of parts){bytes.set(p,at);at+=p.length;}}if(bytes.length>MAX_RAW)throw Error('Copia demasiado grande.');const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);if(await sha(text)!==head.hash)throw Error('La copia no supera la comprobación de integridad.');return text;}
function backend(sdk,db,uid,sessionId){const lease=sdk.doc(db,'users',uid,'wortwaldDeutsch','session');const ref=sdk.doc(db,'users',uid,'wortwaldDeutsch','progress'),part=i=>sdk.doc(ref,'chunks','c'+i);return {
 async head(){const s=await sdk.getDocFromServer(ref);return s.exists()?s.data():null;},
 async read(h){if(!validHead(h))throw Error('Formato de copia remota no compatible.');const docs=await Promise.all(Array.from({length:h.count},(_,i)=>sdk.getDocFromServer(part(i))));return unpack(h,docs.map(d=>d.exists()?d.data():null));},
 async write(expected,p){const revision=crypto.randomUUID(),head={schema:VERSION,revision,hash:p.hash,encoding:p.encoding,count:p.chunks.length,updatedAt:sdk.serverTimestamp(),...(sessionId?{sessionId}:{})};await sdk.runTransaction(db,async tx=>{if(sessionId){const l=await tx.get(lease);if(!l.exists()||l.data().id!==sessionId||l.data().active!==true)throw Error('WW103_SESSION_LOST');}const s=await tx.get(ref),old=s.exists()?s.data():null;if((old?.revision||null)!==(expected?.revision||null))throw Error('WW95_CONFLICT');p.chunks.forEach((data,index)=>tx.set(part(index),{revision,index,data}));if(old&&Number.isInteger(old.count)&&old.count<=MAX_CHUNKS)for(let i=p.chunks.length;i<old.count;i++)tx.delete(part(i));tx.set(ref,head);});return {...head,updatedAt:null};}
};}
function create(d){let ctx=null,api=null,pending=null,dirty=false,timer=null,conflict=null,status='Inicia sesión con Google para activar el guardado en la nube.',last='',generation=0,mode='idle',dirtySince=0,lastCheck=0;
const online=()=>d.online?d.online():navigator.onLine!==false;
const current=()=>ctx&&d.currentId()===ctx.id&&d.validSession(ctx);
const markerKey=()=> 'ww95-cloud-marker:'+ctx.id;
function marker(){try{const m=JSON.parse(d.storage.getItem(markerKey())||'null');return m&&(!m.uid||m.uid===ctx.uid)?m:null;}catch{return null;}}
function storeMarker(m){d.storage.setItem(markerKey(),JSON.stringify({...m,uid:ctx.uid}));}
function setMarker(h,localHash,localCanonical,remoteCanonical=localCanonical){const m={revision:h.revision,remoteHash:h.hash,localHash,localCanonical,remoteCanonical};storeMarker(m);return m;}
// Persist the intended hash before the network transaction. If the commit succeeds but its reply is lost,
// the next verified head can establish that exact snapshot as our common ancestor without guessing.
function markWrite(m,p,localCanonical){storeMarker({...m,pendingWrite:{hash:p.hash,canonical:localCanonical}});}

function display(text,m='idle'){status=text;mode=m;render();}
function render(){if(typeof document==='undefined')return;for(const el of document.querySelectorAll('[data-ww95-cloud-status]')){el.textContent=status+(last?' · Última copia confirmada: '+last:'');}for(const el of document.querySelectorAll('[data-ww95-cloud-now]'))el.disabled=!current()||!!pending;for(const el of document.querySelectorAll('[data-ww95-cloud-conflict]'))el.hidden=mode!=='conflict';}
function clear(){generation++;ctx=null;api=null;conflict=null;dirty=false;dirtySince=0;lastCheck=0;last='';clearTimeout(timer);timer=null;}
function state(s){const id=s?.account?.id,u=s?.user;if(!s?.confirmed||!id||id!==d.currentId()||!u?.uid||s.switching){if(ctx)clear();display('Sin sesión Google confirmada en este perfil. El progreso se guarda localmente.');return;}if(ctx?.id===id&&ctx.uid===u.uid&&ctx.sessionId===s.sessionId){render();return;}clear();ctx={id,uid:u.uid,sessionId:s.sessionId};dirty=true;dirtySince=Date.now();display('Preparando guardado automático en la nube…','pending');schedule(0);}
function schedule(ms=10000){clearTimeout(timer);timer=setTimeout(()=>{timer=null;tick();},ms);}
function changed(){if(!current()||d.blocked())return;dirty=true;if(!dirtySince)dirtySince=Date.now();if(mode==='conflict'){if(online())schedule(10000);return;}if(mode!=='pending')display(online()?'Cambios guardados en el dispositivo; copia en nube pendiente.':'Sin conexión: cambios guardados localmente.','pending');if(online())schedule(Math.max(0,Math.min(10000,60000-(Date.now()-dirtySince))));}
function ensure(gen){if(gen!==generation||!current()||d.blocked())throw Error('WW95_STALE');}
function local(){const raw=d.read();return {raw,text:raw===null?d.initialText():raw};}
async function restore(h,text,l,gen){ensure(gen);if(d.read()!==l.raw)throw Error('WW95_LOCAL_CHANGED');if(!d.canRestore())throw Error('WW95_ACTIVE');const remoteCanonical=await canonicalHash(text);ensure(gen);if(d.read()!==l.raw)throw Error('WW95_LOCAL_CHANGED');const applied=d.apply(text,l.raw),[appliedHash,appliedCanonical]=await Promise.all([sha(applied),canonicalHash(applied)]);ensure(gen);if(d.read()!==applied)throw Error('WW95_LOCAL_CHANGED');setMarker(h,appliedHash,appliedCanonical,remoteCanonical);conflict=null;last=new Date().toLocaleString('es-ES');dirty=false;display('Copia recuperada de la nube.','saved');d.reload();}
async function run(gen,choice){
 ensure(gen);const l=local(),[lh,lc]=await Promise.all([sha(l.text),canonicalHash(l.text)]);ensure(gen);let m=marker();
 if(!api){const connected=await d.connect(ctx.uid,ctx.sessionId);ensure(gen);api=connected;}
 ensure(gen);const h=await api.head();ensure(gen);if(h&&!validHead(h))throw Error('Formato de copia remota no compatible.');
 const checkLocal=()=>{ensure(gen);if(d.read()!==l.raw)throw Error('WW95_LOCAL_CHANGED');};
 const confirmSame=(rc=lc)=>{checkLocal();setMarker(h,lh,lc,rc);dirty=false;conflict=null;last=new Date().toLocaleString('es-ES');display('Guardado en la nube confirmado.','saved');};
 if(choice){
  if(!conflict||h?.revision!==conflict.head.revision||lh!==conflict.localHash)throw Error('WW95_CONFLICT');
  if(choice==='remote'){const text=await api.read(h);return restore(h,text,l,gen);}
  if(!d.canRestore())throw Error('WW95_ACTIVE');
 }else if(h){
  checkLocal();
  // An acknowledged-by-content write intent is evidence, not a timestamp or XP heuristic.
  if(m?.pendingWrite?.hash===h.hash){const j=m.pendingWrite;m=setMarker(h,j.hash,j.canonical,j.canonical);}
  let localUnchanged=m?.localHash===lh||m?.localCanonical===lc;
  let remoteUnchanged=m?.remoteHash===h.hash;
  if(lh===h.hash)return confirmSame();
  if(localUnchanged&&remoteUnchanged){
   // Upgrade legacy markers once even if the locally restored snapshot had been normalized.
   const rc=m.remoteCanonical||await canonicalHash(await api.read(h));return confirmSame(rc);
  }
  let remoteText=null,rc=null;
  // Read and verify the actual remote bytes when hashes differ and a conflict is possible.
  // Equal canonical JSON (key order only) is not a conflict. Neither is a new revision with the same base content.
  if(!remoteUnchanged){remoteText=await api.read(h);rc=await canonicalHash(remoteText);checkLocal();
   if(rc===lc)return confirmSame(rc);
   remoteUnchanged=!!m?.remoteCanonical&&m.remoteCanonical===rc;
   if(localUnchanged&&remoteUnchanged)return confirmSame(rc);
  }
  if(localUnchanged||(!m?.revision&&d.empty(l.raw))){const text=remoteText??await api.read(h);return restore(h,text,l,gen);}
  if(!remoteUnchanged){checkLocal();conflict={head:h,localHash:lh};display('Hay dos avances diferentes. Se conservan ambos; elige una copia desde Perfiles.','conflict');return;}
 }else if(m?.revision&&!choice){display('No se encuentra la copia remota anterior. Se conserva el dispositivo; vuelve a guardar cuando se restablezca la base.','error');return;}
 ensure(gen);const p=await pack(l.text);checkLocal();markWrite(m,p,lc);const written=await api.write(h,p);ensure(gen);setMarker(written,lh,lc);conflict=null;last=new Date().toLocaleString('es-ES');dirty=d.read()!==l.raw;display(dirty?'Copia confirmada; hay cambios posteriores pendientes.':'Guardado en la nube confirmado.','saved');if(dirty)schedule();}

 async function tick(choice){if(pending)return pending;if(!current()||d.blocked())return;/* A manual check or reconnect must re-evaluate even a previously reported conflict. */if(!online()){display('Sin conexión: el progreso sigue guardado en el dispositivo.',mode==='conflict'?'conflict':'pending');return;}clearTimeout(timer);timer=null;lastCheck=Date.now();const gen=generation;display('Comprobando copia de seguridad…','pending');pending=(async()=>{try{await run(gen,choice);}catch(e){if(gen!==generation||e.message==='WW95_STALE')return;if(e.message==='WW95_ACTIVE'){display(conflict?'Termina o sal de la actividad antes de elegir una copia.':'Hay una copia más reciente. Sal de la actividad para recuperarla. ',conflict?'conflict':'pending');dirty=true;return;}if(e.message==='WW103_SESSION_LOST'){display('La sesión ya no está activa en este dispositivo. El progreso está guardado localmente.','error');dirty=false;return;}if(e.message==='WW95_CONFLICT'||e.message==='WW95_LOCAL_CHANGED'){conflict=null;dirty=true;display('Los datos cambiaron durante la sincronización. Se volverán a comprobar.','pending');schedule(1000);return;}dirty=true;display(e.code==='permission-denied'?'Firestore no autoriza el guardado. Revisa las reglas del proyecto Deutsch.':e.code==='unavailable'?'No hay conexión con Firestore. Se reintentará.':'Nube no confirmada: '+(e.message||e.code||'error')+'. El progreso local se conserva.','error');}finally{pending=null;if(gen===generation&&!dirty)dirtySince=0;render();if(gen!==generation&&current())schedule(0);else if(dirty&&current()&&online()&&mode!=='conflict'&&!timer)schedule(mode==='error'||!d.canRestore()?60000:10000);}})();return pending;}
 async function choose(which){if(!conflict||!d.canRestore()||pending||!current())return;const gen=generation;const msg=which==='remote'?'¿Recuperar la copia en nube? Se descargará una copia de tu progreso local antes de sustituirlo.':'¿Mantener la copia de este dispositivo? Se descargará una copia de la nube antes de sustituirla.';if(!confirm(msg))return;try{if(which==='remote')d.exportLocal(local().text);else{const t=await api.read(conflict.head);ensure(gen);d.exportLocal(t);}ensure(gen);await tick(which);}catch(e){display('No se ha cambiado ninguna copia: '+e.message,'conflict');}}
 function attach(panel){if(panel.querySelector('[data-ww95-cloud]'))return;const el=document.createElement('section');el.dataset.ww95Cloud='';el.className='ww89-account';el.innerHTML='<h3>☁️ Guardado automático en la nube</h3><p data-ww95-cloud-status role="status" aria-live="polite"></p><div class="ww89-buttons"><button type="button" data-ww95-cloud-now>Comprobar y guardar ahora</button></div><div data-ww95-cloud-conflict hidden><p>Elige qué copia conservar. Antes se exportará la otra como respaldo.</p><div class="ww89-buttons"><button type="button" data-ww95-local>Conservar este dispositivo</button><button type="button" data-ww95-remote>Recuperar copia de la nube</button></div></div><p class="ww89-info">Los perfiles Google se sincronizan automáticamente si Firestore está configurado. El invitado y los perfiles manuales solo guardan en local. No cierres la aplicación si la copia aún está pendiente.</p>';panel.querySelector('[data-ww89-auth]').after(el);el.querySelector('[data-ww95-cloud-now]').onclick=()=>tick();el.querySelector('[data-ww95-local]').onclick=()=>choose('local');el.querySelector('[data-ww95-remote]').onclick=()=>choose('remote');render();}
 function start(){if(typeof window==='undefined')return;const refresh=()=>{if(current()&&((mode!=='conflict'&&dirty)||Date.now()-lastCheck>=60000))tick();};window.addEventListener('online',()=>{if(current())tick();});window.addEventListener('offline',()=>{clearTimeout(timer);timer=null;if(current())display('Sin conexión: el progreso sigue guardado localmente.',mode==='conflict'?'conflict':'pending');});window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',()=>{if(current()&&document.visibilityState==='hidden'&&dirty)tick();else if(document.visibilityState==='visible')refresh();});setInterval(()=>{if(current()&&dirty&&!timer&&!pending&&online()&&mode!=='conflict')tick();},60000);}
 return {state,changed,tick,attach,start,render,summary:()=>({status,mode,dirty,conflict:!!conflict}),flush:async()=>{const gen=generation;if(pending)await pending;if(gen!==generation||!current()||!online()||d.blocked()||mode==='conflict')return false;if(dirty||mode!=='saved')await tick();return gen===generation&&!!current()&&!dirty&&mode==='saved';}};
}
root.WW95Cloud={create,backend,pack,unpack,sha};})(globalThis);
