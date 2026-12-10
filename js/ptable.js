/* Periodic table — 118 elements with electronic configuration */
(function(){
const RAW=`H Hydrogen 1.008 nm|He Helium 4.0026 ng|Li Lithium 6.94 am|Be Beryllium 9.0122 ae|B Boron 10.81 ml|C Carbon 12.011 nm|N Nitrogen 14.007 nm|O Oxygen 15.999 nm|F Fluorine 18.998 hl|Ne Neon 20.180 ng|Na Sodium 22.990 am|Mg Magnesium 24.305 ae|Al Aluminium 26.982 pt|Si Silicon 28.085 ml|P Phosphorus 30.974 nm|S Sulphur 32.06 nm|Cl Chlorine 35.45 hl|Ar Argon 39.95 ng|K Potassium 39.098 am|Ca Calcium 40.078 ae|Sc Scandium 44.956 tm|Ti Titanium 47.867 tm|V Vanadium 50.942 tm|Cr Chromium 51.996 tm|Mn Manganese 54.938 tm|Fe Iron 55.845 tm|Co Cobalt 58.933 tm|Ni Nickel 58.693 tm|Cu Copper 63.546 tm|Zn Zinc 65.38 tm|Ga Gallium 69.723 pt|Ge Germanium 72.630 ml|As Arsenic 74.922 ml|Se Selenium 78.971 nm|Br Bromine 79.904 hl|Kr Krypton 83.798 ng|Rb Rubidium 85.468 am|Sr Strontium 87.62 ae|Y Yttrium 88.906 tm|Zr Zirconium 91.224 tm|Nb Niobium 92.906 tm|Mo Molybdenum 95.95 tm|Tc Technetium [98] tm|Ru Ruthenium 101.07 tm|Rh Rhodium 102.91 tm|Pd Palladium 106.42 tm|Ag Silver 107.87 tm|Cd Cadmium 112.41 tm|In Indium 114.82 pt|Sn Tin 118.71 pt|Sb Antimony 121.76 ml|Te Tellurium 127.60 ml|I Iodine 126.90 hl|Xe Xenon 131.29 ng|Cs Caesium 132.91 am|Ba Barium 137.33 ae|La Lanthanum 138.91 la|Ce Cerium 140.12 la|Pr Praseodymium 140.91 la|Nd Neodymium 144.24 la|Pm Promethium [145] la|Sm Samarium 150.36 la|Eu Europium 151.96 la|Gd Gadolinium 157.25 la|Tb Terbium 158.93 la|Dy Dysprosium 162.50 la|Ho Holmium 164.93 la|Er Erbium 167.26 la|Tm Thulium 168.93 la|Yb Ytterbium 173.05 la|Lu Lutetium 174.97 la|Hf Hafnium 178.49 tm|Ta Tantalum 180.95 tm|W Tungsten 183.84 tm|Re Rhenium 186.21 tm|Os Osmium 190.23 tm|Ir Iridium 192.22 tm|Pt Platinum 195.08 tm|Au Gold 196.97 tm|Hg Mercury 200.59 tm|Tl Thallium 204.38 pt|Pb Lead 207.2 pt|Bi Bismuth 208.98 pt|Po Polonium [209] pt|At Astatine [210] hl|Rn Radon [222] ng|Fr Francium [223] am|Ra Radium [226] ae|Ac Actinium [227] ac|Th Thorium 232.04 ac|Pa Protactinium 231.04 ac|U Uranium 238.03 ac|Np Neptunium [237] ac|Pu Plutonium [244] ac|Am Americium [243] ac|Cm Curium [247] ac|Bk Berkelium [247] ac|Cf Californium [251] ac|Es Einsteinium [252] ac|Fm Fermium [257] ac|Md Mendelevium [258] ac|No Nobelium [259] ac|Lr Lawrencium [266] ac|Rf Rutherfordium [267] tm|Db Dubnium [268] tm|Sg Seaborgium [269] tm|Bh Bohrium [270] tm|Hs Hassium [269] tm|Mt Meitnerium [278] tm|Ds Darmstadtium [281] tm|Rg Roentgenium [282] tm|Cn Copernicium [285] tm|Nh Nihonium [286] pt|Fl Flerovium [289] pt|Mc Moscovium [290] pt|Lv Livermorium [293] pt|Ts Tennessine [294] hl|Og Oganesson [294] ng`;
const CAT={am:['Alkali metal','#ff8787'],ae:['Alkaline earth metal','#ffc078'],tm:['Transition metal','#ffd43b'],pt:['Post-transition metal','#8ce99a'],ml:['Metalloid','#63e6be'],nm:['Reactive non-metal','#74c0fc'],hl:['Halogen','#91a7ff'],ng:['Noble gas','#d0bfff'],la:['Lanthanoid','#faa2c1'],ac:['Actinoid','#e599f7']};
const EL=RAW.split('|').map((r,i)=>{const[s,n,m,c]=r.split(' ');return{z:i+1,s,n,m,c}});
const ORD=['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'],CAP={s:2,p:6,d:10,f:14},LI={s:0,p:1,d:2,f:3};
const NOBLE=[[2,'He'],[10,'Ne'],[18,'Ar'],[36,'Kr'],[54,'Xe'],[86,'Rn']];
/* Exceptions as given in NCERT tables */
const EXC={24:'3d5 4s1',29:'3d10 4s1',41:'4d4 5s1',42:'4d5 5s1',44:'4d7 5s1',45:'4d8 5s1',46:'4d10',47:'4d10 5s1',57:'5d1 6s2',58:'4f1 5d1 6s2',64:'4f7 5d1 6s2',78:'4f14 5d9 6s1',79:'4f14 5d10 6s1',89:'6d1 7s2',90:'6d2 7s2',91:'5f2 6d1 7s2',92:'5f3 6d1 7s2',93:'5f4 6d1 7s2',96:'5f7 6d1 7s2'};
function aufbau(z){const r=[];let left=z;for(const o of ORD){if(left<=0)break;const c=Math.min(CAP[o[1]],left);r.push([+o[0],o[1],c]);left-=c}return r}
const sortC=a=>a.sort((x,y)=>x[0]-y[0]||LI[x[1]]-LI[y[1]]);
function config(z){const core=NOBLE.filter(([nz])=>nz<z).pop();let full,val;
  if(EXC[z]){val=EXC[z].split(' ').map(t=>[+t[0],t[1],+t.slice(2)]);full=sortC([...aufbau(core[0]),...val])}
  else{full=sortC(aufbau(z));const cs=core?aufbau(core[0]):[];const ck=new Set(cs.map(c=>c[0]+c[1]));val=full.filter(c=>!ck.has(c[0]+c[1])||cs.find(d=>d[0]+d[1]===c[0]+c[1])[2]!==c[2])}
  sortC(val);const shells=[];full.forEach(([n,,c])=>shells[n-1]=(shells[n-1]||0)+c);
  return{full,val,core:core?core[1]:null,shells:shells.map(x=>x||0)}}
function pos(z){if(z===1)return[1,1];if(z===2)return[18,1];
  if(z<=18){const p=z<=10?2:3,st=p===2?3:11,k=z-st;return[k<2?k+1:k+11,p]}
  if(z<=54){const p=z<=36?4:5,st=p===4?19:37;return[z-st+1,p]}
  const p=z<=86?6:7,st=p===6?55:87,k=z-st;
  if(k<2)return[k+1,p];if(k===2)return[3,p];if(k<=16)return[k+1,p===6?9:10];return[k-14+2,p]}
function block(z){const[g,p]=pos(z);if(p>=9)return'f';if(g<=2||z===2)return's';if(g>=13)return'p';return'd'}
const fmt=a=>a.map(([n,l,c])=>`${n}${l}<sup>${c}</sup>`).join(' ');
const shellN='KLMNOPQ';

let sel=11,filter=null,query='';
const $=id=>document.getElementById(id);
function build(){const g=$('ptGrid');let h='';
  EL.forEach(e=>{const[gc,r]=pos(e.z),col=CAT[e.c][1];h+=`<button class="el" data-z="${e.z}" style="grid-column:${gc};grid-row:${r+1};--ec:${col}" aria-label="${e.n}, atomic number ${e.z}"><i>${e.z}</i><b>${e.s}</b><span>${e.n}</span></button>`});
  for(let i=1;i<=18;i++)h+=`<div class="gno" style="grid-column:${i};grid-row:1">${i}</div>`;
  h+=`<div class="frow" style="grid-column:1/4;grid-row:10">Lanthanoids →</div><div class="frow" style="grid-column:1/4;grid-row:11">Actinoids →</div>`;
  g.innerHTML=h;
  g.querySelectorAll('.el').forEach(b=>b.onclick=()=>{select(+b.dataset.z,true)});
  $('ptLegend').innerHTML=Object.entries(CAT).map(([k,[n,c]])=>`<button data-k="${k}" style="--ec:${c}"><i></i>${n}</button>`).join('');
  $('ptLegend').querySelectorAll('button').forEach(b=>b.onclick=()=>{filter=filter===b.dataset.k?null:b.dataset.k;paint()});
  $('ptSearch').oninput=ev=>{query=ev.target.value.trim().toLowerCase();paint();const m=EL.find(e=>match(e));if(m&&query)select(m.z)};
  select(sel);}
const match=e=>!query||e.s.toLowerCase()===query||e.n.toLowerCase().startsWith(query)||String(e.z)===query;
function paint(){document.querySelectorAll('#ptGrid .el').forEach(b=>{const e=EL[b.dataset.z-1];b.classList.toggle('dim',(filter&&e.c!==filter)||(query&&!match(e)));b.classList.toggle('on',e.z===sel)});
  $('ptLegend').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===filter))}
function boxes(val){/* orbital box diagram, Hund's rule */return val.map(([n,l,c])=>{const k=2*LI[l]+1;let up=Math.min(c,k),dn=c-up;let b='';for(let i=0;i<k;i++)b+=`<span class="ob">${i<up?'↑':''}${i<dn?'↓':''}</span>`;return `<div class="obg"><div>${b}</div><small>${n}${l}</small></div>`}).join('')}
function bohr(e,sh){const c=CAT[e.c][1];let s=`<svg viewBox="0 0 260 260" class="bohr" aria-label="Shell model of ${e.n}"><circle cx="130" cy="130" r="18" fill="${c}" stroke="#495057"/><text x="130" y="135" text-anchor="middle" class="bz">${e.z}+</text>`;
  const n=sh.length,step=Math.min(17,(110-26)/Math.max(1,n));
  sh.forEach((cnt,i)=>{const r=28+step*(i+1);s+=`<circle cx="130" cy="130" r="${r}" fill="none" stroke="#adb5bd" stroke-dasharray="3 3"/><g class="orb" style="animation-duration:${8+i*4}s">`;
    for(let j=0;j<cnt;j++){const a=j/cnt*Math.PI*2;s+=`<circle cx="${(130+Math.cos(a)*r).toFixed(1)}" cy="${(130+Math.sin(a)*r).toFixed(1)}" r="${cnt>18?2.4:3.4}" fill="#1c7ed6"/>`}
    s+=`</g>`});return s+'</svg>'}
function select(z,scroll){sel=z;const e=EL[z-1],cf=config(z),[g,p]=pos(z),bl=block(z),[cn,cc]=CAT[e.c];
  const grp=p>=9?'3 (f-block)':g,per=p>=9?(p===9?6:7):p,pred=z>=104;
  $('ptDetail').innerHTML=`<div class="tile" style="--ec:${cc}"><i>${e.z}</i><b>${e.s}</b><span>${e.n}</span><em>${e.m}</em></div>
   <div class="dinfo"><h3>${e.n}</h3><div class="dcat" style="--ec:${cc}">${cn}</div>
   <table><tr><th>Atomic number</th><td>${e.z}</td></tr><tr><th>Atomic mass</th><td>${e.m} u</td></tr><tr><th>Period · Group · Block</th><td>${per} · ${grp} · ${bl}-block</td></tr><tr><th>Shells (${shellN.slice(0,cf.shells.length).split('').join(', ')})</th><td>${cf.shells.join(', ')}</td></tr><tr><th>Electrons in outermost shell</th><td>${cf.shells[cf.shells.length-1]}</td></tr></table></div>
   <div class="cfg"><h4>Electronic configuration${pred?' <small>(predicted)</small>':''}</h4><div class="cfull">${fmt(cf.full)}</div><div class="cshort">${cf.core?`[${cf.core}] `:''}${fmt(cf.val)}</div>${EXC[z]?'<p class="exc">⚠ Exception to the Aufbau order — extra stability of half-filled / fully filled subshells.</p>':''}</div>
   <div class="viz">${bohr(e,cf.shells)}<div><h4>Outer orbitals</h4><div class="obs2">${boxes(cf.val.slice(-3))}</div></div></div>`;
  paint();if(scroll&&innerWidth<900)$('ptDetail').scrollIntoView({behavior:'smooth',block:'start'})}
window.PT={build,EL,config};
})();
