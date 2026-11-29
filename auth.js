/* WortWald Deutsch 92 — Firebase identity and local profile coordination. */
(function(root){'use strict';
 const labels={
 'auth/unauthorized-domain':'Este dominio no está autorizado en Firebase. Añádelo en Authentication → Settings → Authorized domains.',
 'auth/operation-not-allowed':'Activa el proveedor Google en Firebase Authentication.',
 'auth/popup-blocked':'El navegador bloqueó la ventana de Google. Prueba en una pestaña normal de Chrome o Edge.',
 'auth/popup-closed-by-user':'Se cerró la ventana de Google. Puedes intentarlo otra vez.',
 'auth/cancelled-popup-request':'La solicitud anterior se canceló. Inténtalo otra vez.',
 'auth/network-request-failed':'No hay conexión con Firebase. Puedes estudiar con el perfil local.',
 'auth/invalid-api-key':'Revisa firebase-config.json.',
 'auth/web-storage-unsupported':'El navegador no permite almacenar la sesión. Prueba en una pestaña normal.'};
 const errorMessage=e=>labels[e?.code]||('No se pudo completar la conexión: '+(e?.message||'Comprueba la configuración.'));
 // This is a client-side visibility policy, not a server authorization boundary.
 const adminDigest="68815d7dc1771153523d2d6cd05af676e363064c8b50c6f0d8638892c059103a";
 async function adminIdentity(u){
  if(!root.WW92Profiles.verified(u)||!root.crypto?.subtle||typeof u.getIdTokenResult!=='function')return 0;
  try{const hash=Array.from(new Uint8Array(await root.crypto.subtle.digest('SHA-256',new TextEncoder().encode(u.email.trim().toLowerCase()))),x=>x.toString(16).padStart(2,'0')).join('');if(hash!==adminDigest)return 0;
   const token=await u.getIdTokenResult(true),c=token.claims||{},expires=Date.parse(token.expirationTime);return c.sub===u.uid&&c.email_verified===true&&String(c.email||'').trim().toLowerCase()===u.email.trim().toLowerCase()&&c.firebase?.sign_in_provider==='google.com'&&Number.isFinite(expires)&&expires>Date.now()?expires:0;
  }catch{return 0;}
 }
 function create(deps){
  const {profiles,currentId,switchProfile,refreshControls}=deps;
  const online=deps.online||(()=>navigator.onLine!==false);
  const secure=deps.secure||(()=>location.protocol==='https:'||(location.protocol==='http:'&&['localhost','127.0.0.1'].includes(location.hostname)));
  const loadConfig=deps.loadConfig||async function(){let r;try{r=await fetch('./firebase-config.json',{cache:'no-store',credentials:'same-origin'});}catch{throw Error('No se pudo descargar firebase-config.json. Comprueba la conexión y la publicación.');}if(r.status===404)throw Error('Falta firebase-config.json en la raíz de la aplicación publicada.');if(!r.ok)throw Error('No se pudo leer firebase-config.json (HTTP '+r.status+').');try{return await r.json();}catch{throw Error('firebase-config.json no contiene JSON válido. Utiliza solo el objeto JSON, con claves entre comillas, sin const ni punto y coma final.');}};
  const loadSDK=deps.loadSDK||(()=>Promise.all([import('https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js')]));
  let client=null,user=null,account=null,pending=null,busy=false,notice='',confirmed=false,queue=Promise.resolve(),switching=false,explicit=false,forced=false,adminUntil=0;
  const session=root.WW103Session.create({online,offlineProfile:()=>localGoogle()?currentId():null,storage:deps.sessionStorage||root.localStorage,connect:deps.connectSession||(async uid=>{const [app,fs]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js')]);return root.WW103Session.backend(fs,fs.getFirestore(app.getApp('wortwald-deutsch')),uid);}),onChange:()=>render(),onEnd:reason=>forceEnd(reason),onError:e=>{notice='No se ha podido confirmar la sesión única. El progreso local se conserva. '+(e?.code==='permission-denied'?'Actualiza las reglas de Firestore.':'Comprueba la conexión.');render();}});
  async function forceEnd(reason){if(forced)return;forced=true;confirmed=false;account=null;adminUntil=0;session.detach();notice=reason;render();try{await deps.beforeForcedLogout?.();if(client)await client.auth.signOut(client.a);user=null;if(localGoogle()&&!switching){switching=true;switchProfile('guest');}}catch(e){switching=false;notice=reason+' No se ha eliminado el progreso; exporta tu copia antes de recargar.';render();}finally{forced=false;render();}}
  const localGoogle=()=>root.WW92Profiles.isGoogleId(currentId());
  const locked=()=>localGoogle()||root.WW92Profiles.verified(user);
  const currentEntry=()=>profiles.list().find(p=>p.id===currentId());
  function snapshot(){const lease=session.status();return {user,account,busy,notice,confirmed:confirmed&&lease.ready,sessionId:lease.id,client:!!client,locked:locked(),switching,admin:!!(online()&&confirmed&&lease.ready&&!switching&&account?.id===currentId()&&adminUntil>Date.now())};}
  function render(){
   if(deps.onState)deps.onState(snapshot());
   if(typeof document==='undefined')return;
   const entry=currentEntry();
   for(const p of document.querySelectorAll('[data-ww89-auth]')){
    const st=p.querySelector('[data-ww89-status]'),login=p.querySelector('[data-ww89-login]'),logout=p.querySelector('[data-ww89-logout]'),retry=p.querySelector('[data-ww89-retry]'),avatar=p.querySelector('[data-ww92-avatar]');
    const match=account&&account.id===currentId();
    st.textContent=notice||(match?(online()?'Cuenta Google vinculada a este perfil: ':'Identidad Google guardada (sin conexión): ')+account.email:localGoogle()?'Perfil Google guardado en este dispositivo: '+(entry?.email||entry?.name||'')+'. Identidad actual aún no comprobada.':user?'La sesión no tiene un correo Google verificado.':client?'Sin sesión de Google.':'Google disponible al conectar con Firebase.');
    login.hidden=!!user||localGoogle();login.disabled=!client||busy||switching;
    logout.hidden=!user&&!localGoogle();logout.disabled=!client||busy||switching;
    retry.hidden=busy||switching||(!!client&&!notice);retry.disabled=busy||switching;
    if(avatar){const url=match&&online()&&typeof user?.photoURL==='string'&&/^https:\/\//.test(user.photoURL)?user.photoURL:'';avatar.hidden=!url;if(url&&avatar.getAttribute('src')!==url)avatar.src=url;else if(!url)avatar.removeAttribute('src');}
   }
   refreshControls?.();
  }
  async function reconcile(u){
   if(forced)return;const wasAdmin=adminUntil>0;user=u;confirmed=false;account=null;adminUntil=0;if(wasAdmin)render();
   if(root.WW92Profiles.verified(u)){const entry=await profiles.ensure(client.project,u);const take=explicit;explicit=false;let result;try{result=await session.activate(u,entry.id,take);}catch(e){notice='No se ha podido verificar la sesión única. Revisa las reglas de Firestore y vuelve a conectar. El progreso local se conserva.';render();return;}if(result.expired){session.markEnded(entry.id);await forceEnd('La sesión ha caducado o está activa en otro dispositivo. Vuelve a identificarte para continuar.');return;}if(!result.ready){notice='Sin conexión: la sesión no se ha podido comprobar. El progreso permanece en local.';render();return;}adminUntil=await adminIdentity(u);if(forced||client?.a.currentUser?.uid!==u.uid)return;account=entry;confirmed=true;notice='';if(account.id!==currentId()&&!switching){switching=true;try{switchProfile(account.id);}catch(e){switching=false;throw e;}}}
   else if(localGoogle()&&!switching){session.detach();notice=u?'Correo Google no verificado.':'Sesión Google cerrada. Se conserva el progreso.';switching=true;try{switchProfile('guest');}catch(e){switching=false;throw e;}}
   else {session.detach();notice=u?'La cuenta no tiene un correo Google verificado.':'';}
   render();
  }
  function observe(u){const task=queue.then(()=>reconcile(u));queue=task.catch(e=>{notice=errorMessage(e)+' Exporta el progreso y recarga si hay un conflicto de almacenamiento.';render();});return task;}
  async function init(){
   if(pending)return pending;
   if(localGoogle()&&session.expireLocal(currentId())){await forceEnd('Sesión cerrada tras tres horas de inactividad.');return null;}
   if(client){if(!switching){try{await observe(client.a.currentUser);}catch{}}return client;}
   if(!secure()){notice='Google requiere la aplicación publicada en HTTPS. Puedes utilizar perfiles locales.';render();return null;}
   if(!online()){notice=localGoogle()?'Sin conexión: perfil Google guardado; la cuenta no se ha comprobado ahora.':'Sin conexión. Puedes seguir utilizando perfiles locales.';render();return null;}
   busy=true;notice='Conectando con Firebase…';render();
   pending=(async()=>{try{
    const config=await loadConfig();if(!config||typeof config!=='object'||Array.isArray(config)){notice='firebase-config.json debe contener un objeto JSON con los datos del proyecto.';return null;}const required=['apiKey','authDomain','projectId','appId'];const missing=required.filter(k=>typeof config[k]!=='string'||!config[k].trim()||config[k].includes('REEMPLAZAR'));if(missing.length){notice=missing.length===required.length?'La plantilla firebase-config.json está vacía o sin configurar. Conserva los datos reales de tu proyecto.':'Configuración de Google incompleta: faltan '+missing.join(', ')+'. Revisa firebase-config.json.';return null;}
    const [app,auth]=await loadSDK(),existing=app.getApps().find(a=>a.name==='wortwald-deutsch');
    if(existing&&existing.options.projectId!==config.projectId)throw Error('El proyecto Firebase cambió. Recarga WortWald.');
    const a=auth.getAuth(existing||app.initializeApp(config,'wortwald-deutsch'));
    await auth.setPersistence(a,auth.browserLocalPersistence);
    client={a,auth,project:config.projectId};
    await new Promise((resolve,reject)=>{let first=true;auth.onAuthStateChanged(a,u=>{const task=observe(u);if(first){first=false;task.then(resolve,reject);}},e=>{notice=errorMessage(e);render();if(first){first=false;reject(e);}});});
    return client;
   }catch(e){if(!confirmed)client=null;notice=errorMessage(e);return null;}finally{busy=false;pending=null;render();}})();return pending;
  }
  async function login(){if(!client||busy||switching)return;busy=true;explicit=true;notice='Abriendo Google…';render();try{const {a,auth}=client,provider=new auth.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});const r=await auth.signInWithPopup(a,provider);await observe(r.user);}catch(e){explicit=false;notice=errorMessage(e);}finally{busy=false;render();}}
  async function logout(){if(!client||busy||switching)return;busy=true;notice='Cerrando sesión…';render();try{await deps.beforeLogout?.();await session.release();await client.auth.signOut(client.a);await observe(null);if(!switching)notice='Sesión Google cerrada. El progreso local se conserva.';}catch(e){notice=errorMessage(e);}finally{busy=false;render();}}
  function attach(d){const p=document.createElement('section');p.dataset.ww89Auth='';p.className='ww89-account';p.innerHTML='<h3>Cuenta Google</h3><div class="ww92-auth-identity"><img data-ww92-avatar alt="" hidden referrerpolicy="no-referrer"><p data-ww89-status role="status" aria-live="polite"></p></div><div class="ww89-buttons"><button type="button" data-ww89-login disabled>Iniciar sesión con Google</button><button type="button" data-ww89-logout hidden>Cerrar sesión Google</button><button type="button" data-ww89-retry>Reintentar conexión</button></div><p class="ww89-info">Una cuenta Google puede mantener una única sesión activa en Deutsch. Tras tres horas sin actividad se cierra; el progreso local se conserva. Si no hay Internet, el cambio de dispositivo se verifica al reconectar. Cada cuenta Google verificada tiene su propio perfil de aprendizaje local. Para trasladar avances anteriores, exporta el perfil antiguo e importa la copia tras identificarte. El guardado en nube se confirma en el apartado siguiente. La separación local no protege frente a personas con acceso a los datos del navegador.</p>';d.querySelector('h2').after(p);p.querySelector('[data-ww89-login]').onclick=login;p.querySelector('[data-ww89-logout]').onclick=logout;p.querySelector('[data-ww89-retry]').onclick=init;render();if(!client)init();}
  if(typeof window!=='undefined'){session.start();window.addEventListener('online',()=>{init();});window.addEventListener('offline',render);window.addEventListener('focus',()=>{if(adminUntil)render();if(localGoogle()&&session.expireLocal(currentId()))forceEnd('Sesión cerrada tras tres horas de inactividad.');});window.setInterval(()=>{if(adminUntil&&adminUntil<=Date.now()&&online()&&!busy&&!switching)init();else if(adminUntil)render();if(localGoogle()&&session.expireLocal(currentId()))forceEnd('Sesión cerrada tras tres horas de inactividad.');},30000);}
  return {init,login,logout,attach,render,locked,snapshot,whenIdle:()=>queue};
 }
 root.WW92Auth={create};
})(globalThis);
