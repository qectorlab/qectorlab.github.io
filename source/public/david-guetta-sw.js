/* Garde une copie du livre sur l'appareil. Portée limitée à cette seule page du site. */
const V='764a3a10cf',NOM='livre-david-guetta',C=NOM+'-'+V;
const CV=NOM+'-voix',DV='david-guetta-voix/',JV='david-guetta-voix.json';
const COEUR=["./david-guetta", "david-guetta.js?v=764a3a10cf", "david-guetta.webmanifest", "david-guetta-polices/figtree-latin-wght-italic.woff2", "david-guetta-polices/figtree-latin-wght-normal.woff2", "david-guetta-polices/unbounded-latin-wght-normal.woff2"],RESTE=["david-guetta-images/boule.jpg", "david-guetta-images/c1.jpg", "david-guetta-images/c3.jpg", "david-guetta-images/c5.jpg", "david-guetta-images/cellule.jpg", "david-guetta-images/chicago.jpg", "david-guetta-images/couverture-p.jpg", "david-guetta-images/couverture.jpg", "david-guetta-images/dalt-vila.jpg", "david-guetta-images/disquaire.jpg", "david-guetta-images/folies-pigalle.jpg", "david-guetta-images/grand-rex-2.jpg", "david-guetta-images/griffintown.jpg", "david-guetta-images/haut-parleur.jpg", "david-guetta-images/hollywood.jpg", "david-guetta-images/ibiza-coucher.jpg", "david-guetta-images/icone-192.png", "david-guetta-images/icone-512.png", "david-guetta-images/icone-masque.png", "david-guetta-images/londres.jpg", "david-guetta-images/los-angeles.jpg", "david-guetta-images/louvre.jpg", "david-guetta-images/main-dj.jpg", "david-guetta-images/miami.jpg", "david-guetta-images/micro.jpg", "david-guetta-images/mixage.jpg", "david-guetta-images/montmartre.jpg", "david-guetta-images/moulin-rouge.jpg", "david-guetta-images/petit-studio.jpg", "david-guetta-images/phare-ibiza.jpg", "david-guetta-images/platine-lampe.jpg", "david-guetta-images/projecteurs.jpg", "david-guetta-images/rainbow-room.jpg", "david-guetta-images/rave-disques.jpg", "david-guetta-images/synthes.jpg", "david-guetta-images/table-aurora.jpg", "david-guetta-images/technics.jpg", "david-guetta-images/tour-eiffel-nuit.jpg", "david-guetta-images/tr-909.jpg", "david-guetta-images/velodrome.jpg", "david-guetta-images/venice-soir.jpg", "david-guetta-images/venice.jpg", "david-guetta-images/vinyles.jpg", "david-guetta-polices/figtree-latin-ext-wght-italic.woff2", "david-guetta-polices/figtree-latin-ext-wght-normal.woff2", "david-guetta-polices/unbounded-latin-ext-wght-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(COEUR.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf(NOM+'-')===0&&k!==C&&k!==CV).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function tout(src){const c=await caches.open(C);let n=0,rates=0;const dis=m=>{try{src&&src.postMessage(m)}catch(e){}};
  for(const u of RESTE){try{if(!(await c.match(u))){const r=await fetch(u);if(r.ok)await c.put(u,r);else rates++}}catch(e){rates++}n++;if(n%6===0)dis({n,sur:RESTE.length})}
  dis(rates?{n:RESTE.length-rates,sur:RESTE.length}:{fini:1})}
/* la voix : tous les fichiers audio, à la demande du lecteur seulement */
async function voix(src){const dis=m=>{try{src&&src.postMessage(m)}catch(e){}};let rates=0,n=0;
  try{const c=await caches.open(CV),r=await fetch('./'+JV,{cache:'no-cache'});if(!r.ok)throw 0;await c.put(new URL('./'+JV,self.location).href,r.clone());const j=await r.json(),L=Object.keys(j.p).map(k=>new URL('./'+j.d+j.p[k].f,self.location).href),bon=new Set(L);
    for(const q of await c.keys())if(q.url.indexOf('/'+DV)>0&&!bon.has(q.url))await c.delete(q);
    for(const u of L){try{if(!(await c.match(u))){const x=await fetch(u);if(x.status===200)await c.put(u,x);else rates++}}catch(e){rates++}n++;if(n%4===0)dis({vn:n,vsur:L.length})}
    dis({vfini:rates?0:1})}catch(e){dis({vfini:0})}}
/* un lecteur audio demande souvent un morceau du fichier : on découpe la copie gardée */
async function morceau(r,h){const g=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'');if(!g)return h;const b=await h.blob(),t=b.size;let a=g[1]===''?Math.max(0,t-+g[2]):+g[1],z=g[1]===''||g[2]===''?t-1:Math.min(+g[2],t-1);if(a>=t)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+t}});
  return new Response(b.slice(a,z+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':'audio/mpeg','Content-Length':String(z-a+1),'Content-Range':'bytes '+a+'-'+z+'/'+t,'Accept-Ranges':'bytes'}})}
self.addEventListener('message',e=>{if(!e.data)return;if(e.data.tout)e.waitUntil(tout(e.source));if(e.data.voix)e.waitUntil(voix(e.source))});
const page=new URL('./david-guetta',self.location).href;
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(u.pathname.indexOf('/'+DV)>=0){e.respondWith((async()=>{try{const h=await (await caches.open(CV)).match(u.href);if(h)return morceau(r,h)}catch(x){}return fetch(r)})());return}
  if(u.pathname.slice(-JV.length)===JV){e.respondWith((async()=>{const c=await caches.open(CV),k=new URL('./'+JV,self.location).href;try{const x=await fetch(r);if(x.ok){e.waitUntil(c.put(k,x.clone()));return x}}catch(y){}return (await c.match(k))||Response.error()})());return}
  if(r.mode==='navigate'){ /* la page : toujours la plus récente si Internet répond, sinon la copie (aussi si le site ne la trouve plus) */
    e.respondWith((async()=>{const c=await caches.open(C),cop=()=>c.match(page);
      try{const net=fetch(r),lent=new Promise(ok=>setTimeout(ok,4500,null));const x=await Promise.race([net,lent]);
        if(x&&x.ok){if(u.pathname===new URL(page).pathname){const y=x.clone();e.waitUntil(c.put(page,y))}return x}
        return (await cop())||x||net}
      catch(err){return (await cop())||Response.error()}})());return}
  e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(r,{ignoreVary:true});if(h)return h;const x=await fetch(r);if(x.ok&&u.pathname.indexOf('david-guetta')>=0)e.waitUntil(c.put(r,x.clone()));return x})())});
