// 画像は端末に保存した分をすぐ表示し、裏で新しいものに更新する
const CACHE='card-img-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!/\.(webp|png|jpe?g)$/.test(u.pathname))return;
 const c=caches.open(CACHE),hit=c.then(x=>x.match(e.request));
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await c).put(e.request,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(hit.then(h=>h||net));
});
