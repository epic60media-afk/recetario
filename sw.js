// Copia sin conexión de la app. Solo se activa al abrir /app/.
const C='dg-app-c46d133b',FO='dg-fotos',PA='dg-paginas',S=['/app/','/app/app.js?c46d133b','/app/app.css?c46d133b','/app/datos.json','/app/manifest.webmanifest','/app/iconos/180.png','/tipos/caslon.woff2','/tipos/atkinson.woff2','/icono.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(S.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dg-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const mete=(n,q,r)=>{if(r.ok&&r.status===200){const k=r.clone();return caches.open(n).then(c=>c.put(q,k)).catch(()=>{})}};
async function red(e,n,q,ms){const guardada=()=>caches.match(q,{ignoreSearch:true});const p=fetch(q).then(r=>{e.waitUntil(Promise.resolve(mete(n,q,r)));return r});
  if(!ms)return p.catch(async x=>{const g=await guardada();if(g)return g;throw x});
  const t=new Promise(r=>setTimeout(()=>r(null),ms));const r=await Promise.race([p.catch(()=>null),t]);if(r&&r.status<500)return r;return(await guardada())||p.catch(async()=>(await caches.match('/app/'))||Response.error())}
async function copia(e,n,q){const g=await caches.match(q);if(g)return g;let r;try{r=await fetch(q)}catch(x){const s=q.url.includes('/fotos/')&&await caches.match(q.url.replace(/(-s)?\.webp$/,'-s.webp'));if(s)return s;throw x}e.waitUntil(Promise.resolve(mete(n,q,r)));return r}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;const p=u.pathname;
  if(p.startsWith('/descargas/')||p.startsWith('/pins/'))return;
  if(p.startsWith('/fotos/'))return e.respondWith(copia(e,FO,q));
  if(p.startsWith('/tipos/')||p.startsWith('/app/iconos/')||((p.startsWith('/app/')||p==='/estilo.css'||p==='/escuela.js')&&u.search))return e.respondWith(copia(e,p.startsWith('/app/')||p.startsWith('/tipos/')?C:PA,q));
  if(p==='/app/datos.json')return e.respondWith(red(e,C,q));
  if(q.mode==='navigate'||p.endsWith('/'))return e.respondWith(red(e,p==='/app/'?C:PA,q,q.mode==='navigate'?3500:0));
});
