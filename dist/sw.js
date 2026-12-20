// Raise the version when updating offline assets.
const cacheName='little-home-v5-'+new URL(self.registration.scope).pathname;
importScripts('./bouquet-cache.js');
const files=[...self.bouquetFiles,'gallery/','gallery/index.html','gallery/frame.svg','gallery/museum.js','gallery/museum.css','gallery/album.json','./','index.html','style.css','app.js','data.js','activities.js','cove.js','art/cove-pair.webp','art/cove-shore.webp','art/cove-moon.webp','booth.js','celebrations.js','spotify.js','manifest.webmanifest',...['boy.svg','girl.svg','cat-boy.svg','cat-girl.svg','lion-boy.svg','lion-girl.svg','puppy.svg','envelope.svg','flower-stall.svg','wish-cake.svg','wish-cake-unlit.svg','icon.png','icon-512.png','home-stitch.ttf'].map(n=>'art/'+n)];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin||url.search||!url.href.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(async r=>{
    if(r.ok&&!r.redirected&&(files.some(f=>new URL(f,self.registration.scope).href===url.href))){
      const c=await caches.open(cacheName);
      await c.put(e.request,r.clone())
    }
    return r
  }).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match(new URL('index.html',self.registration.scope)):null)||Response.error()))
});
