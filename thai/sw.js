const CACHE='laer-thai-v3';
const FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/mask-512.png", "audio/hej0.mp3", "audio/hej1.mp3", "audio/hej2.mp3", "audio/hej3.mp3", "audio/hej4.mp3", "audio/hej5.mp3", "audio/hej6.mp3", "audio/hej7.mp3", "audio/hej8.mp3", "audio/hej9.mp3", "audio/ton0.mp3", "audio/ton1.mp3", "audio/ton2.mp3", "audio/ton3.mp3", "audio/ton4.mp3", "audio/ton5.mp3", "audio/ton6.mp3", "audio/ton7.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('laer-thai')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('index.html'))){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  if(r.headers.get('range')&&u.pathname.includes('/audio/')){
    e.respondWith(caches.match(u.pathname.split('/').slice(-2).join('/')).then(m=>m||fetch(r)));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})))});
