/* Doing Nothing: local-only download endpoint, scoped to this project. */
const CACHE='doing-nothing-export-v4';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),root=new URL(self.registration.scope);
 if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname+'__download/'))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),r=await c.match(u.href);if(!r)return new Response('Video is no longer available. Return to the editor and export again.',{status:404,headers:{'Content-Type':'text/plain; charset=utf-8'}});return r})());
});
