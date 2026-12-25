const C='kharcha-v12';
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'])));
onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})));
