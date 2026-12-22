/* Keeps the app on the phone so it opens without internet. Shows the saved copy, and fetches any update for next time. */
const C='expenses-4',FILES=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('expenses-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const key=e.request.mode==='navigate'?'index.html':e.request;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key,{ignoreSearch:true});const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});

/* Tapping a budget alert opens the app, or brings it forward if it is already open */
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
