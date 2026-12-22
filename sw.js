// 画像を端末に保存し、2回目以降は保存分をすぐ表示する(裏で最新版に更新)
const CACHE='battle-img-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(r.url))return;
  const cache=caches.open(CACHE);
  const net=cache.then(c=>fetch(r).then(async res=>{
    if(res.ok||res.type==='opaque')await c.put(r,res.clone()).catch(()=>{});
    return res;
  }));
  e.respondWith(cache.then(c=>c.match(r)).then(hit=>hit||net));
  e.waitUntil(net.catch(()=>{}));
});
