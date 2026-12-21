{
/* ---------- illustrations ---------- */
const G=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const houses=(y,n,s,seed)=>{let o='';for(let i=0;i<n;i++){const x=(i*97+seed*31)%560+10,h=26+((i*37+seed)%5)*8,w=34+((i*13)%4)*8,yy=y-((i*53+seed)%6)*14;
o+=`<g><rect x="${x}" y="${yy-h}" width="${w}" height="${h}" fill="#f7f4ee"/><rect x="${x+w*.62}" y="${yy-h}" width="${w*.38}" height="${h}" fill="#d9d3c8"/><rect x="${x+6}" y="${yy-h+8}" width="7" height="9" fill="${i%3?'#2f5f86':'#f5c36b'}"/><rect x="${x-2}" y="${yy-h-3}" width="${w+4}" height="4" fill="#e9e3d8"/></g>`;}return o};
const A={
cover:`<svg viewBox="0 0 800 520" role="img" aria-label="Le port d'Hydra au crépuscule"><defs>${G('sk','#24445f','#e9a77c')}${G('se','#2a5d84','#10304a')}</defs>
<rect width="800" height="520" fill="url(#sk)"/><circle cx="640" cy="110" r="34" fill="#fbe9c7"/><circle cx="652" cy="102" r="30" fill="#dfa883" opacity=".35"/>
<path d="M0 300 C140 230 260 210 400 238 C540 266 650 220 800 240 V380 H0Z" fill="#8c7a6a" opacity=".55"/>
<path d="M0 330 C120 270 240 250 380 270 C520 290 650 262 800 280 V390 H0Z" fill="#b8a48c"/>
<g transform="translate(60,0)">${houses(372,16,0,3)}</g><g transform="translate(20,18)">${houses(372,12,0,7)}</g>
<rect y="384" width="800" height="136" fill="url(#se)"/><path d="M0 384 H800" stroke="#f3c9a3" stroke-width="2" opacity=".6"/>
<g fill="#f3c9a3" opacity=".5"><rect x="600" y="400" width="70" height="3"/><rect x="620" y="414" width="40" height="3"/><rect x="608" y="428" width="55" height="2"/></g>
<g transform="translate(250,420)"><path d="M0 0 H120 L104 22 H14Z" fill="#f7f4ee"/><path d="M0 0 H120 L104 22 H62Z" fill="#d9d3c8"/><rect x="56" y="-70" width="4" height="70" fill="#3b2f22"/><path d="M60 -66 L100 -6 H60Z" fill="#f7f4ee"/></g>
<g transform="translate(470,372)"><rect x="-6" y="0" width="140" height="12" fill="#6e5e4b"/></g></svg>`,
neige:`<svg viewBox="0 0 600 220" role="img" aria-label="Une maison de Westmount sous la neige"><defs>${G('a1','#20344a','#5b7ea3')}</defs><rect width="600" height="220" fill="url(#a1)"/>
<path d="M0 170 C150 150 450 150 600 165 V220 H0Z" fill="#eef1f5"/><g transform="translate(220,70)"><rect width="170" height="100" fill="#8a4b37"/><rect x="110" width="60" height="100" fill="#6f3a2a"/><path d="M-10 0 L85 -50 L180 0Z" fill="#3a2a24"/><path d="M-10 0 L85 -50 L85 0Z" fill="#4a362e"/><path d="M-12 0 L85 -52 L182 0" fill="none" stroke="#eef1f5" stroke-width="6"/>
${[20,70,120].map(x=>`<rect x="${x}" y="25" width="26" height="30" fill="#f5c36b"/>`).join('')}<rect x="70" y="65" width="28" height="35" fill="#2b1d17"/></g>
<g fill="#2b3a2c"><path d="M90 175 L120 80 L150 175Z"/><path d="M450 172 L472 100 L494 172Z"/></g><g fill="#fff">${Array.from({length:40},(_,i)=>`<circle cx="${(i*73)%600}" cy="${(i*41)%160}" r="${1+i%3}"/>`).join('')}</g></svg>`,
noeud:`<svg viewBox="0 0 600 220" role="img" aria-label="Un nœud papillon dans la neige"><rect width="600" height="220" fill="#e9eef3"/><path d="M0 150 C200 130 400 135 600 150 V220 H0Z" fill="#f8fafc"/>
<g transform="translate(300,120)"><path d="M0 0 L-70 -32 Q-84 0 -70 32Z" fill="#1c1d1f"/><path d="M0 0 L70 -32 Q84 0 70 32Z" fill="#1c1d1f"/><path d="M0 0 L-70 -32 L-60 0Z" fill="#2f3237"/><path d="M0 0 L70 -32 L60 0Z" fill="#2f3237"/><rect x="-12" y="-15" width="24" height="30" rx="5" fill="#33363b"/><rect x="18" y="-6" width="36" height="9" fill="#fff" transform="rotate(-8)"/></g>
<ellipse cx="300" cy="160" rx="110" ry="10" fill="#c9d3dd"/><g fill="#b8c4cf">${Array.from({length:30},(_,i)=>`<circle cx="${(i*89)%600}" cy="${(i*53)%120}" r="${1+i%2}"/>`).join('')}</g></svg>`,
guitare:`<svg viewBox="0 0 600 220" role="img" aria-label="Une guitare classique"><rect width="600" height="220" fill="#2b2420"/><circle cx="160" cy="40" r="160" fill="#3a302a"/>
<g transform="translate(300,112) rotate(-18)"><ellipse cx="-90" cy="0" rx="62" ry="52" fill="#c98a4b"/><ellipse cx="-20" cy="0" rx="48" ry="40" fill="#c98a4b"/><ellipse cx="-90" cy="10" rx="62" ry="40" fill="#b07338"/><circle cx="-45" cy="0" r="16" fill="#2b1d17"/><rect x="10" y="-8" width="190" height="16" fill="#5a3a22"/><rect x="200" y="-13" width="44" height="26" rx="4" fill="#3b2618"/>
${[-5,-2,1,4].map(y=>`<line x1="-120" y1="${y}" x2="240" y2="${y}" stroke="#f0e2c8" stroke-width="1"/>`).join('')}<rect x="-128" y="-14" width="10" height="28" fill="#3b2618"/></g></svg>`,
plume:`<svg viewBox="0 0 600 220" role="img" aria-label="Un livre ouvert et une plume"><rect width="600" height="220" fill="#1f5f8b"/><g transform="translate(300,130)"><path d="M0 0 Q-100 -40 -200 -10 V60 Q-100 30 0 70Z" fill="#f7f4ee"/><path d="M0 0 Q100 -40 200 -10 V60 Q100 30 0 70Z" fill="#e9e3d8"/>
${[0,12,24,36].map(y=>`<path d="M-170 ${y} Q-100 ${y-22} -30 ${y+6}" stroke="#b8b0a2" fill="none"/>`).join('')}<path d="M40 -40 Q120 -130 210 -150 Q150 -80 60 -20Z" fill="#fff"/><path d="M40 -40 L130 -110" stroke="#9fb7c9" stroke-width="2"/></g></svg>`,
hydra:`<svg viewBox="0 0 600 220" role="img" aria-label="Les maisons blanches d'Hydra au-dessus de la mer"><defs>${G('h1','#7fb6dc','#e8f1f7')}</defs><rect width="600" height="220" fill="url(#h1)"/><circle cx="500" cy="50" r="24" fill="#fff4d6"/>
<path d="M0 150 C120 70 300 60 600 120 V170 H0Z" fill="#c9b79e"/>${houses(160,12,0,11)}<rect y="162" width="600" height="58" fill="#1f5f8b"/><path d="M0 162H600" stroke="#bfe0f5" stroke-width="2"/></svg>`,
fleuve:`<svg viewBox="0 0 600 220" role="img" aria-label="Le fleuve et un bol d'oranges"><defs>${G('f1','#e7c6a0','#9db6c9')}</defs><rect width="600" height="220" fill="url(#f1)"/><rect y="120" width="600" height="100" fill="#5c7f99"/><path d="M0 120 H600" stroke="#d9e6ee" stroke-width="2"/>
<g transform="translate(150,160)"><path d="M-70 0 H70 Q60 40 0 44 Q-60 40 -70 0Z" fill="#f7f4ee"/>${[[-30,-12],[0,-20],[30,-12],[-14,-2],[16,-2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#ee8a2a"/><circle cx="${x-5}" cy="${y-6}" r="4" fill="#f9b25e"/>`).join('')}</g>
<g transform="translate(430,150)"><rect x="-26" y="-20" width="52" height="50" rx="6" fill="#f7f4ee"/><path d="M26 -8 Q48 -8 48 6 Q48 20 26 20" fill="none" stroke="#f7f4ee" stroke-width="7"/><path d="M-10 -30 Q-2 -44 -10 -58 M8 -30 Q16 -44 8 -58" stroke="#fff" fill="none" stroke-width="3" opacity=".7"/></g></svg>`,
micro:`<svg viewBox="0 0 600 220" role="img" aria-label="Un micro sous un projecteur"><rect width="600" height="220" fill="#111418"/><path d="M300 0 L170 220 H430Z" fill="#f5e2b8" opacity=".18"/><ellipse cx="300" cy="206" rx="140" ry="12" fill="#f5e2b8" opacity=".25"/>
<rect x="296" y="80" width="8" height="126" fill="#8a8f96"/><rect x="272" y="200" width="56" height="8" rx="3" fill="#8a8f96"/><rect x="286" y="40" width="28" height="48" rx="14" fill="#2b2f35"/><rect x="292" y="44" width="8" height="40" rx="4" fill="#55606b"/></svg>`,
chandelier:`<svg viewBox="0 0 600 220" role="img" aria-label="Une fenêtre d'église et une lumière"><rect width="600" height="220" fill="#1d2a3a"/><g transform="translate(300,20)"><path d="M-70 200 V60 Q-70 0 0 0 Q70 0 70 60 V200Z" fill="#f5c36b"/><path d="M-70 200 V60 Q-70 0 0 0 V200Z" fill="#f9d78f"/><path d="M0 0 V200 M-70 90 H70 M-70 145 H70" stroke="#1d2a3a" stroke-width="6"/></g>
<path d="M230 220 L300 30 L370 220Z" fill="#f9d78f" opacity=".08"/></svg>`,
ville:`<svg viewBox="0 0 600 220" role="img" aria-label="Montréal et le mont Royal"><defs>${G('v1','#f0c9a8','#7aa2c4')}</defs><rect width="600" height="220" fill="url(#v1)"/><path d="M0 150 C140 70 300 70 420 130 C480 150 540 150 600 140 V220 H0Z" fill="#4f6b52"/><path d="M0 150 C140 90 300 90 420 140 V220 H0Z" fill="#3f5a43"/>
<g fill="#2e3a46">${[[40,60],[90,90],[140,70],[190,110],[250,80],[310,120],[370,90],[430,70],[490,100],[540,60]].map(([x,h],i)=>`<rect x="${x}" y="${220-h}" width="${36+i%3*6}" height="${h}"/>`).join('')}</g><g fill="#f5c36b">${Array.from({length:26},(_,i)=>`<rect x="${50+(i*41)%520}" y="${150+(i*17)%55}" width="5" height="6"/>`).join('')}</g>
<g transform="translate(330,58)" stroke="#f7f4ee" stroke-width="4"><path d="M0 0 V34 M-11 10 H11"/></g></svg>`,
montagne:`<svg viewBox="0 0 600 220" role="img" aria-label="Le monastère de Mount Baldy dans la montagne"><defs>${G('m1','#cfe0ea','#f6efe3')}</defs><rect width="600" height="220" fill="url(#m1)"/>
<path d="M0 160 L150 50 L260 130 L360 40 L470 120 L600 70 V220 H0Z" fill="#9fb0bb"/><path d="M360 40 L470 120 L380 120Z" fill="#8798a4"/><path d="M340 58 L360 40 L380 58 L370 62 L360 54 L350 62Z" fill="#fff"/>
<path d="M0 190 C150 160 450 160 600 185 V220 H0Z" fill="#59705b"/><g fill="#3f5444">${[60,95,480,520,555].map(x=>`<path d="M${x} 195 L${x+16} 140 L${x+32} 195Z"/>`).join('')}</g>
<circle cx="300" cy="96" r="36" fill="none" stroke="#1c1d1f" stroke-width="7" stroke-dasharray="200 30" stroke-linecap="round"/><g transform="translate(250,160)"><rect width="100" height="30" fill="#6e5e4b"/><path d="M-10 0 L50 -18 L110 0Z" fill="#3b2f22"/></g></svg>`,
disque:`<svg viewBox="0 0 600 220" role="img" aria-label="Un disque vinyle"><rect width="600" height="220" fill="#e3ecf0"/><circle cx="300" cy="110" r="96" fill="#16181b"/>${[80,64,50].map(r=>`<circle cx="300" cy="110" r="${r}" fill="none" stroke="#2b2f35"/>`).join('')}<circle cx="300" cy="110" r="32" fill="#1f5f8b"/><circle cx="300" cy="110" r="4" fill="#e3ecf0"/><path d="M240 50 A90 90 0 0 1 330 25" stroke="#4b525b" stroke-width="6" fill="none"/></svg>`,
lettre:`<svg viewBox="0 0 600 220" role="img" aria-label="Des papiers et une enveloppe"><rect width="600" height="220" fill="#2e3a46"/><g transform="translate(300,115) rotate(-6)"><rect x="-120" y="-70" width="240" height="140" fill="#f7f4ee"/><path d="M-120 -70 L0 10 L120 -70" fill="none" stroke="#c9c1b3" stroke-width="3"/></g><g transform="translate(160,120) rotate(12)"><rect x="-50" y="-60" width="100" height="120" fill="#e9e3d8"/>${[0,1,2,3,4].map(i=>`<rect x="-36" y="${-44+i*18}" width="72" height="4" fill="#b8b0a2"/>`).join('')}</g><circle cx="440" cy="80" r="26" fill="#c8371e" opacity=".85"/></svg>`,
scene:`<svg viewBox="0 0 600 220" role="img" aria-label="Une grande scène et une foule"><rect width="600" height="220" fill="#0f1420"/><path d="M120 0 L40 160 H220Z M480 0 L380 160 H560Z" fill="#f5e2b8" opacity=".14"/><rect x="60" y="130" width="480" height="20" fill="#2b2f35"/>
<g transform="translate(300,92)"><path d="M-14 0 H14 L18 40 H-18Z" fill="#16181b"/><circle cx="0" cy="-10" r="9" fill="#d9b89a"/><path d="M-16 -14 H16 M-10 -14 Q0 -28 10 -14Z" fill="#16181b" stroke="#16181b" stroke-width="4"/></g>
<g fill="#1c2230">${Array.from({length:30},(_,i)=>`<circle cx="${10+i*20}" cy="${186+(i%3)*6}" r="12"/>`).join('')}</g><g fill="#f5c36b">${[70,190,300,410,530].map(x=>`<circle cx="${x}" cy="178" r="2"/>`).join('')}</g></svg>`,
bougie:`<svg viewBox="0 0 600 220" role="img" aria-label="Une bougie allumée"><defs><radialGradient id="b1"><stop offset="0" stop-color="#f5c36b" stop-opacity=".55"/><stop offset="1" stop-color="#f5c36b" stop-opacity="0"/></radialGradient></defs><rect width="600" height="220" fill="#141a20"/><circle cx="300" cy="80" r="110" fill="url(#b1)"/>
<rect x="282" y="96" width="36" height="104" rx="4" fill="#f7f4ee"/><rect x="304" y="96" width="14" height="104" fill="#ddd6ca"/><path d="M300 52 Q314 74 300 92 Q286 74 300 52Z" fill="#f9d78f"/><path d="M300 66 Q306 78 300 90 Q294 78 300 66Z" fill="#fff"/></svg>`,
mural:`<svg viewBox="0 0 600 220" role="img" aria-label="Une grande murale sur un mur de briques"><rect width="600" height="220" fill="#b7d0e1"/><rect x="170" y="10" width="260" height="210" fill="#a0523a"/>${Array.from({length:14},(_,i)=>`<line x1="170" y1="${24+i*15}" x2="430" y2="${24+i*15}" stroke="#8a4532"/>`).join('')}
<g transform="translate(300,120)"><path d="M-80 -40 Q0 -70 80 -40 L60 -46 Q0 -100 -60 -46Z" fill="#1c1d1f"/><ellipse cx="0" cy="10" rx="52" ry="62" fill="#e7cdb5"/><path d="M-52 10 Q-52 80 0 80 Q52 80 52 10 Q40 50 0 52 Q-40 50 -52 10Z" fill="#cfb196"/><rect x="-60" y="-48" width="120" height="12" fill="#1c1d1f"/></g>
<rect x="0" y="190" width="600" height="30" fill="#4a5560"/></svg>`,
livres:`<svg viewBox="0 0 600 220" role="img" aria-label="Une pile de livres et une tasse"><rect width="600" height="220" fill="#e9dcc3"/><rect y="170" width="600" height="50" fill="#b89b6e"/>
<g transform="translate(150,0)"><rect x="0" y="140" width="220" height="30" rx="3" fill="#1f5f8b"/><rect x="14" y="112" width="200" height="28" rx="3" fill="#8c3b2e"/><rect x="6" y="86" width="190" height="26" rx="3" fill="#59705b"/><rect x="24" y="62" width="170" height="24" rx="3" fill="#3b2f22"/><g fill="#f7f4ee"><rect x="0" y="146" width="220" height="4"/><rect x="14" y="118" width="200" height="4"/><rect x="6" y="92" width="190" height="4"/><rect x="24" y="68" width="170" height="4"/></g></g>
<g transform="translate(430,120)"><rect width="44" height="50" rx="6" fill="#f7f4ee"/><path d="M44 12 q22 0 22 14 t-22 14" fill="none" stroke="#f7f4ee" stroke-width="6"/><path d="M12 -8 q6 -10 0 -20 M26 -8 q6 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g></svg>`,
palmes:`<svg viewBox="0 0 600 220" role="img" aria-label="Le bord de mer à La Havane au coucher du soleil"><defs>${G('h1','#f6c08a','#e8836a')}</defs><rect width="600" height="220" fill="url(#h1)"/><circle cx="470" cy="118" r="46" fill="#fbe3c0"/><rect y="150" width="600" height="70" fill="#2a5d84"/><path d="M0 150 H600 V164 H0Z" fill="#d9c9a8"/>
<g fill="#2b2f35"><rect x="96" y="60" width="8" height="92" transform="rotate(6 100 150)"/><path d="M92 62 q-40 -20 -70 6 q36 -10 70 -6Z M92 62 q40 -26 76 -4 q-40 -6 -76 4Z M92 62 q-10 -40 -46 -48 q30 14 46 48Z M92 62 q14 -40 50 -44 q-32 12 -50 44Z"/><rect x="236" y="84" width="7" height="68" transform="rotate(-5 240 150)"/><path d="M246 86 q-34 -16 -58 6 q30 -8 58 -6Z M246 86 q34 -22 62 -2 q-34 -6 -62 2Z M246 86 q-6 -34 -36 -40 q24 12 36 40Z M246 86 q12 -32 42 -36 q-26 10 -42 36Z"/></g>
<g fill="#f7f4ee" opacity=".9">${[330,376,540].map((x,i)=>`<rect x="${x}" y="${118-i%2*12}" width="36" height="${32+i%2*12}"/>`).join('')}</g></svg>`,
machine:`<svg viewBox="0 0 600 220" role="img" aria-label="Une machine à écrire verte"><rect width="600" height="220" fill="#e9dcc3"/><rect y="176" width="600" height="44" fill="#b89b6e"/>
<g transform="translate(190,28)"><rect x="50" y="0" width="120" height="70" fill="#fdfcfa"/><g stroke="#b8b0a2" stroke-width="3">${[14,28,42].map(y=>`<path d="M64 ${y} H156"/>`).join('')}</g><rect x="20" y="60" width="180" height="22" rx="6" fill="#2b2f35"/><path d="M0 138 L24 82 H196 L220 138Z" fill="#6f8f6a"/><path d="M0 138 H220 V150 H0Z" fill="#4f6a4c"/>
<g fill="#fdfcfa">${[0,1,2].map(r=>[0,1,2,3,4,5,6,7].map(c=>`<circle cx="${40+c*20+r*6}" cy="${96+r*13}" r="5"/>`).join('')).join('')}</g></g></svg>`,
cabane:`<svg viewBox="0 0 600 220" role="img" aria-label="Une cabane dans les collines du Tennessee, la nuit"><defs>${G('t1','#1d2b44','#55608a')}</defs><rect width="600" height="220" fill="url(#t1)"/><g fill="#fbe9c7">${[[60,40],[190,70],[250,30],[330,60],[420,34],[520,58],[560,24],[480,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><circle cx="110" cy="52" r="20" fill="#fbe9c7"/>
<path d="M0 170 C120 120 260 130 380 150 C470 165 540 150 600 140 V220 H0Z" fill="#2f4a3a"/><path d="M0 196 C200 170 400 180 600 190 V220 H0Z" fill="#24382c"/>
<g transform="translate(330,118)"><rect x="84" y="-40" width="12" height="30" fill="#3b2f22"/><rect width="110" height="56" fill="#6e5e4b"/><path d="M-12 0 L55 -34 L122 0Z" fill="#3b2f22"/><rect x="46" y="22" width="20" height="34" fill="#3b2f22"/><rect x="14" y="16" width="20" height="18" fill="#f5c36b"/><rect x="78" y="16" width="20" height="18" fill="#f5c36b"/></g>
<g stroke="#6e5e4b" stroke-width="3">${[200,236,272].map(x=>`<path d="M${x} 152 V182"/>`).join('')}<path d="M190 162 H284 M190 174 H284"/></g></svg>`,
desert:`<svg viewBox="0 0 600 220" role="img" aria-label="Le désert, la nuit, et les phares d'un camion"><defs>${G('d1','#2a2f55','#c98a5e')}</defs><rect width="600" height="220" fill="url(#d1)"/><g fill="#fbe9c7">${[[80,30],[180,54],[300,26],[410,48],[520,30],[560,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>
<path d="M0 150 C120 110 220 120 320 150 C420 180 520 130 600 140 V220 H0Z" fill="#b97a4e"/><path d="M0 184 C160 154 300 174 420 192 C500 202 560 188 600 182 V220 H0Z" fill="#8f5a38"/>
<path d="M214 160 L420 120 L420 196 L214 172Z" fill="#fbe9c7" opacity=".28"/><g transform="translate(150,150)"><rect x="0" y="-6" width="64" height="26" rx="4" fill="#2b2f35"/><rect x="40" y="-20" width="24" height="16" rx="3" fill="#2b2f35"/><circle cx="14" cy="22" r="8" fill="#1c1d1f"/><circle cx="50" cy="22" r="8" fill="#1c1d1f"/><circle cx="64" cy="6" r="4" fill="#fbe9c7"/></g>
<g fill="#2b2f35">${[330,356,384].map((x,i)=>`<ellipse cx="${x}" cy="${178-i*2}" rx="9" ry="12"/><circle cx="${x}" cy="${160-i*2}" r="6"/>`).join('')}</g></svg>`,
route:`<svg viewBox="0 0 600 220" role="img" aria-label="Une route, la nuit, vers une petite ville"><defs>${G('r1','#0e2233','#3f5878')}</defs><rect width="600" height="220" fill="url(#r1)"/><circle cx="500" cy="50" r="22" fill="#fbe9c7"/>
<path d="M0 150 H600 V220 H0Z" fill="#1b2a22"/><path d="M230 220 L292 150 H308 L370 220Z" fill="#2b2f35"/><g fill="#f5c36b">${[160,180,202].map(y=>`<rect x="298" y="${y}" width="4" height="${(y-140)/3}"/>`).join('')}</g>
<g fill="#16202b">${[[40,112,50,38],[100,100,36,50],[146,118,44,32],[420,108,40,42],[470,96,30,54],[510,116,54,34]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g><g fill="#f5c36b">${[[50,122],[112,112],[160,128],[430,120],[478,108],[524,126],[548,126]].map(([x,y])=>`<rect x="${x}" y="${y}" width="6" height="8"/>`).join('')}</g></svg>`,
chapeau:`<svg viewBox="0 0 600 220" role="img" aria-label="Un chapeau de feutre posé sur une table"><rect width="600" height="220" fill="#e9dcc3"/><rect x="390" y="20" width="160" height="120" fill="#cfe0ea"/><path d="M470 20 V140 M390 80 H550" stroke="#f7f4ee" stroke-width="6"/><rect x="384" y="14" width="172" height="132" fill="none" stroke="#f7f4ee" stroke-width="8"/><rect y="160" width="600" height="60" fill="#6e5e4b"/><rect y="160" width="600" height="8" fill="#8a7860"/>
<g transform="translate(220,160)"><ellipse cx="0" cy="0" rx="120" ry="16" fill="#2b2f35"/><path d="M-66 -2 C-70 -60 -40 -84 0 -80 C40 -84 70 -60 66 -2Z" fill="#33383f"/><path d="M-67 -18 C-30 -6 30 -6 67 -18 L66 -2 C30 8 -30 8 -66 -2Z" fill="#1c1d1f"/><path d="M-20 -80 Q0 -66 20 -80" stroke="#1c1d1f" stroke-width="3" fill="none"/></g></svg>`,
fin:`<svg viewBox="0 0 600 220" role="img" aria-label="Un oiseau sur un fil au coucher du soleil"><defs>${G('e1','#f3b98a','#5b7ea3')}</defs><rect width="600" height="220" fill="url(#e1)"/><circle cx="300" cy="170" r="60" fill="#fbe3c0"/><path d="M0 110 Q300 140 600 100" stroke="#2b2f35" stroke-width="2" fill="none"/>
<g transform="translate(330,118)"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#2b2f35"/><circle cx="13" cy="-8" r="7" fill="#2b2f35"/><path d="M19 -8 L26 -6 L19 -5Z" fill="#2b2f35"/><path d="M-14 0 L-28 6 L-12 6Z" fill="#2b2f35"/></g></svg>`
};
for(const d of document.querySelectorAll('.art[data-a]'))d.innerHTML=A[d.dataset.a]||'';

/* ---------- données ---------- */
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const play='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));



const enc=[
["Adam Cohen","Fils de Leonard et de Suzanne Elrod, né en 1972. Auteur-compositeur, il a réalisé les deux derniers albums de son père."],
["Anjani Thomas","Chanteuse de jazz, compagne de Leonard dans les années 2000. Ils ont fait ensemble Dear Heather et l’album Blue Alert."],
["Armand Vaillancourt","Sculpteur québécois, compagnon de Suzanne Verdal, l’inspiratrice de « Suzanne »."],
["Beautiful Losers","Deuxième roman de Leonard (1966), écrit sur Hydra. Scandaleux à sa sortie, il est aujourd’hui un classique canadien."],
["Buckskin Boys","Le trio country que Leonard a fondé à McGill. Il y portait la veste en daim de son père."],
["Chelsea Hotel","Hôtel mythique de New York où Leonard a vécu en 1967-1968 et croisé Janis Joplin."],
["Columbia","Sa maison de disques toute sa vie. Elle a pourtant refusé de sortir Various Positions aux États-Unis en 1984."],
["Dominique Issermann","Photographe française, compagne de Leonard dans les années 1980. Elle a réalisé ses premiers vidéoclips."],
["Edmonton","Ville où il a écrit « Sisters of Mercy » une nuit de tempête, en 1966."],
["Esther Cohen","Sa grande sœur, née en 1929."],
["Hydra","Île grecque où Leonard achète une maison en 1960. Il y vit avec Marianne et y écrit ses romans. Sa maison appartient toujours à ses enfants."],
["Irving Layton","Grand poète montréalais, professeur à McGill, mentor et ami de Leonard pour la vie."],
["Janis Joplin","Chanteuse américaine. Brève liaison avec Leonard au Chelsea Hotel en 1968, racontée dans « Chelsea Hotel #2 »."],
["Jeff Buckley","Chanteur américain dont la version d’« Hallelujah » (1994) est devenue la plus célèbre."],
["Jennifer Warnes","Choriste puis amie fidèle. Son album Famous Blue Raincoat (1987) a relancé la carrière de Leonard."],
["Jikan","Son nom de moine zen, reçu en 1996 : « le silence ordinaire »."],
["John Cale","Musicien gallois, le premier à reprendre « Hallelujah » (1991). C’est sa version qu’on entend dans Shrek."],
["John Hammond","Le découvreur de talents de Columbia qui a fait signer Leonard en 1967."],
["John Lissauer","Pianiste et arrangeur, réalisateur de New Skin for the Old Ceremony et de Various Positions."],
["Joni Mitchell","Chanteuse canadienne avec qui Leonard a eu une relation à la fin des années 1960."],
["Judy Collins","Chanteuse américaine qui a lancé la carrière de Leonard en enregistrant « Suzanne » en 1966."],
["Kelley Lynch","Sa gérante pendant environ 17 ans. Elle a détourné plus de 5 millions de dollars de ses comptes."],
["Kyozan Joshu Sasaki","Maître zen japonais, guide spirituel de Leonard pendant plus de quarante ans. Mort en 2014 à 107 ans."],
["Lorca Cohen","Fille de Leonard, née en 1974. Photographe, c’est elle qui a découvert la fraude de sa gérante."],
["Federico García Lorca","Poète espagnol qui a donné à Leonard l’envie d’écrire. Sa fille porte son nom."],
["Louis Dudek","Poète et professeur à McGill, éditeur du premier livre de Leonard."],
["Lyon Cohen","Grand-père paternel, premier président du Congrès juif canadien."],
["Marianne Ihlen","Norvégienne, son grand amour d’Hydra. Muse de « So Long, Marianne ». Morte le 28 juillet 2016."],
["Masha Cohen","Sa mère, née en Lituanie, fille de rabbin. Elle chantait toute la journée. Morte en 1978."],
["McGill","Université de Montréal où Leonard a étudié de 1951 à 1955."],
["Mount Baldy","Centre zen dans les montagnes de Californie où Leonard a vécu en moine de 1994 à 1999."],
["Nathan Cohen","Son père, commerçant en vêtements. Mort en janvier 1944, quand Leonard avait neuf ans."],
["Parc du Portugal","Petit parc du Plateau-Mont-Royal, en face de la maison montréalaise de Leonard."],
["Phil Spector","Producteur célèbre et imprévisible du disque Death of a Ladies’ Man (1977)."],
["Rebecca De Mornay","Actrice américaine, compagne de Leonard au début des années 1990 et coréalisatrice de The Future."],
["Shaar Hashomayim","Synagogue de Westmount fréquentée par sa famille depuis des générations. Leonard repose dans son cimetière, sur le mont Royal."],
["Sharon Robinson","Choriste, puis coautrice de plusieurs chansons et réalisatrice de Ten New Songs."],
["Suzanne Elrod","Artiste, compagne de Leonard dans les années 1970 et mère de ses deux enfants."],
["Suzanne Verdal","Danseuse montréalaise, l’inspiratrice de « Suzanne ». Leur amitié est restée platonique."],
["Westmount","Ville anglophone sur le flanc du mont Royal où Leonard est né et a grandi."],
["Graeme Allwright","Chanteur né en Nouvelle-Zélande et installé en France, ami de Leonard. Il a adapté treize de ses chansons en français, dont « Suzanne » et « L’étranger »."],
["Michel Garneau","Poète québécois. Il a traduit en français Stranger Music et Book of Longing."],
["Mort Rosengarten","Sculpteur, son meilleur ami depuis le camp de vacances de 1944. Son atelier voisinait la maison montréalaise de Leonard."],
["Lazarus Cohen","Son arrière-grand-père, arrivé au Canada vers 1869. Il a présidé la synagogue Shaar Hashomayim."],
["Solomon Klonitsky-Kline","Son grand-père maternel, rabbin et grammairien venu de Lituanie. Il a vécu un an chez les Cohen et lisait Isaïe avec Leonard."],
["Parc Murray Hill","Le parc de Westmount derrière la maison de son enfance. C’est là qu’un jeune Espagnol lui a appris ses premiers accords."],
["Jack McClelland","Son éditeur à Toronto et son ami. Leonard lui a dédié l’album Dear Heather."],
["Bob Johnston","Réalisateur de ses deux albums de Nashville, et de disques de Bob Dylan et de Johnny Cash."],
["Marty Machat","Son avocat et gérant de 1969 à 1988."],
["Robert Kory","Son gérant des dernières années, celui qui a organisé la grande tournée."],
["Roscoe Beck","Bassiste texan, directeur musical de ses grandes tournées."],
["Patrick Leonard","Compositeur et réalisateur de ses trois derniers albums parus de son vivant."],
["Javier Mas","Musicien espagnol de ses dernières tournées. Il joue du laúd et de la bandurria."],
["Nico","Chanteuse allemande du Velvet Underground. Leonard en était épris en 1967 ; il a écrit pour elle « Take This Longing »."],
["Île de Wight","Festival anglais où, en août 1970, il a calmé en pleine nuit une foule de plus d’un demi-million de personnes."],
["Fredericton","Ville du Nouveau-Brunswick où a commencé, le 11 mai 2008, sa grande tournée du retour."],
["Place des Arts","Salle de Montréal où il a chanté trois soirs en juin 2008, pendant le Festival de jazz."],
["Notre-Dame-de-Bon-Secours","La chapelle des marins du Vieux-Montréal, celle de « Suzanne »."],
["Kateri Tekakwitha","Jeune Mohawk du XVIIe siècle, figure centrale de son roman Beautiful Losers. L’Église l’a proclamée sainte en 2012."],
["Pierre Elliott Trudeau","Ancien premier ministre du Canada et ami de Leonard, qui a été porteur honoraire à ses funérailles en 2000."],
["Ramesh Balsekar","Sage indien de Mumbai que Leonard est allé écouter en 1999, après le monastère."],
["Hineni","Mot hébreu qui veut dire « Me voici ». Leonard le chante dans « You Want It Darker »."],
["Kaddish","La prière juive des endeuillés. Ses premiers mots ouvrent le refrain de « You Want It Darker »."],
["Cassius Cohen","Son petit-fils, fils d’Adam. À 19 ans, il jouait de la basse dans le concert hommage de 2026."],
["Axel Jensen","Écrivain norvégien, premier mari de Marianne Ihlen."],
["George Johnston et Charmian Clift","Couple d’écrivains australiens qui a accueilli Leonard à Hydra en 1960."],
["Glastonbury","Festival anglais où il a chanté « Hallelujah » au coucher du soleil, le 29 juin 2008."],
["Walter Yetnikoff","Le patron de Columbia qui a refusé l’album Various Positions en 1984."],
["k.d. lang","Chanteuse canadienne. Sa version d’« Hallelujah » a ouvert les Jeux olympiques de Vancouver en 2010."],
["Rufus Wainwright","Chanteur montréalais, père de Viva, la petite-fille de Leonard. Il chante « Hallelujah » sur le disque du film Shrek."],
["Prince des Asturies (prix)","Grand prix espagnol de littérature, reçu à Oviedo en 2011. Son discours de remerciement est resté célèbre."],
["Denise-Pelletier (prix)","La plus haute distinction du Québec pour les arts de la scène, reçue en 2012."],
["Ordre national du Québec","Leonard en a été fait grand officier, le plus haut grade, en 2008."],
["Unified Heart Touring Band","Le nom de son groupe de scène pendant les tournées de 2008 à 2013."],
["Everybody Knows Leonard Cohen","Le concert hommage créé par son fils Adam en novembre 2026, à Québec, Montréal et Toronto, pour les dix ans de sa mort."]];
const encEl=document.getElementById('enc');
const drawEnc=f=>{const n=f.trim().toLowerCase();let last='',o='';for(const [k,v] of enc){if(n&&!(k+' '+v).toLowerCase().includes(n))continue;const L=k[0].toUpperCase();if(L!==last){o+=`<div class="L">${L}</div>`;last=L}o+=`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`}encEl.innerHTML=o||'<dd>Aucun résultat.</dd>'};
enc.sort((a,b)=>a[0].localeCompare(b[0],'fr'));drawEnc('');
document.getElementById('q').addEventListener('input',e=>drawEnc(e.target.value));


const vids=[
["Hallelujah, en concert à Londres (2008)","Sa plus belle version, chantée à 73 ans.","Leonard Cohen Hallelujah Live in London 2008"],
["Hallelujah au festival de Glastonbury (2008)","Au coucher du soleil, devant une foule immense.","Leonard Cohen Hallelujah Glastonbury 2008"],
["Suzanne à l’île de Wight (1970)","Le célèbre concert du milieu de la nuit.","Leonard Cohen Suzanne Isle of Wight 1970"],
["Ladies and Gentlemen… Mr. Leonard Cohen (1965)","Le documentaire de l’ONF sur le jeune poète montréalais.","Ladies and Gentlemen Mr Leonard Cohen 1965 NFB"],
["Cohen raconte l’histoire de Sisters of Mercy","Une animation sur sa voix, tirée d’une entrevue de 1974.","Blank on Blank Leonard Cohen Sisters of Mercy"],
["So Long, Marianne en concert","La chanson d’adieu à son amour d’Hydra.","Leonard Cohen So Long Marianne Live in Dublin"],
["Dance Me to the End of Love","Le vidéoclip de 1984 et les versions en concert.","Leonard Cohen Dance Me to the End of Love"],
["Marianne & Leonard: Words of Love (2019)","La bande-annonce du documentaire sur leur histoire d’amour.","Marianne and Leonard Words of Love trailer"],
["Hallelujah: Leonard Cohen, A Journey, A Song","La bande-annonce du documentaire sur la chanson.","Hallelujah Leonard Cohen A Journey A Song trailer"],
["Jeff Buckley chante Hallelujah","La version qui a rendu la chanson célèbre.","Jeff Buckley Hallelujah"],
["You Want It Darker (2016)","Sa dernière grande chanson.","Leonard Cohen You Want It Darker"],
["Concert hommage Tower of Song, Montréal (2017)","Au Centre Bell, un an après sa mort.","Tower of Song memorial tribute Leonard Cohen Montreal 2017"],
["Son discours d’Oviedo (2011)","Il y raconte l’histoire de sa guitare et du jeune Espagnol de Montréal.","Leonard Cohen Prince of Asturias speech 2011"],
["k.d. lang chante Hallelujah (2010)","À l’ouverture des Jeux olympiques de Vancouver.","k.d. lang Hallelujah Vancouver 2010 opening ceremony"],
["A Thousand Kisses Deep, récité à Londres","Un poème dit sur scène, sans chanter.","Leonard Cohen A Thousand Kisses Deep recitation Live in London"],
["Bird on a Wire, le film de la tournée de 1972","Leonard à 37 ans, sur les routes d’Europe.","Leonard Cohen Bird on a Wire Tony Palmer 1972"],
["Leonard Cohen en entrevue, en français","Pour l’entendre parler notre langue.","Leonard Cohen entrevue en français Radio-Canada"],
["Graeme Allwright chante Suzanne","La version française que bien des gens ont connue en premier.","Graeme Allwright Suzanne"],
["So Long, Marianne, la série (2024)","La bande-annonce de la série sur les années d’Hydra.","So Long Marianne série bande-annonce"]];
document.getElementById('vids').innerHTML=vids.map(([t,d,q])=>`<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="watch" target="_blank" rel="noopener" href="${yt(q)}">${play}Regarder</a></div>`).join('');


const src=[["Wikipédia – Leonard Cohen","https://en.wikipedia.org/wiki/Leonard_Cohen"],["L’Encyclopédie canadienne","https://thecanadianencyclopedia.ca/en/article/leonard-cohen-emc"],["Ira Nadel, Various Positions (chapitre 1)","https://erenow.org/biographies/various-positions-a-life-of-leonard-cohen/2.php"],["Rolling Stone – The Poet of Brokenness","https://www.rollingstone.com/music/features/leonard-cohen-life-and-legacy-of-the-poet-of-brokenness-w452790"],["Exclaim! – chronologie","https://exclaim.ca/music/article/leonard_cohen-beautiful_loser"],["The Globe and Mail – extrait de Sylvie Simmons","https://www.theglobeandmail.com/amp/arts/books-and-media/leonard-cohen-excerpt-raised-in-a-house-of-suits/article4682055/"],["Billboard – la grande tournée","https://www.billboard.com/?p=7580545"],["Wikipédia – Hallelujah","https://en.wikipedia.org/wiki/Hallelujah_(Leonard_Cohen_song)"],["Université de l’Alberta – Sisters of Mercy","https://www.ualberta.ca/en/newtrail/people/the-power-of-his-song.html"],["Songfacts – Bird on the Wire","https://www.songfacts.com/facts/leonard-cohen/bird-on-the-wire"],["Far Out – Famous Blue Raincoat","https://faroutmagazine.co.uk/did-leonard-cohen-actually-have-a-famous-blue-raincoat/"],["CBC – 10 choses à savoir","https://www.cbc.ca/lite/story/1.4998585"],["Ira Nadel, Various Positions (postface de 2006)","https://erenow.org/biographies/various-positions-a-life-of-leonard-cohen/15.php"],["Wikipédia – prix et distinctions","https://en.wikipedia.org/wiki/List_of_awards_and_nominations_received_by_Leonard_Cohen"],["Wikipédia en français – Leonard Cohen","https://fr.wikipedia.org/wiki/Leonard_Cohen"],["The Leonard Cohen Files – Graeme Allwright","https://leonardcohenfiles.com/othco1.html"],["Postes Canada – timbres de 2019","https://www.canadapost-postescanada.ca/scp/fr/notre-entreprise/nouvelles-et-medias/nouvelles-de-la-societe/communiques/2019-09-20-leonard-cohen-stamps"],["Musée des beaux-arts de l’Ontario – exposition de 2022","https://ago.ca/agoinsider/everybody-knows"],["CBS News – les circonstances de sa mort","https://www.cbsnews.com/news/leonard-cohens-manager-gives-new-details-about-his-death"],["Noovo Info – l’hommage de 2026","https://www.noovo.info/nouvelles/art-et-culture/article/le-fils-et-le-petit-fils-de-leonard-cohen-sunissent-pour-lui-rendre-hommage/"]];
document.getElementById('src').innerHTML=src.map(([t,u])=>`<li><span class="y">·</span><a target="_blank" rel="noopener" href="${esc(u)}">${esc(t)}</a></li>`).join('');


/* boutons d'écoute dans les chapitres */
for(const e of document.querySelectorAll('.lis[data-q]'))e.innerHTML=`<a class="watch" target="_blank" rel="noopener" href="${yt(e.dataset.q)}">${play}${esc(e.textContent)}</a>`;


const loves=[
["Années 60","Marianne Ihlen","Son amour d’Hydra pendant les années 1960. « So Long, Marianne »."],
["1966","Suzanne Verdal","Une amitié rêveuse à Montréal, jamais un amour. « Suzanne »."],
["1968","Janis Joplin","Une brève rencontre au Chelsea Hotel. « Chelsea Hotel #2 »."],
["Années 60","Joni Mitchell","Une relation entre deux grands auteurs-compositeurs canadiens."],
["Années 70","Suzanne Elrod","La mère de ses enfants, Adam et Lorca. Séparés en 1979."],
["Années 80","Dominique Issermann","Photographe française. Il lui dédie I’m Your Man."],
["Années 90","Rebecca De Mornay","Actrice. Elle coréalise The Future, qui lui est dédié."],
["Années 2000","Anjani Thomas","Chanteuse de jazz, sa compagne et complice de Dear Heather."]];
document.getElementById('loves').innerHTML=loves.map(([y,n,t])=>`<li><span class="y">${y}</span><span><b>${esc(n)}</b> · ${esc(t)}</span></li>`).join('');

const places=[
["La synagogue Shaar Hashomayim","Avenue Kensington, Westmount","La synagogue de sa famille depuis des générations. Leonard y avait sa place dans la troisième rangée. Son chœur chante sur son dernier disque."],
["Westmount et la Westmount High School","Westmount","Le quartier de son enfance, au flanc du mont Royal, et l’école secondaire où il présidait le conseil étudiant."],
["L’Université McGill","Centre-ville","Là où il a étudié de 1951 à 1955 et rencontré ses maîtres en poésie, Irving Layton et Louis Dudek."],
["Le Main Deli Steak House","Boulevard Saint-Laurent","Le restaurant où l’adolescent venait, avec un cousin, observer la faune de la Main."],
["Sa maison face au parc du Portugal","Plateau-Mont-Royal","Sa maison montréalaise, près du boulevard Saint-Laurent. Après sa mort, ses admirateurs y ont déposé fleurs et bougies."],
["La murale de Kevin Ledo","Plateau-Mont-Royal","Un portrait de neuf étages peint en 2017, près de chez lui."],
["La murale de la rue Crescent","Centre-ville","Un Leonard au chapeau haut de vingt étages, visible de loin."],
["Le cimetière Shaar Hashomayim","Mont Royal","Là où il repose, dans le lot familial, près des siens."],
["Le Vieux-Montréal, près du fleuve","Vieux-Montréal","Le quartier de « Suzanne », où Suzanne Verdal lui servait du thé et des oranges."],
["La chapelle Notre-Dame-de-Bon-Secours","Vieux-Montréal","La chapelle des marins de « Suzanne », avec sa Vierge tournée vers le port."],
["La maison de son enfance et le parc Murray Hill","Avenue Belmont, Westmount","La maison de brique où il a grandi donne sur ce parc. C’est là qu’un jeune Espagnol lui a appris ses premiers accords de guitare."],
["La Place des Arts","Centre-ville","La salle où il a chanté trois soirs, en juin 2008, pour son grand retour sur scène."],
["Le Musée des beaux-arts","Rue Sherbrooke","De la verrière du musée, où ses timbres ont été dévoilés en 2019, on voit la grande murale de la rue Crescent."]];
const pimg={'La synagogue Shaar Hashomayim':'synagogue','Westmount et la Westmount High School':'westmount','Sa maison face au parc du Portugal':'parc-du-portugal','La chapelle Notre-Dame-de-Bon-Secours':'bon-secours','La Place des Arts':'place-des-arts','Le Musée des beaux-arts':'musee-beaux-arts','Le Main Deli Steak House':'la-main','L’Université McGill':'mcgill','Le cimetière Shaar Hashomayim':'cimetiere-entree'};
document.getElementById('places').innerHTML=places.map(([t,w,d])=>`<div class="card">${pimg[t]?`<img class="pim" src="leonard-cohen-images/${pimg[t]}.jpg" alt="" loading="lazy">`:''}<h3>${esc(t)}</h3><p class="meta">${esc(w)}</p><p>${esc(d)}</p></div>`).join('');

const enfr=[
["Suzanne","Graeme Allwright, 1968","La plus célèbre des adaptations. Bien des gens l’ont connue avant l’originale.","Graeme Allwright Suzanne"],
["L’étranger","Graeme Allwright, 1973","La version française de « The Stranger Song ».","Graeme Allwright L'étranger Leonard Cohen"],
["Les sœurs de la miséricorde","Graeme Allwright, 1973","« Sisters of Mercy », la chanson écrite une nuit de tempête à Edmonton.","Graeme Allwright Les soeurs de la miséricorde"],
["Danse-moi vers la fin de l’amour","Graeme Allwright","La valse de 1984, en français.","Graeme Allwright Danse-moi vers la fin de l'amour"],
["Suzanne","Françoise Hardy, 1968","La même adaptation, par une grande voix de la chanson française.","Françoise Hardy Suzanne"],
["Un Canadien errant","Leonard Cohen, 1979","La vieille complainte des patriotes, chantée en français par Leonard lui-même.","Leonard Cohen Un Canadien errant"],
["The Partisan","Leonard Cohen, 1969","Le chant de la Résistance française. Leonard en chante une partie en français.","Leonard Cohen The Partisan"]];
document.getElementById('enfr').innerHTML=enfr.map(([t,m,d,q])=>`<div class="card"><h3>${esc(t)}</h3><p class="meta">${esc(m)}</p><p>${esc(d)}</p><a class="watch" target="_blank" rel="noopener" href="${yt(q)}">${play}Écouter</a></div>`).join('');

const quotes=[
["Si je savais d’où viennent les bonnes chansons, j’y irais plus souvent.","Sur l’écriture"],
["Avant de pouvoir jeter un couplet, il faut que je l’écrive. Et un mauvais couplet prend autant de temps à écrire qu’un bon.","Sur ses chansons qui prennent des années"],
["Le fait que mes chansons prennent longtemps à écrire ne garantit en rien qu’elles soient bonnes.","Octobre 2016"],
["Tant qu’on peut ramper jusqu’à l’atelier, on devrait faire le travail.","Sur le travail, à plus de 70 ans"],
["Tout ce que j’écrivais avait des guitares derrière, même les romans.","The New York Times, 1969"],
["La dépression a souvent été la toile de fond de ma vie. Ce n’était pas le moteur de mon travail : c’était simplement la mer dans laquelle je nageais.","Rolling Stone"],
["Je ne cherche pas une nouvelle religion. Je suis très bien avec l’ancienne, le judaïsme.","Sur le zen et sa foi"],
["C’est un grand luxe de ne pas avoir à penser à ce qu’on va faire ensuite.","Sur la vie au monastère"],
["Cette tournée a réchauffé une partie de mon cœur qui s’était refroidie.","Sur la tournée de 2008 à 2013"],
["J’ai l’impression d’avoir devant moi une immense carrière posthume.","Bien avant sa mort"],
["J’ai l’intention de vivre éternellement.","Octobre 2016, trois semaines avant sa mort"],
["Il n’y a qu’au Canada qu’on peut être sacré chanteur de l’année avec une voix comme la mienne.","Aux prix Juno, 1993"],
["Je dois revenir à Montréal pour renouveler mes attaches névrotiques.","Sur sa ville"],
["Les gens croient que Leonard est sombre, mais en réalité son humour et son regard sur le monde sont extrêmement légers.","Judy Collins, son amie"]];
document.getElementById('quotes').innerHTML=quotes.map(([q,c])=>`<blockquote><p>« ${esc(q)} »</p><cite>${esc(c)}</cite></blockquote>`).join('');

const quiz=[
["Dans quel quartier de Montréal Leonard Cohen a-t-il grandi ?",["Outremont","Westmount","Verdun"],1,"Westmount, sur le flanc du mont Royal."],
["Qu’a-t-il enterré dans le jardin à la mort de son père ?",["Une lettre dans un nœud papillon","Sa première guitare","Une photo de famille"],0,"Un message glissé dans un nœud papillon, sous la neige."],
["Sur quelle île grecque a-t-il acheté une maison en 1960 ?",["Mykonos","Santorin","Hydra"],2,"Hydra, où il a vécu avec Marianne."],
["Quelle chanteuse a lancé sa carrière en enregistrant « Suzanne » ?",["Joni Mitchell","Judy Collins","Joan Baez"],1,"Judy Collins, en 1966."],
["Dans quelle ville a-t-il écrit « Sisters of Mercy » d’un seul trait ?",["Edmonton","Toronto","New York"],0,"À Edmonton, une nuit de tempête de neige."],
["Sur quel album est parue « Hallelujah » ?",["I’m Your Man","Various Positions","The Future"],1,"Various Positions, en 1984, que Columbia a refusé de sortir aux États-Unis."],
["Quel film d’animation a fait connaître « Hallelujah » aux enfants ?",["Le Roi lion","Shrek","Toy Story"],1,"Shrek, en 2001."],
["Quel était son nom de moine zen ?",["Jikan","Satori","Koan"],0,"Jikan, « le silence ordinaire »."],
["Dans quelle ville a commencé la grande tournée de 2008 ?",["Montréal","Fredericton","Halifax"],1,"Au Playhouse de Fredericton, une salle de 709 places."],
["Comment s’appelle son tout dernier album paru de son vivant ?",["Old Ideas","Popular Problems","You Want It Darker"],2,"You Want It Darker, sorti 17 jours avant sa mort."],
["Quel animal a accompagné son enfance ?",["Un chat nommé Mitaine","Un terrier écossais nommé Tinkie","Un perroquet"],1,"Tinkie, un terrier écossais qu’il adorait."],
["Combien a-t-il payé sa première guitare, en 1949 ?",["Douze dollars","Cent dollars","Rien, c’était un cadeau"],0,"Douze dollars, chez un prêteur sur gages."],
["Quel poète lui a donné l’envie d’écrire ?",["Arthur Rimbaud","Federico García Lorca","Émile Nelligan"],1,"Lorca. Il a même donné son prénom à sa fille."],
["Quelle vieille chanson d’ici a-t-il enregistrée en français, en 1979 ?",["Un Canadien errant","À la claire fontaine","Gens du pays"],0,"Un Canadien errant, sur l’album Recent Songs."],
["Quel chanteur a adapté ses chansons en français ?",["Graeme Allwright","Gilles Vigneault","Félix Leclerc"],0,"Graeme Allwright, qui en a adapté treize."],
["Dans quelle salle de Montréal a-t-il chanté trois soirs en juin 2008 ?",["Le Forum","La Place des Arts","Le Stade olympique"],1,"À la Place des Arts, pendant le Festival de jazz."],
["Que veut dire « Hineni », le mot hébreu de sa dernière grande chanson ?",["Merci","Me voici","Adieu"],1,"« Me voici » : la réponse d’Abraham quand Dieu l’appelle."],
["Quel prix a-t-il refusé en 1969 ?",["Le prix du Gouverneur général","Un prix Juno","Un Grammy"],0,"Le prix du Gouverneur général, par télégramme."],
["Qui a réalisé son dernier album ?",["Phil Spector","Son fils Adam","Bob Dylan"],1,"Son fils Adam, avec Patrick Leonard."],
["Où repose Leonard Cohen ?",["Sur l’île d’Hydra","À Los Angeles","À Montréal, sur le mont Royal"],2,"À Montréal, près de ses parents, au cimetière Shaar Hashomayim."]];
let got={};
function drawQuiz(){document.getElementById('quiz').innerHTML=quiz.map(([q,o],i)=>`<div class="q"><h3>${i+1}. ${esc(q)}</h3><div class="opts">${o.map((t,j)=>`<button data-i="${i}" data-j="${j}">${esc(t)}</button>`).join('')}</div><p class="fb" id="fb${i}"></p></div>`).join('');
  for(const b of document.querySelectorAll('#quiz button'))b.onclick=()=>{const i=+b.dataset.i,j=+b.dataset.j;if(i in got)return;const [,,a,why]=quiz[i];got[i]=j===a;
    const bs=document.querySelectorAll(`#quiz button[data-i="${i}"]`);bs[a].classList.add('ok');if(j!==a)b.classList.add('no');
    document.getElementById('fb'+i).textContent=(j===a?'Bravo ! ':'Pas tout à fait. ')+why;score()};
  score()}
function score(){const n=Object.keys(got).length,ok=Object.values(got).filter(Boolean).length;document.getElementById('score').textContent=n?`Votre pointage : ${ok} sur ${n}`+(n===quiz.length?(ok>=16?' — Bravo, vous connaissez Leonard par cœur !':' — Merci d’avoir joué !'):''):''}
document.getElementById('quizAgain').onclick=()=>{got={};drawQuiz()};
drawQuiz();

/* ---------- liseuse ---------- */
try{document.documentElement.lang='fr'}catch(e){}
const pages=[...document.querySelectorAll('.pg')],N=pages.length;
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem('lc_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('lc_'+k,JSON.stringify(v))}catch(e){}}};
const sizes=[18,20,22,25,28,32];
let cur=Math.min(Math.max(store.get('pg4',0),0),N-1),fi=store.get('fs',2),th=store.get('th',''),rate=store.get('rate',.92),auto=store.get('auto',true);
const savedY=store.get('y4',0);

function show(i){
  stopSay();
  cur=Math.min(Math.max(i,0),N-1);
  pages.forEach((p,k)=>p.hidden=k!==cur);
  $('num').textContent='Page '+(cur+1)+' sur '+N;
  $('prog').style.width=(100*(cur+1)/N)+'%';
  $('bPrev').disabled=cur===0;$('bNext').disabled=cur===N-1;
  $('hd').textContent=cur===0?'Leonard Cohen, une vie':pages[cur].dataset.t;
  window.scrollTo(0,0);if(cur>2)store.set('pg4',cur);
  $('zoom').hidden=true;if(cur===0)fitCover();
}
/* la couverture occupe tout l'écran, entre les deux barres */
function fitCover(){try{const c=document.querySelector('.cv2');if(!c||pages[0].hidden)return;const nav=document.querySelector('.nav'),st=document.documentElement.style,top=c.getBoundingClientRect().top+(window.scrollY||0);
  st.setProperty('--ch',Math.max(440,Math.floor(innerHeight-top-nav.offsetHeight))+'px');st.setProperty('--cm',Math.ceil(nav.offsetHeight-parseFloat(getComputedStyle(document.querySelector('main')).paddingBottom))+'px')}catch(e){}}
window.addEventListener('resize',fitCover);
/* toucher une photo pour l'agrandir, toucher de nouveau pour la refermer */
document.addEventListener('click',e=>{const z=$('zoom'),t=e.target;if(!z||!t||!t.closest)return;if(!z.hidden){z.hidden=true;return}const im=t.closest('figure.ph img,img.pim');if(!im)return;
  const f=im.closest('figure'),c=im.closest('.card'),zi=z.querySelector('img');zi.src=im.currentSrc||im.src;zi.alt=im.alt||'';z.querySelector('p').textContent=f?f.querySelector('figcaption').textContent:(c?c.querySelector('h3').textContent:'');z.hidden=false});
/* mémoire de l'endroit exact dans la page */
let yT=0;window.addEventListener('scroll',()=>{clearTimeout(yT);yT=setTimeout(()=>cur>2&&store.set('y4',[cur,Math.round(window.scrollY||0)]),350)},{passive:true});
function applyFs(){fi=Math.min(Math.max(fi,0),sizes.length-1);document.documentElement.style.setProperty('--fs',sizes[fi]+'px');store.set('fs',fi)}
function applyTh(){document.body.className=th;for(const b of document.querySelectorAll('#themes .btn'))b.setAttribute('aria-pressed',String(b.dataset.th===th));store.set('th',th)}

$('bNext').onclick=()=>show(cur+1);$('bPrev').onclick=()=>show(cur-1);
for(const b of document.querySelectorAll('[data-go]'))b.onclick=()=>show(+b.dataset.go);
$('fPlus').onclick=()=>{fi++;applyFs()};$('fMinus').onclick=()=>{fi--;applyFs()};
for(const b of document.querySelectorAll('#themes .btn'))b.onclick=()=>{th=b.dataset.th;applyTh()};

/* sommaire */
function buildToc(){let g='',o='',c0=cur;while(c0>0&&pages[c0].dataset.k)c0--;pages.forEach((p,k)=>{if(p.dataset.k)return;if(p.dataset.g!==g){g=p.dataset.g;o+=`<div class="grp">${esc(g)}</div>`}o+=`<button data-p="${k}" class="${k===c0?'on':''}"><span>${esc(p.dataset.t)}</span><small>p. ${k+1}</small></button>`});
const jump=t=>pages.findIndex(p=>p.dataset.t===t);$('tocList').innerHTML='<div class="tocbar"><button class="btn" data-p="0">Couverture</button><button class="btn" data-p="'+jump('Les chansons, de 1967 à 1974')+'">Les chansons</button><button class="btn" data-p="'+jump('Jeu-questionnaire')+'">Le jeu</button></div>'+o;for(const b of $('tocList').querySelectorAll('button'))b.onclick=()=>{close();show(+b.dataset.p)}}
const open=id=>{close();if(id==='pToc')buildToc();$(id).hidden=false;$(id).querySelector('[data-close]').focus()};
const close=()=>{let was=false;for(const p of document.querySelectorAll('.panel'))if(!p.hidden){p.hidden=true;was=true}return was};
$('bToc').onclick=()=>open('pToc');$('bOpt').onclick=()=>open('pOpt');
for(const b of document.querySelectorAll('[data-close]'))b.onclick=close;
window.appBack=()=>close();

/* gestes */
let sx=0,sy=0,st=0;
document.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now()},{passive:true});
document.addEventListener('touchend',e=>{if(!st||document.querySelector('.panel:not([hidden])')||!$('zoom').hidden)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;st=0;
  if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)show(cur+(dx<0?1:-1))},{passive:true});
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1);if(e.key==='Escape'){close();$('zoom').hidden=true}});

/* lecture à voix haute : Android natif si présent, sinon navigateur */
const nat=window.AndroidTTS,ss=window.speechSynthesis;
const canSay=!!(nat||(ss&&window.SpeechSynthesisUtterance));
let saying=false,tok=0,t0=0,wl=null,wlReq=false,voices=[],curU=null,wd=0,rdEl=null,noFr=false,toldFr=false,paceMs=0,paceCh=0,okLang='',noVoice=false;
const MSG_START='La lecture à voix haute n’a pas démarré. Vérifiez que le son de l’appareil est monté, puis touchez de nouveau « Écouter ».';
const MSG_VOICE='Aucune voix française n’est installée sur cet appareil. Dans ses réglages, cherchez « Synthèse vocale » et ajoutez le français.';
/* l'écran reste allumé pendant la lecture, et seulement pendant la lecture */
function awake(b){try{if(nat&&nat.keepAwake){nat.keepAwake(b);return}
  if(b){if(wl||wlReq||!navigator.wakeLock)return;wlReq=true;navigator.wakeLock.request('screen').then(l=>{wlReq=false;if(!saying){l.release();return}wl=l;if(l.addEventListener)l.addEventListener('release',()=>{if(wl===l)wl=null})}).catch(()=>{wlReq=false})}
  else if(wl){const l=wl;wl=null;l.release()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&saying)awake(true)});
function markSay(){$('bSay').setAttribute('aria-pressed',String(saying));$('bSay').textContent=saying?'Arrêter':'Écouter'}
/* ce qui se lit sur une page : chaque élément avec son texte */
function partsOf(p){return [...p.querySelectorAll('h1,h2,h3,p,li,dt,dd,blockquote cite')].filter(e=>!e.classList.contains('cr')&&!(p.dataset.k&&e.classList.contains('kick'))&&!e.closest('.note b')&&!e.classList.contains('lis')&&!e.classList.contains('score')&&!e.querySelector('.watch,button,input')&&!(e.tagName==='LI'&&e.querySelector('p')))
  .map(e=>({el:e,text:String((e.classList.contains('hk')||e.classList.contains('kick'))?e.textContent:(e.innerText||e.textContent||'')).replace(/\s+/g,' ').replace(/ · /g,', ').trim()})).filter(x=>x.text)}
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
function stopSay(){if(!saying)return;saying=false;tok++;clearTimeout(wd);curU=null;mark(null);try{nat?nat.stop():ss.cancel()}catch(e){}awake(false);markSay()}
/* fin naturelle de la page : on tourne la page et on continue */
function endSay(k,okN){if(!saying||(k!==undefined&&k!==tok))return;if(auto&&cur<N-1&&Date.now()-t0>1500&&okN!==0){saying=false;clearTimeout(wd);mark(null);show(cur+1);say(true);if(!saying){awake(false);markSay()}}else stopSay()}
function say(viaAuto){
  const parts=partsOf(pages[cur]);
  if(!parts.length){   /* page sans texte (une photo seule) : on la laisse voir un instant, puis on continue */
    if(auto&&cur<N-1){saying=true;tok++;t0=Date.now();const me=tok;markSay();awake(true);wd=setTimeout(()=>{if(!saying||me!==tok)return;saying=false;show(cur+1);say(true);if(!saying){awake(false);markSay()}},viaAuto===true?3000:700)}
    else tip('Il n’y a pas de texte à lire sur cette page.');
    return}
  saying=true;tok++;t0=Date.now();const my=tok;markSay();awake(true);
  try{
    if(nat){const t=parts.map(x=>x.text).join('\n\n');if(nat.speakT)nat.speakT(t,rate,my);else nat.speak(t,rate);return}
    sayWeb(parts,my);
  }catch(e){stopSay()}
}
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
function tip(m){let e=$('tip');if(!e){e=document.createElement('div');e.id='tip';e.className='tip';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=m;e.hidden=false;clearTimeout(tip.t);tip.t=setTimeout(()=>{e.hidden=true},12000)}
window.ttsDone=k=>endSay(typeof k==='number'?k:undefined);window.ttsStop=k=>{if(typeof k!=='number'||k===tok){const quick=saying&&Date.now()-t0<1200;stopSay();if(quick)tip('La lecture à voix haute n’a pas pu démarrer. Vérifiez que la voix française est installée dans les réglages de la tablette, sous « Synthèse vocale ».')}};
if(canSay){$('bSay').hidden=false;$('optSay').hidden=false}
$('bSay').onclick=()=>saying?stopSay():say();
$('rSlow').onclick=()=>{rate=.78;store.set('rate',rate);markRate()};$('rNorm').onclick=()=>{rate=.92;store.set('rate',rate);markRate()};
const markRate=()=>{$('rSlow').setAttribute('aria-pressed',String(rate<.85));$('rNorm').setAttribute('aria-pressed',String(rate>=.85));$('aTurn').setAttribute('aria-pressed',String(!!auto));$('aTurn').textContent=auto?'Tourner les pages : oui':'Tourner les pages : non'};
$('aTurn').onclick=()=>{auto=!auto;store.set('auto',auto);markRate()};

const saved=cur;applyFs();applyTh();markRate();
$('toBio').onclick=()=>open('pToc');
if(saved>2){const r=$('resume');r.hidden=false;r.textContent='Reprendre ma lecture : page '+(saved+1);r.onclick=()=>{show(saved);if(Array.isArray(savedY)&&savedY[0]===saved&&savedY[1]>0)setTimeout(()=>window.scrollTo(0,savedY[1]),60)}}
show(saved>2?0:saved);
}
