/* Single cooperative WortWald Deutsch session, local expiry and server lease. No Admin SDK or secret. */
(function(root){'use strict';
const IDLE=3*60*60*1000,HEARTBEAT=5*60*1000,KEY='wortwald-deutsch:session103:';
function backend(sdk,db,uid){const ref=sdk.doc(db,'users',uid,'wortwaldDeutsch','session');
 const data=s=>s.exists()?s.data():null;
 const live=(v,now)=>v?.active===true&&typeof v.id==='string'&&typeof v.updatedAt?.toMillis==='function'&&now-v.updatedAt.toMillis()<IDLE;
 return {async claim(id,takeover,now){return sdk.runTransaction(db,async tx=>{const v=data(await tx.get(ref));if(!takeover&&v&&(!live(v,now)||v.id!==id))return false;tx.set(ref,{id,active:true,updatedAt:sdk.serverTimestamp()});return true;});},
 async renew(id,now){return sdk.runTransaction(db,async tx=>{const v=data(await tx.get(ref));if(!live(v,now)||v.id!==id)return false;tx.set(ref,{id,active:true,updatedAt:sdk.serverTimestamp()});return true;});},
 async release(id){return sdk.runTransaction(db,async tx=>{const v=data(await tx.get(ref));if(v?.id!==id||!v.active)return false;tx.set(ref,{id,active:false,updatedAt:sdk.serverTimestamp()});return true;});},
 watch(fn,err){return sdk.onSnapshot(ref,{includeMetadataChanges:true},s=>{if(s.metadata.fromCache||s.metadata.hasPendingWrites)return;fn(data(s));},err);}, live};
}
function create(d){let ctx=null,api=null,stop=null,gen=0,ready=false,working=false,lastRenew=0,persistAt=0,ending=false;const now=d.now||(()=>Date.now()),storage=d.storage||root.localStorage,online=d.online||(()=>root.navigator?.onLine!==false);
 function read(id){try{return JSON.parse(storage.getItem(KEY+id)||'null');}catch{return null;}}
 function put(id,value){storage.setItem(KEY+id,JSON.stringify(value));}
 function detach(){gen++;stop?.();stop=null;ctx=null;api=null;ready=false;working=false;ending=false;}
 function status(){return {ready,id:ctx?.token||null,profile:ctx?.profile||null};}
 function lost(reason){if(!ctx||ending)return;ending=true;ready=false;const c=ctx;try{put(c.profile,{token:c.token,last:c.last,ended:true});}catch{};gen++;stop?.();stop=null;ctx=null;api=null;working=false;d.onChange?.();Promise.resolve(d.onEnd(reason)).catch(e=>d.onError?.(e));}
 async function activate(user,profile,takeover=false){
  if(ctx?.profile===profile&&ready&&!takeover)return status();
  detach();const own=gen;let local=read(profile),t=now();
  if(!takeover&&local&&(local.ended||!Number.isFinite(local.last)||t-local.last>=IDLE))return {ready:false,expired:true};
  const token=takeover||!local?.token?root.crypto.randomUUID():local.token;
  if(!online())return {ready:false,offline:true};
  // Record before reload only after confirmed claim. No automatic takeover of an existing different lease.
  const candidate=await d.connect(user.uid);if(own!==gen)return {ready:false};
  const ok=await candidate.claim(token,takeover,t);if(own!==gen)return {ready:false};if(!ok)return {ready:false,expired:true};
  ctx={profile,uid:user.uid,token,last:takeover||!local?t:local.last};api=candidate;lastRenew=t;persistAt=t;ready=true;ending=false;put(profile,{token,last:ctx.last,ended:false});
  stop=api.watch(v=>{if(own!==gen||!ctx)return;if(!v?.active||v.id!==ctx.token){lost('La cuenta se ha abierto en otro dispositivo o se ha cerrado.');}else if(!ready){ready=true;d.onChange?.();}},e=>{if(own!==gen)return;ready=false;d.onError?.(e);d.onChange?.();});
  d.onChange?.();return status();
 }
 function touch(){if(ending)return;if(!ctx){const profile=d.offlineProfile?.(),old=profile&&read(profile),t=now();if(old&&!old.ended&&Number.isFinite(old.last)&&!online()){if(t-old.last>=IDLE){markEnded(profile);Promise.resolve(d.onEnd('Sesión cerrada tras tres horas de inactividad.')).catch(e=>d.onError?.(e));}else if(t-old.last>=15000)put(profile,{...old,last:t});}return;}const t=now(),old=read(ctx.profile);if(old?.token===ctx.token&&!old.ended&&Number.isFinite(old.last))ctx.last=Math.max(ctx.last,old.last);if(old?.ended&&old.token===ctx.token){lost('Sesión cerrada.');return;}if(t-ctx.last>=IDLE){lost('Sesión cerrada tras tres horas de inactividad.');return;}ctx.last=t;if(t-persistAt>=15000){put(ctx.profile,{token:ctx.token,last:t,ended:false});persistAt=t;}if(t-lastRenew>=HEARTBEAT)check();}
 async function check(){if(!ctx||working||ending)return;const t=now(),c=ctx,own=gen;const stored=read(c.profile);if(stored?.ended&&stored.token===c.token){lost('Sesión cerrada.');return;}if(stored?.token===c.token&&!stored.ended&&Number.isFinite(stored.last))c.last=Math.max(c.last,stored.last);if(t-c.last>=IDLE){lost('Sesión cerrada tras tres horas de inactividad.');return;}if(!online()||(ready&&(c.last<=lastRenew||t-lastRenew<HEARTBEAT)))return;working=true;try{const ok=await api.renew(c.token,t);if(own!==gen)return;if(!ok){lost('La sesión ya no está activa en este dispositivo.');return;}lastRenew=t;ready=true;d.onChange?.();}catch(e){if(own===gen)d.onError?.(e);}finally{if(own===gen)working=false;}}
 async function release(){const c=ctx,a=api;if(c){put(c.profile,{token:c.token,last:c.last,ended:true});detach();d.onChange?.();if(online()&&a)try{await a.release(c.token);}catch(e){d.onError?.(e);}}}
 function expireLocal(profile){const old=read(profile);if(!old||old.ended||!Number.isFinite(old.last)||now()-old.last<IDLE)return false;put(profile,{...old,ended:true});return true;}
 function markEnded(profile){const old=read(profile);if(old)put(profile,{...old,ended:true});}
 function start(){if(typeof document==='undefined')return;for(const e of ['pointerdown','keydown','input','wheel','touchstart'])document.addEventListener(e,()=>{try{touch();}catch(e){d.onError?.(e);}},{passive:true,capture:true});root.addEventListener('focus',check);root.addEventListener('online',check);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&ctx)try{put(ctx.profile,{token:ctx.token,last:ctx.last,ended:false});}catch{}else check();});root.setInterval(check,30000);}
 return {activate,status,touch,check,release,detach,expireLocal,markEnded,start,read};
}
root.WW103Session={create,backend,IDLE,HEARTBEAT};})(globalThis);
