const C='clearing-v23';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./manifest.webmanifest'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const page=q.mode==='navigate'||/\.html($|\?)/.test(q.url);
 let req=q;if(page){const u=new URL(q.url);u.searchParams.set('_',Date.now());req=new Request(u,{cache:'no-store',credentials:'same-origin'})}
 e.respondWith(fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>caches.match(q).then(r=>r||caches.match('./'))))});
