const VERSION='63house-v18';
const FILES=['./','index.html','three.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url); if(e.request.method!=='GET') return;
  if(u.origin===location.origin){
    // 항상 서버에서 새로 받고(브라우저 캐시도 건너뜀), 인터넷이 없을 때만 저장본을 쓴다
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(VERSION).then(ca=>ca.put(e.request,c)); } return r; })
      .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  } else if(u.hostname.endsWith('gstatic.com')||u.hostname.endsWith('googleapis.com')){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone(); caches.open(VERSION).then(ca=>ca.put(e.request,c)); return res;})));
  }
});
