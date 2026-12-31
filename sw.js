const C="opcm-log-v6";
const FILES=["./","index.html","lib/html2canvas.min.js","lib/jspdf.umd.min.js","manifest.webmanifest","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("opcm-log-")&&n!==C).map(n=>caches.delete(n)))));self.clients.claim()});
// 온라인이면 최신 파일, 끊기면 저장본
self.addEventListener("fetch",e=>{const r=e.request;
 if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
