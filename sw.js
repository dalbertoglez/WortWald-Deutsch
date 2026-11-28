/* WortWald Deutsch 92 — versioned, scope-isolated offline package. */
const ROOT=new URL(self.registration.scope),PREFIX='wortwald-deutsch-',CACHE=PREFIX+'92.1:'+ROOT.href;
const CORE=['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','media37.json','version.json','pwa.js','profiles.js','auth.js','wortwald-data.js','wortwald-engine.js'];
const url=p=>new URL(p,ROOT).href;
const core=new Set(CORE.map(url));
function isMedia(u){return u.origin===ROOT.origin&&u.pathname.startsWith(ROOT.pathname)&&/^media(?:37|391|40|41|69|70|71)\//.test(u.pathname.slice(ROOT.pathname.length));}
async function store(c,u){const r=await fetch(u,{cache:'reload'});if(!r.ok||r.redirected)throw Error('HTTP '+r.status+' '+u);await c.put(u,r);}
async function inventory(c){const r=await c.match(url('media37.json'));if(!r)throw Error('Inventario no disponible');const list=await r.json();if(!Array.isArray(list)||list.length!==555||list.some(p=>!isMedia(new URL(p,ROOT))))throw Error('Inventario inválido');return [...new Set([...CORE.map(url),...list.map(url)])];}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await Promise.all(CORE.map(p=>store(c,url(p))));await inventory(c);const v=await (await c.match(url('version.json'))).json();if(String(v.version)!=='92.1')throw Error('Versión de despliegue incompleta');})()));
// No forced activation on updates: finish the current learning session first.
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();})()));
async function status(c,urls){let done=0;for(const u of urls)if(await c.match(u))done++;return {done,total:urls.length,ok:done===urls.length};}
let download=null;
self.addEventListener('message',e=>{const type=e.data?.type;if(!['WWM_CACHE_OFFLINE','WW91_STATUS'].includes(type))return;const reply=x=>e.ports[0]?.postMessage(x);e.waitUntil((async()=>{try{const c=await caches.open(CACHE),urls=await inventory(c);if(type==='WW91_STATUS'){reply({type:'WWM_CACHE_RESULT',...await status(c,urls)});return;}if(download){reply({type:'WWM_CACHE_RESULT',ok:false,error:'Ya hay una descarga en curso.'});return;}download=(async()=>{let done=0;for(let i=0;i<urls.length;i+=6){await Promise.all(urls.slice(i,i+6).map(async u=>{if(!await c.match(u))await store(c,u);done++;}));reply({type:'WWM_CACHE_PROGRESS',done,total:urls.length});}const result=await status(c,urls);if(result.ok){for(const k of await caches.keys())if(k!==CACHE&&/^wortwald-deutsch-\d+(?:\.\d+)?:/.test(k)&&k.slice(k.indexOf(':')+1)===ROOT.href)await caches.delete(k);}reply({type:'WWM_CACHE_RESULT',...result});})();try{await download;}finally{download=null;}}catch(err){reply({type:'WWM_CACHE_RESULT',ok:false,error:String(err.message||err)});}})());});
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
// Never intercept Firebase configuration, OAuth, or any other app on this origin.
if(req.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(url('index.html'))||fetch(req);})());return;}
if(!core.has(u.href)&&!isMedia(u))return;e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok&&!r.redirected)try{await c.put(req,r.clone());}catch{}return r;})());});
