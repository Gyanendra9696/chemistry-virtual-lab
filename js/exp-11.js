/* Class 11 — NCERT Chemistry Part I & II */
(function(){const L=Lab,{clamp,lerp,ease,mix,mixN}=L;
const wl=n=>{/* wavelength nm → rgb hex */let r=0,g=0,b=0;if(n<440){r=-(n-440)/60;b=1}else if(n<490){g=(n-440)/50;b=1}else if(n<510){g=1;b=-(n-510)/20}else if(n<580){r=(n-510)/70;g=1}else if(n<645){r=1;g=-(n-645)/65}else r=1;const h=v=>Math.round(clamp(v)*255).toString(16).padStart(2,'0');return'#'+h(r)+h(g)+h(b)};

/* ===== Ch 1 Some Basic Concepts ===== */
EXP.push({id:'c11-mole',cls:11,ch:1,chTitle:'Some Basic Concepts of Chemistry',title:'Weighing one mole',
aim:'To understand that one mole of any substance contains 6.022 × 10²³ particles but has a different mass.',
materials:['Electronic balance','Watch glasses','Small beaker','Carbon (charcoal) powder','Water','Sodium chloride'],
steps:[['What is a mole?','One mole is the amount of substance containing 6.022 × 10²³ particles (Avogadro number).'],['1 mol carbon','Weigh 12.0 g of carbon → 1 mole of C atoms.'],['1 mol water','Weigh 18.0 g of water (18 mL) → 1 mole of H₂O molecules.'],['1 mol NaCl','Weigh 58.5 g of sodium chloride → 1 mole of NaCl formula units.'],['Compare','Same number of particles, different masses. Molar mass = mass of 1 mole in g/mol.']],
obs:[[1,'C: 12.0 g = 1 mol'],[2,'H₂O: 18.0 g = 1 mol'],[3,'NaCl: 58.5 g = 1 mol'],[4,'Each contains 6.022 × 10²³ particles']],
eq:'Number of moles n = mass ÷ molar mass',
result:'One mole of any substance contains 6.022 × 10²³ particles; its mass in grams equals its molar mass.',
safety:'Zero (tare) the balance before every weighing.',
quiz:{q:'How many moles are in 36 g of water (M = 18 g/mol)?',o:['0.5','1','2','18'],a:2,e:'n = 36 ÷ 18 = 2 mol.'},
draw(S){const{a,k,T,s:st}=S;let s='';const bx=400;const targets=[12.0,18.0,58.5],cols=['#2b2d31','#a5d8ff','#ffffff'],names=['C','H₂O','NaCl'];
 const cur=st>=1&&st<=3?st-1:-1,q=cur>=0?a(st):0,place=ease(clamp(q/.2));
 let reading=0;if(cur>=0)reading=place<1?0:targets[cur]*ease(clamp((q-.2)/.5));
 s+=L.balance(bx,370,reading.toFixed(2));
 if(cur>=0){const y=lerp(250,318,place);if(cur===1)s+=L.beaker(bx,y,{w:70,h:60,level:ease(clamp((q-.2)/.5))*.6,col:'#a5d8ff',marks:false});else s+=L.watchGlass(bx,y,100,{heap:ease(clamp((q-.2)/.5)),col:cols[cur]})}
 const slots=[110,220,690];for(let i=0;i<3;i++)if(a(i+1)>=1&&!(cur===i)){const x=slots[i];if(i===1)s+=L.beaker(x,370,{w:70,h:60,level:.6,col:'#a5d8ff',marks:false});else s+=L.watchGlass(x,370,100,{heap:1,col:cols[i]});s+=L.text(x,394,`${targets[i]} g ${names[i]}`,{c:'sm'})}
 const nA=cur>=0?6.022*ease(clamp((q-.2)/.5)):st===4||st===0?6.022:0;
 s+=L.panel(240,40,320,[`${nA.toFixed(3)} × 10²³ particles`,cur>=0?`Weighing 1 mol of ${names[cur]}`:st===4?'Same N, different masses':'Avogadro number Nₐ'],{title:'Particle counter',mono:false});
 if(st===4)s+=L.panel(560,170,215,['C   12.0 g/mol','H₂O 18.0 g/mol','NaCl 58.5 g/mol'],{title:'Molar masses',op:k(4,0,.3)});
 return s}});

/* ===== Ch 2 Structure of Atom ===== */
EXP.push({id:'c11-spectrum',cls:11,ch:2,chTitle:'Structure of Atom',title:'Flame test and line spectra',
aim:'To observe characteristic flame colours and line emission spectra of Na, Cu and Sr salts.',
materials:['Bunsen burner','Nichrome / platinum wire loop','NaCl, CuCl₂, SrCl₂','Conc. HCl (to clean wire)','Hand spectroscope (prism)'],
steps:[['Bunsen flame','Light the Bunsen burner and adjust to a non-luminous blue flame.'],['Sodium','Dip the clean wire loop in NaCl and hold it in the flame: bright golden-yellow flame.'],['See the spectrum','Through a prism, the light shows only sharp yellow lines (≈ 589 nm), not a full rainbow — a line spectrum.'],['Copper','Copper salt gives a blue-green flame with green lines.'],['Strontium','Strontium salt gives a crimson-red flame with red lines. Each element has its own “fingerprint”.']],
obs:[[1,'Na: golden-yellow flame'],[2,'Na: yellow line at ~589 nm'],[3,'Cu: blue-green flame, green lines'],[4,'Sr: crimson flame, red lines']],
eq:'ΔE = E₂ − E₁ = hν = hc/λ',
result:'Electrons in atoms occupy fixed energy levels. When excited electrons fall back, they emit light of specific wavelengths, giving a line spectrum unique to each element.',
safety:'Clean the wire in conc. HCl between salts; keep the acid away from the flame.',
quiz:{q:'Why does each element give a different line spectrum?',o:['Different atomic masses','Different energy-level gaps for electrons','Different flame temperature','Different colours of the salt'],a:1,e:'Each element has unique energy levels, so the emitted photon energies (wavelengths) differ.'},
draw(S){const{a,k,T,s:st}=S;let s='';const el=st===0?null:st<=2?'Na':st===3?'Cu':'Sr';
 const fc={Na:['#ffc61a','#fff3b0'],Cu:['#20c997','#c3fae8'],Sr:['#fa2d48','#ffc9c9']};const lines={Na:[589],Cu:[510,515,522],Sr:[461,641,650,662]};
 const dip=st>=1?ease(k(st,0,.3)):0;const fo=el&&dip>.6?fc[el]:null;
 s+=L.bunsen(170,370,1,T,{outer:fo?fo[0]:'#6fb6ff',inner:fo?fo[1]:'#d7ecff',size:fo?52:42});
 if(st>=1){const wx=lerp(320,188,dip);s+=`<path d="M${wx+150} ${210}L${wx} 236" stroke="#868e96" stroke-width="3"/><circle cx="${wx-4}" cy="237" r="6" fill="none" stroke="#adb5bd" stroke-width="2"/><rect x="${wx+150}" y="203" width="60" height="14" rx="6" fill="#495057"/>`}
 const sp=st>=2?k(2,0,.3)+(st>2?1:0):0;
 if(sp>0&&fo){s+=`<path d="M190 236L340 222L340 236Z" fill="${fo[0]}" opacity=".35"/>`;
  s+=`<path d="M330 180L380 260H280Z" fill="#e7f5ff" fill-opacity=".7" stroke="#74c0fc" stroke-width="2" transform="translate(30 -20)"/>`;
  s+=`<rect x="450" y="110" width="320" height="80" rx="8" fill="#0b0d12"/>`;[400,500,600,700].forEach(n=>{const x=460+(n-400)/300*300;s+=`<text x="${x}" y="208" class="sm">${n}</text>`});s+=`<text x="610" y="226" class="sm">wavelength / nm</text>`;
  lines[el].forEach(n=>{const x=460+(n-400)/300*300;s+=`<path d="M362 222L${x} 150" stroke="${wl(n)}" stroke-width="1.2" opacity=".5"/><rect x="${x-2}" y="116" width="4" height="68" fill="${wl(n)}" opacity="${L.f2(clamp(sp))}" filter="url(#blur1)"/>`});
  s+=`<text x="610" y="100" class="lb">Line spectrum of ${el}</text>`}
 if(st>=2){let c='';const lv=[330,290,265];lv.forEach((y,i)=>c+=`<path d="M530 ${y}H700" stroke="#495057" stroke-width="2"/><text x="708" y="${y+4}" class="sm" text-anchor="start">n=${i+1}</text>`);
  const ph=(T*.6)%1,ey=ph<.4?lerp(330,265,ph/.4):ph<.6?265:lerp(265,330,(ph-.6)/.4);c+=`<circle cx="600" cy="${L.f(ey)}" r="6" fill="#1c7ed6"/>`;
  if(ph>.6&&ph<1){let d='M620 300';for(let i=1;i<=8;i++)d+=` q5 ${i%2?-8:8} 10 0`;c+=`<path d="${d}" stroke="${fo?fo[0]:'#fab005'}" stroke-width="2.4" fill="none"/>`}
  s+=L.panel(510,240,260,[' ',' ',' ',' ',' '],{title:'Electron falls → photon emitted',op:1}).replace('</g>',c+'</g>')}
 s+=L.callout(170,240,90,120,`${el||''} flame`,{op:st>=1&&dip>.9&&st!==2?1:0});
 return s}});

/* ===== Ch 3 Periodicity ===== */
EXP.push({id:'c11-periodic',cls:11,ch:3,chTitle:'Classification of Elements and Periodicity in Properties',title:'Periodic trends: atomic size & ionisation enthalpy',
aim:'To visualise how atomic radius and ionisation enthalpy change across a period and down a group.',
materials:['Data of atomic radii (pm)','Data of first ionisation enthalpy (kJ/mol)','Periodic table'],
steps:[['Period 3 elements','Look at the atoms Na, Mg, Al, Si, P, S, Cl drawn to the same size.'],['Across a period','Nuclear charge increases (+11 → +17) while electrons enter the same shell — atoms get smaller.'],['Down a group','Li → Cs: a new shell is added each time, so atomic radius increases.'],['Ionisation enthalpy','Across period 3, first ionisation enthalpy generally increases (small dips at Al and S).'],['Summary','Size: decreases → across, increases ↓ down. Ionisation enthalpy: increases → across, decreases ↓ down.']],
obs:[[1,'Na 186 pm → Cl 99 pm'],[2,'Li 152 pm → Cs 265 pm'],[3,'IE: Na 496 → Cl 1251 kJ/mol'],[4,'Trends summarised on the table']],
eq:'Effective nuclear charge Z_eff ↑ across a period ⇒ radius ↓, IE ↑',
result:'Periodic properties change regularly because of the electronic configuration and effective nuclear charge.',
safety:'Data-based virtual activity.',
quiz:{q:'Which atom is the largest?',o:['Li','Na','K','Cs'],a:3,e:'Down a group new shells are added, so Cs is the largest.'},
draw(S){const{a,k,T,s:st}=S;let s='';const P3=[['Na',186,496],['Mg',160,738],['Al',143,578],['Si',118,787],['P',110,1012],['S',104,1000],['Cl',99,1251]],G1=[['Li',152],['Na',186],['K',227],['Rb',248],['Cs',265]];
 const cl=['#b197fc','#91a7ff','#74c0fc','#66d9e8','#63e6be','#ffd43b','#69db7c'];
 const opA=1-k(3,0,.2),opC=k(3,0,.3)*(1-k(4,0,.2)),opD=k(4,0,.3);
 if(opA>0){const g=ease(k(1,.1,.8));let h=`<g opacity="${L.f2(opA)}">`;P3.forEach(([e,r],i)=>{const x=110+i*96,R=lerp(26,r*.17,st>=1?g:0);h+=`<circle cx="${x}" cy="130" r="${L.f(R)}" fill="${cl[i]}" fill-opacity=".55" stroke="${cl[i]}" stroke-width="2"/><circle cx="${x}" cy="130" r="4" fill="#c92a2a"/><text x="${x}" y="${L.f(130-R-8)}" class="lb">${e}</text>`;if(st>=1)h+=`<text x="${x}" y="185" class="sm" opacity="${L.f2(g)}">${r} pm · +${11+i}</text>`});
  if(st>=1)h+=L.arrow(110,210,690,210,'#c92a2a',2.5,g)+L.text(400,232,'Across period 3 → nuclear charge ↑, radius ↓',{op:g,fill:'#c92a2a',w:700});
  const g2=ease(k(2,0,.7));if(st>=2){G1.forEach(([e,r],i)=>{const x=130+i*130,R=r*.15*g2;h+=`<circle cx="${x}" cy="305" r="${L.f(R)}" fill="#ffa8a8" fill-opacity=".55" stroke="#fa5252" stroke-width="2"/><text x="${x}" y="310" class="lb">${e}</text><text x="${x}" y="${L.f(305+R+15)}" class="sm">${r} pm</text>`});h+=L.text(400,262,'Down group 1 → new shell each time → radius ↑',{op:g2,fill:'#e8590c',w:700})}
  s+=h+'</g>'}
 if(opC>0){let h=`<g opacity="${L.f2(opC)}"><path d="M110 340H710" stroke="#495057" stroke-width="2"/>`;const g=ease(k(3,.15,.9));P3.forEach(([e,,ie],i)=>{const x=150+i*80,H=ie/1300*230*g;h+=`<rect x="${x-24}" y="${L.f(340-H)}" width="48" height="${L.f(H)}" rx="6" fill="${cl[i]}"/><text x="${x}" y="358" class="lb">${e}</text><text x="${x}" y="${L.f(332-H)}" class="sm">${Math.round(ie*g)}</text>`});h+=L.text(400,70,'First ionisation enthalpy (kJ/mol) — period 3',{w:700})+'</g>';s+=h}
 if(opD>0){let h=`<g opacity="${L.f2(opD)}">`;const rows=[[1,18],[1,2,13,14,15,16,17,18],[1,2,13,14,15,16,17,18],[...Array(18)].map((_,i)=>i+1),[...Array(18)].map((_,i)=>i+1),[...Array(18)].map((_,i)=>i+1),[...Array(18)].map((_,i)=>i+1)];
  rows.forEach((cols,r)=>cols.forEach(c=>{const blk=c<=2?'#ffc9c9':c>=13?'#c5f6fa':'#fff3bf';h+=`<rect x="${130+(c-1)*30}" y="${60+r*26}" width="27" height="23" rx="4" fill="${blk}" stroke="#dee2e6"/>`}));
  h+=L.arrow(140,265,660,265,'#c92a2a',3)+L.text(400,288,'Across: size ↓   ionisation enthalpy ↑',{fill:'#c92a2a',w:700});
  h+=L.arrow(110,70,110,240,'#1c7ed6',3)+`<text x="96" y="160" class="lb" fill="#1c7ed6" transform="rotate(-90 96 160)">Down: size ↑, IE ↓</text></g>`;s+=h}
 return s}});

/* ===== Ch 4 Chemical Bonding ===== */
EXP.push({id:'c11-bonding',cls:11,ch:4,chTitle:'Chemical Bonding and Molecular Structure',title:'Ionic and covalent bond formation',
aim:'To visualise electron transfer in NaCl (ionic bond) and electron sharing in H₂ (covalent bond).',
materials:['Bohr models of Na (2,8,1) and Cl (2,8,7)','Two hydrogen atoms (1s¹)'],
steps:[['Na and Cl atoms','Sodium has 1 valence electron (2,8,1); chlorine has 7 (2,8,7).'],['Electron transfer','Sodium gives its outer electron to chlorine. Both now have a stable octet.'],['Ionic bond','Na⁺ and Cl⁻ attract each other strongly — an ionic (electrovalent) bond.'],['Sharing electrons','Two H atoms approach; their 1s orbitals overlap and the two electrons are shared.'],['Covalent bond','A shared pair holds the atoms together: H–H, bond length 74 pm.']],
obs:[[1,'Na → Na⁺ + e⁻ ; Cl + e⁻ → Cl⁻'],[2,'Opposite ions attract'],[3,'Orbitals overlap'],[4,'Shared electron pair forms H–H bond']],
eq:'Na (2,8,1) + Cl (2,8,7) → Na⁺ (2,8) + Cl⁻ (2,8,8)',
result:'Ionic bonds form by complete transfer of electrons; covalent bonds form by sharing electron pairs.',
safety:'Model-based virtual activity.',
quiz:{q:'In H₂, the bond is formed by…',o:['Transfer of an electron','Sharing of a pair of electrons','Attraction of ions','Metallic bonding'],a:1,e:'Each H contributes one electron to a shared pair (covalent bond).'},
draw(S){const{a,k,T,s:st}=S;let s='';const tr=k(1,.15,.85),io=ease(k(2,0,.5));const nx=lerp(170,240,io),cx=lerp(440,375,io),y=165;
 const shells=(x,es,col,lbl,hide3)=>{let h='';[22,38,54].forEach((r,i)=>{if(i<es.length&&!(hide3&&i===2))h+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#adb5bd" stroke-dasharray="${i===2?'4 3':'0'}"/>`});h+=`<circle cx="${x}" cy="${y}" r="13" fill="${col}"/><text x="${x}" y="${y+4}" class="tg">${lbl}</text>`;
  es.forEach((n,i)=>{const r=[22,38,54][i];for(let j=0;j<n;j++){const ang=j/Math.max(n,1)*6.283+T*(.6-i*.15);h+=`<circle cx="${L.f(x+Math.cos(ang)*r)}" cy="${L.f(y+Math.sin(ang)*r)}" r="4" fill="#1c7ed6"/>`}});return h};
 s+=shells(nx,[2,8,tr>0?0:1],'#9775fa','11+',tr>=1);s+=shells(cx,[2,8,7],'#40c057','17+');
 if(tr>0&&tr<1){const ex=lerp(nx+54,cx-54,ease(tr)),ey=y-60*Math.sin(Math.PI*tr);s+=`<circle cx="${L.f(ex)}" cy="${L.f(ey)}" r="5.5" fill="#f03e3e"/>`+L.arrow(nx+40,y-50,cx-40,y-50,'#f03e3e',2,.6)}
 if(tr>=1)s+=`<circle cx="${L.f(cx+Math.cos(T*.3+3.3)*54)}" cy="${L.f(y+Math.sin(T*.3+3.3)*54)}" r="5" fill="#f03e3e"/>`;
 if(st>=2){s+=L.text(nx,y-70,'Na⁺',{w:800,fill:'#7048e8',size:18})+L.text(cx,y-70,'Cl⁻',{w:800,fill:'#2b8a3e',size:18});s+=`<path d="M${nx+42} ${y}H${cx-58}" stroke="#e8590c" stroke-width="2.5" stroke-dasharray="6 4" opacity="${L.f2(io)}"/>`;s+=L.text((nx+cx)/2,y+30,'Ionic bond',{op:io,fill:'#e8590c',w:800})}
 else s+=L.text(nx,y-70,'Na (2,8,1)',{w:800})+L.text(cx,y-70,'Cl (2,8,7)',{w:800});
 const cv=k(3,0,.2);if(cv>0){const ap=ease(k(3,.1,.9)),h1=lerp(500,592,ap),h2=lerp(770,676,ap),hy=300;let g=`<g opacity="${L.f2(cv)}">`;
  [h1,h2].forEach(hx=>g+=`<circle cx="${L.f(hx)}" cy="${hy}" r="48" fill="url(#cloud)"/><circle cx="${L.f(hx)}" cy="${hy}" r="7" fill="#c92a2a"/>`);
  const sh=st>=3?ease(k(3,.6,1))+(st>3?1:0):0,m=(h1+h2)/2;
  [[h1,0],[h2,3]].forEach(([hx,o])=>{const ang=T*2+o,ex=lerp(hx+Math.cos(ang)*28,m+(o?5:-5),clamp(sh)),ey=lerp(hy+Math.sin(ang)*28,hy+Math.sin(T*3+o)*6,clamp(sh));g+=`<circle cx="${L.f(ex)}" cy="${L.f(ey)}" r="5" fill="#1c7ed6"/>`});
  g+=L.text(h1,hy+70,'H')+L.text(h2,hy+70,'H');if(st===4)g+=L.text(m,hy-62,'H–H covalent bond · 74 pm',{w:800,fill:'#1c7ed6'})+`<path d="M${h1} ${hy+52}H${h2}" stroke="#1c7ed6" stroke-width="1.5" marker-start="url(#tick)" marker-end="url(#tick)"/>`;
  s+=g+'</g>'}
 return s}});

/* ===== Ch 5 Thermodynamics ===== */
const tempG=g=>g<2?25:25+6.8*ease(clamp((g-2.3)/1.3));
EXP.push({id:'c11-calorimetry',cls:11,ch:5,chTitle:'Thermodynamics',title:'Enthalpy of neutralisation',
aim:'To determine the enthalpy of neutralisation of HCl with NaOH using a simple calorimeter.',
materials:['Polystyrene cup with lid (calorimeter)','Thermometer (0.1 °C)','Stirrer','50 mL 1.0 M HCl','50 mL 1.0 M NaOH'],
steps:[['Acid in calorimeter','Put 50 mL of 1.0 M HCl in the insulated cup. Temperature = 25.0 °C.'],['Base ready','Take 50 mL of 1.0 M NaOH, also at 25.0 °C.'],['Mix and stir','Pour the NaOH quickly into the cup, close the lid and stir gently.'],['Record maximum','The temperature rises and reaches a maximum of 31.8 °C.'],['Calculate','q = m·c·ΔT = 100 g × 4.18 J g⁻¹ K⁻¹ × 6.8 K ≈ 2.84 kJ for 0.050 mol water. ΔH ≈ −56.8 kJ/mol.']],
obs:[[0,'Initial temperature 25.0 °C'],[3,'Maximum temperature 31.8 °C'],[4,'ΔH(neutralisation) ≈ −57 kJ/mol']],
eq:'H⁺(aq) + OH⁻(aq) → H₂O(l)   ΔH ≈ −57 kJ/mol',
result:'Neutralisation of a strong acid by a strong base is exothermic, ΔH ≈ −57 kJ per mole of water formed.',
safety:'1 M acid and base are corrosive — wear goggles.',
quiz:{q:'The temperature rise shows the reaction is…',o:['Endothermic','Exothermic','Isothermal','Not a reaction'],a:1,e:'Heat is released to the solution, so ΔH is negative.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=320,g=st+S.p,temp=tempG(g),mixK=k(2,.2,.7);
 s+=L.beaker(x,370,{w:130,h:140,level:.33+.33*mixK,col:'#eef5fa',marks:false,label:'Calorimeter',
  inside:`<rect x="${x-74}" y="230" width="14" height="140" rx="5" fill="#f8f9fa" stroke="#dee2e6"/><rect x="${x+60}" y="230" width="14" height="140" rx="5" fill="#f8f9fa" stroke="#dee2e6"/>`,
  front:`<rect x="${x-78}" y="222" width="156" height="14" rx="5" fill="#f1f3f5" stroke="#ced4da"/>`+L.thermo(x+20,150,200,temp,{dp:1,rx:x+40,ry:150})});
 const sy=(st===2||st===3)?Math.sin(T*6)*14:0;s+=`<path d="M${x-25} ${L.f(160+sy)}V${L.f(330+sy)}" stroke="#adb5bd" stroke-width="3"/><path d="M${x-45} ${L.f(330+sy)}H${x-5}" stroke="#adb5bd" stroke-width="3"/>`;
 const lift=st===2?ease(k(2,0,.2))*(1-ease(k(2,.8,1))):0,ang=st===2?75*ease(k(2,.15,.35))*(1-ease(k(2,.7,.85))):0;
 s+=`<g transform="translate(${L.f(-120*lift)} ${L.f(-60*lift)}) rotate(${L.f(-ang)} 505 250)">`+L.beaker(560,370,{w:110,h:120,level:.45*(1-mixK),col:'#f3f0ff',label:lift>0?'':'NaOH'})+`</g>`;
 if(ang>60)s+=L.stream(505-120*lift,250-60*lift,x+20,250,'#f3f0ff',mixK<1?1:0,5);
 const gx=530,gy=40,gw=240,gh=120;let pts='';for(let i=0;i<=60;i++){const gg=i/60*Math.min(5,g);pts+=`${i?'L':'M'}${L.f(gx+gg/5*gw)} ${L.f(gy+gh-(tempG(gg)-24)/9*gh)}`}
 s+=`<rect x="${gx-10}" y="${gy-10}" width="${gw+30}" height="${gh+34}" rx="12" fill="#fff" stroke="#dee2e6" filter="url(#sh)"/><path d="M${gx} ${gy}V${gy+gh}H${gx+gw}" stroke="#495057" fill="none"/><path d="${pts}" stroke="#e03131" stroke-width="2.5" fill="none"/><text x="${gx+gw/2}" y="${gy+gh+18}" class="sm">time →</text><text x="${gx+6}" y="${gy+8}" class="sm" text-anchor="start">T / °C</text>`;
 s+=L.panel(500,200,280,['q = m·c·ΔT','= 100 × 4.18 × 6.8 J = 2.84 kJ','ΔH = −2.84 kJ ÷ 0.050 mol','≈ −56.8 kJ/mol'],{title:'Calculation',op:k(4,0,.3)});
 return s}});

/* ===== Ch 6 Equilibrium ===== */
EXP.push({id:'c11-equilibrium',cls:11,ch:6,chTitle:'Equilibrium',title:'Le Chatelier’s principle: Fe³⁺ + SCN⁻',
aim:'To study the effect of changing concentration on the equilibrium Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺.',
materials:['Dilute FeCl₃ solution','Dilute KSCN solution','Oxalic acid solution','Beaker','3 test tubes','Droppers'],
steps:[['Make the equilibrium','Add KSCN solution to dilute FeCl₃: a blood-red colour of [Fe(SCN)]²⁺ appears.'],['Divide','Pour equal volumes into tubes A, B and C. Tube A is kept for comparison.'],['Add more Fe³⁺ to B','Add FeCl₃ to B: the red colour deepens — the equilibrium shifts forward.'],['Remove Fe³⁺ from C','Add oxalic acid to C: it binds Fe³⁺, the red colour fades — equilibrium shifts backward.'],['Compare','Changing concentration shifts the equilibrium to oppose the change (Le Chatelier).']],
obs:[[0,'Blood-red colour forms'],[2,'B: deeper red'],[3,'C: lighter colour'],[4,'A unchanged (reference)']],
eq:'Fe³⁺(aq) + SCN⁻(aq) ⇌ [Fe(SCN)]²⁺(aq)  (blood red)',
result:'Adding a reactant shifts equilibrium forward; removing a reactant shifts it backward.',
safety:'Oxalic acid is toxic — do not pipette by mouth.',
quiz:{q:'Adding more Fe³⁺ to the equilibrium mixture makes it…',o:['Lighter','Deeper red','Colourless','Green'],a:1,e:'More reactant shifts equilibrium forward, forming more red [Fe(SCN)]²⁺.'},
draw(S){const{a,k,T,s:st}=S;let s='';const red='#c0262d',X=[380,520,660];
 const bcol=st===0?mix('#f2e18a',red,k(0,.35,.9)):red;s+=L.beaker(170,370,{w:120,h:120,level:.55*(1-k(1,0,1)*.8),col:bcol,alpha:.75,label:'Beaker'});
 if(st===0)s+=L.dropper(170,170,{col:'#f8f9fa',drop:(a(0)*3)%1,fall:70});
 s+=L.rack(520,370,380);
 const cols=[red,mix(red,'#5c0a10',k(2,.4,1)),mix(red,'#f1b26b',k(3,.4,1))];
 X.forEach((x,i)=>{const lv=.55*k(1,i/3,(i+1)/3);s+=L.tube(x,358,{r:17,h:150,level:lv,col:cols[i],alpha:.8,label:'ABC'[i]})});
 s+=L.rack(520,370,380,'front');
 if(st===2)s+=L.dropper(X[1],170,{col:'#f2e18a',drop:(a(2)*3)%1,fall:60});
 if(st===3)s+=L.dropper(X[2],170,{col:'#f8f9fa',drop:(a(3)*3)%1,fall:60});
 s+=L.panel(250,40,300,['Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺'],{title:'Equilibrium'});
 s+=L.tag(X[1],110,'Shift →',"#c92a2a",st===2?k(2,.5,.6):0)+L.tag(X[2],110,'← Shift','#1c7ed6',st===3?k(3,.5,.6):0);
 const e=k(4,0,.3);s+=L.tag(X[0],110,'Reference','#495057',e)+L.tag(X[1],110,'Deeper','#c92a2a',e)+L.tag(X[2],110,'Lighter','#1c7ed6',e);
 return s}});

/* ===== Ch 7 Redox Reactions ===== */
EXP.push({id:'c11-titration',cls:11,ch:7,chTitle:'Redox Reactions',title:'Redox titration: KMnO₄ vs Fe²⁺',
aim:'To titrate Mohr’s salt (Fe²⁺) solution with potassium permanganate and observe the self-indicating end point.',
materials:['Burette with KMnO₄ solution','Conical flask','Mohr’s salt solution (Fe²⁺)','Dilute H₂SO₄','Burette stand','White tile'],
steps:[['Set up','Fill the burette with purple KMnO₄. Put Fe²⁺ solution and dilute H₂SO₄ in a conical flask (pale green).'],['Add KMnO₄','Run in KMnO₄ while swirling. Each drop turns colourless at once — MnO₄⁻ is reduced to Mn²⁺.'],['Keep adding','Fe²⁺ is oxidised to Fe³⁺. The colour still disappears as long as Fe²⁺ remains.'],['End point','One extra drop gives a permanent pale pink colour: all Fe²⁺ has reacted. KMnO₄ acts as its own indicator.'],['Record','Note the burette reading: 18.6 mL used.']],
obs:[[1,'Purple colour discharged on swirling'],[3,'Permanent light pink at end point'],[4,'Volume of KMnO₄ used = 18.6 mL']],
eq:'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',
result:'Permanganate (oxidising agent) oxidises Fe²⁺ to Fe³⁺ and is itself reduced to Mn²⁺.',
safety:'Read the burette at eye level; KMnO₄ stains skin and clothes.',
quiz:{q:'In this titration, the oxidising agent is…',o:['Fe²⁺','MnO₄⁻','H⁺','H₂O'],a:1,e:'MnO₄⁻ gains electrons (Mn +7 → +2), so it is the oxidising agent.'},
draw(S){const{a,k,T,s:st}=S;let s='';const bx=400,top=40,bot=222;
 const V=st===0?0:st===1?10*a(1):st===2?10+8.4*a(2):st===3?18.4+.2*k(3,.3,.6):18.6;const ly=top+8+V/25*(bot-top-16);
 s+=L.stand(290,370,345,[[90,bx-10],[200,bx-10]]);
 s+=`<rect x="${bx-8}" y="${top}" width="16" height="${bot-top}" rx="3" fill="#fff" fill-opacity=".6" stroke="${L.G}" stroke-width="1.6"/><rect x="${bx-6}" y="${L.f(ly)}" width="12" height="${L.f(bot-ly)}" fill="#7b1fa2" opacity=".85"/>`;
 for(let i=0;i<=5;i++){const y=top+8+i*(bot-top-16)/5;s+=`<path d="M${bx+2} ${L.f(y)}H${bx+8}" stroke="#495057"/><text x="${bx+12}" y="${L.f(y+4)}" class="xs" text-anchor="start">${i*5}</text>`}
 s+=`<rect x="${bx-14}" y="${bot}" width="28" height="9" rx="2" fill="#495057"/><path d="M${bx-3} ${bot+9}L${bx-1} ${bot+28}H${bx+1}L${bx+3} ${bot+9}Z" fill="#fff" stroke="${L.G}"/>`;
 const dripping=st===1||st===2||(st===3&&k(3,.3,.6)>0&&k(3,.3,.6)<1);const nd=st===3?1:8,dp=st===3?k(3,.3,.6):S.p;
 if(dripping)s+=L.drops(bx,bot+30,90,dp,nd,'#7b1fa2');
 const ph=(T*1.4)%1,fl=dripping&&st<3?`<ellipse cx="${bx}" cy="${L.f(L.bkY(370,140,.35)+10)}" rx="${L.f(10+ph*30)}" ry="${L.f(5+ph*10)}" fill="#9c36b5" opacity="${L.f2(.7*(1-ph))}" filter="url(#blur4)"/>`:'';
 const col=st>=3&&k(3,.6,1)>0?mix('#e9f2d0','#f6c4df',k(3,.6,1)):'#e9f2d0';
 s+=L.flask(bx,370,{w:130,h:140,level:.35,col,alpha:.75,angle:dripping?4*Math.sin(T*6):0,inLiquid:fl});
 s+=`<rect x="${bx-90}" y="372" width="180" height="8" rx="2" fill="#fff" opacity=".9"/>`;
 s+=L.panel(560,60,210,[`Initial: 0.0 mL`,`Now: ${V.toFixed(1)} mL`,st>=3&&k(3,.6,1)>0?'End point: pale pink':'Colour discharged'],{title:'Burette reading'});
 s+=L.callout(bx+30,320,620,250,'Permanent pale pink',{op:st>=3?k(3,.7,.8):0,col:'#c2255c'});
 return s}});

/* ===== Ch 8 Organic Chemistry: Basic Principles & Techniques ===== */
EXP.push({id:'c11-distillation',cls:11,ch:8,chTitle:'Organic Chemistry – Some Basic Principles and Techniques',title:'Purification by simple distillation',
aim:'To separate acetone (b.p. 56 °C) from water (b.p. 100 °C) by simple distillation.',
materials:['Distillation flask','Thermometer','Liebig condenser','Receiver flask','Tripod, gauze & burner','Acetone–water mixture','Boiling chips'],
steps:[['Set up','Put the mixture in a distillation flask with boiling chips. Fit the thermometer at the side-arm, the condenser and a receiver.'],['Heat','Heat gently. The more volatile acetone boils first; the thermometer reads about 56 °C.'],['Condense','Acetone vapour enters the condenser, is cooled by running water and condenses to liquid.'],['Collect distillate','Pure acetone drips into the receiver while the temperature stays steady at 56 °C.'],['Stop','When the temperature starts to rise, stop heating. Water (b.p. 100 °C) remains in the flask.']],
obs:[[1,'Boiling starts; thermometer steady at ~56 °C'],[2,'Vapours condense in the condenser'],[3,'Distillate collects in the receiver'],[4,'Water left behind in the flask']],
eq:'Liquids with large difference in boiling points (> 20–25 K) can be separated by simple distillation.',
result:'Acetone is separated from water as the distillate because of its lower boiling point.',
safety:'Never heat a closed system; water in the condenser enters from the lower end.',
quiz:{q:'Why does cooling water enter the condenser from the lower end?',o:['It is easier','To keep the jacket full and cool efficiently','To heat the vapour','To make it flow faster'],a:1,e:'Entering at the bottom keeps the jacket completely filled with water for efficient cooling.'},
draw(S){const{a,k,T,s:st}=S;let s='';const fx=200,fy=210,R=55;
 const temp=st===0?25:st===1?lerp(25,56,ease(clamp(a(1)/.6))):st<4?56:lerp(56,60,a(4)),on=st>=1&&st<4?1:st===4?1-k(4,.4,.6):0,lv=.55-.25*clamp(a(2)*.3+a(3)*.7);
 s+=L.tripod(fx,370,95,120)+L.bunsen(fx,370,on,T,{size:24});
 s+=L.stand(90,370,330,[[140,fx-14]]);
 s+=L.rflask(fx,fy,R,{level:lv,col:'#e7f5ff',T,bubbles:st>=1&&st<4?.8:0,nh:62});
 const SA=[[fx+10,115],[300,150]],C0=[300,150],C1=[575,262];
 s+=`<path d="M${C0.join(' ')}L${C1.join(' ')}" stroke="#a5d8ff" stroke-width="30" stroke-linecap="round" opacity=".55"/><path d="M${C0.join(' ')}L${C1.join(' ')}" stroke="${L.G}" stroke-width="32" stroke-linecap="round" fill="none" opacity=".35"/>`;
 s+=`<path d="M${fx+10} 115L${C0.join(' ')}L${C1.join(' ')}L598 280" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M${fx+10} 115L${C0.join(' ')}L${C1.join(' ')}L598 280" stroke="${L.G}" stroke-width="1.5" fill="none" stroke-linejoin="round" opacity=".8"/>`;
 s+=`<path d="M535 255V300M345 160V128" stroke="#74c0fc" stroke-width="7" stroke-linecap="round"/>`+L.text(540,320,'Water in',{c:'sm'})+L.text(345,120,'Water out',{c:'sm'});
 s+=L.flow([[340,170],[540,262]],T,10,1,{col:'#4dabf7',r:2.4,sp:.4});
 s+=L.thermo(fx,30,92,temp,{rx:fx+24,ry:40});
 const vk=st>=1&&st<4?k(1,.4,1)+(st>1?1:0):st===4?1-k(4,0,.4):0;
 const VP=[[fx,fy-5],[fx,115],[300,150],[575,262],[598,282]];s+=L.flow(VP,T,16,clamp(vk),{col:'#dee2e6',r:3,sp:.18});
 s+=L.flow([[440,212],[575,262],[598,282]],T,6,clamp(vk),{col:'#4dabf7',r:3,sp:.3});
 s+=L.flask(600,370,{w:100,h:120,nw:28,nh:36,level:.4*clamp(a(2)*.2+a(3)*.8+(st>3?1:0)),col:'#f8f0fc',label:'Receiver'});
 s+=L.callout(fx+70,262,90,90,'Mixture boils',{op:st===1?k(1,.3,.4):0});
 s+=L.callout(470,225,500,90,'Vapour condenses',{op:st===2?1:0});
 s+=L.callout(600,330,700,190,'Distillate: acetone',{op:st===3?1:0,col:'#9c36b5'});
 s+=L.callout(fx,fy+20,90,90,'Water remains',{op:st===4?k(4,.5,.6):0});
 return s}});

/* ===== Ch 9 Hydrocarbons ===== */
EXP.push({id:'c11-bromine',cls:11,ch:9,chTitle:'Hydrocarbons',title:'Test for unsaturation: bromine water',
aim:'To distinguish an alkane (ethane) from an alkene (ethene) using bromine water.',
materials:['Bromine water (orange-brown)','Two test tubes','Ethane gas','Ethene gas','Delivery tubes'],
steps:[['Bromine water','Take orange-brown bromine water in two test tubes, A and B.'],['Pass ethane','Bubble ethane (an alkane, C–C single bonds) through A: the colour does not change.'],['Pass ethene','Bubble ethene (an alkene, C=C double bond) through B: the orange colour disappears.'],['Why?','Bromine adds across the C=C double bond, forming colourless 1,2-dibromoethane.']],
obs:[[1,'A: stays orange-brown'],[2,'B: decolourised'],[3,'Addition reaction at C=C']],
eq:'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br (colourless)',
result:'Decolourisation of bromine water indicates unsaturation (C=C or C≡C).',
safety:'Bromine is toxic and corrosive — use dilute bromine water in a fume hood.',
quiz:{q:'Bromine water is decolourised by…',o:['Methane','Ethane','Ethene','Propane'],a:2,e:'Ethene has a C=C double bond, which undergoes addition with bromine.'},
draw(S){const{a,k,T,s:st}=S;let s='';const A=300,B=520,orange='#e8892a';
 const cyl=(x,lbl)=>`<rect x="${x-24}" y="200" width="48" height="170" rx="20" fill="#495057"/><rect x="${x-10}" y="184" width="20" height="18" rx="3" fill="#868e96"/><rect x="${x-20}" y="250" width="40" height="40" rx="4" fill="#fff"/><text x="${x}" y="268" class="xs">${lbl}</text><text x="${x}" y="282" class="xs">gas</text>`;
 s+=cyl(110,'Ethane')+cyl(710,'Ethene');
 const PA=[[110,184],[110,160],[A,160],[A,340]],PB=[[710,184],[710,160],[B,160],[B,340]];
 [PA,PB].forEach(P=>s+=`<path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="#a5c2d6" stroke-width="6" stroke-linejoin="round"/>`);
 s+=L.rack(410,370,330);
 s+=L.tube(A,358,{r:20,h:170,level:.55,col:orange,alpha:.7,T,bubbles:st===1?1:0,label:'A'});
 s+=L.tube(B,358,{r:20,h:170,level:.55,col:mix(orange,'#f6f4ea',k(2,.15,.9)),alpha:.7,T,bubbles:st===2?1:0,label:'B'});
 s+=L.rack(410,370,330,'front');
 s+=L.flow(PA,T,8,st===1?1:0,{col:'#fff',r:2.6,sp:.3})+L.flow(PB,T,8,st===2?1:0,{col:'#fff',r:2.6,sp:.3});
 s+=L.callout(A,300,200,110,'No change',{op:st===1?k(1,.5,.6):0});
 s+=L.callout(B,300,620,110,'Decolourised!',{op:st===2?k(2,.6,.7):0,col:'#2b8a3e'});
 if(st===3){const e=k(3,0,.3),m=(x,y,l,c)=>`<circle cx="${x}" cy="${y}" r="${l==='H'?9:14}" fill="${c}" stroke="#fff"/><text x="${x}" y="${y+4}" class="${l==='H'?'xs':'tg'}">${l}</text>`;
  let g=`<g opacity="${L.f2(e)}"><rect x="200" y="30" width="400" height="120" rx="16" fill="#fff" filter="url(#sh)"/>`;
  g+=`<path d="M250 85H290M250 91H290" stroke="#343a40" stroke-width="2.5"/>`+m(245,88,'C','#495057')+m(295,88,'C','#495057')+m(228,70,'H','#e9ecef')+m(228,106,'H','#e9ecef')+m(312,70,'H','#e9ecef')+m(312,106,'H','#e9ecef');
  g+=`<text x="345" y="94" class="lb">+ Br₂ →</text>`;g+=`<path d="M440 88H490" stroke="#343a40" stroke-width="2.5"/>`+m(435,88,'C','#495057')+m(495,88,'C','#495057')+m(435,58,'Br','#a0522d')+m(495,118,'Br','#a0522d')+m(415,100,'H','#e9ecef')+m(515,76,'H','#e9ecef')+m(418,72,'H','#e9ecef')+m(512,104,'H','#e9ecef');
  g+=`<text x="400" y="142" class="sm">Addition across C=C → 1,2-dibromoethane (colourless)</text></g>`;s+=g}
 return s}});
})();
