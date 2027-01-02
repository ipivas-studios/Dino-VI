// Merkt sich Dateien mit fester Kennung (?v=…). Die Seite selbst kommt immer frisch aus dem Netz, ohne Netz aus dem Speicher
const C='klonk1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.searchParams.has('v')){e.respondWith((async()=>{const c=await caches.open(C),t=await c.match(r.url);if(t)return t;const a=await fetch(r);if(a.ok){const k=a.clone();e.waitUntil((async()=>{for(const q of await c.keys()){const w=new URL(q.url);if(w.pathname===u.pathname&&w.search!==u.search)await c.delete(q)}await c.put(r.url,k)})())}return a})());return}
 if(r.mode==='navigate')e.respondWith((async()=>{const c=await caches.open(C),k=new URL('./',u).href;try{const a=await fetch(r.url,{cache:'no-cache'});if(a.ok)e.waitUntil(c.put(k,a.clone()));return a}catch(x){return await c.match(k)||Response.error()}})());
});
