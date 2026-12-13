// Retire the worker previously installed by the old site. Do not clear other origins or apps.
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 if(["cinthec.it","www.cinthec.it"].includes(self.location.hostname)){
  await caches.delete("smoothtech-v2");
 }
 await self.registration.unregister();
})()));
