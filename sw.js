const C='kharcha-v17';
oninstall=e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'])))};
onactivate=e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim()));
onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})));
