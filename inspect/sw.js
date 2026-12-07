const C='inspect-v1.4.0';
const A=['./','index.html','manifest.json','icon-192.png','icon-512.png','lib/jszip.min.js','lib/xlsx.mini.min.js','lib/tesseract.min.js','lib/zxing.min.js','lib/worker.min.js','lib/tesseract-core-lstm.wasm.js','lib/tesseract-core-simd-lstm.wasm.js','lib/eng.traineddata.gz'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('inspect-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return; e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))); });
