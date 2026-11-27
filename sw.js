const C='noor-v2',SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.headers.has('range')||/\.(mp3|m4a|ogg|wav)$/i.test(u.pathname)||u.origin!==location.origin)return; // الصوت لا يُخزَّن
 e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x;}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));});
