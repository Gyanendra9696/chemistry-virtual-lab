/* Class 6, 7, 8 — NCERT Curiosity */
(function(){const L=Lab,{clamp,lerp,ease,mix}=L;

/* ===== Class 6 · Ch 6 Materials Around Us ===== */
EXP.push({id:'c6-soluble',cls:6,ch:6,chTitle:'Materials Around Us',title:'Soluble or insoluble in water?',
aim:'To find out which materials dissolve in water and which do not.',
materials:['4 beakers with water','Salt','Sugar','Sand','Chalk powder','Spatula','Glass rod'],
steps:[['Set up','Take four beakers with equal amounts of water.'],['Add salt','Add a spoon of salt and stir. The crystals slowly disappear — salt dissolves.'],['Add sugar','Add a spoon of sugar and stir. Sugar also dissolves completely.'],['Add sand','Add sand and stir. The water turns muddy for a moment, then sand settles at the bottom.'],['Add chalk','Add chalk powder and stir. Water turns milky; slowly the chalk settles down.'],['Compare','Salt and sugar are soluble. Sand and chalk are insoluble in water.']],
obs:[[1,'Salt disappears in water'],[2,'Sugar disappears in water'],[3,'Sand settles at the bottom'],[4,'Chalk makes water milky, then settles'],[5,'Soluble: salt, sugar · Insoluble: sand, chalk']],
eq:'No new substance forms: dissolving is a physical change.',
result:'Salt and sugar are soluble in water; sand and chalk powder are insoluble.',
safety:'Do not taste anything in the laboratory, even salt or sugar.',
quiz:{q:'Which of these will NOT dissolve in water?',o:['Sugar','Common salt','Sand','Glucose'],a:2,e:'Sand particles do not mix into water; they settle at the bottom.'},
draw(S){const{a,k,T}=S;let s='';const X=[130,300,470,640],yb=370,h=125,lv=.56,yL=L.bkY(yb,h,lv);
 const names=['Salt','Sugar','Sand','Chalk'],cols=['#ffffff','#fff8e1','#d9a95f','#ffffff'];
 X.forEach((x,i)=>{const p=a(i+1),pour=k(i+1,0,.35),stir=k(i+1,.3,.8);const o={w:118,h,level:lv,col:'#cfe9f7',T,label:names[i]};
  if(i<2){o.ppt=p<.2?0:p<.4?(p-.2)/.2*.7:.7*(1-clamp((p-.4)/.45));o.pptCol=cols[i]}
  if(i===2){o.ppt=clamp((p-.25)/.35)*.9;o.pptCol='#d9a95f';o.cloud=p>.25&&p<1?.35*Math.sin(Math.PI*clamp((p-.25)/.7)):0;o.cloudCol='#e3c48c'}
  if(i===3){o.cloud=Math.max(0,clamp((p-.25)/.2)*.8-clamp((p-.55)/.45)*.45);o.ppt=clamp((p-.6)/.4)*.55;o.pptCol='#fafafa'}
  s+=L.beaker(x,yb,o);
  if(pour>0&&pour<1){s+=L.spatula(x-8,yb-h-32,-12-pour*28,{heap:1-pour,col:cols[i]});s+=L.grains(x-8,yb-h-28,yL,T,pour,{col:cols[i]})}
  s+=L.stirRod(x,yb-12,yb-h-34,T,stir);
 });
 s+=L.callout(130,yL+20,215,120,'Water in each beaker',{op:S.s===0?1:0});
 const e=k(5,0,.3);X.forEach((x,i)=>s+=L.tag(x,yb-h-30,i<2?'Soluble ✓':'Insoluble ✗',i<2?'#2b8a3e':'#c92a2a',e));
 return s}});

/* ===== Class 6 · Ch 8 A Journey through States of Water ===== */
EXP.push({id:'c6-states',cls:6,ch:8,chTitle:'A Journey through States of Water',title:'Ice → water → steam → water',
aim:'To observe melting, boiling and condensation of water and measure the temperatures.',
materials:['Ice cubes','Beaker','Tripod stand & wire gauze','Spirit lamp','Thermometer','Cold metal plate'],
steps:[['Ice in beaker','Put ice cubes in a beaker. The thermometer reads 0 °C.'],['Heat — melting','Heat gently. Ice melts into water. The temperature stays at 0 °C until all ice has melted.'],['Water warms up','Keep heating. The temperature of water rises steadily up to 100 °C.'],['Boiling','At 100 °C water boils: big bubbles form and steam rises. The temperature stays at 100 °C.'],['Condensation','Hold a cold plate above the steam. Steam cools and changes back into water droplets.']],
obs:[[1,'Ice melts at 0 °C'],[2,'Temperature rises to 100 °C'],[3,'Water boils at 100 °C, steam forms'],[4,'Droplets form on the cold plate']],
eq:'Ice (solid) ⇌ Water (liquid) ⇌ Steam (gas)',
result:'Water can change its state on heating and cooling. Melting point of ice is 0 °C; boiling point of water is 100 °C.',
safety:'Steam causes painful burns — never put your hand over boiling water.',
quiz:{q:'What happens to the temperature while ice is melting?',o:['It rises quickly','It stays at 0 °C','It falls below 0 °C','It jumps to 100 °C'],a:1,e:'Heat is used to change the state, so the temperature stays at 0 °C until all ice melts.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=380,yb=275,h=120,melt=a(1),lv=.1+.45*melt,yL=L.bkY(yb,h,lv);
 const temp=st<2?0:st===2?100*ease(a(2)):100;const on=st>=1?clamp(a(1)*6+(st>1?1:0)):0;
 s+=L.tripod(x,370,95,140)+L.lamp(x,370,on,T);
 let ins='';for(let i=0;i<5;i++){const sz=26*(1-melt*.97);ins+=L.ice(x-36+i*18,Math.min(yb-18-(i%2)*18,yL+10+(i%2)*12),sz)}
 ins+=L.thermo(x+34,yb-h-50,h+34,temp,{rx:x+60,ry:yb-h-44});
 const bub=st<2?0:st===2?Math.pow(a(2),3)*.4:1;
 s+=L.beaker(x,yb,{w:130,h,level:lv,col:'#d3ecf8',T,bubbles:bub,bn:22,br:2.4,bsp:1.1,inside:ins});
 const steamK=st>=3?clamp(a(3)*3):0;s+=L.steam(x-10,yb-h+10,steamK,T,{w:70,h:110,n:9});
 const pk=k(4,0,.3),px=lerp(740,x,ease(pk)),py=yb-h-70;
 if(st>=4){s+=`<rect x="${px-85}" y="${py}" width="170" height="9" rx="4" fill="url(#metal)"/><rect x="${px+80}" y="${py+1}" width="70" height="6" rx="3" fill="#495057"/>`;
  const n=Math.round(k(4,.3,.85)*14);for(let i=0;i<n;i++){s+=`<ellipse cx="${px-70+i*10}" cy="${py+12}" rx="3" ry="4" fill="#74c0fc" stroke="#339af0" stroke-width=".6"/>`}
  s+=L.drops(px-40,py+14,70,k(4,.6,1),4,'#74c0fc')}
 const state=st<1?0:st===1?melt:st===2?1:st===3?1+a(3):2;const nm=state<.5?'Solid · ice':state<1.5?'Liquid · water':'Gas · steam';
 s+=L.inset(120,140,78,L.particles(42,62,156,156,state,T,{n:24,r:7,col:'#4dabf7'}),nm);
 s+=L.callout(x-30,yL+8,180,330,'Melting at 0 °C',{op:st===1?1:0});
 s+=L.callout(x,yL,620,200,'Boiling at 100 °C',{op:st===3?1:0});
 s+=L.callout(px-20,py+14,620,300,'Condensation: water droplets',{op:st===4?k(4,.4,.6):0});
 return s}});

/* ===== Class 6 · Ch 9 Methods of Separation ===== */
EXP.push({id:'c6-separation',cls:6,ch:9,chTitle:'Methods of Separation in Everyday Life',title:'Separating sand and salt',
aim:'To separate a mixture of sand and common salt using dissolving, filtration and evaporation.',
materials:['Mixture of sand & salt','Water','Beakers','Funnel with filter paper','Stand','China dish','Tripod & spirit lamp'],
steps:[['The mixture','Take a mixture of sand and common salt in a beaker.'],['Dissolve','Add water and stir. Salt dissolves; sand does not.'],['Filter','Pour through a filter paper. Sand stays on the paper (residue). Clear salt water passes through (filtrate).'],['Evaporate','Heat the filtrate in a china dish. Water evaporates as vapour.'],['Salt crystals','When the water has evaporated, salt is left behind in the dish.']],
obs:[[1,'Salt dissolves, sand settles'],[2,'Sand left on filter paper; clear filtrate collected'],[3,'Water evaporates on heating'],[4,'White salt crystals remain in the dish']],
eq:'Mixture → (dissolve) → (filter) sand + salt solution → (evaporate) salt',
result:'Sand is separated by filtration and salt is recovered by evaporation.',
safety:'Hold the hot china dish only with tongs.',
quiz:{q:'The clear liquid that passes through the filter paper is called the…',o:['Residue','Filtrate','Solvent','Precipitate'],a:1,e:'The liquid that passes through is the filtrate; solids left behind form the residue.'},
draw(S){const{a,k,T,s:st}=S;let s='';
 const pk=k(2,0,.15),back=k(2,.9,1),mv=ease(pk)*(1-ease(back)),dx=175*mv,lift=110*mv,ang=58*ease(k(2,.12,.3))*(1-ease(k(2,.85,.95)));
 const lvA=a(1)*.5*(1-k(2,.2,.85)),sand=.75*(1-k(2,.25,.8));
 let insA=st===0||(st===1&&a(1)<.5)?L.specks(97,203,352,366,26,'#ffffff',3,1.6):'';
 s+=`<g transform="translate(${dx} ${-lift}) rotate(${ang} 205 245)">`+L.beaker(150,370,{w:110,h:125,level:lvA,col:'#d6ecf7',T,ppt:st<2?1:sand,pptCol:'#d9a95f',pptH:20,cloud:st===1?.3*Math.sin(Math.PI*a(1)):0,cloudCol:'#e3c48c',inside:insA,label:mv>0?'':'Sand + salt'})+`</g>`;
 if(ang>30&&k(2,.2,.85)<1)s+=L.stream(205+dx,245-lift,412,182,'#cfe8f5',1,5);
 s+=L.stirRod(150,358,215,T,st===1?k(1,.2,.8):0);
 s+=L.stand(520,370,260,[[238,426]]);
 const fl=Math.sin(Math.PI*k(2,.18,.95))*.7;s+=L.funnel(420,172,{level:fl,residue:k(2,.25,.8),rcol:'#d9a95f',drip:st===2?k(2,.3,1):0,nd:9,fall:62,col:'#cfe8f5'});
 const lvB=.42*k(2,.3,1)*(1-k(3,0,.2));s+=L.beaker(420,370,{w:110,h:105,level:lvB,col:'#d6ecf7',label:'Filtrate'});
 s+=L.tripod(660,370,95,120);const on=st===3?clamp(a(3)*8):0;s+=L.lamp(660,370,on,T);
 const dl=st>=3?.9*k(3,0,.2)*(1-k(3,.25,1)):0;s+=L.dish(660,275,124,{level:dl,crystals:k(3,.6,1)*.5+a(4)*.5,label:''});
 s+=L.steam(660,248,st===3?k(3,.15,.3)*(1-k(3,.85,1)):0,T,{w:60,h:80});
 s+=L.callout(420,222,300,95,'Sand = residue',{op:st===2?k(2,.5,.6):0});
 s+=L.callout(660,262,560,95,'Salt crystals',{op:k(4,0,.2)});
 s+=L.text(660,398,'China dish');
 return s}});

/* ===== Class 7 · Ch 2 Acidic, Basic, Neutral ===== */
EXP.push({id:'c7-litmus',cls:7,ch:2,chTitle:'Exploring Substances: Acidic, Basic, and Neutral',title:'Testing with litmus paper',
aim:'To classify lemon juice, soap solution and sugar solution as acidic, basic or neutral using litmus.',
materials:['Lemon juice','Soap solution','Sugar solution','Blue litmus paper','Red litmus paper','Droppers','White tile'],
steps:[['Set up','Keep the three solutions in test tubes. Place a blue and a red litmus strip in front of each.'],['Lemon juice','Put a drop on blue litmus → it turns red. Red litmus stays red.'],['Soap solution','Put a drop on red litmus → it turns blue. Blue litmus stays blue.'],['Sugar solution','No change on either strip.'],['Result','Lemon juice is acidic, soap solution is basic, sugar solution is neutral.']],
obs:[[1,'Lemon juice: blue → red'],[2,'Soap solution: red → blue'],[3,'Sugar solution: no change'],[4,'Acidic · Basic · Neutral']],
eq:'Acids turn blue litmus red · Bases turn red litmus blue',
result:'Lemon juice is acidic, soap solution is basic and sugar solution is neutral.',
safety:'Use a fresh dropper for each solution so they do not mix.',
quiz:{q:'A solution turns red litmus blue. The solution is…',o:['Acidic','Basic','Neutral','Salty'],a:1,e:'Bases turn red litmus blue.'},
draw(S){const{a,k,T,s:st}=S;let s='';const X=[240,400,560],cols=['#f7e98e','#eef3f8','#fbfbf6'],names=['Lemon juice','Soap soln.','Sugar soln.'];
 s+=L.rack(400,230,440);X.forEach((x,i)=>s+=L.tube(x,218,{r:15,h:118,level:.62,col:cols[i],cloud:i===1?.35:0}));s+=L.rack(400,230,440,'front');
 X.forEach((x,i)=>s+=L.text(x,86,names[i],{w:700}));
 s+=`<rect x="140" y="262" width="520" height="94" rx="10" fill="#fff" stroke="#dee2e6" filter="url(#sh)"/>`;
 const B='#3b6fd8',R='#e8595c',tgt=[[R,R],[B,B],[B,R]];
 X.forEach((x,i)=>{const q=a(i+1),cb=k(i+1,.48,.62),cr=k(i+1,.73,.87);
  [[x-24,B,tgt[i][0],cb],[x+24,R,tgt[i][1],cr]].forEach(([sx,base,to,c])=>{s+=`<rect x="${sx-10}" y="272" width="20" height="72" rx="3" fill="${base}"/>`;if(q>.4||st>i+1){s+=`<ellipse cx="${sx}" cy="300" rx="9" ry="11" fill="${mix(base,to,c)}" stroke="#ffffff" stroke-opacity=".5"/>`}});
  if(q>0&&q<1){let dx,dy;if(q<.18){dx=x;dy=lerp(70,150,q/.18)}else if(q<.32){const u=ease((q-.18)/.14);dx=lerp(x,x-24,u);dy=lerp(150,262,u)}else if(q<.5){dx=x-24;dy=262}else if(q<.62){const u=ease((q-.5)/.12);dx=lerp(x-24,x+24,u);dy=262}else if(q<.78){dx=x+24;dy=262}else{dx=x+24;dy=lerp(262,90,ease((q-.78)/.22))}
   s+=L.dropper(dx,dy,{col:cols[i],drop:q<.5?k(i+1,.33,.47):k(i+1,.63,.75),fall:30,fill:.5})}
 });
 s+=L.text(400,370,'Blue / Red litmus strips',{c:'sm'});
 const e=k(4,0,.3);[['Acidic','#e03131'],['Basic','#1c7ed6'],['Neutral','#2b8a3e']].forEach(([t,c],i)=>s+=L.tag(X[i],402,t,c,e));
 return s}});

/* ===== Class 7 · Ch 4 Metals and Non-metals ===== */
EXP.push({id:'c7-conduct',cls:7,ch:4,chTitle:'The World of Metals and Non-metals',title:'Which materials conduct electricity?',
aim:'To test whether metals and non-metals conduct electricity using a simple circuit.',
materials:['Cell (1.5 V)','Torch bulb in holder','Connecting wires & clips','Iron nail','Copper wire','Sulphur lump','Coal piece'],
steps:[['Make the circuit','Connect the cell, bulb and two crocodile clips. Leave a gap between the clips.'],['Iron nail','Place an iron nail across the gap — the bulb glows.'],['Copper wire','Copper wire also completes the circuit — the bulb glows.'],['Sulphur','A lump of sulphur does not let current flow — no glow.'],['Coal','Coal (a form of carbon) — the bulb does not glow.']],
obs:[[1,'Iron: bulb glows'],[2,'Copper: bulb glows'],[3,'Sulphur: no glow'],[4,'Coal: no glow']],
eq:'Metals are good conductors · Most non-metals are poor conductors (graphite is an exception)',
result:'Metals like iron and copper conduct electricity; non-metals like sulphur and coal do not.',
safety:'Use only a low-voltage cell, never the mains supply.',
quiz:{q:'Which non-metal is a good conductor of electricity?',o:['Sulphur','Graphite','Phosphorus','Iodine'],a:1,e:'Graphite (a form of carbon) conducts electricity, unlike most non-metals.'},
draw(S){const{a,k,T,s:st}=S;let s='';
 const items=[['Iron nail',1],['Copper wire',1],['Sulphur',0],['Coal',0]];const cur=st>=1?st-1:-1,p=st>=1?a(st):0;
 const yItem=lerp(230,338,ease(clamp(p/.3))),on=cur>=0&&items[cur][1]?k(st,.3,.45):0;
 const W1=[[222,300],[300,300],[300,215],[392,215],[392,190]],W2=[[408,190],[408,215],[560,215],[560,326]],W3=[[690,326],[690,250],[760,250],[760,402],[110,402],[110,300],[136,300]];
 s+=L.wire(W1)+L.wire(W2)+L.wire(W3,'#1c7ed6')+L.cell(180,300)+L.bulb(400,155,on);
 s+=`<rect x="552" y="322" width="16" height="14" rx="3" fill="#868e96"/><rect x="682" y="322" width="16" height="14" rx="3" fill="#868e96"/>`;
 s+=L.flow([...W2,[625,338],...W3,...W1],T,22,on,{col:'#ffd43b',r:3.2,sp:.08});
 if(cur>=0){const y=yItem;if(cur===0)s+=`<rect x="548" y="${y-4}" width="150" height="8" rx="3" fill="#868e96"/><rect x="544" y="${y-9}" width="8" height="18" rx="2" fill="#6c757d"/><path d="M698 ${y-4}L712 ${y}L698 ${y+4}Z" fill="#868e96"/>`;
  if(cur===1)s+=`<path d="M548 ${y}C590 ${y-14} 640 ${y+14} 702 ${y}" stroke="#d9480f" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(cur===2)s+=`<path d="M548 ${y}Q560 ${y-16} 600 ${y-14}Q650 ${y-20} 690 ${y-8}Q706 ${y+6} 680 ${y+12}Q620 ${y+16} 560 ${y+10}Q544 ${y+6} 548 ${y}Z" fill="#f2d43a" stroke="#d4a90b"/>`;
  if(cur===3)s+=`<path d="M548 ${y}Q566 ${y-18} 610 ${y-12}Q660 ${y-22} 696 ${y-6}Q708 ${y+8} 676 ${y+12}Q610 ${y+18} 558 ${y+10}Q542 ${y+6} 548 ${y}Z" fill="#2b2d31" stroke="#000"/>`;
  s+=L.text(625,y+(cur>1?40:30),items[cur][0],{w:700})}
 const done=[];for(let i=0;i<4;i++)if(a(i+1)>.45)done.push(`${items[i][0]} — ${items[i][1]?'glows ✓':'no glow ✗'}`);
 if(done.length)s+=L.panel(560,40,210,done,{title:'Results'});
 s+=L.callout(400,155,250,80,'Bulb glows: current flows',{op:on>.5?1:0,col:'#e67700'});
 return s}});

/* ===== Class 7 · Ch 5 Changes Around Us ===== */
EXP.push({id:'c7-magnesium',cls:7,ch:5,chTitle:'Changes Around Us: Physical and Chemical',title:'Burning a magnesium ribbon',
aim:'To show that burning magnesium is a chemical change that forms a new substance.',
materials:['Magnesium ribbon','Tongs','Spirit lamp','Watch glass','Beaker of water','Red litmus paper'],
steps:[['Hold the ribbon','Hold a clean magnesium ribbon with tongs near the flame.'],['It burns','The ribbon burns with a dazzling white light.'],['White ash','A white powder (ash) — magnesium oxide — is left. Collect it on a watch glass.'],['Mix with water','Dissolve the ash in a little water and stir.'],['Litmus test','Dip red litmus — it turns blue. The solution is basic (magnesium hydroxide).']],
obs:[[1,'Brilliant white flame'],[2,'White powder (magnesium oxide) forms'],[3,'Ash mixes with water'],[4,'Red litmus turns blue']],
eq:'2Mg + O₂ → 2MgO   ·   MgO + H₂O → Mg(OH)₂',
result:'Burning magnesium forms new substances (MgO, then Mg(OH)₂). It is a chemical change.',
safety:'Never look directly at burning magnesium — the light can hurt your eyes.',
quiz:{q:'Why is burning of magnesium a chemical change?',o:['It changes shape','A new substance is formed','It can be reversed','Only the state changes'],a:1,e:'Magnesium oxide, a new substance with new properties, is formed.'},
draw(S){const{a,k,T,s:st}=S;let s='';
 s+=L.lamp(230,370,1,T);
 const inT=ease(k(0,0,.6)),dx0=lerp(140,0,inT),mv=ease(k(2,0,.5)),dx=dx0+mv*170,dy=mv*70,burn=k(1,.05,.95);
 const tx=255+dx,ty=272+dy;
 const glowOn=st===1?Math.sin(Math.PI*clamp(a(1)*1.05)):0;
 s+=`<rect width="800" height="440" fill="#ffffff" opacity="${L.f2(glowOn*.18)}"/>`;
 const rl=60,E=tx-rl,bx=E+rl*burn,showR=st<2||mv<.95;
 if(showR){s+=`<path d="M${L.f(bx)} ${L.f(ty+6-6*burn)}L${tx} ${ty}" stroke="#9aa3ad" stroke-width="4" stroke-linecap="round"/>`;if(st>=1)s+=`<path d="M${E} ${ty+6}L${L.f(bx)} ${L.f(ty+6-6*burn)}" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>`}
 if(st===1&&burn>0&&burn<1){s+=L.glow(bx,ty+4,34,'#ffffff',1)+L.glow(bx,ty+4,18,'#e7f5ff',1)+L.burst(bx,ty+4,(T*3)%1,'#ffffff',10,34)}
 s+=`<path d="M${tx} ${ty}L${tx+150} ${ty-40}M${tx} ${ty+4}L${tx+150} ${ty-30}" stroke="#495057" stroke-width="4" stroke-linecap="round"/>`;
 const heap=k(2,.5,1)*(1-k(3,0,.3));s+=L.watchGlass(410,370,110,{heap:Math.max(heap,0),col:'#ffffff',label:'Watch glass'});
 s+=L.grains(410,ty+8,358,T,st===2?k(2,.5,.95):0,{col:'#fff'});
 const sp=k(3,0,.45),spx=lerp(410,590,ease(sp)),spy=lerp(355,215,ease(sp));if(st===3&&sp<1)s+=L.spatula(spx,spy,-20,{heap:1});
 s+=L.grains(590,218,320,T,st===3?k(3,.45,.7):0,{col:'#fff'});
 const strip=k(4,0,.4),sy=lerp(130,250,ease(strip)),turn=k(4,.45,.85);
 let ins='';if(st===4){ins=`<rect x="618" y="${sy}" width="20" height="100" rx="3" fill="#e8595c"/><rect x="618" y="${Math.max(sy,300)}" width="20" height="${Math.max(0,sy+100-Math.max(sy,300))}" fill="${mix('#e8595c','#3b6fd8',turn)}"/>`}
 s+=L.beaker(600,370,{w:120,h:120,level:.5,col:'#dcecf5',T,cloud:a(3)*.35,cloudCol:'#ffffff',label:'Water',front:ins});
 s+=L.stirRod(585,360,225,T,st===3?k(3,.65,.95):0);
 s+=L.callout(bx,ty+4,150,120,'Dazzling white light',{op:st===1?1:0});
 s+=L.callout(410,356,330,200,'White ash: MgO',{op:st===2?k(2,.7,.8):0});
 s+=L.callout(628,320,700,180,'Red → blue: basic',{op:k(4,.85,.95),col:'#1c7ed6'});
 return s}});

/* ===== Class 8 · Ch 7 Particulate Nature of Matter ===== */
EXP.push({id:'c8-diffusion',cls:8,ch:7,chTitle:'Particulate Nature of Matter',title:'Diffusion of potassium permanganate',
aim:'To show that particles of matter move and mix (diffuse), and that they move faster at higher temperature.',
materials:['Two beakers','Cold water','Hot water','Potassium permanganate crystals','Forceps'],
steps:[['Two beakers','Take cold water in one beaker and hot water in the other.'],['Add crystals','Gently drop one crystal of potassium permanganate into each beaker.'],['Colour spreads','Purple colour spreads on its own — much faster in hot water.'],['Particle view','Water particles keep moving and push the permanganate particles in all directions.'],['Uniform colour','Finally the colour is uniform: the particles have diffused evenly.']],
obs:[[1,'Crystal sinks to the bottom'],[2,'Purple streaks spread, faster in hot water'],[3,'Particles move randomly'],[4,'Whole beaker becomes evenly purple']],
eq:'Diffusion is faster when particles have more kinetic energy (higher temperature).',
result:'Particles of matter are always moving; diffusion is faster in hot water.',
safety:'Potassium permanganate stains skin — handle with forceps.',
quiz:{q:'Why does the colour spread faster in hot water?',o:['Hot water is lighter','Particles move faster at higher temperature','The crystal is bigger','Hot water has more space'],a:1,e:'Higher temperature means particles have more kinetic energy and move faster.'},
draw(S){const{a,k,T,s:st}=S;let s='';const u=a(2)+a(3)+a(4),RH=clamp(u/1.7),RC=clamp(u/3.4);
 [[230,RC,'Cold water'],[540,RH,'Hot water']].forEach(([x,R,lbl],i)=>{const yb=370,h=150,lv=.7,yL=L.bkY(yb,h,lv),drop=k(1,.1+i*.2,.45+i*.2);
  let pl='';if(drop>=1||st>1){for(let j=0;j<6;j++){const ang=-Math.PI/2+(L.rnd(j+i*9)-.5)*2.4,rr=12+R*(80+L.rnd(j)*40);pl+=`<circle cx="${L.f(x+Math.cos(ang)*rr*.6)}" cy="${L.f(yb-14+Math.sin(ang)*rr*.8)}" r="${L.f(10+R*55)}" fill="#8e2c8e" opacity="${L.f2(.55*(1-R*.55))}" filter="url(#blur10)"/>`}
   pl+=`<path d="M${x-4} ${yb-8}l4 -6l5 3l-1 5z" fill="#4a0d4f" opacity="${L.f2(1-R)}"/>`}
  s+=L.beaker(x,yb,{w:150,h,level:lv,col:mix('#d6ecf7','#c58bd2',R*.9),alpha:.6+R*.25,inLiquid:pl,label:lbl});
  if(drop>0&&drop<1){const yy=lerp(yb-h-40,yb-12,drop);s+=`<path d="M${x-4} ${yy}l4 -6l5 3l-1 5z" fill="#4a0d4f"/>`}
  if(i===1)s+=L.steam(x,yb-h+10,.5,T,{w:80,h:60,n:5});
 });
 s+=L.tag(230,190,'≈ 10 °C','#1c7ed6')+L.tag(540,190,'≈ 70 °C','#e8590c');
 let pc='';for(let i=0;i<34;i++){const px=310+L.rnd(i)*180+Math.sin(T*2+i)*10,py=40+L.rnd(i+30)*160+Math.cos(T*2.3+i*1.7)*10;pc+=`<circle cx="${L.f(px)}" cy="${L.f(py)}" r="6" fill="#74c0fc" stroke="#fff"/>`}
 for(let i=0;i<10;i++){const ang=L.rnd(i+7)*6.28,rr=8+RH*80*L.rnd(i+3)+Math.sin(T*3+i)*6;pc+=`<circle cx="${L.f(400+Math.cos(ang)*rr)}" cy="${L.f(120+Math.sin(ang)*rr)}" r="7" fill="#9c36b5" stroke="#fff"/>`}
 s+=L.inset(400,120,74,pc,'Particles mixing',st>=3?1:0);
 s+=L.callout(540,300,700,120,'Faster in hot water',{op:st===2?1:0,col:'#e8590c'});
 return s}});

/* ===== Class 8 · Ch 8 Elements, Compounds, Mixtures ===== */
EXP.push({id:'c8-iron-sulphur',cls:8,ch:8,chTitle:'Nature of Matter: Elements, Compounds, and Mixtures',title:'Iron + sulphur: mixture vs compound',
aim:'To compare a mixture of iron and sulphur with the compound iron sulphide formed on heating.',
materials:['Iron filings','Sulphur powder','Bar magnet','Watch glass','Test tube & holder','Spirit lamp'],
steps:[['Make a mixture','Mix iron filings (grey) and sulphur powder (yellow) on a watch glass.'],['Use a magnet','Bring a magnet close — iron filings are pulled out. Each part keeps its own properties.'],['Heat strongly','Heat some of the mixture strongly in a test tube.'],['New substance','It glows red-hot and forms a black solid — iron sulphide.'],['Magnet again','The black solid is not attracted by the magnet: it is a compound with new properties.']],
obs:[[1,'Iron separates from the mixture with a magnet'],[3,'Mixture glows; black solid forms'],[4,'Product is not attracted by magnet']],
eq:'Fe + S → FeS (iron sulphide)',
result:'In a mixture, components keep their properties; a compound has new properties and needs a chemical method to separate.',
safety:'Heat in a well-ventilated place; burning sulphur gives a choking gas.',
quiz:{q:'Iron sulphide is not attracted by a magnet because…',o:['Magnet is weak','Iron is lost on heating','It is a compound with new properties','Sulphur covers the iron'],a:2,e:'Iron and sulphur have combined chemically; FeS has its own properties.'},
draw(S){const{a,k,T,s:st}=S;let s='';const wx=200;
 s+=L.watchGlass(wx,370,150,{label:'Mixture'});
 const pull=k(1,.35,.85),my=lerp(40,250,ease(k(1,0,.35))),mag=st===1||(st>1);const myF=st>=2?lerp(my,40,ease(k(2,0,.3))):my;
 let sp='';for(let i=0;i<30;i++){const x0=wx-45+L.rnd(i)*90,y0=358-L.rnd(i+40)*8;sp+=`<circle cx="${L.f(x0)}" cy="${L.f(y0)}" r="2.4" fill="#f2d43a"/>`}
 for(let i=0;i<26;i++){const x0=wx-45+L.rnd(i+90)*90,y0=358-L.rnd(i+120)*8,tx=wx+(i%2?24:-24)+(L.rnd(i)-.5)*12,ty=myF+46+L.rnd(i+5)*8;const u=st>=1?ease(pull):0;sp+=`<rect x="${L.f(lerp(x0,tx,u))}" y="${L.f(lerp(y0,ty,u))}" width="5" height="2" fill="#495057" transform="rotate(${L.f(L.rnd(i)*180)} ${L.f(lerp(x0,tx,u))} ${L.f(lerp(y0,ty,u))})"/>`}
 if(st>=1)s+=L.magnet(wx,myF);s+=sp;
 s+=L.stand(650,370,260,[[205,548]]);s+=L.lamp(500,370,st===2||st===3?1:0,T);
 const glowK=st===3?Math.sin(Math.PI*clamp(a(3)*1.1)):0,c=st<3?'#a29a52':mix('#ff6b2b','#222222',k(3,.4,1));
 const ins=`<path d="M-10.5 -30Q0 -35 10.5 -30V-13A10.5 10.5 0 0 1 -10.5 -13Z" fill="${st>=3?c:'#a29a52'}"/>`+(st<3?L.specks(-9,9,-28,-8,12,'#f2d43a',2,1.4):'');
 s+=L.tube(490,286,{angle:30,h:130,inside:ins});
 if(glowK>0)s+=L.glow(496,272,24,'#ff8c42',glowK);
 const m2=k(4,0,.4);if(st===4)s+=L.magnet(lerp(760,560,ease(m2)),232,{angle:-60});
 s+=L.callout(wx,myF+40,360,120,'Iron is attracted',{op:st===1?k(1,.85,.95):0});
 s+=L.callout(496,272,320,220,'Glows red hot → black FeS',{op:st===3?k(3,.3,.45):0});
 s+=L.callout(520,270,560,90,'Not attracted: new compound',{op:k(4,.5,.65),col:'#c92a2a'});
 return s}});

/* ===== Class 8 · Ch 9 Solutes, Solvents, Solutions ===== */
EXP.push({id:'c8-saturated',cls:8,ch:9,chTitle:'The Amazing World of Solutes, Solvents, and Solutions',title:'Making a saturated solution',
aim:'To prepare a saturated solution of salt and see how temperature affects solubility.',
materials:['Beaker with 50 mL water','Common salt','Spatula','Glass rod','Thermometer','Tripod, gauze & spirit lamp'],
steps:[['Water at room temperature','Take 50 mL water at about 25 °C.'],['Add salt spoon by spoon','Add salt one spoon at a time and stir. It keeps dissolving — the solution is unsaturated.'],['Saturated!','After some spoons, extra salt stays at the bottom. No more can dissolve: the solution is saturated.'],['Heat it','Warm the solution. The undissolved salt now dissolves — solubility increases with temperature.'],['Cool it','As the hot solution cools, the extra salt comes out as crystals.']],
obs:[[1,'Salt dissolves on stirring'],[2,'Undissolved salt remains'],[3,'Extra salt dissolves when heated'],[4,'Crystals appear on cooling']],
eq:'Solute + Solvent → Solution  (salt + water → salt solution)',
result:'A saturated solution cannot dissolve more solute at that temperature; heating increases the solubility.',
safety:'Stir gently; do not touch the hot beaker.',
quiz:{q:'A solution that can dissolve more solute at the same temperature is…',o:['Saturated','Unsaturated','Supersaturated','Suspension'],a:1,e:'An unsaturated solution can still dissolve more solute.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=380,yb=275,h=120,yL=L.bkY(yb,h,.5);
 const cyc=(a(1)*6)%1,n=st===1?Math.min(6,Math.floor(a(1)*6)+1):st>=2?8:0;
 let ppt=0;if(st===1)ppt=cyc<.3?cyc/.3*.4:.4*(1-clamp((cyc-.3)/.5));if(st===2)ppt=k(2,.25,.6);if(st===3)ppt=1-k(3,.3,1);if(st===4)ppt=k(4,.2,1)*.9;
 const temp=st===3?lerp(25,60,ease(a(3))):st===4?lerp(60,25,ease(a(4))):25;
 s+=L.tripod(x,370,95,140)+L.lamp(x,370,st===3?clamp(a(3)*8):0,T);
 s+=L.beaker(x,yb,{w:130,h,level:.5,col:'#d6ecf7',T,ppt,pptCol:'#ffffff',pptH:20,inside:L.thermo(x+34,yb-h-50,h+34,temp,{rx:x+60,ry:yb-h-44})});
 const pour=st===1?(cyc<.35?cyc/.35:0):st===2?k(2,0,.3):0;if(pour>0&&pour<1){s+=L.spatula(x-20,yb-h-32,-14-pour*28,{heap:1-pour});s+=L.grains(x-20,yb-h-28,yL,T,pour)}
 s+=L.stirRod(x-14,yb-12,yb-h-34,T,st===1&&cyc>.3&&cyc<.9?.5:st===3?.5:0);
 const state=st<1?'Unsaturated':st===1?'Unsaturated':st===2&&a(2)>.5?'Saturated':st===2?'Unsaturated':st===3?(a(3)>.6?'Unsaturated (hot)':'Saturated'):'Crystals forming';
 s+=L.panel(560,60,210,[`Spoons added: ${n}`,`Temperature: ${Math.round(temp)} °C`,`${state}`],{title:'Lab notebook'});
 s+=L.callout(x,yb-8,200,200,'Undissolved salt',{op:st===2?k(2,.6,.7):0});
 s+=L.callout(x,yb-8,200,200,'Crystals reappear',{op:st===4?k(4,.6,.7):0});
 return s}});
})();
