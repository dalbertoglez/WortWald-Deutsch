/* WortWald Deutsch 92 — local learning profile registry. Not an authorization boundary. */
(function(root){'use strict';
 const PROFILES='wortwald79-profiles', ACTIVE='wortwald79-active-profile';
 const validId=id=>typeof id==='string'&&/^[a-z0-9-]{8,80}$/.test(id);
 const isGoogleId=id=>typeof id==='string'&&/^google-[0-9a-f]{64}$/.test(id);
 const verified=u=>!!(u&&typeof u.uid==='string'&&u.uid&&u.emailVerified===true&&typeof u.email==='string'&&u.email&&Array.isArray(u.providerData)&&u.providerData.some(p=>p.providerId==='google.com'));
 function create(storage,subtle=root.crypto?.subtle){
  function read(){const raw=storage.getItem(PROFILES);if(raw===null)return [];const list=JSON.parse(raw);if(!Array.isArray(list))throw Error('Registro de perfiles no válido. Exporta tus datos antes de modificarlo.');return list.filter(p=>p&&validId(p.id)&&typeof p.name==='string');}
  function list(){try{return read();}catch{return [];}}
  function active(){try{const id=storage.getItem(ACTIVE);if(!validId(id))return 'guest';if(isGoogleId(id)&&!read().some(p=>p.id===id&&p.kind==='google'))return 'guest';return id;}catch{return 'guest';}}
  async function idFor(project,uid){if(!subtle||!project||!uid)throw Error('No se puede identificar el perfil en este navegador. Abre WortWald mediante HTTPS.');const bytes=await subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([project,uid])));return 'google-'+Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
  async function ensure(project,user){if(!verified(user))throw Error('Google no ha confirmado un correo verificado.');const id=await idFor(project,user.uid),all=read(),old=all.find(p=>p.id===id);if(old&&old.kind!=='google')throw Error('Conflicto de identificador de perfil.');const name=(String(user.displayName||user.email).trim()||user.email).slice(0,120),email=user.email.slice(0,320),entry={id,kind:'google',name,email};if(!old||old.name!==name||old.email!==email)storage.setItem(PROFILES,JSON.stringify([...all.filter(p=>p.id!==id),entry]));return entry;}
  return {list,read,active,idFor,ensure,manual:()=>list().filter(p=>!isGoogleId(p.id))};
 }
 root.WW92Profiles={create,isGoogleId,verified,PROFILES,ACTIVE};
})(globalThis);
