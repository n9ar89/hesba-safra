// حسبة السفرة: يخلي التطبيق يشتغل بدون نت. غيّر رقم الإصدار عشان الجوال ينزل التحديث.
const V='safra-v1.13';
const FILES=['index.html','manifest.webmanifest','icons/apple-touch-icon.png?v=2','icons/icon-192.png','icons/icon-512.png','icons/favicon-32.png','fonts/cairo-arabic.woff2','fonts/cairo-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('safra-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  // الصفحة: جرّب النت أول عشان التحديثات، وإذا ما في نت أو رجع خطأ افتح النسخة المحفوظة
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(!r.ok)return caches.match('index.html').then(c=>c||r);const c=r.clone();caches.open(V).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res})));
});
