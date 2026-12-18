const PREFIX='zen-chronicles-'+encodeURIComponent(new URL(self.registration.scope).pathname)+'-', CACHE=PREFIX+'2026-12-18-editorial-v3';
const paths=['./','./index.html','./manifest.json','./css/style.css',...['app','book-reader','timeline','search','languages','bookmarks','official-visuals'].map(s=>'./js/'+s+'.js'),...['chapters','characters','stories','timeline','mcu','translations','sources','quiz'].map(s=>'./data/'+s+'.json'),...['neutral','cover','spider','iron','hulk','thor','strange','panther','cap','thanos','doom'].map(s=>'./assets/images/'+s+'.svg'),'./assets/icons/zen.svg','./assets/icons/zen-192.png','./assets/icons/zen-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url),scope=new URL(self.registration.scope);if(e.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 e.respondWith((async()=>{const cache=await caches.open(CACHE);
  if(e.request.mode==='navigate'){try{const res=await fetch(e.request);if(res.ok)return res}catch{}return (await cache.match('./index.html'))??new Response('Book not cached. Visit online once.',{status:503});}
  const cached=await cache.match(e.request);if(cached)return cached;try{return await fetch(e.request)}catch{return new Response('Offline',{status:503})}
 })());
});
