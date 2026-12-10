/* Class 9 (NCERT Exploration) and Class 10 (NCERT Science) */
(function(){const L=Lab,{clamp,lerp,ease,mix}=L;

/* ===== Class 9 · Ch 5 Mixtures & Separation ===== */
EXP.push({id:'c9-chromatography',cls:9,ch:5,chTitle:'Exploring Mixtures and their Separation',title:'Paper chromatography of ink',
aim:'To separate the coloured components (dyes) present in black ink by paper chromatography.',
materials:['Filter paper strip','Black ink / sketch pen','Pencil','Tall jar','Water','Glass rod'],
steps:[['Spot the ink','Draw a pencil line near the bottom of the strip and put a small dot of black ink on it.'],['Hang in water','Hang the strip in a jar so that only its lower edge dips in water. The ink dot stays above the water.'],['Water rises','Water rises up the paper by capillary action, carrying the dyes with it.'],['Colours separate','Dyes that dissolve more and stick less travel farther, so the colours separate into bands.'],['The chromatogram','Remove and dry the strip. Each dye has its own Rf = distance moved by dye ÷ distance moved by water.']],
obs:[[2,'Solvent front rises up the strip'],[3,'Black ink splits into yellow, pink and blue bands'],[4,'Each colour has a different Rf value']],
eq:'Rf = distance moved by substance ÷ distance moved by solvent',
result:'Black ink is a mixture of several dyes; chromatography separates them.',
safety:'Keep the ink spot above the water level, or it will simply dissolve away.',
quiz:{q:'Why must the ink dot be kept above the water level?',o:['So the paper stays dry','So the ink does not just dissolve into the water','To make it dry faster','So that Rf becomes 1'],a:1,e:'If the dot is under water, the ink dissolves into the jar instead of moving up the paper.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=300,yb=370,h=250,lv=.07,yW=L.bkY(yb,h,lv);
 const drop=st===0?0:1-ease(k(1,0,.6)),off=drop*-70,fr=clamp(a(2)*.55+a(3)*.45),front=lerp(yW,140,fr),dot=332;
 const bands=[['#f2c94c',.82],['#e64980',.55],['#3b5bdb',.28]];
 let strip=`<g transform="translate(0 ${L.f(off)})"><rect x="${x-20}" y="112" width="40" height="${yW+10-112}" fill="#fffef8" stroke="#e9ecef"/>`;
 if(fr>0)strip+=`<rect x="${x-20}" y="${L.f(front)}" width="40" height="${L.f(yW+10-front)}" fill="#d0ebff" opacity=".55"/>`;
 strip+=`<path d="M${x-20} ${dot}H${x+20}" stroke="#868e96" stroke-width="1.2"/>`;
 const sp=fr>0?clamp((dot-front)/(dot-140)):0;
 if(sp<.05){const inkK=st===0?k(0,.3,.6):1;strip+=`<circle cx="${x}" cy="${dot}" r="5" fill="#212529" opacity="${L.f2(inkK)}"/>`}
 bands.forEach(([c,rf])=>{const y=dot-(dot-front)*rf;if(sp>.02)strip+=`<ellipse cx="${x}" cy="${L.f(y)}" rx="${L.f(8+sp*7)}" ry="${L.f(4+sp*5)}" fill="${c}" opacity="${L.f2(clamp(sp*2))}" filter="url(#blur2)"/>`});
 strip+=`</g>`;
 s+=L.beaker(x,yb,{w:150,h,level:lv,col:'#d0ebff',marks:false,label:'Jar with water',inside:strip});
 s+=`<rect x="${x-90}" y="${108+off}" width="180" height="6" rx="3" fill="url(#metal)"/>`;
 if(st===0){const pk=k(0,.1,.35);if(pk>0&&pk<1)s+=`<path d="M${x+6} ${dot-6}l40 -60" stroke="#212529" stroke-width="5" stroke-linecap="round"/>`}
 if(st>=2)s+=L.callout(x+20,front,470,front,'Solvent front',{op:k(2,.2,.4)*(st<4?1:0)});
 const e=k(4,0,.3);if(e>0){const X=600,top=90,bot=350,fy=top+20,dy=bot-40;let g=`<g opacity="${L.f2(e)}"><rect x="${X-40}" y="${top}" width="80" height="${bot-top}" rx="4" fill="#fffef8" stroke="#ced4da" filter="url(#sh)"/><path d="M${X-40} ${dy}H${X+40}" stroke="#868e96"/><path d="M${X-40} ${fy}H${X+40}" stroke="#4dabf7" stroke-dasharray="4 3"/>`;
  bands.forEach(([c,rf])=>{const y=dy-(dy-fy)*rf;g+=`<ellipse cx="${X}" cy="${y}" rx="18" ry="9" fill="${c}"/><text x="${X+52}" y="${y+5}" class="sm" text-anchor="start">Rf ≈ ${rf.toFixed(2)}</text>`});
  g+=`<text x="${X-52}" y="${fy+4}" class="sm" text-anchor="end">front</text><text x="${X-52}" y="${dy+4}" class="sm" text-anchor="end">start</text></g>`;s+=g}
 return s}});

/* ===== Class 9 · Ch 8 Journey Inside the Atom ===== */
EXP.push({id:'c9-rutherford',cls:9,ch:8,chTitle:'Journey Inside the Atom',title:'Rutherford’s gold foil experiment',
aim:'To understand how the alpha-particle scattering experiment revealed the nucleus of an atom.',
materials:['Alpha-particle source in lead box','Very thin gold foil','Circular zinc sulphide screen','Vacuum chamber'],
steps:[['Set up','A narrow beam of alpha particles (He²⁺) is aimed at a very thin gold foil, surrounded by a fluorescent screen.'],['Most pass straight','Most alpha particles go straight through the foil — an atom is mostly empty space.'],['Some are deflected','A few particles are deflected by small or large angles — they pass close to a concentrated positive charge.'],['Very few bounce back','About 1 in 20,000 bounces back — it hit something tiny, heavy and positive head-on.'],['Nuclear model','The atom has a tiny, dense, positively charged nucleus; electrons move around it in the empty space.']],
obs:[[1,'Most particles pass undeflected'],[2,'Some deflect by small angles'],[3,'Very few rebound (≈ 180°)'],[4,'Nucleus is tiny compared with the atom']],
eq:'Atom radius ≈ 10⁻¹⁰ m · Nucleus radius ≈ 10⁻¹⁵ m',
result:'Rutherford concluded that the positive charge and most of the mass of an atom are concentrated in a tiny nucleus.',
safety:'This is a thought/virtual experiment: alpha sources are radioactive.',
quiz:{q:'Most alpha particles passed straight through the gold foil. This shows that…',o:['The atom is solid','Most of the atom is empty space','Electrons are heavy','Gold is not a metal'],a:1,e:'Since most particles met nothing, most of the atom must be empty space.'},
draw(S){const{a,k,T,s:st}=S;let s='';const cx=420,cy=210,RS=165;
 s+=`<rect x="30" y="30" width="740" height="335" rx="22" fill="#0e1a2b"/><circle cx="${cx}" cy="${cy}" r="${RS}" fill="none" stroke="#38d9a9" stroke-width="5" stroke-dasharray="2 5" opacity=".7"/>`;
 s+=`<rect x="70" y="${cy-30}" width="70" height="60" rx="6" fill="#495057"/><rect x="132" y="${cy-5}" width="12" height="10" fill="#0e1a2b"/><circle cx="100" cy="${cy}" r="8" fill="#ff6b6b"/><text x="105" y="${cy+52}" class="dk">α source</text>`;
 s+=`<rect x="${cx-2}" y="${cy-70}" width="4" height="140" fill="#fcc419"/><text x="${cx}" y="${cy-80}" class="dk">Gold foil</text><text x="${cx+RS-6}" y="${cy-RS+30}" class="dk" text-anchor="end">ZnS screen</text>`;
 if(st>=1){const N=70;for(let i=0;i<N;i++){const r=L.rnd(i+3);let th;if(r<.85)th=(L.rnd(i+11)-.5)*6;else if(r<.95)th=(L.rnd(i+12)<.5?-1:1)*(10+L.rnd(i+13)*30);else if(r<.985)th=(L.rnd(i+14)<.5?-1:1)*(50+L.rnd(i+15)*70);else th=(L.rnd(i)<.5?-1:1)*172;
   const big=Math.abs(th)>45,mid=Math.abs(th)>4;if(st===1&&mid)continue;if(st===2&&big)continue;
   const u=(T*.42+L.rnd(i+100))%1,y0=cy+(L.rnd(i+7)-.5)*12;let px,py;
   if(u<.45){px=lerp(146,cx,u/.45);py=y0}else{const d=(u-.45)/.55*RS*1.05,t=th*Math.PI/180;px=cx+Math.cos(t)*d;py=y0+Math.sin(t)*d}
   const dd=Math.hypot(px-cx,py-cy);if(dd<RS-3){s+=`<circle cx="${L.f(px)}" cy="${L.f(py)}" r="3.2" fill="${big&&st>=3?'#ff922b':'#ff6b6b'}"/>`}
   else{const fade=clamp(1-(dd-RS)/18);if(fade>0)s+=`<circle cx="${L.f(cx+(px-cx)*RS/dd)}" cy="${L.f(cy+(py-cy)*RS/dd)}" r="7" fill="#96f2d7" opacity="${L.f2(fade)}" filter="url(#blur2)"/>`}}}
 s+=L.callout(560,cy,640,90,'Most go straight',{op:st===1?1:0});
 s+=L.callout(cx+40,cy-40,640,90,'Some are deflected',{op:st===2?1:0});
 s+=L.callout(cx-60,cy+10,230,90,'Very few bounce back!',{op:st===3?1:0,col:'#e8590c'});
 if(st===4){const e=k(4,0,.3);let c='';for(let i=0;i<4;i++){const gx=560+(i%2)*90,gy=130+Math.floor(i/2)*90;c+=`<circle cx="${gx}" cy="${gy}" r="42" fill="#fff3bf" stroke="#fcc419" stroke-dasharray="3 3"/><circle cx="${gx}" cy="${gy}" r="3" fill="#e03131"/>`}
  c+=`<path d="M520 112H700M520 205C580 205 595 190 600 178" stroke="#ff6b6b" stroke-width="2" fill="none"/><path d="M520 160H644Q648 163 520 166" stroke="#ff922b" stroke-width="2" fill="none"/>`;
  s+=L.inset(600,175,95,c,'Tiny nucleus, mostly empty space',e)}
 return s}});

/* ===== Class 9 · Ch 9 Atomic Foundations of Matter ===== */
EXP.push({id:'c9-conservation',cls:9,ch:9,chTitle:'Atomic Foundations of Matter',title:'Law of conservation of mass',
aim:'To verify that mass is neither created nor destroyed in a chemical reaction.',
materials:['Conical flask','Barium chloride solution','Sodium sulphate solution in a small ignition tube','Thread & cork','Weighing balance'],
steps:[['Set up','Put barium chloride solution in a conical flask. Hang a small tube of sodium sulphate solution inside with a thread and close the cork.'],['Weigh','Weigh the whole flask: the balance reads 152.40 g.'],['Mix','Tilt and swirl the flask so the two solutions mix. The cork stays on — nothing escapes.'],['Reaction','A white precipitate of barium sulphate forms — a chemical reaction has taken place.'],['Weigh again','Weigh again: still 152.40 g. The total mass did not change.']],
obs:[[1,'Initial mass 152.40 g'],[3,'White precipitate (BaSO₄) forms'],[4,'Final mass 152.40 g — unchanged']],
eq:'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl',
result:'Mass of reactants = mass of products. This verifies the law of conservation of mass.',
safety:'Barium compounds are poisonous — wash hands after use.',
quiz:{q:'Why must the cork stay on during this experiment?',o:['To keep it warm','So no matter enters or leaves the flask','To speed up the reaction','To keep the precipitate white'],a:1,e:'In a closed system, mass before and after can be compared fairly.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=400,pan=318;
 const place=st===0?ease(k(0,.15,.6)):1,lift=st===2?70*Math.sin(Math.PI*k(2,0,1))+(k(2,.15,.85)>0&&k(2,.15,.85)<1?0:0):0,ang=st===2&&k(2,.15,.85)>0&&k(2,.15,.85)<1?24*Math.sin(T*4.5):0;
 const yOff=(1-place)*-90-lift;const mixK=k(2,.3,.8),cloud=st<2?0:st===2?mixK*.55:.55*(1-k(3,.3,1))+.15,ppt=st>=3?k(3,.2,1):0;
 const tubeIn=`<path d="M${x} 168V212" stroke="#adb5bd" stroke-width="1.2"/>`+L.tube(x,276,{r:8,h:62,level:.6*(1-mixK),col:'#e7f5ff'});
 s+=`<g transform="translate(0 ${L.f(yOff)})">`+L.flask(x,pan,{w:130,h:150,nw:34,level:.33+(mixK>0?.03:0),col:'#cfe6f5',cloud,cloudCol:'#ffffff',ppt,pptCol:'#ffffff',angle:ang,cork:true,inside:tubeIn})+`</g>`;
 const rd=(st===0&&place<1)||(st===2&&lift>4)?'0.00':'152.40';s+=L.balance(x,370,rd);
 s+=L.callout(x-30,350,200,120,'Initial mass: 152.40 g',{op:st===1?1:0});
 s+=L.callout(x,300,200,120,'White ppt: BaSO₄',{op:st===3?k(3,.3,.4):0});
 s+=L.callout(x-30,350,200,120,'Final mass: 152.40 g ✓',{op:st===4?1:0,col:'#2b8a3e'});
 s+=L.panel(560,60,220,['BaCl₂ + Na₂SO₄','→ BaSO₄↓ + 2NaCl','Mass before = mass after'],{title:'Equation',op:k(4,.2,.5)});
 return s}});

/* ===== Class 10 · Ch 1 Chemical Reactions and Equations ===== */
EXP.push({id:'c10-displacement',cls:10,ch:1,chTitle:'Chemical Reactions and Equations',title:'Iron nail in copper sulphate solution',
aim:'To observe a displacement reaction between iron and copper sulphate solution.',
materials:['Two test tubes (A & B)','Copper sulphate solution','Two iron nails cleaned with sandpaper','Thread','Stand'],
steps:[['Two test tubes','Take about 10 mL copper sulphate solution in tubes A and B. Both are blue.'],['Dip the nail','Tie an iron nail with thread and dip it in tube A. Keep another nail aside. Tube B is the reference.'],['Wait 20 minutes','Leave it undisturbed for about 20 minutes.'],['Colour change','The blue colour of the solution in A fades to pale green.'],['Compare','Take out the nail: it has a brownish coating of copper. Tube B is still blue.']],
obs:[[2,'Brown coating appears on the iron nail'],[3,'Blue solution turns pale green'],[4,'Tube B (reference) remains blue']],
eq:'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
result:'Iron is more reactive than copper, so it displaces copper from copper sulphate. This is a displacement reaction.',
safety:'Copper sulphate is harmful if swallowed; wash your hands afterwards.',
quiz:{q:'Why does the solution turn pale green?',o:['Copper sulphate decomposes','Iron sulphate is formed','Nail rusts','Water evaporates'],a:1,e:'Fe²⁺ ions in iron sulphate give a pale green colour.'},
draw(S){const{a,k,T,s:st}=S;let s='';const A=320,B=500,yb=358;
 const ny=lerp(-150,0,ease(k(1,0,.6)))+(st===4?-110*ease(k(4,0,.5)):0),coat=k(2,0,1),col=mix('#3c8fd8','#a6d49f',k(3,0,1));
 s+=L.rack(410,370,330);
 const nailC=mix('#9aa3ad','#b4572e',coat);let nail='';if(st>=1){nail=`<path d="M${A} 40V${L.f(150+ny)}" stroke="#495057" stroke-width="1.2"/><rect x="${A-4}" y="${L.f(150+ny)}" width="8" height="160" rx="2" fill="${nailC}"/><rect x="${A-9}" y="${L.f(146+ny)}" width="18" height="6" rx="2" fill="${nailC}"/><path d="M${A-4} ${L.f(310+ny)}L${A} ${L.f(322+ny)}L${A+4} ${L.f(310+ny)}Z" fill="${nailC}"/>`}
 s+=L.tube(A,yb,{r:22,h:200,level:.62,col,alpha:.7});s+=nail;s+=L.tube(B,yb,{r:22,h:200,level:.62,col:'#3c8fd8',alpha:.7});
 s+=L.rack(410,370,330,'front');s+=L.text(A,395,'A',{w:800})+L.text(B,395,'B (reference)',{w:800});
 if(st!==1)s+=`<g><rect x="640" y="250" width="10" height="110" rx="2" fill="#9aa3ad"/><rect x="635" y="246" width="20" height="6" rx="2" fill="#9aa3ad"/></g>`+L.text(645,395,'Fresh nail');
 if(st>=2)s+=L.stopwatch(680,120,Math.min(20,(a(2)+(st>2?1:0))*20)*60/60*3,{dp:0}).replace(/>[0-9.]+ s</,`>${Math.round(Math.min(1,a(2)+(st>2?1:0))*20)} min<`);
 s+=L.callout(A+4,250+ny,180,120,'Brown copper coating',{op:st===4?k(4,.5,.6):st===2?k(2,.6,.7):0,col:'#b4572e'});
 s+=L.callout(A,320,170,250,'Blue → pale green',{op:st===3?k(3,.4,.5):0,col:'#2b8a3e'});
 return s}});

/* ===== Class 10 · Ch 2 Acids, Bases and Salts ===== */
EXP.push({id:'c10-hydrogen',cls:10,ch:2,chTitle:'Acids, Bases and Salts',title:'Acid + metal → hydrogen gas',
aim:'To show that acids react with metals to give hydrogen gas, and to test the gas.',
materials:['Zinc granules','Dilute sulphuric acid','Boiling tube with cork & delivery tube','Soap solution','Candle','Stand'],
steps:[['Set up','Put a few zinc granules in a boiling tube fixed on a stand. Keep soap solution and a candle ready.'],['Add acid','Add about 5 mL dilute sulphuric acid and fit the cork. Bubbles appear on the zinc.'],['Collect in soap','The gas passes through the delivery tube into soap solution, forming gas-filled soap bubbles.'],['Pop test','Bring a burning candle near a gas-filled bubble — it bursts with a “pop” sound.'],['Conclusion','The pop test shows the gas is hydrogen.']],
obs:[[1,'Effervescence on zinc granules'],[2,'Soap bubbles filled with gas rise'],[3,'Gas burns with a pop sound']],
eq:'Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑',
result:'Acids react with metals to form a salt and hydrogen gas.',
safety:'Keep flames away from the gas-delivery set-up; hydrogen is flammable.',
quiz:{q:'The gas that burns with a pop sound is…',o:['Oxygen','Carbon dioxide','Hydrogen','Nitrogen'],a:2,e:'Hydrogen burns with a pop sound in the presence of air.'},
draw(S){const{a,k,T,s:st}=S;let s='';const tx=230,yb=330,lvl=st>=1?.12+.28*k(1,.1,.5):.12;
 s+=L.stand(140,370,270,[[220,212]]);
 const zn=`<path d="M-15 -14Q-8 -26 0 -18Q8 -28 15 -14A17 17 0 0 1 -15 -14Z" fill="#868e96"/>`;
 const corkOp=st>=1?k(1,.55,.65):0,gas=st>=1?k(1,.3,.7):0;
 s+=L.tube(tx,yb,{r:20,h:170,level:lvl,col:'#eef5fa',T,bubbles:gas,bn:16,inside:zn,cork:corkOp>=1});
 if(st===1&&a(1)<.55)s+=L.dropper(tx,120,{col:'#eef5fa',drop:k(1,.1,.45),fall:100,fill:.7});
 const P=[[tx,152],[tx,120],[450,120],[450,320]];if(corkOp>0)s+=`<path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="#a5c2d6" stroke-width="7" stroke-linejoin="round" opacity="${corkOp}"/><path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity="${corkOp*.8}"/>`;
 s+=L.flow(P,T,8,st>=1?gas*corkOp:0,{col:'#ffffff',r:2.6,sp:.25});
 const yL=L.bkY(370,110,.5);s+=L.beaker(460,370,{w:140,h:110,level:.5,col:'#f3e8ff',T,bubbles:st>=2?1:0,bn:10,label:'Soap solution'});
 if(st>=2){for(let i=0;i<5;i++){const ph=(T*.22+i/5)%1;const bx=450+(i%3-1)*16+Math.sin(T+i)*8*ph,by=ph<.25?yL-4:lerp(yL-6,60,(ph-.25)/.75),r=ph<.25?4+ph/.25*10:14;s+=`<circle cx="${L.f(bx)}" cy="${L.f(by)}" r="${L.f(r)}" fill="url(#soap)" stroke="#b197fc" stroke-width="1.2" opacity=".95"/>`}}
 const cm=k(3,0,.45),cx=lerp(660,520,ease(cm)),cyb=lerp(370,250,ease(cm));
 s+=`<rect x="${cx-9}" y="${cyb-60}" width="18" height="60" rx="3" fill="#fff9db" stroke="#e9ecef"/>`+(st===3?`<rect x="${cx-14}" y="${cyb-2}" width="28" height="5" rx="2" fill="#adb5bd"/>`:`<rect x="${cx-22}" y="${cyb-4}" width="44" height="6" rx="2" fill="#adb5bd"/>`)+L.flame(cx,cyb-62,18,T);
 const pb=k(3,.45,.6);if(st===3&&pb<1)s+=`<circle cx="${cx-6}" cy="${cyb-100}" r="16" fill="url(#soap)" stroke="#b197fc" stroke-width="1.2"/>`;
 if(st===3&&pb>=1&&k(3,.6,.9)<1){s+=L.burst(cx-6,cyb-100,k(3,.6,.9),'#fab005',14,50)+`<text x="${cx+30}" y="${cyb-110}" class="pop">POP!</text>`}
 s+=L.callout(tx,yb-24,90,90,'Bubbles on zinc',{op:st===1?k(1,.5,.6):0});
 s+=L.tag(400,60,'Gas = Hydrogen (H₂)','#2b8a3e',k(4,0,.3));
 return s}});

/* ===== Class 10 · Ch 3 Metals and Non-metals ===== */
EXP.push({id:'c10-sodium',cls:10,ch:3,chTitle:'Metals and Non-metals',title:'Sodium reacts with water',
aim:'To observe the vigorous reaction of sodium with water and identify the products.',
materials:['Small piece of sodium (stored in kerosene)','Trough of water','Phenolphthalein','Forceps','Filter paper'],
steps:[['Prepare the water','Take water in a trough and add two drops of phenolphthalein indicator. It stays colourless.'],['Add sodium','Drop a tiny piece of sodium (dried on filter paper) into the water.'],['Vigorous reaction','Sodium melts into a shiny ball and darts around, hissing as hydrogen gas is released.'],['Pink colour','The water turns pink — sodium hydroxide, a base, has formed.'],['It may catch fire','The heat produced can ignite the hydrogen, which burns with a yellow-orange flame (colour from sodium).']],
obs:[[2,'Sodium floats, melts, moves rapidly with hissing'],[3,'Phenolphthalein turns pink (basic solution)'],[4,'Hydrogen may catch fire']],
eq:'2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)↑ + heat',
result:'Sodium reacts violently with cold water forming sodium hydroxide and hydrogen. The reaction is highly exothermic.',
safety:'Demonstrated by the teacher only, with a rice-sized piece of sodium, behind a safety screen.',
quiz:{q:'Why is sodium stored in kerosene?',o:['To keep it cool','It reacts vigorously with air and water','To make it soft','It dissolves in kerosene'],a:1,e:'Sodium reacts so vigorously with oxygen and moisture that it must be kept under kerosene.'},
draw(S){const{a,k,T,s:st}=S;let s='';const x=400,yb=370,h=120,yL=L.bkY(yb,h,.7);
 const tint=clamp(a(2)*.35+a(3)*.65+a(4)*.1),m=k(2,0,.2);const path=t=>[x+170*Math.sin(t*1.15)*Math.cos(t*.41),yL-4];
 const [px]=path(T),bx=st>=2?lerp(x,px,m):x,size=st<2?7:7-3.5*clamp(a(2)*.3+a(3)*.3+a(4)*.4);
 let trail='';if(st>=2)for(let j=1;j<14;j++){const [tx]=path(T-j*.14);trail+=`<ellipse cx="${L.f(lerp(x,tx,m))}" cy="${yL+30}" rx="26" ry="30" fill="#e64980" opacity="${L.f2(.08*(1-j/14))}" filter="url(#blur10)"/>`}
 s+=L.beaker(x,yb,{w:440,h,level:.7,col:mix('#e3f2fb','#f783ac',tint*.85),alpha:.55+tint*.2,inLiquid:trail,marks:false,label:'Water + phenolphthalein'});
 if(st===0)s+=L.dropper(x,yL-70,{col:'#f8f9fa',drop:k(0,.3,.6),fall:60,fill:.5});
 const fall=k(1,.2,.6);if(st===1&&fall<1){s+=`<rect x="${x-6}" y="${L.f(lerp(120,yL-10,ease(fall)))}" width="12" height="10" rx="2" fill="#adb5bd" stroke="#868e96"/>`}
 if(st>=1&&(st>1||fall>=1)){s+=`<circle cx="${L.f(bx)}" cy="${yL-3}" r="${L.f(size)}" fill="url(#silver)" stroke="#868e96"/>`;
  if(st>=2){for(let i=0;i<8;i++){const ph=(T*2+i/8)%1;s+=`<circle cx="${L.f(bx+(L.rnd(i)-.5)*24)}" cy="${L.f(yL-3-ph*22)}" r="${L.f(1.5+ph*2)}" fill="#fff" stroke="#adb5bd" opacity="${L.f2(1-ph)}"/>`}s+=L.steam(bx,yL-10,.5,T,{w:20,h:40,n:4})}
  if(st===4&&a(4)>.15)s+=L.flame(bx,yL-6,26,T,{outer:'#ff9f1c',inner:'#ffe066'})}
 s+=L.callout(bx,yL-8,180,120,'Hissing: H₂ gas',{op:st===2?k(2,.3,.4):0});
 s+=L.callout(x+120,yL+30,640,120,'Pink = NaOH (base)',{op:st===3?k(3,.3,.4):0,col:'#c2255c'});
 return s}});

/* ===== Class 10 · Ch 4 Carbon and its Compounds ===== */
EXP.push({id:'c10-ester',cls:10,ch:4,chTitle:'Carbon and its Compounds',title:'Esterification: making a sweet-smelling ester',
aim:'To prepare an ester from ethanol and ethanoic acid and observe its smell.',
materials:['Ethanol','Ethanoic acid (glacial acetic acid)','Conc. sulphuric acid','Test tube','Beaker (water bath)','Tripod, gauze & spirit lamp','Beaker of water'],
steps:[['Take the reactants','Put 1 mL ethanol and 1 mL glacial ethanoic acid in a test tube.'],['Add catalyst','Add a few drops of concentrated sulphuric acid.'],['Warm in water bath','Warm the test tube in a water bath for about 5 minutes.'],['Pour into water','Pour the mixture into a beaker containing 20–50 mL of water.'],['Smell','A sweet, fruity smell is noticed — an ester (ethyl ethanoate) has formed.']],
obs:[[2,'Mixture warms gently'],[3,'Oily layer floats on water'],[4,'Sweet fruity smell']],
eq:'CH₃COOH + C₂H₅OH —(conc. H₂SO₄)→ CH₃COOC₂H₅ + H₂O',
result:'Carboxylic acids react with alcohols in the presence of an acid catalyst to form sweet-smelling esters (esterification).',
safety:'Conc. sulphuric acid is corrosive — add it drop by drop; never heat the test tube directly.',
quiz:{q:'What is the role of conc. H₂SO₄ in esterification?',o:['Reactant','Catalyst','Indicator','Solvent'],a:1,e:'It acts as a catalyst (and also removes water).'},
draw(S){const{a,k,T,s:st}=S;let s='';const bx=380,byb=275;
 s+=L.tripod(bx,370,95,150)+L.lamp(bx,370,st===2?clamp(a(2)*8):0,T);
 s+=L.beaker(bx,byb,{w:160,h:110,level:.55,col:'#d6ecf7',T,bubbles:st===2?k(2,.3,1)*.6:0,label:'',inside:L.thermo(bx+58,byb-130,120,st===2?lerp(25,60,ease(k(2,0,.6))):st>2?60:25,{rx:bx+80,ry:byb-126})});
 s+=L.beaker(620,370,{w:130,h:110,level:.5,col:'#d6ecf7',label:'Beaker of water',front:st>=3?`<rect x="557" y="${L.f(L.bkY(370,110,.5)-1-k(3,.3,.9)*6)}" width="126" height="${L.f(k(3,.3,.9)*6+1)}" fill="#ffe8a3" opacity=".9"/>`:''});
 const lv=st===0?.25*k(0,.1,.45)+.25*k(0,.55,.9):.5+(st>=1?.05*k(1,.2,.8):0);
 const toBath=ease(k(2,0,.3)),toPour=ease(k(3,0,.4));
 let tx=lerp(200,bx-30,toBath),tyb=lerp(360,265,toBath),ang=0;if(st>=3){tx=lerp(bx-30,575,toPour);tyb=lerp(265,190,toPour);ang=lerp(0,105,ease(k(3,.3,.55)))}
 const lvl=st>=3?lv*(1-k(3,.4,.85)):lv;
 if(st<2)s+=L.rack(200,370,90);
 s+=L.tube(tx,tyb,{r:13,h:130,level:lvl,col:'#f4f1e4',angle:ang,T,bubbles:st===2?.4:0,op:st===4?1-k(4,0,.3):1});
 if(st<2)s+=L.rack(200,370,90,'front');
 if(st===0){const q=a(0);if(q<.5)s+=L.dropper(200,180,{col:'#f1f3f5',drop:k(0,.15,.4),fall:60});else s+=L.dropper(200,180,{col:'#fff9db',drop:k(0,.6,.85),fall:60})}
 if(st===1)s+=L.dropper(200,180,{col:'#f8f9fa',drop:(a(1)*3)%1,fall:60});
 if(st===3&&ang>60){const ex=tx+Math.sin(ang*Math.PI/180)*125,ey=tyb-Math.cos(ang*Math.PI/180)*125;s+=L.stream(ex,ey,615,L.bkY(370,110,.5),'#f4f1e4',k(3,.4,.85)<1?1:0,3)}
 s+=L.smell(620,240,st===4?k(4,0,.3):0,T,'#e64980');
 s+=L.callout(200,300,110,130,a(0)<.5?'Ethanol':'Ethanoic acid',{op:st===0?1:0});
 s+=L.callout(200,300,110,130,'Conc. H₂SO₄ drops',{op:st===1?1:0});
 s+=L.callout(640,230,700,120,'Fruity smell: ester',{op:st===4?k(4,.3,.4):0,col:'#c2255c'});
 return s}});
})();
