// Only the generic offline notice is stored. No app data, routes, addresses or API responses.
const PREFIX='chela-offline:'+self.registration.scope+':';
const CACHE=PREFIX+'v32';
const OFFLINE=new URL('offline.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(OFFLINE))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.mode!=='navigate')return;
 const u=new URL(e.request.url);if(u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).catch(async()=>await caches.match(OFFLINE,{cacheName:CACHE})||new Response('Sin conexión. Vuelve a intentarlo con internet.',{headers:{'Content-Type':'text/plain; charset=utf-8'}})));
});
