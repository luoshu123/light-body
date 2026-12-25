// 把页面整个存在手机里，断网也能打开
const V='light-body-9a536afffa',FILES=['./','body.js?9a536afffa','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'}))))));
// 旧页面还开着就先等着，页面说可以换了再换，免得旧页面配上新脚本
self.addEventListener('message',e=>{if(e.data==='SKIP')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x.startsWith('light-body-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(V).then(async c=>(e.request.mode==='navigate'?await c.match('./'):await c.match(e.request))||fetch(e.request)))});
