/* Reaction Mixer — UI + animation */
window.Mixer=(function(){
const L=Lab,{clamp,lerp,ease,mix,mixN}=L,M=MIX,CH=M.CH,$=id=>document.getElementById(id);
let shown=false,slots=[null,null],heat=false,t=-1,res=null,raf=0,last=0,group='All',query='',BGs='';
const T1=1.3,T2=2.6,DUR=6.2;
const SUG=[['Zn','HCl'],['AcOH','NaHCO3'],['PbNO3','KI'],['Fe','CuSO4'],['Na','H2O'],['CuSO4','NH3'],['AgNO3','NaCl'],['FeCl3','KSCN'],['H2O2','MnO2'],['CaO','H2O'],['Mg',null,1],['CuSO4x',null,1],['PbNO3s',null,1],['Glucose','Bened',1],['Starch','I2'],['NaOH','Phth'],['Cu','AgNO3'],['CaOH2','CO2']];
function phaseTimes(){return slots[1]?{a:[0,T1],b:[T1,T2],r:T2}:{a:[0,T1],b:null,r:T1}}
function u(){if(t<0)return 0;return clamp((t-phaseTimes().r)/DUR)}
const solid=c=>c&&(c.t==='metal'||c.t==='powder'||c.t==='cryst');

function bottleAt(x,yb,c,o={}){const amber=solid(c);return L.bottle(x,yb,c.f.length>9?c.f.slice(0,9)+'…':c.f,c.t==='liq'?c.c:null,{amber})+(solid(c)?`<ellipse cx="${x}" cy="${yb-30}" rx="18" ry="9" fill="${c.c}" opacity=".9"/>`:'')}
function cylinder(x,yb){return `<rect x="${x-24}" y="${yb-170}" width="48" height="170" rx="20" fill="#495057"/><rect x="${x-10}" y="${yb-186}" width="20" height="18" rx="3" fill="#868e96"/><rect x="${x-20}" y="${yb-120}" width="40" height="34" rx="4" fill="#fff"/><text x="${x}" y="${yb-98}" class="xs">CO₂</text>`}
/* pour animation for a slot: returns svg + whether it is over the vessel */
function pourAnim(c,side,k,vx,vTop){const home=side<0?130:670;if(c.t==='gas'){return cylinder(home,370)}
 if(k<=0||k>=1)return bottleAt(home,370,c);
 const up=ease(clamp(k/.3)),down=ease(clamp((k-.8)/.2)),m=up*(1-down),tilt=side<0?100:-100;
 const bx=lerp(home,vx+side*95,m),by=lerp(370,vTop-10,m),ang=tilt*ease(clamp((k-.25)/.2))*(1-down);
 let s=`<g transform="translate(${L.f(bx-home)} ${L.f(by-370)}) rotate(${L.f(ang)} ${home} ${370-95})">${bottleAt(home,370,c)}</g>`;
 if(k>.4&&k<.8){const mx=bx+(side<0?1:-1)*Math.sin(Math.abs(ang)*Math.PI/180)*95,my=by-95+Math.cos(ang*Math.PI/180)*0-2;
  if(c.t==='liq')s+=L.stream(mx,my,vx+side*-10,vTop+60,c.c==='#f8f9fa'||c.c.startsWith('#f')?'#cfe3f0':c.c,1,5);
  else s+=L.grains(mx,my,vTop+90,T(),.5,{col:c.c,n:c.t==='metal'?8:16,r:c.t==='metal'?3.5:2,spread:14})}
 return s}
let clock=0;const T=()=>clock;

function draw(){L.reset('x');L.setT(clock);const a=CH[slots[0]],b=CH[slots[1]];let s='';
 const P=phaseTimes(),ka=t<0?0:clamp((t-P.a[0])/(P.a[1]-P.a[0])),kb=!b||t<0?0:clamp((t-P.b[0])/(P.b[1]-P.b[0])),U=u();
 const R=res&&!res.need&&!res.alone?res:null,uu=R&&!R.none&&!R.dissolve?U:0;
 const tubeMode=a&&!b&&R&&R.single;
 const heatOn=heat?1:0;
 if(tubeMode){s+=drawTube(a,R,ka,U,heatOn);return s}
 /* bench apparatus */
 s+=L.tripod(400,370,95,150)+L.bunsen(400,370,heatOn,clock,{size:34});
 const vx=400,vyb=275,vh=135,vTop=vyb-vh;
 /* contents */
 const liqs=[];if(a&&a.t==='liq')liqs.push([a,t<0?0:clamp((ka-.4)/.4)]);if(b&&b.t==='liq')liqs.push([b,clamp((kb-.4)/.4)]);
 let level=0;liqs.forEach(([c,k])=>level+=.25*k);
 let col='#d6ecf7';if(liqs.length){const filled=liqs.filter(([,k])=>k>0);if(filled.length===1)col=filled[0][0].c;if(filled.length===2)col=mix(filled[0][0].c,filled[1][0].c,.5*filled[1][1]);}
 if(R&&R.dissolve)col=mix(col,R.sol,ease(U));
 if(R&&R.sol&&!R.none){const tgt=R.solPath?mixN(R.solPath,ease(uu)):R.sol;col=R.solPath?tgt:mix(col,tgt,ease(uu))}
 if(R&&R.sol&&R.solPath&&uu===0&&level>0){}
 /* solids inside */
 let inside='';const sols=[a,b].map((c,i)=>[c,i===0?clamp((ka-.45)/.35):clamp((kb-.45)/.35)]).filter(([c,k])=>c&&solid(c)&&k>0);
 sols.forEach(([c,k])=>{const cons=R&&R.consume?1-R.consume*.75*ease(uu):1;const dc=R&&R.deposit?mix(c.c,R.deposit,ease(clamp(uu*1.4))):(R&&R.residue?c.c:c.c);
  if(c.t==='metal'){if(c.f==='Na'){const yL=L.bkY(vyb,vh,level)-3,nx=vx+Math.sin(clock*1.7)*55*clamp(uu*3);inside+=`<circle cx="${L.f(nx)}" cy="${L.f(yL)}" r="${L.f(8*cons*k)}" fill="url(#silver)" stroke="#868e96"/>`;if(R&&R.flame&&uu>.1)inside+=L.flame(nx,yL-4,24*Math.sin(Math.PI*clamp(uu*1.1)),clock,{outer:R.flame,inner:'#fff3bf'});}
   else for(let i=0;i<5;i++){const px=vx-44+i*22+L.rnd(i)*6,py=vyb-12-(i%2)*6,r=(c.f==='Mg'?5:7)*cons*k;if(c.f==='Fe'){inside+=`<rect x="${L.f(px-3)}" y="${L.f(py-26*cons)}" width="6" height="${L.f(30*cons*k)}" rx="2" fill="${dc}" transform="rotate(${L.f((L.rnd(i)-.5)*60)} ${L.f(px)} ${L.f(py)})"/>`}else if(c.f==='Mg'||c.f==='Al'){inside+=`<rect x="${L.f(px-9*cons)}" y="${L.f(py-3)}" width="${L.f(18*cons*k)}" height="4" rx="1" fill="${dc}" stroke="#868e96" stroke-width=".5" transform="rotate(${L.f((L.rnd(i)-.5)*50)} ${L.f(px)} ${L.f(py)})"/>`}else inside+=`<path d="M${L.f(px-r)} ${L.f(py)}q${L.f(r*.4)} ${L.f(-r*1.3)} ${L.f(r)} ${L.f(-r*.9)}q${L.f(r*.9)} ${L.f(-r*.2)} ${L.f(r)} ${L.f(r*.9)}z" fill="${dc}" stroke="#495057" stroke-width=".6"/>`}}
  else inside+=L.pile(vx-55,vx+55,vyb-6,16*cons*k,dc)});
 /* CO2 bubbling in */
 if(b&&b.t==='gas'&&kb>0){inside+='';}
 const bubbleIn=b&&b.t==='gas'&&kb>.5;
 let o={w:170,h:vh,level,col,T:clock,inside,cap:200};
 if(R&&R.gas&&uu>0)o.bubbles=R.gas.k*clamp(uu*3)*(1-.6*clamp((uu-.8)/.2));o.bn=30;o.br=R&&R.gas&&R.gas.k>.8?2.6:2;
 if(bubbleIn)o.bubbles=.6;
 if(R&&R.cloud){const ck=R.cloudK*clamp(uu*2.5);o.cloud=R.cloudFade?ck*(1-clamp((uu-.45)/.4)):ck;o.cloudCol=R.cloud}
 if(R&&R.ppt){o.cloud=clamp(uu*3)*(1-.75*clamp((uu-.45)/.5))*.85;o.cloudCol=R.ppt;o.ppt=clamp((uu-.3)/.7)*.9;o.pptCol=R.ppt}
 if(R&&R.mirror)o.back=`<rect x="${vx-83}" y="${vTop+10}" width="166" height="${vh-14}" rx="6" fill="url(#silver)" opacity="${L.f2(.85*ease(clamp(uu*1.3)))}"/>`;
 const temp=25+(R&&R.temp?R.temp*ease(uu):0)+(heat?Math.min(55,t<0?0:t*9):0);
 o.front=L.thermo(vx+60,vTop-40,vh+20,Math.min(100,temp),{rx:vx+92,ry:vTop-36,dp:0});
 if(level===0&&!sols.length)o.level=0;
 s+=L.beaker(vx,vyb,o);
 if(bubbleIn){s+=`<path d="M670 184V160H${vx+20}V${vyb-14}" fill="none" stroke="#a5c2d6" stroke-width="7" stroke-linejoin="round"/><path d="M670 184V160H${vx+20}V${vyb-14}" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linejoin="round"/>`}
 /* above-vessel effects */
 if(R&&R.fumes&&uu>0)s+=L.steam(vx,vTop-4,clamp(uu*2),clock,{col:R.fumes,w:90,h:120,n:9,sp:.3});
 if(R&&(R.steam||temp>70))s+=L.steam(vx,vTop,(R&&R.steam?R.steam:1)*clamp(uu*2)*(temp>40?1:.4),clock,{w:80,h:100});
 if(R&&R.smell&&uu>.2)s+=L.smell(vx-10,vTop-10,clamp((uu-.2)*3),clock,R.smell);
 if(R&&R.gas&&uu>.15)s+=L.callout(vx-40,vTop+30,180,90,`${R.gas.n} gas ↑`,{op:clamp((uu-.15)*5),col:'#1c7ed6'});
 if(R&&R.ppt&&uu>.3)s+=L.callout(vx,vyb-14,620,320-60,'Precipitate',{op:clamp((uu-.3)*5),col:'#495057'});
 if(R&&R.deposit&&uu>.4)s+=L.callout(vx-30,vyb-16,180,300,'Metal deposit',{op:clamp((uu-.4)*5),col:'#b4572e'});
 if(R&&R.flash&&uu>0)s+=L.glow(vx,vTop,140,'#ffffff',Math.sin(Math.PI*uu));
 if(R&&R.temp>=10&&uu>.3)s+=L.tag(vx+120,vTop-60,`🌡 ${R.temp>0?'+':''}${Math.round(R.temp*ease(uu))} °C`,'#e8590c',1);
 if(R&&R.temp<0&&uu>.3)s+=L.tag(vx+120,vTop-60,`🌡 ${Math.round(R.temp*ease(uu))} °C (cools)`,'#1c7ed6',1);
 /* bottles */
 if(a)s+=pourAnim(a,-1,ka,vx,vTop);if(b)s+=pourAnim(b,1,kb,vx,vTop);
 if(!a)s+=L.panel(230,60,340,['1. Pick a chemical from the shelf','2. Pick a second one (or switch on the burner)','3. Press ⚗ React'],{title:'Reaction Mixer'});
 return s}
function drawTube(a,R,ka,U,on){let s='';const tx=395,tyb=268;
 s+=L.stand(590,370,270,[[205,470]])+L.bunsen(400,370,on,clock,{size:34});
 if(a.f==='Mg'){const glowK=U>0?Math.sin(Math.PI*clamp(U*1.05)):0;s+=`<rect width="800" height="440" fill="#fff" opacity="${L.f2(glowK*.25)}"/>`;
  s+=`<path d="M420 240L300 200M420 246L300 210" stroke="#495057" stroke-width="4" stroke-linecap="round"/><path d="M420 243L460 250" stroke="${mix('#c9ced4','#ffffff',U)}" stroke-width="5" stroke-linecap="round"/>`;
  if(glowK>0)s+=L.glow(450,248,40,'#ffffff',glowK)+L.burst(450,248,(clock*3)%1,'#ffffff',12,40);
  s+=L.watchGlass(560,370,110,{heap:clamp((U-.6)*2.5),col:'#fff',label:'MgO ash'});s+=bottleAt(130,370,a);return s}
 const c=mix(a.c,R.residue||a.c,ease(clamp((U-.2)/.6)));
 const ins=`<path d="M-10.5 -32Q0 -38 10.5 -32V-13A10.5 10.5 0 0 1 -10.5 -13Z" fill="${c}"/>`+(R.drops&&U>.2?L.specks(-8,8,-118,-84,Math.round(clamp((U-.2)*2)*10),'#74c0fc',3,2):'');
 s+=L.tube(tx,tyb,{r:13,h:140,angle:32,inside:ins,op:ka>0?1:0});
 const mx=tx+Math.sin(32*Math.PI/180)*140,my=tyb-Math.cos(32*Math.PI/180)*140;
 if(on&&U>0)s+=L.glow(tx+6,tyb-8,22,'#ff922b',.6);
 if(R.fumes&&U>.15)s+=L.steam(mx,my,clamp((U-.15)*2),clock,{col:R.fumes,w:40,h:110,n:8});
 if(R.steam&&U>.15)s+=L.steam(mx,my,clamp((U-.15)*2),clock,{w:40,h:90});
 if(R.smell&&U>.3)s+=L.smell(mx,my-20,clamp((U-.3)*3),clock,R.smell);
 if(R.gas&&U>.2)s+=L.flow([[mx,my],[mx+40,my-60]],clock,6,clamp((U-.2)*3),{col:'#e9ecef',r:3,sp:.4})+L.callout(mx+30,my-40,640,90,`${R.gas.n} gas`,{op:clamp((U-.25)*5),col:'#1c7ed6'});
 s+=L.callout(tx+5,tyb-20,180,320,U<.5?'Heating…':'Residue',{op:U>0?1:0});
 if(ka<1)s+=pourAnim(a,-1,ka,tx,180);
 return s}

/* ---------- UI ---------- */
function shelf(){const gs=['All',...M.GROUPS];$('mxGroups').innerHTML=gs.map(g=>`<button data-g="${g}" class="${g===group?'on':''}">${g}</button>`).join('');
 $('mxGroups').querySelectorAll('button').forEach(b=>b.onclick=()=>{group=b.dataset.g;shelf()});
 const list=Object.entries(CH).filter(([,c])=>(group==='All'||c.g===group)&&(!query||(c.n+' '+c.f).toLowerCase().includes(query)));
 $('mxList').innerHTML=list.map(([id,c])=>`<button class="chem${slots.includes(id)?' sel':''}" data-id="${id}" title="${c.n}"><span class="jar ${solid(c)?'solid':c.t}" style="--cc:${c.c}"></span><b>${c.f}</b><small>${c.n}</small></button>`).join('')||'<p class="empty">No chemical found</p>';
 $('mxList').querySelectorAll('.chem').forEach(b=>b.onclick=()=>pick(b.dataset.id))}
function pick(id){if(slots.includes(id)){slots=slots.map(s=>s===id?null:s)}else if(!slots[0])slots[0]=id;else if(!slots[1])slots[1]=id;else slots[1]=id;
 if(!slots[0]&&slots[1]){slots=[slots[1],null]}reset();}
function reset(){t=-1;res=null;stopLoop();clock=0;ui();frame()}
function ui(){const a=CH[slots[0]],b=CH[slots[1]];
 $('mxSlots').innerHTML=[0,1].map(i=>{const c=CH[slots[i]];return c?`<span class="slot"><i class="jar ${solid(c)?'solid':c.t}" style="--cc:${c.c}"></i>${c.f}<button data-i="${i}" aria-label="Remove">✕</button></span>`:`<span class="slot empty">${i?'+ chemical 2 (optional)':'+ chemical 1'}</span>`}).join('<b class="plus">+</b>');
 $('mxSlots').querySelectorAll('button').forEach(x=>x.onclick=()=>{slots[+x.dataset.i]=null;if(!slots[0]&&slots[1])slots=[slots[1],null];reset();shelf()});
 $('mxHeat').textContent=heat?'🔥 Burner: ON':'🔥 Burner: off';$('mxHeat').classList.toggle('on',heat);$('mxGo').disabled=!a;
 shelf();result()}
function result(){const el=$('mxRes'),a=CH[slots[0]],b=CH[slots[1]];
 if(!a){el.innerHTML=`<div class="rhead"><h3>Result</h3></div><p class="muted">Choose chemicals from the shelf, then press <b>⚗ React</b>. You’ll see what happens — gas, flame, colour change or precipitate — and the full result.</p><h4>Popular reactions</h4><div class="sugs">${SUG.slice(0,10).map(s=>sugBtn(s)).join('')}</div>`;bindSug();return}
 const title=`${a.n}${b?' + '+b.n:''}${heat?' (heated)':''}`;
 if(t<0){el.innerHTML=`<div class="rhead"><h3>${title}</h3></div><p class="muted">Ready. Press <b>⚗ React</b> to start${slots[1]?'':' — or add a second chemical'}.</p>`;return}
 const r=res,U=u();
 if(U<.55&&!(r.need||r.alone)){el.innerHTML=`<div class="rhead"><h3>${title}</h3></div><p class="reacting"><span class="spin"></span> Reaction in progress… watch the beaker</p>`;return}
 if(r.alone){el.innerHTML=`<div class="rhead"><h3>${a.n}</h3></div><div class="rnote">Add a second chemical, or switch on the 🔥 burner to heat this one.</div>`;return}
 if(r.need){el.innerHTML=`<div class="rhead"><h3>${title}</h3><span class="rtype warn">Needs heat</span></div><div class="rnote warn">🔥 Nothing happens in the cold. This reaction needs <b>heating</b> — switch on the burner and press React again.</div>`;return}
 if(r.none){el.innerHTML=`<div class="rhead"><h3>${title}</h3><span class="rtype none">No reaction</span></div><div class="req">No visible change</div><h4>Why?</h4><p>${r.why}</p>${r.cls?`<p class="rcls">📘 ${r.cls}</p>`:''}`;return}
 if(r.dissolve){el.innerHTML=`<div class="rhead"><h3>${title}</h3><span class="rtype none">Physical change</span></div><div class="req">Dissolves / mixes — no new substance</div><p>${r.why}</p>`;return}
 const ic=[];if(r.gas)ic.push(['🫧','Gas',`${r.gas.n} gas is given off`]);if(r.flame||r.flash)ic.push(['🔥','Flame / light',r.flash?'Dazzling white light':'The gas catches fire']);if(r.sol||r.solPath)ic.push(['🎨','Colour change',`Solution becomes <i class="sw" style="background:${r.sol}"></i>`]);if(r.ppt||r.cloud)ic.push(['⬇️','Precipitate',`<i class="sw" style="background:${r.ppt||r.cloud}"></i> solid forms`]);if(r.temp)ic.push(['🌡️','Heat',r.temp>0?`Gets warmer (≈ +${r.temp} °C)`:`Gets cooler (≈ ${r.temp} °C)`]);if(r.smell)ic.push(['👃','Smell','A smell is noticed']);if(r.deposit)ic.push(['🪙','Deposit','Metal coats the solid']);if(r.mirror)ic.push(['🪞','Silver mirror','Silver coats the glass']);
 el.innerHTML=`<div class="rhead"><h3>${title}</h3><span class="rtype">${r.type}</span></div>
  <div class="req">${r.eq}</div>
  <div class="ricons">${ic.map(([i,h,d])=>`<div><span>${i}</span><b>${h}</b><small>${d}</small></div>`).join('')}</div>
  <h4>Observations</h4><ul class="robs">${r.obs.map(o=>`<li>${o}</li>`).join('')}</ul>
  <h4>Products</h4><p>${r.prod||'—'}</p>
  <h4>Why it happens</h4><p>${r.why}</p>
  ${r.test?`<h4>Test</h4><p>${r.test}</p>`:''}
  ${r.safety?`<p class="rsafe">⚠️ ${r.safety}</p>`:''}
  ${r.cls?`<p class="rcls">📘 ${r.cls}</p>`:''}
  <h4>Try another</h4><div class="sugs">${SUG.filter(s=>!(s[0]===slots[0]&&s[1]==slots[1])).slice(0,6).map(s=>sugBtn(s)).join('')}</div>`;bindSug()}
const sugBtn=s=>`<button class="sug" data-a="${s[0]}" data-b="${s[1]||''}" data-h="${s[2]||''}">${CH[s[0]].f}${s[1]?' + '+CH[s[1]].f:''}${s[2]?' 🔥':''}</button>`;
function bindSug(){$('mxRes').querySelectorAll('.sug').forEach(b=>b.onclick=()=>{slots=[b.dataset.a,b.dataset.b||null];heat=!!b.dataset.h;reset();go()})}
function go(){if(!slots[0])return;res=M.lookup(slots[0],slots[1],heat);t=0;clock=0;shown=false;startLoop();ui()}
function frame(){const svg=$('mxStage');if(!svg)return;const big=svg.clientWidth<620;svg.classList.toggle('big',big);L.setFS(big?1.3:1);svg.querySelector('#mxScene').innerHTML=draw()}
function loop(now){raf=0;const dt=Math.min(.1,(now-last)/1000);last=now;clock+=dt;if(t>=0)t+=dt;frame();
 const end=phaseTimes().r+DUR+.4;if(t>=0&&!shown&&u()>=.56){shown=true;result()}if(t>=end&&!heat){t=end;}
 if(document.body.classList.contains('inmix'))raf=requestAnimationFrame(loop)}
function startLoop(){last=performance.now();if(!raf)raf=requestAnimationFrame(loop)}
function stopLoop(){if(raf)cancelAnimationFrame(raf);raf=0}
let built=false;
function show(bg){BGs=bg;if(!built){built=true;$('mxStage').innerHTML=bg+'<g id="mxScene"></g><rect width="800" height="440" fill="url(#vig)" pointer-events="none"/>';
  $('mxSearch').oninput=e=>{query=e.target.value.trim().toLowerCase();shelf()};
  $('mxHeat').onclick=()=>{heat=!heat;if(t>=0){res=M.lookup(slots[0],slots[1],heat);t=0;shown=false}ui();startLoop()};
  $('mxGo').onclick=go;$('mxEmpty').onclick=()=>{slots=[null,null];heat=false;reset()};ui()}
 startLoop()}
return{show,stop:stopLoop,test(a,b,h,tt){slots=[a,b||null];heat=!!h;res=M.lookup(a,b,heat);t=tt;clock=tt;return draw()}}})();
