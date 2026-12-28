const CACHE='tostao-one-online-v12';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
// Online-only: never serve a cached application shell or local draft.
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET') event.respondWith(fetch(event.request));
});
