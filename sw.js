/* Indian Tools service worker: network-first, falls back to cache when offline */
const CACHE='indiantools-v1',MAX=160;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/assets/site.css','/assets/nav.js','/assets/pwa.js','/assets/images/appstore/android/launchericon-192x192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const trim=async()=>{const c=await caches.open(CACHE),ks=await c.keys();for(let i=0;i<ks.length-MAX;i++)await c.delete(ks[i])};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res&&res.status===200){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp)).then(trim).catch(()=>{})}return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('/'):Response.error()))))});
