// 把页面整个存在手机里，断网也能打开
const V='light-body-1915f7653f',BODY='body.js?abb7c3984b';
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(V),old=await caches.match(BODY); // 身体文件有 2 MB，没变就从旧缓存搬，不重新下载
  if(old)await c.put(BODY,old);else await c.add(BODY);
  await c.addAll(['./','icon.png'].map(u=>new Request(u,{cache:'reload'})))})()));
// 旧页面还开着就先等着，页面说可以换了再换，免得旧页面配上新脚本
self.addEventListener('message',e=>{if(e.data==='SKIP')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x.startsWith('light-body-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(V).then(async c=>(e.request.mode==='navigate'?await c.match('./'):await c.match(e.request))||fetch(e.request)))});
