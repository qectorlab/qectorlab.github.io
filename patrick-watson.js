{
"use strict";
const LIVRE={"titre": "Patrick Watson, la maison des sons", "alias": "", "voix": "patrick-watson-voix.json", "voixv": "96377f03", "cle": "pw26", "nuit": false, "fs": 2, "raccourcis": [["Les chansons", "p-les-chansons-de-2003-a-2009"], ["Écouter", "p-decouvrir-patrick-watson"], ["La maison des sons", "p-la-maison-des-sons"], ["Le jeu", "p-le-jeu"]], "jeu": [["Dans quelle petite ville du Québec Patrick Watson a-t-il grandi ?", ["Rimouski", "Hudson", "Sutton"], 1, "Sa famille s’établit à Hudson, à l’ouest de Montréal, quand il est encore petit."], ["De quel instrument joue-t-il le plus souvent en chantant ?", ["Du piano", "Du violon", "De la trompette"], 0, "À sept ans, il improvisait déjà la nuit sur le piano de sa mère, parfois jusqu’à trois heures du matin."], ["Que désigne aussi le nom « Patrick Watson » ?", ["Une salle de Montréal", "Une maison de disques", "Un groupe de musiciens"], 2, "Le quatuor formé en 2002 n’a jamais réussi à s’entendre sur un autre nom."], ["Laquelle de ses chansons a dépassé le milliard d’écoutes sur Spotify ?", ["« Ça va »", "« Mélancolie »", "« Je te laisserai des mots »"], 2, "En décembre 2024, elle devient la première chanson en français à franchir ce cap."], ["Quelle récompense Close to Paradise remporte-t-il en 2007 ?", ["Le prix Polaris", "Un Oscar", "Un Grammy"], 0, "Le prix du meilleur album canadien lui est remis le 24 septembre 2007, à Toronto."], ["Comment s’intitule son album de 2025, rempli de voix invitées ?", ["Oh My", "Uh Oh", "Hey You"], 1, "L’expression est celle qu’on lâche devant un problème, dès l’enfance."], ["Pourquoi a-t-il écrit cet album de 2025 pour d’autres voix que la sienne ?", ["Il avait perdu la voix", "Il ne voulait plus faire de scène", "Il préparait un opéra"], 0, "Pendant trois mois, il ignore s’il pourra chanter de nouveau."], ["Avec quelle formation britannique chante-t-il « To Build a Home » ?", ["Massive Attack", "The Cinematic Orchestra", "Portishead"], 1, "La chanson ouvre l’édition britannique de Ma Fleur, parue en mai 2007."], ["Pour quel film a-t-il écrit « Je te laisserai des mots » ?", ["Perfect Days", "C’est pas moi, je le jure !", "Mères et filles"], 2, "Elle accompagne le générique de fin de ce film de Julie Lopes-Curval, sorti en 2009."], ["Quel objet du quotidien lui sert d’instrument dans « Beijing » ?", ["Une machine à écrire", "Une bicyclette", "Un aspirateur"], 1, "Il en joue lui-même en studio pour l’album Wooden Arms."], ["Quelle chanteuse partage avec lui la chanson « Wooden Arms » ?", ["Lhasa de Sela", "Cœur de pirate", "Ariane Moffatt"], 0, "Leur duo paraît au printemps 2009, quelques mois avant la mort de Lhasa."], ["Comment s’appelait le groupe de ska de ses années d’école ?", ["The Planet Smashers", "The Dears", "Gangster Politics"], 2, "Il y tenait les claviers, et Simon Angell en faisait partie."], ["Avec quel groupe a-t-il monté le spectacle Karkwatson ?", ["Karkwa", "Malajube", "Loco Locass"], 0, "Les deux groupes montréalais jouent ensemble en 2008, puis de nouveau en 2018."], ["À quel chanteur québécois « Good Morning Mr. Wolf » est-elle dédiée ?", ["Daniel Bélanger", "Jean Leloup", "Richard Desjardins"], 1, "Jean Leloup s’est amusé à traduire son nom en John the Wolf, ce qui éclaire le titre."], ["« Ode to Vivian » salue Vivian Maier. Qu’a-t-elle laissé derrière elle ?", ["Des photos de rue", "Des romans policiers", "Des ballets"], 0, "Gardienne d’enfants de métier, elle n’a presque jamais montré ses images de son vivant."], ["Où le groupe installe-t-il son studio pendant trois mois, en 2005 ?", ["Dans un phare", "Dans une gare", "Dans une église abandonnée"], 2, "L’église se trouvait au coin de la rue Saint-Denis et de l’avenue Viger, à Montréal."], ["De quelle vedette du soul le groupe a-t-il assuré la première partie en Europe, avant de sortir Close to Paradise ?", ["Stevie Wonder", "James Brown", "Al Green"], 1, "Patrick Watson se souvient surtout de la prière que James Brown disait avec ses techniciens avant chaque concert."], ["Quel court métrage, gagnant d’un Oscar en 2026, porte sa musique ?", ["La jeune fille qui pleurait des perles", "Madame Tutli-Putli", "L’homme qui plantait des arbres"], 0, "Il est de Chris Lavis et Maciek Szczerbowski, qui avaient déjà signé pour lui la pochette de Love Songs for Robots."], ["Quelle chanson de Cardi B a-t-il étudiée pour réussir le mixage d’Uh Oh ?", ["« Bodak Yellow »", "« WAP »", "« Up »"], 2, "Il y a passé deux mois, pour comprendre comment la cymbale et la grosse caisse se partagent l’espace."], ["Dans « Gordon in the Willows », d’où vient le prénom Gordon ?", ["De son chien", "De son premier piano", "De son professeur de jazz"], 1, "Il avait donné ce nom à son tout premier piano."]], "bravo": [[20, "Un sans-faute. Il ne manque plus que le piano."], [16, "Vous connaissez cette musique de près."], [11, "Bien joué. Quelques pages à relire, avec un disque."], [0, "Merci d’avoir joué. Les réponses sont dans le livre."]], "sw": "patrick-watson-sw.js", "scope": "./patrick-watson"};
/* ---------- liseuse ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pages=[].slice.call(document.querySelectorAll('.pg')),N=pages.length,K=LIVRE.cle+'_';
const store={get(k,d){try{const v=localStorage.getItem(K+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}}};
const sizes=[18,20,22,25,28,32];
let cur=0,fi=store.get('fs',LIVRE.fs),th=store.get('th',''),rate=store.get('rate',.92),auto=store.get('auto',true),garde=store.get('garde',[]);
if(!Array.isArray(garde))garde=[];
const idOf=k=>pages[k].id,idx=id=>pages.findIndex(p=>p.id===id);
const first=k=>{while(k>0&&pages[k].dataset.k)k--;return k};
/* « encore 3 pages dans ce chapitre » */
function reste(k){let n=0;for(let j=k+1;j<N&&pages[j].dataset.k;j++)n++;return n}

/* ---------- historique : la touche Retour de l'appareil ferme une fenêtre, revient d'un saut, puis revient à la couverture ---------- */
let hist=true,apres=null,ouvert='';
const H={
  st(){try{return history.state&&history.state.lv===LIVRE.cle?history.state:null}catch(e){return null}},
  put(o,push){if(!hist)return;try{const s=Object.assign({lv:LIVRE.cle},o);push?history.pushState(s,''):history.replaceState(s,'')}catch(e){hist=false}}
};
window.addEventListener('popstate',()=>{const s=H.st();
  if(ouvert){fermeTout();if(apres){const f=apres;apres=null;f()}return}
  apres=null;show(s?s.p:0,'pop')});

function show(i,mode){
  stopSay();const was=cur;
  cur=Math.min(Math.max(i|0,0),N-1);
  pages.forEach((p,k)=>{p.hidden=k!==cur});
  const r=reste(cur),p=pages[cur];
  $('num').innerHTML='Page '+(cur+1)+' <span>sur '+N+'</span>'+(p.dataset.c?'<small>'+(r?'encore '+r+' page'+(r>1?'s':'')+' dans ce chapitre':'fin du chapitre')+'</small>':'');
  $('prog').style.width=(100*(cur+1)/N)+'%';
  $('bPrev').disabled=cur===0;$('bNext').disabled=cur===N-1;
  $('hd').textContent=cur===0?LIVRE.titre:p.dataset.t;
  document.title=(cur===0?'':p.dataset.t+' · ')+LIVRE.titre;
  window.scrollTo(0,0);if(cur>2){store.set('pg',idOf(cur));store.set('pn',cur)}
  $('zoom').hidden=true;if(cur===0)fitCover();coeur();
  for(const im of p.querySelectorAll('img[loading]'))im.loading='eager';
  if(mode!=='pop'){if(mode==='saut'||(was===0&&cur>0))H.put({p:cur},true);else H.put({p:cur},false)}
  if(window.jeuPage)window.jeuPage(p);
}
/* la couverture occupe tout l'écran, entre les deux barres */
function fitCover(){try{const c=document.querySelector('.cv2');if(!c||pages[0].hidden)return;const nav=document.querySelector('.nav'),st=document.documentElement.style,top=c.getBoundingClientRect().top+(window.scrollY||0);
  st.setProperty('--ch',Math.max(440,Math.floor(innerHeight-top-nav.offsetHeight))+'px');st.setProperty('--cm',Math.ceil(nav.offsetHeight-parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom))+'px')}catch(e){}}
window.addEventListener('resize',fitCover);

/* ---------- fenêtres : sommaire, options, photo agrandie ---------- */
function fermeTout(){ouvert='';for(const p of document.querySelectorAll('.panel'))p.hidden=true;$('zoom').hidden=true;document.body.classList.remove('fixe')}
function ouvre(id){if(id==='pToc')buildToc();const deja=!!ouvert;for(const p of document.querySelectorAll('.panel'))p.hidden=true;$(id).hidden=false;$(id).scrollTop=0;ouvert=id;document.body.classList.add('fixe');if(!deja)H.put({p:cur,f:1},true);
  if(id==='pToc'){const on=$('tocList').querySelector('.on');if(on)$(id).scrollTop=Math.max(0,on.offsetTop-220)}
  const b=$(id).querySelector('[data-close]');if(b)b.focus({preventScroll:true})}
function ferme(f){if(!ouvert){if(f)f();return}
  if(hist&&H.st()&&H.st().f){apres=f||null;try{history.back()}catch(e){hist=false}
    setTimeout(()=>{if(ouvert){fermeTout();if(apres){const g=apres;apres=null;g()}}},300)}
  else{fermeTout();if(f)f()}}
const close=()=>{if(!ouvert)return false;ferme();return true};
window.appBack=close;

document.addEventListener('click',e=>{const z=$('zoom'),t=e.target;if(!t||!t.closest)return;
  if(ouvert==='zoom'){ferme();return}
  const im=t.closest('figure.ph img,img.pim');if(im){const f=im.closest('figure'),c=im.closest('.card'),zi=z.querySelector('img');zi.src=im.currentSrc||im.src;zi.alt=im.alt||'';z.querySelector('p').textContent=f?f.querySelector('figcaption').textContent:(c?c.querySelector('h2').textContent:'');z.hidden=false;ouvert='zoom';H.put({p:cur,f:1},true);return}
  const g=t.closest('[data-page]');if(g){const k=idx(g.dataset.page);if(k>=0)ferme(()=>show(k,'saut'))}});

/* mémoire de l'endroit exact dans la page */
let yT=0;window.addEventListener('scroll',()=>{clearTimeout(yT);yT=setTimeout(()=>{if(cur>2&&!ouvert)store.set('y',[idOf(cur),Math.round(window.scrollY||0)])},350)},{passive:true});
function applyFs(){fi=Math.min(Math.max(fi,0),sizes.length-1);document.documentElement.style.setProperty('--fs',sizes[fi]+'px');store.set('fs',fi);$('fMinus').disabled=fi===0;$('fPlus').disabled=fi===sizes.length-1}
const mq=window.matchMedia?matchMedia('(prefers-color-scheme:dark)'):{matches:false};
function applyTh(){const eff=th||(LIVRE.nuit?'nuit':(mq.matches?'nuit':'jour'));document.body.classList.remove('jour','sepia','nuit');document.body.classList.add(eff);
  for(const b of document.querySelectorAll('#themes .btn'))b.setAttribute('aria-pressed',String(b.dataset.th===th));store.set('th',th);
  try{document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).getPropertyValue('--bg').trim()}catch(e){}}
try{mq.addEventListener('change',applyTh)}catch(e){}

$('bNext').onclick=()=>show(cur+1);$('bPrev').onclick=()=>show(cur-1);
$('fPlus').onclick=()=>{fi++;applyFs()};$('fMinus').onclick=()=>{fi--;applyFs()};
for(const b of document.querySelectorAll('#themes .btn'))b.onclick=()=>{th=b.dataset.th;applyTh()};
$('bToc').onclick=()=>ouvre('pToc');$('bOpt').onclick=()=>ouvre('pOpt');
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>ferme();
for(const b of document.querySelectorAll('[data-toc]'))b.onclick=()=>ouvre('pToc');
for(const b of document.querySelectorAll('[data-go]'))b.onclick=()=>show(+b.dataset.go);

/* ---------- pages gardées ---------- */
function coeur(){const b=$('bCoeur'),on=garde.indexOf(idOf(cur))>=0;b.hidden=cur<2;b.setAttribute('aria-pressed',String(on));b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C6 16 3 12.8 3 9.1 3 6.4 5.1 4.5 7.6 4.5c1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6 2.5 0 4.6 1.9 4.6 4.6 0 3.7-3 6.9-9 11.4z"/></svg>'+(on?'Page gardée':'Garder cette page')}
$('bCoeur').onclick=()=>{const id=idOf(cur),k=garde.indexOf(id);if(k>=0)garde.splice(k,1);else garde.push(id);store.set('garde',garde);coeur();if(k<0)tip('Page gardée. Vous la retrouverez dans le Sommaire.')};

/* ---------- sommaire et recherche dans tout le livre ---------- */
function buildToc(){let g='',o='';const c0=first(cur),gs=garde.map(idx).filter(k=>k>=0).sort((a,b)=>a-b);
  if(gs.length)o+='<h3 class="grp">Mes pages gardées</h3>'+gs.map(k=>`<button data-page="${idOf(k)}"><span>${esc(pages[k].dataset.t)}</span><small>p. ${k+1}</small></button>`).join('');
  pages.forEach((p,k)=>{if(p.dataset.k)return;if(p.dataset.g!==g){g=p.dataset.g;o+=`<h3 class="grp">${esc(g)}</h3>`}if(p.dataset.o)return;o+=`<button data-page="${p.id}" class="${k===c0?'on':''}"><span>${esc(p.dataset.t)}</span><small>p. ${k+1}</small></button>`});
  $('tocList').innerHTML='<div class="tocbar">'+LIVRE.raccourcis.map(([t,id])=>`<button class="btn" data-page="${id}">${esc(t)}</button>`).join('')+'</div>'+o;$('cherche').value='';$('trouve').innerHTML='';$('tocList').hidden=false}
const plat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’]/g,"'").replace(/\u00a0/g,' ');
let index=null;
function cherche(){const q=plat($('cherche').value.trim());const r=$('trouve');$('pToc').scrollTop=0;if(q.length<2){r.innerHTML='';$('tocList').hidden=false;return}
  $('tocList').hidden=true;
  if(!index)index=pages.map(p=>{const c=p.cloneNode(true);for(const e of c.querySelectorAll('svg,button,.muet,.cr'))e.remove();const t=[].slice.call(c.querySelectorAll('h1,h2,h3,p,li,dt,dd,blockquote,figcaption')).filter(e=>!e.querySelector('p,li')).map(e=>e.textContent.replace(/\s+/g,' ').trim()).filter(Boolean).join(' · ');return {t,n:t.split('').map(ch=>{const z=plat(ch);return z.length===1?z:(z[0]||' ')}).join('')}});
  const out=[];index.forEach((x,k)=>{if(k<2)return;const i=x.n.indexOf(q);if(i<0)return;out.push([k,x.t,i])});
  r.innerHTML='<p class="nb">'+(out.length?out.length+(out.length>1?' pages trouvées':' page trouvée'):'Aucune page ne contient ce mot.')+'</p>'+out.slice(0,60).map(([k,t,i])=>{const a=Math.max(0,i-46),b=Math.min(t.length,i+q.length+70);return `<button data-page="${idOf(k)}"><span><b>${esc(pages[k].dataset.t)}</b><i>${a?'…':''}${esc(t.slice(a,i))}<mark>${esc(t.slice(i,i+q.length))}</mark>${esc(t.slice(i+q.length,b))}…</i></span><small>p. ${k+1}</small></button>`}).join('')}
let cT=0;$('cherche').addEventListener('input',()=>{clearTimeout(cT);cT=setTimeout(cherche,160)});
$('cherche').addEventListener('keydown',e=>{if(e.key==='Enter'){cherche();e.target.blur()}});

/* ---------- gestes et clavier ---------- */
let sx=0,sy=0,st=0;
document.addEventListener('touchstart',e=>{if(e.touches.length!==1||(e.target.closest&&e.target.closest('.jouet,.offre'))){st=0;return}sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now()},{passive:true});
document.addEventListener('touchend',e=>{if(!st||ouvert)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;st=0;
  if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)show(cur+(dx<0?1:-1))},{passive:true});
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='Escape'){ferme();return}if(ouvert)return;if(e.key==='ArrowRight'||e.key==='PageDown'&&e.shiftKey)show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});

function tip(m){let t=document.querySelector('.tip');if(t)t.remove();t=document.createElement('div');t.className='tip';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),Math.max(3800,m.length*70))}

/* ---------- lecture à voix haute ----------
   Quatre façons, de la meilleure à la dernière, essayées l'une après l'autre sans rien demander :
   1. le fichier audio de la page (voix enregistrée), lu directement ;
   2. le même fichier téléchargé en entier, puis lu de la mémoire ;
   3. le même fichier décodé par le livre lui-même (Web Audio) ;
   4. la voix de l'appareil (Android natif ou navigateur).
   Si tout échoue, un message clair le dit. */
const nat=window.AndroidTTS,ss=window.speechSynthesis;
const aVoix=!!(nat||(ss&&window.SpeechSynthesisUtterance));
let canSay=aVoix||!!LIVRE.voix;
let nCar=0,saying=false,tok=0,t0=0,wl=null,wlReq=false,voices=[],curU=null,wd=0,rdEl=null,noFr=false,toldFr=false,paceMs=0,paceCh=0,okLang='',noVoice=false;
const MSG_START='La lecture à voix haute n’a pas démarré. Vérifiez que le son de l’appareil est monté, puis touchez de nouveau « Écouter ».';
const MSG_VOICE='Aucune voix française n’est installée sur cet appareil. Dans ses réglages, cherchez « Synthèse vocale » et ajoutez le français.';
/* l'écran reste allumé pendant la lecture, et seulement pendant la lecture */
function awake(b){try{if(nat&&nat.keepAwake){nat.keepAwake(b);return}
  if(b){if(wl||wlReq||!navigator.wakeLock)return;wlReq=true;navigator.wakeLock.request('screen').then(l=>{wlReq=false;if(!saying){l.release();return}wl=l;if(l.addEventListener)l.addEventListener('release',()=>{if(wl===l)wl=null})}).catch(()=>{wlReq=false})}
  else if(wl){const l=wl;wl=null;l.release()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&saying)awake(true)});
function markSay(){$('bSay').setAttribute('aria-pressed',String(saying));$('bSay').textContent=saying?'Arrêter':'Écouter'}
/* ce qui se lit sur une page : chaque élément avec son texte (le même calcul sert à enregistrer la voix) */
function partsOf(p){const court=/^p-(credits|d-ou-viennent|sources)/.test(p.id);let l=[...p.querySelectorAll('h1,h2,h3,p,li,dt,dd,blockquote cite')].filter(e=>!e.closest('.muet,#quiz,#cadeau')&&!e.classList.contains('cr')&&!e.classList.contains('cc')&&!(p.dataset.k&&(e.classList.contains('kick')||e.classList.contains('suite')))&&!e.closest('.note b')&&!e.classList.contains('lis')&&!e.classList.contains('score')&&!e.querySelector('.watch,button,input')&&!(e.tagName==='LI'&&e.querySelector('p')));
  if(court)l=l.filter(e=>e.tagName==='H1').concat(l.filter(e=>e.tagName==='P'&&!e.classList.contains('kick')).slice(0,1));
  return l.map(e=>({el:e,text:String(/\b(hk|kick|suite)\b/.test(e.className)||!/\n/.test((e.innerText||'').trim())?e.textContent:(e.innerText||e.textContent||'')).trim().replace(/\s*\n+\s*/g,e.tagName==='H1'?' ':'\n').replace(/([^\s.,:;!?…])\s*\n+\s*/g,'$1. ').replace(/\s+/g,' ').replace(/ · /g,', ').trim()})).filter(x=>x.text)}

function textOf(p){return partsOf(p).map(x=>x.text)}
/* voix : on charge la liste dès l'ouverture, on préfère une voix française du Canada */
function loadVoices(){try{const v=ss.getVoices();if(v&&v.length)voices=[].slice.call(v)}catch(e){}}
const ltag=l=>String(l||'').replace(/_/g,'-');
function pickVoice(){loadVoices();const fr=voices.filter(v=>/^fr(-|$)/i.test(ltag(v.lang)));noFr=voices.length>0&&!fr.length;if(!fr.length)return null;
  const sc=v=>(/^fr-CA/i.test(ltag(v.lang))?8:0)+(/natural|neural/i.test(v.name||'')?4:0)+(v.localService?2:0)+(/^fr-FR/i.test(ltag(v.lang))?1:0)+(v.default?1:0);
  let best=fr[0],bs=sc(best);for(const v of fr){const s=sc(v);if(s>bs){best=v;bs=s}}return best}
if(ss&&!nat){loadVoices();try{if(ss.addEventListener)ss.addEventListener('voiceschanged',loadVoices);else ss.onvoiceschanged=loadVoices}catch(e){}
  try{ss.cancel()}catch(e){}window.addEventListener('pagehide',()=>{try{ss.cancel()}catch(e){}})}
/* on découpe le texte en phrases courtes : les longs passages d'un seul bloc se coupent ou se bloquent dans certains navigateurs */
function cut(parts,max){const out=[];for(const p of parts){const sent=p.text.match(/[^.!?…]+[.!?…]+(?:\s*[»”"’)\]])*\s*|[^.!?…]+$/g)||[p.text];let buf='';
    const push=t=>{t=t.trim();if(t)out.push({el:p.el,text:t})};
    for(let x of sent){if((buf+x).length<=max){buf+=x;continue}push(buf);buf='';
      while(x.length>max){let k=x.lastIndexOf(', ',max);if(k<max*.4)k=x.lastIndexOf(' ',max);if(k<1)k=max-1;push(x.slice(0,k+1));x=x.slice(k+1)}
      buf=x}
    push(buf)}
  return out}
/* le passage lu est surligné et reste à l'écran */
function mark(el){try{if(rdEl&&rdEl!==el)rdEl.classList.remove('rd');rdEl=el||null;if(!el)return;el.classList.add('rd');const r=el.getBoundingClientRect();
    if(r.top<76||r.bottom>innerHeight-104){const y=Math.max(0,(window.scrollY||0)+r.top-112);try{window.scrollTo({top:y,behavior:'smooth'})}catch(e){window.scrollTo(0,y)}}}catch(e){}}
/* --- voix enregistrée --- */
let VX=null,vxP=null,au=null,niveau=1,blobU='',srcTok=0,ctx=null,nod=null,bufT0=0,pos={},lus=[],iLu=-1,suit=0,memo={};
function vxCharge(){if(!LIVRE.voix)return Promise.resolve(null);if(VX)return Promise.resolve(VX);if(vxP)return vxP;
  const g=n=>fetch(LIVRE.voix,n?{cache:'reload'}:{}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{if(!j||!j.p)throw 0;VX=j;return j});
  vxP=g(0).catch(()=>new Promise(r=>setTimeout(r,900)).then(()=>g(1))).catch(()=>{vxP=null;return null});return vxP}
const fiche=k=>VX&&VX.p[idOf(k)]||null;
const adr=f=>new URL(VX.d+f,location.href).href;
function lecteur(){if(au)return au;au=document.createElement('audio');au.preload='auto';au.setAttribute('playsinline','');au.id='voixA';au.hidden=true;document.body.appendChild(au);
  try{au.preservesPitch=true;au.mozPreservesPitch=true;au.webkitPreservesPitch=true}catch(e){}
  return au}
const tps=()=>nod?Math.max(0,(ctx.currentTime-bufT0)*nod.playbackRate.value+(nod.dep||0)):(au?au.currentTime:0);
function suivi(){clearInterval(suit);suit=setInterval(()=>{if(!saying||!lus.f)return;const t=tps();pos={k:cur,t};let i=lus.f.t.length-1;while(i>0&&lus.f.t[i]>t+.08)i--;if(i!==iLu&&lus[i]){iLu=i;mark(lus[i].el)}},140)}
function session(on){try{const m=navigator.mediaSession;if(!m)return;m.playbackState=on?'playing':'paused';if(!on)return;
    m.metadata=new MediaMetadata({title:pages[cur].dataset.t||LIVRE.titre,artist:LIVRE.titre,album:'Page '+(cur+1)+' sur '+N});
    m.setActionHandler('play',()=>{if(!saying)say()});m.setActionHandler('pause',()=>stopSay());m.setActionHandler('nexttrack',()=>{if(saying)suivre()});m.setActionHandler('previoustrack',()=>{if(saying&&cur>0){pos={};stopSay();show(cur-1);say()}})}catch(e){}}
function coupe(){srcTok++;clearInterval(suit);clearTimeout(wd);if(nod){try{nod.onended=null;nod.stop()}catch(e){}nod=null}if(au){au.onended=au.onerror=au.onplaying=au.onstalled=null;try{au.pause()}catch(e){}}}
function stopSay(){if(!saying)return;saying=false;tok++;clearTimeout(wd);curU=null;coupe();mark(null);try{nat?nat.stop():(ss&&ss.cancel())}catch(e){}awake(false);session(false);markSay()}
function suivre(){pos={};if(cur<N-1){const v=saying;stopSay();show(cur+1);if(v)say(true)}else stopSay()}
/* fin naturelle de la page : on tourne la page et on continue */
function endSay(k,okN){if(!saying||(k!==undefined&&k!==tok))return;if(auto&&cur<N-1&&Date.now()-t0>(nCar<90?350:1500)&&okN!==0){saying=false;clearTimeout(wd);mark(null);show(cur+1);say(true);if(!saying){awake(false);markSay()}}else stopSay()}
function finPage(my){if(!saying||my!==tok)return;pos={};if(auto&&cur<N-1){saying=false;coupe();mark(null);show(cur+1);say(true);if(!saying){awake(false);markSay()}}else stopSay()}
/* un très court silence, joué pendant le geste, garde le droit de faire du son après le téléchargement */
function silence(a){try{const n=800,b=new DataView(new ArrayBuffer(44+n)),t=(o,x)=>{for(let i=0;i<x.length;i++)b.setUint8(o+i,x.charCodeAt(i))};t(0,'RIFF');b.setUint32(4,36+n,true);t(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,8000,true);b.setUint16(32,1,true);b.setUint16(34,8,true);t(36,'data');b.setUint32(40,n,true);for(let i=0;i<n;i++)b.setUint8(44+i,128);
    a.onended=a.onerror=a.onplaying=null;a.src=URL.createObjectURL(new Blob([b.buffer],{type:'audio/wav'}));const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function say(viaAuto){
  const parts=partsOf(pages[cur]);
  if(!parts.length){   /* page sans texte (une photo seule) : on la laisse voir un instant, puis on continue */
    if(auto&&cur<N-1){saying=true;tok++;t0=Date.now();const me=tok;markSay();awake(true);wd=setTimeout(()=>{if(!saying||me!==tok)return;saying=false;show(cur+1);say(true);if(!saying){awake(false);markSay()}},viaAuto===true?3000:700)}
    else tip('Il n’y a pas de texte à lire sur cette page.');
    return}
  nCar=parts.reduce((a,x)=>a+x.text.length,0);saying=true;tok++;t0=Date.now();const my=tok;markSay();awake(true);
  if(!LIVRE.voix){appareil(parts,my);return}
  /* le lecteur est « réveillé » pendant le geste : sans cela, certains téléphones refusent le son */
  const a=lecteur();if(!a.reveil){a.reveil=1;try{const x=window.AudioContext||window.webkitAudioContext;if(x&&!ctx){ctx=new x()}if(ctx&&ctx.state==='suspended')ctx.resume()}catch(e){}}
  if(VX){enregistre(parts,my);return}
  silence(a);
  let pret=false;const lent=setTimeout(()=>{if(!pret&&saying&&my===tok)$('bSay').textContent='Un instant…'},500);
  vxCharge().then(()=>{pret=true;clearTimeout(lent);if(!saying||my!==tok)return;markSay();enregistre(parts,my)});
}
/* voix de l'appareil : dernier recours */
function appareil(parts,my){if(!saying||my!==tok)return;coupe();clearInterval(suit);
  if(!aVoix){stopSay();tip('La lecture n’a pas pu démarrer. Vérifiez Internet, puis touchez de nouveau « Écouter ».');return}
  try{if(nat){const t=parts.map(x=>x.text).join('\n\n');if(nat.speakT)nat.speakT(t,rate,my);else nat.speak(t,rate);return}
    sayWeb(parts,my)}catch(e){stopSay()}}
function majVit(){try{if(au)au.playbackRate=au.defaultPlaybackRate=vit()}catch(e){}}
const vit=()=>rate<.85?.85:(rate>=1?1.18:1);
function enregistre(parts,my){const f=fiche(cur);if(!f){appareil(parts,my);return}
  lus=parts;lus.f=f.t.length===parts.length?f:{t:[0],f:f.f,s:f.s};iLu=-1;
  const dep=pos.k===cur&&pos.t>1.5&&pos.t<f.s-1?Math.max(0,(lus.f.t.filter(x=>x<=pos.t+.08).pop()||0)):0;
  const url=adr(f.f);let k=niveau;
  const essai=()=>{if(!saying||my!==tok)return;coupe();const me=++srcTok;
    const rate_=m=>{if(me!==srcTok||!saying||my!==tok)return;k++;essai()};
    if(k<=2){const a=lecteur();let parti=false;
      const joue=src=>{if(me!==srcTok||!saying||my!==tok)return;a.onplaying=()=>{if(me!==srcTok)return;if(!parti){parti=true;clearTimeout(wd);niveau=k;suivi();session(true);prepare()}};
        a.onended=()=>{if(me===srcTok)finPage(my)};a.onerror=()=>rate_('erreur');
        a.src=src;a.playbackRate=a.defaultPlaybackRate=vit();try{if(dep)a.currentTime=dep}catch(e){}
        const p=a.play();if(p&&p.catch)p.catch(e=>{if(me!==srcTok)return;if(e&&e.name==='NotAllowedError'){stopSay();tip('Touchez encore « Écouter » pour lancer la lecture.')}else if(!e||e.name!=='AbortError')rate_('refus')});
        clearTimeout(wd);wd=setTimeout(()=>{if(!parti)rate_('trop long')},k===1?9000:6000)};
      if(k===1){if(memo.u===url&&memo.r){if(blobU)URL.revokeObjectURL(blobU);blobU=URL.createObjectURL(memo.r);joue(blobU)}else joue(url)}else charge(url).then(b=>{if(me!==srcTok)return;if(blobU)URL.revokeObjectURL(blobU);blobU=URL.createObjectURL(b);joue(blobU)}).catch(()=>rate_('téléchargement'));
      return}
    if(k===3){const X=window.AudioContext||window.webkitAudioContext;if(!X){rate_('sans Web Audio');return}
      try{ctx=ctx||new X();if(ctx.state==='suspended')ctx.resume()}catch(e){rate_('contexte');return}
      wd=setTimeout(()=>rate_('trop long'),15000);
      charge(url).then(b=>b.arrayBuffer()).then(b=>new Promise((ok,non)=>{const p=ctx.decodeAudioData(b,ok,non);if(p&&p.catch)p.catch(non)})).then(B=>{if(me!==srcTok||!saying||my!==tok)return;clearTimeout(wd);
        nod=ctx.createBufferSource();nod.buffer=B;nod.playbackRate.value=1;nod.dep=dep;nod.connect(ctx.destination);nod.onended=()=>{if(me===srcTok)finPage(my)};bufT0=ctx.currentTime;nod.start(0,dep);niveau=3;suivi();session(true);prepare()}).catch(()=>rate_('décodage'));
      return}
    /* le livre a peut-être été mis à jour depuis son ouverture : on relit la table des voix une fois */
    niveau=1;if(!VX.relu){vxP=fetch(LIVRE.voix,{cache:'reload'}).then(r=>r.ok?r.json():null).catch(()=>null);vxP.then(j=>{if(!saying||my!==tok)return;const v=j&&j.p&&j.p[idOf(cur)];if(j&&j.p){VX=j}VX.relu=1;if(v&&v.f!==f.f){pos={};enregistre(parts,my)}else appareil(parts,my)});return}
    appareil(parts,my)};
  essai()}
function charge(u){if(memo.u===u&&memo.b)return memo.b;const g=n=>fetch(u,n?{cache:'reload'}:{}).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(b.size<400)throw 0;return b.type?b:new Blob([b],{type:'audio/mpeg'})});
  const p=g(0).catch(()=>new Promise(r=>setTimeout(r,700)).then(()=>g(1)));const m={u,b:p,r:null};memo=m;p.then(b=>{m.r=b}).catch(()=>{if(memo===m)memo={}});return p}
/* la page suivante se télécharge d'avance : pas de silence en tournant la page */
function prepare(){let k=cur+1;while(k<N&&!fiche(k))k++;if(k>=N)return;const u=adr(fiche(k).f);setTimeout(()=>{if(saying)charge(u).catch(()=>{})},1500)}
/* toucher un paragraphe pendant la lecture : la voix y va */
document.addEventListener('click',e=>{if(!saying||!lus.f||lus.f.t.length!==lus.length||ouvert||(e.target.closest&&e.target.closest('a,button,input,figure,.jouet,.top,.nav')))return;const i=lus.findIndex(x=>x.el===e.target||x.el.contains(e.target));if(i<0)return;const t=lus.f.t[i];if(nod){pos={k:cur,t:t+1.6};stopSay();say()}else if(au&&!au.paused){try{au.currentTime=t}catch(e){}}});
function sayWeb(parts,my){
  const v=pickVoice(),q=cut(parts,v&&v.localService===false?140:240),langs=[v?ltag(v.lang):'fr-CA','fr-FR','fr'];
  let i=0,tries=0,useV=!!v&&!noVoice,li=Math.max(0,langs.indexOf(okLang)),okN=0;
  if(noFr&&!toldFr){toldFr=true;tip(MSG_VOICE)}
  const fail=m=>{if(my!==tok)return;stopSay();tip(m)};
  const next=()=>{
    clearTimeout(wd);if(!saying||my!==tok)return;
    if(i>=q.length){endSay(my,okN);return}
    const c=q[i],u=new SpeechSynthesisUtterance(c.text);curU=u;   /* référence gardée : sans elle, Chrome peut perdre la fin de la phrase */
    u.lang=langs[li];if(useV&&v){try{u.voice=v}catch(e){}}u.rate=rate;u.pitch=1;u.volume=1;
    let started=0,done=false;
    const lost=()=>{if(done||my!==tok)return;done=true;try{ss.cancel()}catch(e){}okN++;i++;tries=0;wd=setTimeout(next,300)};   /* la fin n'est jamais annoncée : on passe à la suite */
    /* durée attendue : d'après le débit déjà mesuré sur cet appareil, avec de la marge */
    const begun=()=>{if(started||done||my!==tok)return;started=Date.now();clearTimeout(wd);wd=setTimeout(lost,Math.round(c.text.length*(paceCh>=120?paceMs/paceCh*1.6:110)/rate)+(paceCh>=120?4000:4500))};
    u.onstart=begun;
    u.onend=()=>{if(done)return;done=true;clearTimeout(wd);if(my!==tok)return;if(started&&c.text.length>=40){paceMs+=(Date.now()-started)*rate;paceCh+=c.text.length}okLang=langs[li];noVoice=!useV;okN++;i++;tries=0;next()};
    u.onerror=e=>{if(done||my!==tok)return;done=true;clearTimeout(wd);const er=(e&&e.error)||'';
      if(er==='not-allowed'){fail('Touchez de nouveau « Écouter » pour lancer la lecture.');return}
      if(++tries>3){fail(MSG_START);return}
      if(er==='language-unavailable'||er==='voice-unavailable'||er==='synthesis-unavailable'||er==='invalid-argument'){if(useV)useV=false;else if(li<langs.length-1)li++}else if(tries>1)useV=false;
      wd=setTimeout(next,300)};
    mark(c.el);try{if(ss.paused)ss.resume();ss.speak(u)}catch(e){fail(MSG_START);return}
    /* rien ne démarre : on réessaie sans imposer de voix, puis on le dit */
    wd=setTimeout(()=>{if(done||started||my!==tok)return;if(ss.speaking){begun();return}
      done=true;try{ss.cancel()}catch(e){}if(++tries>1){fail(MSG_START);return}useV=false;wd=setTimeout(next,350)},4000);
  };
  if(ss.speaking||ss.pending){try{ss.cancel()}catch(e){}wd=setTimeout(next,250)}else next();
}

if(LIVRE.voix)setTimeout(vxCharge,600);

if(canSay){$('bSay').hidden=false;$('optSay').hidden=false;markSay()}
$('bSay').onclick=()=>{saying?stopSay():say()};
function markOpt(){$('rSlow').setAttribute('aria-pressed',String(rate<.85));$('rNorm').setAttribute('aria-pressed',String(rate>=.85&&rate<1));$('rFast').setAttribute('aria-pressed',String(rate>=1));$('aTurn').textContent='Tourner les pages : '+(auto?'oui':'non');$('aTurn').setAttribute('aria-pressed',String(auto))}
$('rSlow').onclick=()=>{rate=.75;store.set('rate',rate);markOpt();majVit()};$('rNorm').onclick=()=>{rate=.92;store.set('rate',rate);markOpt();majVit()};$('rFast').onclick=()=>{rate=1.1;store.set('rate',rate);markOpt();majVit()};
$('aTurn').onclick=()=>{auto=!auto;store.set('auto',auto);markOpt()};markOpt();

/* ---------- jeu : une question à la fois ---------- */
(function(){const el=$('quiz');if(!el)return;const Q=LIVRE.jeu;let i=0,rep=[];
  function q(){const [t,o]=Q[i];el.innerHTML=`<div class="q"><p class="qn">Question ${i+1} sur ${Q.length}</p><div class="qb">${Q.map((x,k)=>`<i class="${k<rep.length?(rep[k]===Q[k][2]?'ok':'no'):(k===i?'ici':'')}"></i>`).join('')}</div><h2>${esc(t)}</h2><div class="opts">${o.map((x,j)=>`<button data-j="${j}">${esc(x)}</button>`).join('')}</div><p class="fb" role="status"></p></div>`;
    for(const b of el.querySelectorAll('.opts button'))b.onclick=()=>{if(rep.length>i)return;const j=+b.dataset.j,a=Q[i][2],bs=el.querySelectorAll('.opts button');rep.push(j);for(const x of bs)x.disabled=true;bs[a].classList.add('ok');if(j!==a)b.classList.add('no');
      el.querySelector('.fb').textContent=(j===a?'Bravo ! ':'Pas tout à fait. ')+Q[i][3];const n=document.createElement('button');n.className='big';n.textContent=i<Q.length-1?'Question suivante':'Voir mon résultat';n.onclick=()=>{if(i<Q.length-1){i++;q()}else fin()};el.querySelector('.q').appendChild(n);n.focus({preventScroll:true});
      const r=n.getBoundingClientRect();if(r.bottom>innerHeight-96)window.scrollBy({top:r.bottom-innerHeight+110,behavior:'smooth'})}}
  function fin(){const s=rep.filter((x,k)=>x===Q[k][2]).length,m=LIVRE.bravo.find(x=>s>=x[0])[1];
    const faux=Q.map((x,k)=>[x,rep[k]]).filter(([x,r])=>r!==x[2]);
    el.innerHTML=`<div class="q fin"><p class="qn">Votre résultat</p><p class="pts">${s}<span> sur ${Q.length}</span></p><p>${esc(m)}</p>${faux.length?'<h2>À revoir</h2><ul>'+faux.map(([x])=>`<li><b>${esc(x[0])}</b> ${esc(x[3])}</li>`).join('')+'</ul>':''}<button class="big" id="again">Rejouer</button></div>`;
    $('again').onclick=()=>{i=0;rep=[];q()};window.scrollTo(0,0);store.set('score',Math.max(s,store.get('score',0)))}
  q()})();

/* ---------- lire sans Internet, mettre le livre sur l'écran d'accueil ---------- */
let promptI=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptI=e;const b=$('bInst');if(b){b.hidden=false;$('instTxt').hidden=true}});
if($('bInst'))$('bInst').onclick=()=>{if(!promptI)return;promptI.prompt();promptI.userChoice.then(()=>{promptI=null;$('bInst').hidden=true;$('instTxt').hidden=false}).catch(()=>{})};
function hors(t){const e=$('hors');if(e)e.textContent=t}
function voixSW(){const b=$('bVoix');if(!b||!LIVRE.voix)return;b.hidden=false;const f=store.get('voixoff','');if(f&&f===LIVRE.voixv)b.textContent='La voix est gardée sur cet appareil';
  b.onclick=()=>{navigator.serviceWorker.ready.then(r=>{if(!r.active)return;b.textContent='Téléchargement de la voix…';r.active.postMessage({voix:1})})}}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&LIVRE.sw){
  window.addEventListener('load',()=>{setTimeout(()=>{navigator.serviceWorker.register(LIVRE.sw,{scope:LIVRE.scope}).then(()=>navigator.serviceWorker.ready).then(r=>{if(LIVRE.alias)setTimeout(()=>navigator.serviceWorker.register(LIVRE.sw,{scope:'./'+LIVRE.alias}).catch(()=>{}),6000);
      hors('Le livre se prépare pour se lire aussi sans Internet…');voixSW();const w=r.active;if(w)w.postMessage({tout:1});
      try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}}).catch(()=>{hors('Pour l’instant, ce livre se lit avec Internet.')})},1500)});
  navigator.serviceWorker.addEventListener('message',e=>{const d=e.data||{};if(d.vsur){const b=$('bVoix');if(b)b.textContent='Téléchargement de la voix : '+Math.round(100*d.vn/d.vsur)+' %';return}if(d.vfini!==undefined){const b=$('bVoix');if(b)b.textContent=d.vfini?'La voix est gardée sur cet appareil':'Téléchargement incomplet. Touchez pour reprendre.';if(d.vfini)store.set('voixoff',LIVRE.voixv);return}if(d.fini)hors('Prêt : le livre et ses photos se lisent maintenant même sans Internet. Les vidéos en ont besoin, et la voix aussi, sauf si vous la gardez avec le bouton ci-dessus.');else if(d.n)hors('Préparation de la lecture sans Internet : '+Math.round(100*d.n/d.sur)+' %')});
}

/* petits instruments fabriqués par le navigateur : aucun enregistrement */
let AC=null,MG=null;
function audio(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MG=AC.createGain();MG.gain.value=.8;const c=AC.createDynamicsCompressor();MG.connect(c);c.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
const mid=m=>440*Math.pow(2,(m-69)/12);
function env(g,t,a,p,d){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
const reduit=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
function neige(cv,n,coul){const c=cv.getContext('2d');let w,h,fl=[],on=true;const dpr=Math.min(2,window.devicePixelRatio||1);
  const taille=()=>{w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0)};taille();
  for(let i=0;i<n;i++)fl.push([Math.random(),Math.random(),.6+Math.random()*2.2,Math.random()*6]);
  let t0=0;const pas=t=>{if(!on||!cv.isConnected)return;const dt=Math.min(50,t-t0)/1000;t0=t;c.clearRect(0,0,w,h);c.fillStyle=coul||'#fff';for(const f of fl){f[1]+=dt*(.02+f[2]*.022);if(f[1]>1.02){f[1]=-.02;f[0]=Math.random()}const x=(f[0]+Math.sin(t/2600+f[3])*.012)*w;c.globalAlpha=.35+f[2]*.22;c.beginPath();c.arc(x,f[1]*h,f[2],0,6.3);c.fill()}if(!reduit)requestAnimationFrame(pas)};
  requestAnimationFrame(pas);window.addEventListener('resize',taille);return()=>{on=false;window.removeEventListener('resize',taille)}}
/* ---------- sons doux de synthèse ---------- */
let RV=null;
function salle(){if(!RV){const n=Math.floor(AC.sampleRate*2.8),b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let p=0;for(let i=0;i<n;i++){p=p*.55+(Math.random()*2-1)*.45;d[i]=p*Math.pow(1-i/n,2.6)}}RV=AC.createConvolver();RV.buffer=b;const g=AC.createGain();g.gain.value=.5;RV.connect(g);g.connect(MG)}return RV}
function vers(g,mouille){g.connect(MG);const s=AC.createGain();s.gain.value=mouille;g.connect(s);s.connect(salle())}
function piano(m,t,v){const f=mid(m),g=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(5200,f*7),t);lp.frequency.exponentialRampToValueAtTime(Math.max(300,f*1.6),t+1.4);env(g,t,.006,v||.22,2.6);lp.connect(g);vers(g,.5);
  for(const [h,a] of [[1,1],[2.001,.42],[3.004,.16],[4.01,.07]]){const o=AC.createOscillator(),x=AC.createGain();o.frequency.value=f*h;o.detune.value=(Math.random()-.5)*5;x.gain.value=a;o.connect(x);x.connect(lp);o.start(t);o.stop(t+2.8)}}
function cloche(m,t,v){const f=mid(m);for(const [h,a,d] of [[1,1,2.6],[2.76,.45,1.5],[5.4,.2,.8]]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f*h;env(g,t,.003,(v||.07)*a,d);o.connect(g);vers(g,.7);o.start(t);o.stop(t+d+.1)}}
function nappe(ms,t,d,type,v,fc){for(const m of ms)for(const x of [-7,5]){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type=type;o.frequency.value=mid(m);o.detune.value=x;f.type='lowpass';f.frequency.value=fc;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.35);g.gain.linearRampToValueAtTime(.0001,t+d*1.12);o.connect(f);f.connect(g);vers(g,.6);o.start(t);o.stop(t+d*1.15)}}
function frotte(t,d,v,fr){const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;f.Q.value=.6;g.gain.value=v;s.connect(f);f.connect(g);vers(g,.3);s.start(t)}
/* quatre accords lents : fa majeur, la mineur, ré mineur, si bémol majeur */
const TON=[[53,57,60,65],[57,60,64,69],[50,57,62,65],[46,53,58,62]];
const PIECES=[
  ['Piano',(t,b,m)=>{const a=TON[m];[0,1,2,3,2,1,2,3].forEach((k,i)=>piano(a[k]+(i>3&&k===3?12:0),t+i*b/2,.17))}],
  ['Contrebasse',(t,b,m)=>{for(const x of [0,2]){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=mid(TON[m][0]-12);env(g,t+x*b,.02,.32,1.5);o.connect(g);vers(g,.12);o.start(t+x*b);o.stop(t+x*b+1.7)}}],
  ['Cordes',(t,b,m)=>nappe(TON[m].slice(1),t,b*4,'sawtooth',.02,1100)],
  ['Boîte à musique',(t,b,m)=>{const a=TON[m];[[0,3],[1.5,2],[2.5,3],[3.25,1]].forEach(([x,k])=>cloche(a[k]+24,t+x*b,.055))}],
  ['Balais',(t,b)=>{for(let i=0;i<4;i++){frotte(t+i*b,.34,i%2?.16:.07,i%2?2600:3600);frotte(t+(i+.66)*b,.12,.05,5200)}}],
  ['Voix',(t,b,m)=>nappe([TON[m][2]+12,TON[m][3]+(m%2?0:12)],t+b*.2,b*3.6,'triangle',.05,900)],
  ['Pluie',(t,b)=>{for(let i=0;i<14;i++)frotte(t+Math.random()*b*4,.03+Math.random()*.05,.05+Math.random()*.06,3000+Math.random()*4200)}],
  ['Plancher',(t,b)=>{for(const x of [0,2.5]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(112,t+x*b);o.frequency.exponentialRampToValueAtTime(52,t+x*b+.08);env(g,t+x*b,.004,.42,.22);o.connect(g);vers(g,.15);o.start(t+x*b);o.stop(t+x*b+.3)}}]
];
const FEN=[[96,150],[166,150],[236,150],[306,150],[96,226],[166,226],[236,226],[306,226]];
function maison(id){return `<svg viewBox="0 0 420 330" class="msn" role="group" aria-label="La maison des sons"><path d="M0 292 C90 268 330 268 420 290 V330 H0Z" fill="#e7efee"/><rect x="292" y="44" width="26" height="58" fill="#4a3c36"/><path d="M288 44 h34 v-8 h-34z" fill="#f2f6f5"/><rect x="66" y="122" width="288" height="172" fill="#5d4a41"/><path d="M44 126 L210 34 L376 126Z" fill="#382d2a"/><path d="M40 128 L210 32 L380 128 L366 128 L210 46 L54 128Z" fill="#f2f6f5"/>${FEN.map(([x,y],i)=>`<g class="fe" data-i="${i}" tabindex="0" role="button" aria-pressed="false" aria-label="${id==='c'?'Fenêtre '+(i+1):PIECES[i][0]}"><rect x="${x-8}" y="${y-8}" width="50" height="62" fill="transparent"/><rect class="vi" x="${x}" y="${y}" width="36" height="46" rx="2"/><path d="M${x+18} ${y} v46 M${x} ${y+22} h36" stroke="#382d2a" stroke-width="3"/><rect x="${x-3}" y="${y+46}" width="42" height="5" fill="#f2f6f5"/></g>`).join('')}</svg>`}
const touchefe=(el,f)=>{for(const g of el.querySelectorAll('.fe')){g.addEventListener('click',()=>f(+g.dataset.i,g));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f(+g.dataset.i,g)}})}};
/* ---------- la maison des sons ---------- */
(function(){const el=$('maison');if(!el)return;const on=PIECES.map(()=>false);let go=false,m=0,tn=0,ti=0;const b=60/66;
  el.innerHTML=maison('j')+`<ul class="pieces muet">${PIECES.map((p,i)=>`<li data-i="${i}">${p[0]}</li>`).join('')}</ul><button class="big" id="hStop" hidden>Éteindre la maison</button>`;
  const peint=()=>{for(const g of el.querySelectorAll('.fe'))g.setAttribute('aria-pressed',String(on[+g.dataset.i]));for(const l of el.querySelectorAll('.pieces li'))l.classList.toggle('on',on[+l.dataset.i]);$('hStop').hidden=!on.some(Boolean)};
  const pas=()=>{while(tn<AC.currentTime+.5){PIECES.forEach((p,i)=>{if(on[i])p[1](tn,b,m)});tn+=b*4;m=(m+1)%4}};
  const arrete=()=>{go=false;clearInterval(ti);on.fill(false);peint()};
  touchefe(el,i=>{if(!audio())return;on[i]=!on[i];if(on[i]&&!go){go=true;m=0;tn=AC.currentTime+.08;ti=setInterval(pas,120);pas()}else if(on[i]){const reste=tn-AC.currentTime;if(reste>b*1.1){const bt=Math.ceil((4*b-reste)/b);if(bt<3)PIECES[i][1](tn-b*4+bt*b,b,(m+3)%4)}}if(!on.some(Boolean))arrete();peint()});
  $('hStop').onclick=arrete;peint();const av=window.jeuPage;window.jeuPage=p=>{if(go&&!p.contains(el))arrete();if(av)av(p)};
})();
/* ---------- l'ouverture du cadeau : allumer la maison ---------- */
window.cadeau=function(el,fini){
  el.innerHTML=`<canvas></canvas><div class="cad"><p class="c1">Pour toi, Julie</p><div class="mcad">${maison('c')}</div><p class="c2">Allume les fenêtres, une à une</p><button class="btn tt">Tout allumer</button><div class="lettre" hidden><p>Une maison sous la neige, un piano, et quelqu’un qui chante à voix basse.</p><p>Voici l’histoire de Patrick Watson, à lire au chaud.</p><p class="sig">Joyeux Noël, Julie.<br>Guillaume</p><button class="big">Entrer dans le livre</button></div></div>`;
  const stop=neige(el.querySelector('canvas'),innerWidth>700?120:75),NT=[65,69,72,76,77,81,84,88],al=new Set();let fait=false;
  const fin=()=>{if(fait)return;fait=true;el.classList.add('ouvre');setTimeout(()=>{el.querySelector('.c1').hidden=true;el.querySelector('.c2').hidden=true;el.querySelector('.tt').hidden=true;const l=el.querySelector('.lettre');l.hidden=false;l.querySelector('.big').focus({preventScroll:true})},reduit?100:1300)};
  const allume=(i,g)=>{if(audio())piano(NT[i],AC.currentTime+.01,.2);g.setAttribute('aria-pressed','true');al.add(i);if(al.size>=8)fin()};
  touchefe(el,allume);el.querySelector('.tt').onclick=()=>{const gs=[].slice.call(el.querySelectorAll('.fe'));gs.forEach((g,i)=>setTimeout(()=>{if(!al.has(i))allume(i,g)},i*170))};
  el.querySelector('.lettre .big').onclick=()=>{stop();fini()}};


/* ---------- départ ---------- */
applyFs();applyTh();
(function(){const id=store.get('pg',''),k=id?idx(id):-1,y=store.get('y',null),s=H.st();
  if(k>2){const b=$('resume');b.hidden=false;b.textContent='Reprendre à la page '+(k+1);b.onclick=()=>{show(k);if(y&&y[0]===id)setTimeout(()=>window.scrollTo(0,y[1]),60)};const o=document.querySelector('.start[data-go]');if(o)o.textContent='Recommencer au début'}
  if(s&&s.p>0){pages.forEach((p,j)=>{p.hidden=j!==0});cur=0;show(Math.min(s.p,N-1),'pop')}else show(0);
  if($('cadeau')){const ouvreCadeau=()=>{const c=$('cadeau');c.hidden=false;document.body.classList.add('fixe');if(window.cadeau)window.cadeau(c,()=>{c.classList.add('parti');document.body.classList.remove('fixe');store.set('ouvert',1);setTimeout(()=>{c.hidden=true;c.classList.remove('parti')},900)})};
    if($('bRevoir'))$('bRevoir').onclick=()=>ferme(()=>{show(0);ouvreCadeau()});
    if(!store.get('ouvert',0)&&!(s&&s.p>0)&&k<3&&!/sans-cadeau/.test(location.search))ouvreCadeau();else $('cadeau').hidden=true}
})();

}
