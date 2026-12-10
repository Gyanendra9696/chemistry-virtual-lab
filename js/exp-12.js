/* Class 12 — NCERT Chemistry Part I & II */
(function(){const L=Lab,{clamp,lerp,ease,mix,mixN}=L;
const visit=(S,i,n,X,yTop,col,fall)=>{/* dropper visiting n tubes during step i */const q=S.a(i)*n,j=Math.min(n-1,Math.floor(q)),u=q-j;if(S.s!==i)return'';return L.dropper(X[j],yTop,{col,drop:clamp((u-.25)/.5),fall:fall||60})};

/* ===== Ch 1 Solutions ===== */
EXP.push({id:'c12-osmosis',cls:12,ch:1,chTitle:'Solutions',title:'Osmosis through a semipermeable membrane',
aim:'To demonstrate osmosis using a thistle funnel closed with a semipermeable membrane.',
materials:['Thistle funnel','Semipermeable membrane (parchment / egg membrane)','Concentrated sugar solution','Beaker of pure water','Clamp stand'],
steps:[['Prepare the funnel','Tie a semipermeable membrane over the mouth of a thistle funnel and fill it with concentrated sugar solution. Mark the level.'],['Dip in water','Clamp the funnel so that its mouth dips into a beaker of pure water.'],['Level rises','Water molecules move through the membrane into the sugar solution — the level in the stem rises.'],['Equilibrium','The rise stops when the hydrostatic pressure of the column balances the osmotic pressure.'],['Molecular view','The membrane lets small water molecules pass but stops the bigger sugar molecules.']],
obs:[[2,'Level in the stem rises above the mark'],[3,'Rise stops after some time'],[4,'Only solvent crosses the membrane']],
eq:'Osmotic pressure π = CRT',
result:'Solvent flows from a dilute solution (pure water) to a concentrated solution through a semipermeable membrane — osmosis.',
safety:'Tie the membrane tightly so it does not leak.',
quiz:{q:'During osmosis, which particles pass through the semipermeable membrane?',o:['Sugar molecules','Solvent (water) molecules','Both','Neither'],a:1,e:'Only the solvent molecules pass through a semipermeable membrane.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=330,off=st===0?-90:-90*(1-ease(k(1,0,.6))),hs=lerp(250,130,ease(clamp(a(2)*.75+a(3)*.25)));
 s+=L.beaker(x,370,{w:210,h:150,level:.62,col:'#d6ecf7',label:'Pure water'});
 s+=L.stand(480,370,330,[[130+off,x+6]]);
 let g=`<g transform="translate(0 ${L.f(off)})"><path d="M${x-45} 300Q${x-48} 262 ${x-6} 250V60H${x+6}V250Q${x+48} 262 ${x+45} 300Z" fill="#fff" fill-opacity=".3"/>`;
 g+=`<path d="M${x-43} 299Q${x-46} 263 ${x-4} 252V${L.f(hs)}H${x+4}V252Q${x+46} 263 ${x+43} 299Z" fill="#ffd8a8" opacity=".75"/>`;
 g+=`<path d="M${x-45} 300Q${x-48} 262 ${x-6} 250V60M${x+6} 60V250Q${x+48} 262 ${x+45} 300" fill="none" stroke="${L.G}" stroke-width="2.2"/><path d="M${x-46} 301H${x+46}" stroke="#a0522d" stroke-width="3.5" stroke-dasharray="5 3"/><path d="M${x+6} 250H${x+18}" stroke="#e03131" stroke-width="2"/>`;
 if(st>=2)g+=L.arrow(x+30,250,x+30,L.f(hs+4),'#e03131',2,k(2,.1,.3));g+='</g>';s+=g;
 s+=L.callout(x+10,250+off,180,90,'Initial level',{op:st===0||st===1?1:0});
 s+=L.callout(x,hs+off,170,90,st===3?'Rise stops (π balanced)':'Level rises',{op:st>=2&&st<4?1:0,col:'#e03131'});
 s+=L.callout(x+40,300+off,560,330,'Semipermeable membrane',{op:st===1?k(1,.6,.7):0,col:'#a0522d'});
 if(st===4){const e=k(4,0,.3);let c=`<rect x="600" y="80" width="80" height="180" fill="#ffe8cc" opacity=".6"/><path d="M600 80V260" stroke="#a0522d" stroke-width="5" stroke-dasharray="14 8"/>`;
  for(let i=0;i<16;i++){const base=L.rnd(i)*120,px=520+((base+T*25*(0.6+L.rnd(i+2)))%160),py=95+L.rnd(i+30)*150;c+=`<circle cx="${L.f(px)}" cy="${L.f(py)}" r="5" fill="#4dabf7" stroke="#fff"/>`}
  for(let i=0;i<5;i++){const px=625+L.rnd(i+50)*45+Math.sin(T+i)*4,py=110+i*30;c+=`<circle cx="${L.f(px)}" cy="${L.f(py)}" r="11" fill="#ff922b" stroke="#fff"/>`}
  s+=L.inset(600,170,90,c,'Water passes, sugar can’t',e)}
 return s}});

/* ===== Ch 2 Electrochemistry ===== */
EXP.push({id:'c12-daniell',cls:12,ch:2,chTitle:'Electrochemistry',title:'The Daniell cell',
aim:'To set up a Daniell cell and measure its EMF.',
materials:['Zinc rod in 1 M ZnSO₄','Copper rod in 1 M CuSO₄','Two beakers','Salt bridge (KCl in agar)','Voltmeter','Connecting wires'],
steps:[['Two half-cells','Dip a zinc rod in ZnSO₄ solution and a copper rod in CuSO₄ solution.'],['Connect through a voltmeter','Join the rods with wires through a voltmeter. No reading yet — the circuit is not complete.'],['Add the salt bridge','Place a salt bridge between the beakers. The circuit completes and the voltmeter reads 1.10 V.'],['Electron flow','Electrons flow from Zn (anode) to Cu (cathode) through the wire. Zn dissolves, Cu is deposited.'],['Half-reactions','Anode: Zn → Zn²⁺ + 2e⁻ (oxidation). Cathode: Cu²⁺ + 2e⁻ → Cu (reduction).']],
obs:[[2,'Voltmeter shows ≈ 1.10 V'],[3,'Electrons flow Zn → Cu'],[4,'Zn rod wears away; Cu rod thickens']],
eq:'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)   E°cell = 1.10 V',
result:'A Daniell cell converts the chemical energy of a redox reaction into electrical energy.',
safety:'Copper sulphate is harmful; wash hands after use.',
quiz:{q:'What is the role of the salt bridge?',o:['Supplies electrons','Completes the circuit and keeps solutions neutral','Increases voltage','Acts as anode'],a:1,e:'It allows ion flow between half-cells, completing the circuit and maintaining electrical neutrality.'},
draw(S){const{a,k,T,s:st}=S;let s='';const zx=230,cx=570,on=k(2,.6,.9),wear=clamp(a(3)*.5+a(4)*.5);
 const zw=16-5*wear,cw=16+4*wear;
 const zIn=`<rect x="${L.f(zx-22-zw/2)}" y="190" width="${L.f(zw)}" height="160" rx="3" fill="#9aa5b1"/>`,cIn=`<rect x="${L.f(cx+22-cw/2)}" y="190" width="${L.f(cw)}" height="160" rx="3" fill="#c8743a"/>`;
 s+=L.beaker(zx,370,{w:160,h:130,level:.65,col:'#eef2f5',label:'ZnSO₄ (Zn anode −)',front:zIn});
 s+=L.beaker(cx,370,{w:160,h:130,level:.65,col:mix('#4f9ee8','#8fc0ee',wear*.6),alpha:.7,label:'CuSO₄ (Cu cathode +)',front:cIn});
 const wo=st>=1?k(1,0,.3):0,WL=[[zx-22,192],[zx-22,110],[338,110]],WR=[[462,110],[cx+22,110],[cx+22,192]];
 s+=`<g opacity="${L.f2(wo)}">`+L.wire(WL,'#343a40')+L.wire(WR,'#343a40')+L.meter(400,92,1.10*on,1.5,'V',{label:'Voltmeter'})+`</g>`;
 const by=st<2?-150:-150*(1-ease(k(2,0,.5)));
 if(st>=2)s+=`<g transform="translate(0 ${L.f(by)})"><path d="M270 330V215Q270 196 290 196H510Q530 196 530 215V330" fill="none" stroke="${L.G}" stroke-width="26" stroke-linecap="round" opacity=".5"/><path d="M270 330V215Q270 196 290 196H510Q530 196 530 215V330" fill="none" stroke="#fff4dc" stroke-width="22" stroke-linecap="round"/><text x="400" y="190" class="sm">Salt bridge (KCl)</text></g>`;
 if(st>=3){s+=L.flow([...WL,...WR],T,9,1,{col:'#fab005',r:6,lbl:'e',sp:.1});
  s+=L.flow([[512,320],[512,215],[495,202],[305,202],[288,215],[288,320]],T,5,1,{col:'#40c057',r:4.5,sp:.07,lbl:'−'});
  s+=L.flow([[288,320],[288,215],[305,208],[495,208],[512,215],[512,320]],T,5,1,{col:'#e64980',r:4.5,sp:.07,lbl:'+'})}
 s+=L.callout(400,120,610,40,'EMF = 1.10 V',{op:st===2?k(2,.9,1):0,col:'#2b8a3e'});
 s+=L.panel(40,40,250,['Anode (−): Zn → Zn²⁺ + 2e⁻','Cathode (+): Cu²⁺ + 2e⁻ → Cu'],{title:'Half-reactions',op:k(4,0,.3)});
 return s}});

/* ===== Ch 3 Chemical Kinetics ===== */
EXP.push({id:'c12-kinetics',cls:12,ch:3,chTitle:'Chemical Kinetics',title:'Effect of temperature on rate: disappearing cross',
aim:'To study how temperature affects the rate of reaction between sodium thiosulphate and hydrochloric acid.',
materials:['Sodium thiosulphate solution','Dilute HCl','Two conical flasks','Paper with a black cross','Stopwatch','Thermometer'],
steps:[['Set up','Place a conical flask with Na₂S₂O₃ solution on a paper marked with a cross. Look down at the cross from above.'],['Add acid at 25 °C','Add HCl and start the stopwatch at once.'],['Turning milky','Sulphur forms as a fine pale-yellow solid; the solution gets cloudy.'],['Cross disappears','Stop the clock when the cross can no longer be seen: 52 s at 25 °C.'],['Repeat at 40 °C','With warmer solution, the cross disappears in only 24 s — the rate roughly doubles for a 10–15 °C rise.']],
obs:[[2,'Solution becomes milky (sulphur)'],[3,'25 °C: cross hidden after 52 s'],[4,'40 °C: cross hidden after 24 s']],
eq:'Na₂S₂O₃ + 2HCl → 2NaCl + SO₂ + S↓ + H₂O',
result:'Rate of reaction increases with temperature because more molecules have energy ≥ activation energy.',
safety:'SO₂ is produced — work in a ventilated room.',
quiz:{q:'Rate of reaction ∝ 1/time here. If the cross disappears faster, the rate is…',o:['Lower','Higher','Unchanged','Zero'],a:1,e:'Shorter time means a faster reaction.'},
draw(S){const{a,k,T,s:st}=S;let s='';const sL=st<1?0:Math.min(52,52*clamp(a(1)*.15+a(2)*.45+a(3)*.4)),sR=st<4?0:24*k(4,.15,.85);
 const cL=Math.pow(sL/52,1.4),cR=Math.pow(sR/24,1.4);
 [[230,cL,sL,'25 °C'],[560,cR,sR,'40 °C']].forEach(([x,c,sec,t],i)=>{
  s+=`<rect x="${x-80}" y="366" width="160" height="10" fill="#fff"/><path d="M${x-14} 368l28 6M${x+14} 368l-28 6" stroke="#212529" stroke-width="2.5"/>`;
  s+=L.flask(x,370,{w:120,h:140,level:.4,col:'#f4f7f9',cloud:c*.95,cloudCol:'#f6edc4',label:`Na₂S₂O₃ at ${t}`});
  let top=`<rect x="${x-60}" y="${60}" width="120" height="120" fill="#ffffff"/><path d="M${x-28} 92L${x+28} 148M${x+28} 92L${x-28} 148" stroke="#212529" stroke-width="9" stroke-linecap="round"/><circle cx="${x}" cy="120" r="50" fill="#f6edc4" opacity="${L.f2(c*.98)}"/>`;
  s+=L.inset(x,120,52,top,'View from top',1);
  s+=L.stopwatch(x+100,250,sec);
 });
 if(st===1)s+=L.stream(150,220,215,240,'#f8f9fa',k(1,0,.4)<1?1:0,4);
 s+=L.callout(230,120,400,40,'Cross hidden: 52 s',{op:st===3?k(3,.8,.9):0,col:'#c92a2a'});
 s+=L.callout(560,120,400,40,'Only 24 s at 40 °C!',{op:st===4?k(4,.85,.95):0,col:'#c92a2a'});
 return s}});

/* ===== Ch 4 d- and f-Block Elements ===== */
EXP.push({id:'c12-dblock',cls:12,ch:4,chTitle:'The d- and f-Block Elements',title:'Coloured ions of transition metals',
aim:'To observe the colours of aqueous transition metal ions and relate colour to d–d transitions.',
materials:['CuSO₄','NiSO₄','FeCl₃','CoCl₂','KMnO₄','ZnSO₄ solutions','Six test tubes & rack'],
steps:[['Six empty tubes','Label six test tubes for Cu²⁺, Ni²⁺, Fe³⁺, Co²⁺, MnO₄⁻ and Zn²⁺.'],['Fill the solutions','Pour each solution: blue, green, yellow-brown, pink, purple and colourless.'],['Why coloured?','A d-electron absorbs part of white light to jump to a higher d-level. We see the complementary colour (Cu²⁺ absorbs orange-red → looks blue).'],['Colourless ions','Zn²⁺ (3d¹⁰) and Sc³⁺ (3d⁰) have no d–d transition possible, so they are colourless.'],['d-orbital splitting','In a complex, d orbitals split into t₂g and e_g. The gap Δ matches visible light energy.']],
obs:[[1,'Cu²⁺ blue, Ni²⁺ green, Fe³⁺ yellow-brown, Co²⁺ pink, MnO₄⁻ purple'],[3,'Zn²⁺ colourless (3d¹⁰)'],[4,'Colour due to d–d transitions']],
eq:'Colour seen = complementary to the light absorbed',
result:'Most transition metal ions are coloured because of d–d transitions in partly filled d orbitals.',
safety:'KMnO₄ stains; CoCl₂ and NiSO₄ are toxic — avoid skin contact.',
quiz:{q:'Why is Zn²⁺ colourless?',o:['It is a non-metal','Its 3d orbitals are completely filled (3d¹⁰)','It has no electrons','It is very small'],a:1,e:'A full 3d¹⁰ shell allows no d–d transition.'},
draw(S){const{a,k,T,s:st}=S;let s='';const I=[['Cu²⁺','#3b8ee0','3d⁹'],['Ni²⁺','#5cc46a','3d⁸'],['Fe³⁺','#d9a33a','3d⁵'],['Co²⁺','#e68aa8','3d⁷'],['MnO₄⁻','#8b2a9e','Mn(VII)'],['Zn²⁺','#eef3f6','3d¹⁰']];
 s+=L.rack(400,370,620);I.forEach(([n,c,d],i)=>{const x=150+i*100,lv=.55*k(1,i/6,(i+1)/6);s+=L.tube(x,358,{r:16,h:140,level:lv,col:c,alpha:.8});s+=L.text(x,394,n,{w:800})+L.text(x,410,d,{c:'xs'})});s+=L.rack(400,370,620,'front');
 if(st===1){const i=Math.min(5,Math.floor(a(1)*6)),u=a(1)*6-i;if(u<.9)s+=L.stream(150+i*100-40,170,150+i*100,230,I[i][1],1,4)}
 if(st===2){const e=k(2,0,.3);let g=`<g opacity="${L.f2(e)}"><path d="M20 250L134 282" stroke="#fff" stroke-width="10" opacity=".9"/><path d="M20 250L134 282" stroke="url(#rainbow)" stroke-width="6"/><path d="M166 282L280 250" stroke="#3b8ee0" stroke-width="6" stroke-linecap="round"/><text x="34" y="236" class="sm">white light</text><text x="250" y="236" class="sm">blue seen</text>`;
  g+=`<rect x="400" y="50" width="360" height="110" rx="14" fill="#fff" filter="url(#sh)"/><text x="420" y="76" class="pt">Absorption by Cu²⁺(aq)</text><rect x="420" y="96" width="320" height="22" fill="url(#rainbowH)"/><rect x="${420+ (600-400)/300*320}" y="96" width="${L.f(100/300*320)}" height="22" fill="#212529" opacity=".85"/><text x="580" y="140" class="sm">orange–red absorbed → we see blue</text></g>`;s+=g}
 s+=L.callout(650,250,660,110,'Zn²⁺ 3d¹⁰: colourless',{op:st===3?1:0});
 if(st===4){const e=k(4,0,.3),ph=(T*.5)%1;let g=`<g opacity="${L.f2(e)}"><rect x="400" y="40" width="360" height="160" rx="14" fill="#fff" filter="url(#sh)"/><text x="420" y="66" class="pt">Octahedral splitting</text>`;
  [0,1,2].forEach(i=>g+=`<rect x="${470+i*44}" y="150" width="36" height="22" rx="4" fill="#f1f3f5" stroke="#495057"/>`);[0,1].forEach(i=>g+=`<rect x="${492+i*44}" y="84" width="36" height="22" rx="4" fill="#f1f3f5" stroke="#495057"/>`);
  g+=`<text x="620" y="166" class="sm" text-anchor="start">t₂g</text><text x="620" y="100" class="sm" text-anchor="start">e_g</text><path d="M455 106V150" stroke="#e03131" stroke-width="1.5"/><text x="448" y="132" class="sm" text-anchor="end">Δo</text>`;
  const ey=ph<.5?161:ph<.75?lerp(161,95,(ph-.5)/.25):95;g+=`<circle cx="${ph<.5?488:510}" cy="${L.f(ey)}" r="6" fill="#1c7ed6"/>`;if(ph>.3&&ph<.6){let d='M680 130';for(let i=0;i<6;i++)d+=` q-5 ${i%2?8:-8} -10 0`;g+=`<path d="${d}" stroke="#fd7e14" stroke-width="2.4" fill="none"/><text x="700" y="120" class="sm">hν</text>`}
  s+=g+'</g>'}
 return s}});

/* ===== Ch 5 Coordination Compounds ===== */
EXP.push({id:'c12-complex',cls:12,ch:5,chTitle:'Coordination Compounds',title:'Forming the tetraamminecopper(II) complex',
aim:'To prepare the deep-blue complex [Cu(NH₃)₄]²⁺ by adding ammonia to copper sulphate solution.',
materials:['Copper sulphate solution','Aqueous ammonia','Test tube','Dropper','Clamp stand'],
steps:[['Copper sulphate','Take pale blue CuSO₄ solution: it contains [Cu(H₂O)₆]²⁺ ions.'],['A few drops of NH₃','A pale blue precipitate of copper(II) hydroxide forms.'],['Excess NH₃','Add more ammonia: the precipitate dissolves.'],['Deep blue solution','An intense deep-blue solution forms: tetraamminecopper(II) ions.'],['Structure','Four NH₃ ligands donate lone pairs to Cu²⁺, forming a square planar complex.']],
obs:[[1,'Pale blue precipitate'],[2,'Precipitate dissolves'],[3,'Deep blue solution'],[4,'[Cu(NH₃)₄]²⁺ — square planar']],
eq:'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓ ;  Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻',
result:'Ammonia, a stronger ligand, replaces water around Cu²⁺ forming the deep-blue complex [Cu(NH₃)₄]²⁺.',
safety:'Ammonia vapour is irritating — do not sniff directly.',
quiz:{q:'How many ligands surround Cu²⁺ in the deep-blue complex?',o:['2','4','6','8'],a:1,e:'[Cu(NH₃)₄]²⁺ has four ammonia ligands.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=320;
 const lv=.35+.08*k(1,0,1)+.17*k(2,0,1),ppt=st===1?k(1,.3,1):st===2?1-k(2,.2,.9):0,cloud=ppt*.75,col=st<2?'#8cc4ef':mixN(['#8cc4ef','#3d63d9','#1c2fa8'],st===2?k(2,.2,1)*.5:.5+k(3,0,.8)*.5);
 s+=L.stand(200,370,320,[[150,x-28]]);
 s+=L.tube(x,360,{r:26,h:220,level:lv,col,alpha:.8,cloud,cloudCol:'#bcd9ef',ppt:ppt*.6,pptCol:'#a5c8e4'});
 if(st===1||st===2)s+=L.dropper(x,118,{col:'#f8f9fa',drop:(S.p*(st===1?3:6))%1,fall:70});
 s+=L.callout(x,320,160,110,'Pale blue ppt Cu(OH)₂',{op:st===1?k(1,.5,.6):0});
 s+=L.callout(x,300,160,110,'Deep blue!',{op:st===3?k(3,.4,.5):0,col:'#1c2fa8'});
 s+=L.tag(x,74,'[Cu(H₂O)₆]²⁺','#4dabf7',st===0?1:0);
 if(st===4){const e=k(4,0,.3),cx=620,cy=210;let g=`<g opacity="${L.f2(e)}"><rect x="470" y="70" width="300" height="290" rx="18" fill="#fff" filter="url(#sh)"/>`;
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([dx,dy])=>{const nx=cx+dx*70,ny=cy+dy*70;g+=`<path d="M${cx} ${cy}L${nx} ${ny}" stroke="#495057" stroke-width="3"/><circle cx="${nx}" cy="${ny}" r="20" fill="#4c6ef5"/><text x="${nx}" y="${ny+5}" class="tg">NH₃</text>`});
  g+=`<circle cx="${cx}" cy="${cy}" r="24" fill="#d9480f"/><text x="${cx}" y="${cy+5}" class="tg">Cu</text><text x="${cx+110}" y="${cy-105}" class="lb">2+</text><path d="M${cx-105} 115V305M${cx+105} 115V305" stroke="#343a40" stroke-width="2" fill="none"/><text x="${cx}" y="340" class="lb">Square planar [Cu(NH₃)₄]²⁺</text></g>`;s+=g}
 return s}});

/* ===== Ch 6 Haloalkanes and Haloarenes ===== */
EXP.push({id:'c12-halide',cls:12,ch:6,chTitle:'Haloalkanes and Haloarenes',title:'Identifying the halogen in a haloalkane',
aim:'To identify Cl, Br and I in haloalkanes by hydrolysis followed by the silver nitrate test.',
materials:['1-Chlorobutane','1-Bromobutane','1-Iodobutane','Aqueous NaOH','Dilute HNO₃','AgNO₃ solution','Water bath'],
steps:[['Three haloalkanes','Take R–Cl, R–Br and R–I in three test tubes.'],['Hydrolyse','Add aqueous NaOH and warm in a water bath: R–X + OH⁻ → R–OH + X⁻.'],['Acidify','Add dilute HNO₃ to remove excess OH⁻ (it would give brown Ag₂O).'],['Add AgNO₃','Precipitates form: yellow AgI first, then cream AgBr, then white AgCl.'],['Conclusion','Precipitate colour identifies the halogen. Reactivity: R–I > R–Br > R–Cl.']],
obs:[[3,'AgCl white, AgBr pale cream, AgI yellow'],[4,'R–I reacts fastest']],
eq:'R–X + NaOH → R–OH + NaX ;  X⁻ + Ag⁺ → AgX↓',
result:'The colour of the silver halide precipitate tells which halogen is present.',
safety:'Haloalkanes are volatile and harmful — use a fume hood.',
quiz:{q:'Which precipitate is yellow?',o:['AgCl','AgBr','AgI','AgF'],a:2,e:'Silver iodide is yellow and insoluble in ammonia.'},
draw(S){const{a,k,T,s:st}=S;let s='';const X=[290,420,550],N=['R–Cl','R–Br','R–I'],pc=['#ffffff','#efe0ad','#f5d33a'];
 const lv=.28+.17*k(1,0,.4)+.08*k(2,.2,.9)+.07*k(3,0,.4),cl=[k(3,.55,.95),k(3,.35,.7),k(3,.15,.45)].map(v=>st>3?1:v);
 s+=L.rack(420,370,380);X.forEach((x,i)=>{s+=L.tube(x,358,{r:17,h:150,level:lv,col:'#f4f7f9',cloud:cl[i]*.85,cloudCol:pc[i],ppt:cl[i]*.6,pptCol:pc[i],T,bubbles:st===1?.4:0,label:N[i]})});s+=L.rack(420,370,380,'front');
 const bath=st===1?k(1,0,.2)*(1-k(1,.85,1)):0;if(bath>0)s+=`<g opacity="${L.f2(bath)}">`+L.beaker(420,372,{w:440,h:90,level:.75,col:'#cfe8f5',alpha:.45,T,bubbles:.6,marks:false})+L.tag(420,250,'Water bath ~60 °C','#e8590c')+`</g>`;
 if(st===1&&k(1,0,.4)<1)s+=visit({...S,a:i=>k(1,0,.4)},1,3,X,170,'#f8f9fa');
 s+=visit(S,2,3,X,170,'#f8f9fa')+visit({...S,a:i=>k(3,0,.45)},3,3,X,170,'#f1f3f5');
 const e=k(4,0,.3);s+=L.tag(X[0],120,'AgCl white','#868e96',e)+L.tag(X[1],80,'AgBr cream','#c9a227',e)+L.tag(X[2],120,'AgI yellow','#e0a800',e);
 return s}});

/* ===== Ch 7 Alcohols, Phenols and Ethers ===== */
EXP.push({id:'c12-phenol',cls:12,ch:7,chTitle:'Alcohols, Phenols and Ethers',title:'Distinguishing phenol and ethanol',
aim:'To distinguish phenol from ethanol using the neutral FeCl₃ test, and to show that alcohols react with sodium.',
materials:['Ethanol','Phenol solution','Neutral FeCl₃ solution','Small piece of sodium','Test tubes','Droppers'],
steps:[['Two tubes','Take ethanol in tube A and aqueous phenol in tube B.'],['Add FeCl₃','Add a few drops of neutral ferric chloride solution to both.'],['Violet colour','Tube B (phenol) turns violet; tube A (ethanol) only shows the pale yellow of FeCl₃.'],['Sodium test','Drop a small piece of sodium into ethanol (tube C): bubbles of hydrogen gas.'],['Summary','Phenols give a violet colour with FeCl₃. Alcohols (and phenols) release H₂ with sodium.']],
obs:[[2,'Phenol: violet colour'],[2,'Ethanol: no violet colour'],[3,'Ethanol + Na: effervescence (H₂)']],
eq:'6C₆H₅OH + Fe³⁺ → [Fe(OC₆H₅)₆]³⁻ (violet) + 6H⁺ ;  2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑',
result:'The neutral FeCl₃ test identifies phenol; reaction with sodium shows the acidic O–H hydrogen of alcohols.',
safety:'Phenol is corrosive to skin; sodium must be handled with forceps only.',
quiz:{q:'Which compound gives a violet colour with neutral FeCl₃?',o:['Ethanol','Phenol','Diethyl ether','Acetone'],a:1,e:'Phenols form a violet complex with Fe³⁺.'},
draw(S){const{a,k,T,s:st}=S;let s='';const X=[250,410];
 s+=L.rack(330,370,300);
 s+=L.tube(X[0],358,{r:18,h:150,level:.4+.06*k(1,0,.5),col:st>=2||k(1,.4,.6)>0?mix('#f4f7f9','#f3e2a0',k(1,.3,.6)):'#f4f7f9',alpha:.8,label:'A: ethanol'});
 s+=L.tube(X[1],358,{r:18,h:150,level:.4+.06*k(1,.5,1),col:mix(mix('#f4f7f9','#f3e2a0',k(1,.8,1)),'#6b2fa0',k(2,0,.6)),alpha:.8,label:'B: phenol'});
 s+=L.rack(330,370,300,'front');s+=visit(S,1,2,X,170,'#e3b04b');
 s+=L.rack(620,370,100);const na=k(3,.1,.4),gas=st===3?k(3,.35,.9)+0:st>3?.6:0;
 s+=L.tube(620,358,{r:18,h:150,level:.45,col:'#f4f7f9',T,bubbles:gas,bn:16,label:'C: ethanol + Na',inside:st>=3&&na>=1?`<rect x="-5" y="${-14}" width="10" height="7" rx="2" fill="#adb5bd"/>`:''});s+=L.rack(620,370,100,'front');
 if(st===3&&na<1)s+=`<rect x="615" y="${L.f(lerp(120,330,ease(na)))}" width="10" height="7" rx="2" fill="#adb5bd"/>`;
 s+=L.callout(X[1],300,520,110,'Violet colour!',{op:st===2?k(2,.5,.6):0,col:'#6b2fa0'});
 s+=L.callout(620,280,700,150,'H₂ bubbles',{op:st===3?k(3,.5,.6):0});
 const e=k(4,0,.3);s+=L.tag(X[0],100,'No violet','#495057',e)+L.tag(X[1],100,'Phenol ✓','#6b2fa0',e)+L.tag(620,100,'H₂ released','#2b8a3e',e);
 return s}});

/* ===== Ch 8 Aldehydes, Ketones and Carboxylic Acids ===== */
EXP.push({id:'c12-tollens',cls:12,ch:8,chTitle:'Aldehydes, Ketones and Carboxylic Acids',title:'Tollens’ test: the silver mirror',
aim:'To distinguish an aldehyde from a ketone using Tollens’ reagent.',
materials:['AgNO₃ solution','NaOH solution','Dilute NH₃','Acetaldehyde (ethanal)','Acetone (propanone)','Clean test tubes','Water bath'],
steps:[['Make Tollens’ reagent','Add NaOH to AgNO₃ (brown precipitate of Ag₂O), then add ammonia drop by drop until it just dissolves.'],['Add the samples','Put Tollens’ reagent in two tubes. Add ethanal to A and propanone to B.'],['Warm','Warm both tubes in a water bath at about 60 °C for a few minutes.'],['Silver mirror','A shiny silver mirror forms on the walls of tube A. Tube B shows no change.'],['Conclusion','Aldehydes reduce Tollens’ reagent to metallic silver; ketones do not.']],
obs:[[0,'Brown ppt dissolves in NH₃ → clear Tollens’ reagent'],[3,'A: silver mirror'],[3,'B: no change']],
eq:'RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag↓ + 2H₂O + 4NH₃',
result:'Tollens’ test is positive for aldehydes (silver mirror) and negative for ketones.',
safety:'Prepare Tollens’ reagent fresh and wash it away after use — on standing it can form explosive compounds.',
quiz:{q:'In Tollens’ test, the aldehyde is…',o:['Reduced','Oxidised to a carboxylate','Unchanged','Hydrolysed'],a:1,e:'The aldehyde is oxidised; Ag⁺ is reduced to silver metal.'},
draw(S){const{a,k,T,s:st}=S;let s='';
 const brown=st===0?k(0,.05,.35)*(1-k(0,.55,.95)):0;s+=L.beaker(120,370,{w:100,h:100,level:st===0?.45:.2,col:'#f4f7f9',cloud:brown*.9,cloudCol:'#8a5a2b',label:'Tollens’ reagent'});
 if(st===0)s+=L.dropper(120,200,{col:a(0)<.45?'#f8f9fa':'#e7f5ff',drop:(a(0)*5)%1,fall:70});
 s+=L.tripod(460,370,95,300)+L.lamp(460,370,st===2||st===3?1:0,T);
 const X=[400,520];
 s+=L.beaker(460,275,{w:300,h:110,level:.6,col:'#cfe8f5',alpha:.45,T,bubbles:st===2||st===3?.6:0,marks:false,
  inside:L.tube(X[0],268,{r:15,h:150,level:.42+.05*k(1,0,.5),col:'#f4f7f9',mirror:k(3,0,.85)+(st>3?1:0),label:''})+L.tube(X[1],268,{r:15,h:150,level:.42+.05*k(1,.5,1),col:'#f4f7f9'})+(st>=2?L.thermo(600,140,120,st===2?lerp(25,60,ease(a(2))):60,{rx:620,ry:140}):'')});
 s+=L.text(X[0],108,'A: ethanal',{w:800})+L.text(X[1],108,'B: propanone',{w:800});
 s+=visit(S,1,2,X,110,'#f8f9fa',40);
 s+=L.callout(X[0]-10,200,250,80,'Silver mirror!',{op:st>=3?k(3,.6,.7):0,col:'#495057'});
 s+=L.callout(X[1]+10,220,680,80,'No change',{op:st>=3?k(3,.6,.7):0});
 return s}});

/* ===== Ch 9 Amines ===== */
EXP.push({id:'c12-azo',cls:12,ch:9,chTitle:'Amines',title:'Azo dye test for aniline',
aim:'To test for an aromatic primary amine by diazotisation and coupling with β-naphthol.',
materials:['Aniline','Dilute HCl','Sodium nitrite (NaNO₂) solution','β-Naphthol in NaOH','Ice bath','Thermometer','Test tubes'],
steps:[['Cool aniline','Dissolve aniline in dilute HCl and cool the tube in an ice bath to 0–5 °C.'],['Diazotise','Add ice-cold NaNO₂ solution: benzenediazonium chloride forms (stable only when cold).'],['Coupling partner','In another tube take β-naphthol dissolved in NaOH.'],['Mix','Pour the cold diazonium solution into the alkaline β-naphthol: an orange-red dye forms at once.'],['Conclusion','Formation of the azo dye confirms an aromatic primary amine.']],
obs:[[0,'Temperature kept at 0–5 °C'],[3,'Orange-red precipitate (azo dye)']],
eq:'C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O ;  C₆H₅N₂⁺Cl⁻ + β-naphthol → orange-red azo dye',
result:'Aniline gives an orange-red azo dye: test for aromatic primary amines.',
safety:'Diazonium salts can decompose violently when warm or dry — keep them cold.',
quiz:{q:'Why must diazotisation be done at 0–5 °C?',o:['To make it faster','Diazonium salts decompose at higher temperature','To increase the yield of aniline','To dissolve NaNO₂'],a:1,e:'Arenediazonium salts are unstable above about 5 °C.'},
draw(S){const{a,k,T,s:st}=S;let s='';const bx=250;
 let ins='';for(let i=0;i<6;i++)ins+=L.ice(bx-70+i*28,L.bkY(370,110,.6)+10+(i%2)*8,22);
 const mv=st===3?ease(k(3,0,.35)):0,ang=st===3?95*ease(k(3,.3,.5)):0,ax=lerp(bx-20,505,mv),ayb=lerp(355,190,mv);
 const lvA=(.35+.15*k(1,.2,.8))*(st===3?1-k(3,.45,.9):1);
 s+=L.beaker(bx,370,{w:200,h:110,level:.6,col:'#e3f4ff',alpha:.5,marks:false,label:'Ice bath',inside:ins+(st<3?'':''),front:L.thermo(bx+60,200,160,lerp(20,3,ease(k(0,0,.7)))+(st>0?0:0),{rx:bx+80,ry:200})});
 s+=L.tube(ax,ayb,{r:16,h:170,level:lvA,col:st>=1?mix('#f4f7f9','#f5f0c8',k(1,.3,.9)):'#f4f7f9',angle:ang});
 if(st===1)s+=L.dropper(ax,150,{col:'#f8f9fa',drop:(a(1)*3)%1,fall:60});
 s+=L.rack(580,370,110);const dye=k(3,.45,1)+(st>3?1:0);s+=L.tube(580,358,{r:18,h:150,level:.4*k(2,0,.5)+.15*k(3,.45,.9),col:mix('#f6f1e4','#e2531f',clamp(dye)),alpha:.85,cloud:clamp(dye)*.4,cloudCol:'#ff6b2b',ppt:clamp(dye)*.5,pptCol:'#d9480f',label:'β-naphthol + NaOH'});s+=L.rack(580,370,110,'front');
 if(st===2)s+=L.stream(530,200,570,240,'#f6f1e4',k(2,0,.5)<1?1:0,4);
 s+=L.callout(bx+60,330,120,110,'0–5 °C',{op:st===0?k(0,.6,.7):0,col:'#1c7ed6'});
 s+=L.callout(580,300,700,150,'Orange-red azo dye',{op:st>=3?k(3,.7,.8)+(st>3?1:0):0,col:'#d9480f'});
 return s}});

/* ===== Ch 10 Biomolecules ===== */
EXP.push({id:'c12-biomolecules',cls:12,ch:10,chTitle:'Biomolecules',title:'Tests for starch and glucose',
aim:'To detect starch with iodine and a reducing sugar (glucose) with Benedict’s solution.',
materials:['Starch solution','Glucose solution','Iodine solution','Benedict’s reagent','Test tubes','Water bath with burner'],
steps:[['Two samples','Take starch solution in tube A and glucose solution in tube B (in a water bath).'],['Iodine test','Add a few drops of iodine to A: an intense blue-black colour appears — starch present.'],['Add Benedict’s','Add Benedict’s reagent (blue) to tube B.'],['Heat','Heat the water bath. The colour changes: blue → green → yellow → orange.'],['Brick-red precipitate','A brick-red precipitate of Cu₂O forms — glucose is a reducing sugar.']],
obs:[[1,'Starch + iodine: blue-black'],[3,'Benedict’s: blue → green → yellow → orange'],[4,'Brick-red precipitate (Cu₂O)']],
eq:'Glucose (–CHO) reduces Cu²⁺ (blue) → Cu₂O↓ (brick red)',
result:'Iodine detects starch; Benedict’s test detects reducing sugars like glucose.',
safety:'Point the test tube away from people while heating.',
quiz:{q:'The brick-red precipitate in Benedict’s test is…',o:['CuO','Cu₂O','CuSO₄','Cu(OH)₂'],a:1,e:'Cu²⁺ is reduced to copper(I) oxide, Cu₂O.'},
draw(S){const{a,k,T,s:st}=S;let s='';
 s+=L.rack(200,370,120);s+=L.tube(200,358,{r:18,h:150,level:.4+.05*k(1,0,.5),col:mix('#f8f9fa','#1c1a4e',k(1,.35,.8)),alpha:.6+.3*k(1,.35,.8),cloud:.3*(1-k(1,.35,.8)),label:'A: starch'});s+=L.rack(200,370,120,'front');
 if(st===1)s+=L.dropper(200,170,{col:'#c27c0e',drop:(a(1)*3)%1,fall:60});
 s+=L.tripod(500,370,95,170)+L.lamp(500,370,st>=3?1:0,T);
 const hb=st>=3?k(3,.1,1)+(st>3?1:0):0,bcol=st<2?'#f4f7f9':st===2?mix('#f4f7f9','#3e7ed6',k(2,.2,.8)):mixN(['#3e7ed6','#4fb36a','#e0c341','#d9762f','#b5452a'],clamp(hb*.75+(st>3?k(4,0,1)*.25:0)));
 s+=L.beaker(500,275,{w:170,h:110,level:.6,col:'#cfe8f5',alpha:.45,T,bubbles:st>=3?.6:0,marks:false,
  inside:L.tube(500,268,{r:17,h:150,level:.38+.12*k(2,.2,.8),col:bcol,alpha:.85,ppt:st>=4?k(4,0,.8):0,pptCol:'#a33a22',cloud:st>=4?.3:0,cloudCol:'#c1502e'})});
 s+=L.text(500,108,'B: glucose',{w:800});
 if(st===2)s+=L.dropper(500,110,{col:'#3e7ed6',drop:(a(2)*3)%1,fall:40});
 s+=L.callout(200,300,120,120,'Blue-black: starch ✓',{op:st>=1?k(1,.8,.9):0,col:'#1c1a4e'});
 s+=L.callout(500,250,680,150,'Brick-red Cu₂O ✓',{op:st===4?k(4,.5,.6):0,col:'#a33a22'});
 return s}});
})();
