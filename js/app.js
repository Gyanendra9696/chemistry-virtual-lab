(function(){
const L=Lab,$=id=>document.getElementById(id),clamp=L.clamp;
const CLS={6:['Curiosity','#e03131'],7:['Curiosity','#e8590c'],8:['Curiosity','#2f9e44'],9:['Exploration','#0c8599'],10:['Science','#3b5bdb'],11:['Chemistry I & II','#6741d9'],12:['Chemistry I & II','#c2255c']};
const D=6;
/* ---------- realistic lab background ---------- */
function makeBG(){let tiles='';for(let r=0;r<9;r++){tiles+=`<path d="M0 ${r*38}H800"/>`;for(let c=0;c<11;c++)tiles+=`<path d="M${c*80+(r%2)*40} ${r*38}V${Math.min(340,r*38+38)}"/>`}
 const bot=(x,yb,h,w,col,amber,cap)=>`<rect x="${x-w/2}" y="${yb-h}" width="${w}" height="${h}" rx="${w*.25}" fill="${amber?'#a8662b':'#e7f1f7'}" fill-opacity="${amber?.85:.75}" stroke="#7f95a8" stroke-width="1"/>${col?`<rect x="${x-w/2+2}" y="${yb-h*.55}" width="${w-4}" height="${h*.55-2}" rx="${w*.2}" fill="${col}" opacity=".8"/>`:''}<rect x="${x-w*.28}" y="${yb-h-6}" width="${w*.56}" height="7" rx="2" fill="${cap||'#343a40'}"/><rect x="${x-w/2+3}" y="${yb-h*.62}" width="${w-6}" height="${h*.22}" fill="#fff" opacity=".85"/>`;
 let shelfR=`<rect x="488" y="92" width="300" height="7" rx="2" fill="#a77a4b"/><rect x="500" y="99" width="5" height="14" fill="#7a5530"/><rect x="770" y="99" width="5" height="14" fill="#7a5530"/>`;
 [[510,40,22,'#4dabf7'],[540,50,26,null,1],[572,36,20,'#f783ac'],[600,46,24,'#69db7c'],[632,54,28,null,1],[664,38,20,'#ffd43b'],[694,44,24,'#9775fa'],[724,50,26,null,1],[756,36,20,'#ff8787']].forEach(([x,h,w,c,a])=>shelfR+=bot(x,92,h,w,c,a));
 let shelfL=`<rect x="14" y="92" width="200" height="7" rx="2" fill="#a77a4b"/><rect x="24" y="99" width="5" height="14" fill="#7a5530"/><rect x="198" y="99" width="5" height="14" fill="#7a5530"/>`;
 [[36,48,26,null,1],[68,38,22,'#38d9a9'],[98,52,28,'#e8590c'],[130,40,22,null,1],[160,46,24,'#4c6ef5'],[190,34,18,'#fab005']].forEach(([x,h,w,c,a])=>shelfL+=bot(x,92,h,w,c,a));
 let poster=`<rect x="268" y="22" width="190" height="108" rx="4" fill="#fdfdfb" stroke="#c9d3dd"/><rect x="268" y="22" width="190" height="14" rx="4" fill="#4263eb"/>`;const pc=['#ff8787','#ffc078','#ffd43b','#8ce99a','#74c0fc','#b197fc'];
 for(let r=0;r<7;r++)for(let c=0;c<18;c++){if(r===0&&c>0&&c<17)continue;if((r===1||r===2)&&c>1&&c<12)continue;poster+=`<rect x="${274+c*10}" y="${42+r*11}" width="8.5" height="9.5" rx="1" fill="${pc[c<2?0:c<12?2:c<16?3:c<17?4:5]}" opacity=".8"/>`}
 return `<rect width="800" height="440" fill="url(#wall)"/><g stroke="#c5d3e0" stroke-width="1.1" opacity=".7">${tiles}</g>
 <rect x="0" y="0" width="800" height="340" fill="url(#winlight)"/>
 <g filter="url(#blur1)" opacity=".75">${shelfL}${shelfR}${poster}</g>
 <rect y="326" width="800" height="14" fill="#0b2239" opacity=".08"/>
 <path d="M0 340H800V388H0Z" fill="url(#benchTop)"/><path d="M0 340H800V388H0Z" fill="url(#speck)" opacity=".5"/><path d="M0 340H800" stroke="#20262f" stroke-width="1.5"/>
 <rect y="386" width="800" height="3" fill="#8a96a8"/><rect y="389" width="800" height="51" fill="url(#bench)"/><g fill="#000" opacity=".25">${[100,300,500,700].map(x=>`<rect x="${x-40}" y="406" width="80" height="4" rx="2"/>`).join('')}</g>`}
const BG=makeBG();
const byCls={};EXP.forEach(e=>{(byCls[e.cls]=byCls[e.cls]||[]).push(e)});Object.values(byCls).forEach(l=>l.sort((a,b)=>a.ch-b.ch));
const ORDER=[].concat(...Object.keys(byCls).sort((a,b)=>a-b).map(c=>byCls[c]));const MAP={};ORDER.forEach(e=>MAP[e.id]=e);
function mkS(e,t){const n=e.steps.length,g=Math.min(t/D,n-1e-6),s=Math.max(0,Math.floor(g)),p=g-s,a=i=>i<s?1:i>s?0:p;return{s,p,T:t,a,k:(i,lo,hi)=>clamp((a(i)-lo)/(hi-lo))}}
function drawScene(e,t,prefix,T){L.reset(prefix);try{const S=mkS(e,t);if(T!=null)S.T=T;return e.draw(S)}catch(err){console.error(e.id,err);return `<text x="400" y="220" class="lb" text-anchor="middle">Animation error: ${String(err.message).replace(/</g,'&lt;')}</text>`}}
function fitH(){const h=$('hdr').offsetHeight;document.documentElement.style.setProperty('--vh',(innerHeight-h)+'px')}
addEventListener('resize',fitH);
function view(v){document.body.classList.toggle('inteach',v==='teach');document.body.classList.toggle('inlearn',v==='learn');document.body.classList.toggle('inprof',v==='prof');$('navLearn').classList.toggle('on',v==='learn');$('navProf').classList.toggle('on',v==='prof'||v==='teach');document.body.classList.toggle('inlab',v==='lab');document.body.classList.toggle('inpt',v==='pt');document.body.classList.toggle('inmix',v==='mix');document.body.classList.toggle('compact',v==='lab'||v==='mix');
 $('navLabs').classList.toggle('on',v==='home'||v==='lab');window.scrollTo({top:0});$('navPT').classList.toggle('on',v==='pt');$('navMix').classList.toggle('on',v==='mix');if(v!=='mix'&&window.Mixer)Mixer.stop();requestAnimationFrame(fitH)}

/* ---------- home ---------- */
let curCls=6;const classes=$('classes');
Object.keys(CLS).forEach(c=>{const b=document.createElement('button');b.className='ctab';b.style.setProperty('--c',CLS[c][1]);b.setAttribute('aria-pressed','false');b.dataset.c=c;
 b.innerHTML=`<small>Class</small><b>${c}</b><span>${(byCls[c]||[]).length} experiments</span>`;b.onclick=()=>{location.hash='class-'+c};classes.appendChild(b)});
const thumbCache={};
function progTxt(e){const p=Student.expP(e.id);if(!Student.doneExp(e.id))return `${e.steps.length} steps · ▶ video · ✋ hands-on`;return `<span class="pstat">✓ Done</span>${p.stars?' · '+'★'.repeat(p.stars):''}${p.quizBest!=null?` · Quiz ${p.quizBest}/${p.quizTotal}`:''}`}
function showHome(c){curCls=c;view('home');stop();
 classes.querySelectorAll('.ctab').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.c==c);if(b.dataset.c==c&&classes.scrollWidth>classes.clientWidth)classes.scrollTo({left:b.offsetLeft-12,behavior:'smooth'})});
 const col=CLS[c][1];document.documentElement.style.setProperty('--c',col);
 $('clsTitle').textContent=`Class ${c} · chemistry chapters`;$('clsBook').textContent=`NCERT ${CLS[c][0]} — watch the video or do each experiment yourself`;
 const g=$('grid');g.innerHTML='';L.setFS(1);
 (byCls[c]||[]).forEach(e=>{const a=document.createElement('a');a.className='card';a.href='#'+e.id;a.style.setProperty('--c',col);
  if(!thumbCache[e.id]){L.setT(3);thumbCache[e.id]=drawScene(e,(e.steps.length-.15)*D,'t'+e.id.replace(/\W/g,'')+'_')}
  a.innerHTML=`<div class="thumb"><svg viewBox="0 0 800 440" aria-hidden="true">${BG}${thumbCache[e.id]}<rect width="800" height="440" fill="url(#vig)"/></svg><span class="chno">Chapter ${e.ch}</span></div><div class="body"><div class="ct">${e.chTitle}</div><h3>${e.title}</h3><div class="meta"><span>${progTxt(e)}</span><span class="go">Open lab →</span></div></div>`;
  g.appendChild(a)});
 $('back').href='#class-'+c;$('navLabs').href='#class-'+c}

/* ---------- lab ---------- */
let E=null,t=0,playing=false,speed=1,raf=0,last=0,lastStep=-1,mode='watch',dy=null;
const stage=$('stage');stage.innerHTML=BG+'<g id="scene"></g><rect width="800" height="440" fill="url(#vig)" pointer-events="none"/><g id="ui"></g>';const scene=$('scene'),ui=$('ui');
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',PAUSE='<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
function updPlay(){$('bPlay').innerHTML=playing?PAUSE:PLAY;$('bPlay').setAttribute('aria-label',playing?'Pause':'Play');$('bPlay').title=playing?'Pause (Space)':'Play (Space)'}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id===b.dataset.p))});
function openLab(id){E=MAP[id];view('lab');const col=CLS[E.cls][1];document.documentElement.style.setProperty('--c',col);curCls=E.cls;
 $('back').href='#class-'+E.cls;$('navLabs').href='#class-'+E.cls;$('backTxt').textContent='Class '+E.cls;$('crumb').textContent=`Class ${E.cls} · Chapter ${E.ch} · ${E.chTitle}`;$('labTitle').textContent=E.title;
 const i=ORDER.indexOf(E),pv=ORDER[i-1],nx=ORDER[i+1];$('prevExp').href=pv?'#'+pv.id:'#';$('prevExp').setAttribute('aria-disabled',!pv);$('nextExp').href=nx?'#'+nx.id:'#';$('nextExp').setAttribute('aria-disabled',!nx);$('fNext').href=nx?'#'+nx.id:'#class-'+E.cls;$('fNext').textContent=nx?'Next experiment →':'Back to chapters';
 $('aim').textContent=E.aim;$('mats').innerHTML=E.materials.map(m=>`<span>${m}</span>`).join('');$('eqn').textContent=E.eq;$('result').textContent=E.result;$('safety').textContent=E.safety;
 $('obs').innerHTML=E.obs.map(o=>`<li data-s="${o[0]}"><i>✓</i><span>${o[1]}</span></li>`).join('');
 $('tl').innerHTML=E.steps.map((s,i)=>`<button class="seg" data-i="${i}" title="${i+1}. ${s[0]}"><i></i><span>${i+1}. ${s[0]}</span></button>`).join('');
 $('tl').querySelectorAll('.seg').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(mode==='diy'){dy.s=i;setupStep()}else{t=i*D;playing=false;updPlay()}frame()});
 qPane();$('qChap').textContent=`Class ${E.cls} · Chapter ${E.ch}: ${E.chTitle}`;$('qNotes').href='#learn-'+E.cls;
 stage.setAttribute('aria-label',`Animation: ${E.title}`);window.scrollTo({top:0});setMode(mode)}
function qPane(){if(!E)return;const p=Student.expP(E.id);$('qBest').textContent=p.quizBest!=null?`Your best: ${p.quizBest}/${p.quizTotal} · last: ${p.quizLast}/${p.quizTotal}`:''}
$('qStart').onclick=()=>E&&Student.quizExp(E.id);$('qPrac').onclick=()=>E&&Student.quizChap(E.id);$('fQuiz').onclick=()=>{$('finish').hidden=true;E&&Student.quizExp(E.id)};
Student.onChange(()=>{if(document.body.classList.contains('inlab'))qPane();if(!document.body.classList.contains('inlab')&&!document.body.classList.contains('inpt')&&!document.body.classList.contains('inmix')&&!document.body.classList.contains('inlearn')&&!document.body.classList.contains('inprof')&&$('grid').children.length)showHome(curCls)});
function setMode(m){mode=m;stop();$('finish').hidden=true;document.body.classList.toggle('diy',m==='diy');
 $('mWatch').setAttribute('aria-selected',m==='watch');$('mDiy').setAttribute('aria-selected',m==='diy');
 $('controls').hidden=m!=='watch';$('diybar').hidden=m!=='diy';lastStep=-1;ui.innerHTML='';
 if(m==='watch'){t=0;playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;updPlay();start()}
 else{dy={s:0,p:0,pT:0,misses:0,clock:0};setupStep();start()}}
$('mWatch').onclick=()=>setMode('watch');$('mDiy').onclick=()=>setMode('diy');
$('fWatch').onclick=()=>setMode('watch');$('fAgain').onclick=()=>setMode('diy');
$('bFull').onclick=()=>{const el=$('stagecard');try{if(document.fullscreenElement)document.exitFullscreen();else (el.requestFullscreen?el.requestFullscreen():Promise.reject()).catch(()=>{})}catch(e){}};
function stepTo(d){if(!E)return;const n=E.steps.length,s=Math.min(n-1,Math.floor(t/D+1e-6));t=clamp(s+d,0,n-1)*D;playing=false;updPlay();frame()}
$('bPlay').onclick=()=>{if(!E)return;$('finish').hidden=true;if(!playing&&t>=E.steps.length*D-1e-3)t=0;playing=!playing;last=performance.now();updPlay();start()};
$('bPrev').onclick=()=>stepTo(-1);$('bNext').onclick=()=>stepTo(1);$('bReset').onclick=()=>{t=0;playing=true;updPlay();start()};
$('speed').onchange=ev=>speed=+ev.target.value;
document.addEventListener('keydown',ev=>{if(!document.body.classList.contains('inlab')||mode!=='watch'||ev.target.closest('input,select,textarea'))return;
 if(ev.code==='Space'&&!ev.target.closest('button')){ev.preventDefault();$('bPlay').click()}else if(ev.key==='ArrowRight'){stepTo(1)}else if(ev.key==='ArrowLeft'){stepTo(-1)}else if(ev.key==='r'||ev.key==='R'){$('bReset').click()}});
/* do it yourself */
const act=()=>((window.DIY||{})[E.id]||[])[dy.s]||['tap','Tap to continue','👆',400,220];
function setupStep(){const a=act();dy.p=0;dy.pT=0;dy.taps=0;dy.phase='await';dy.hold=false;dy.msg='';
 if(a[0]==='drag'){const from=Array.isArray(a[5])?a[5]:(a[3]>240?[70,70]:[730,70]);dy.tool={x:from[0],y:from[1],hx:from[0],hy:from[1],drag:false}}else dy.tool=null;$('finish').hidden=true;lastStep=-1}
function nTap(){const a=act();return a[0]==='tap'?(a[5]||1):1}
function toSvg(ev){const pt=stage.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;return pt.matrixTransform(stage.getScreenCTM().inverse())}
const dist=(a,b,x,y)=>Math.hypot(a-x,b-y);
stage.addEventListener('pointerdown',ev=>{if(mode!=='diy'||!E||dy.phase==='done'||dy.fin)return;const P=toSvg(ev),a=act();
 if(a[0]==='drag'&&dy.tool&&dist(P.x,P.y,dy.tool.x,dy.tool.y)<48){dy.tool.drag=true;dy.tool.ox=dy.tool.x-P.x;dy.tool.oy=dy.tool.y-P.y;stage.setPointerCapture(ev.pointerId);ev.preventDefault()}
 else if(a[0]==='tap'&&dist(P.x,P.y,a[3],a[4])<75){if(dy.taps<nTap()){dy.taps++;dy.pT=dy.taps/nTap();dy.phase='run';dy.msg=''}}
 else if(a[0]==='hold'&&dist(P.x,P.y,a[3],a[4])<75){dy.hold=true;stage.setPointerCapture(ev.pointerId);ev.preventDefault();dy.msg=''}
 else dy.msg=a[0]==='drag'?'Grab the glowing tool and drag it to the circle':'Use the glowing circle'});
stage.addEventListener('pointermove',ev=>{if(mode!=='diy'||!dy||!dy.tool||!dy.tool.drag)return;const P=toSvg(ev);dy.tool.x=clamp(P.x+dy.tool.ox,20,780);dy.tool.y=clamp(P.y+dy.tool.oy,20,420)});
const up=()=>{if(mode!=='diy'||!dy)return;dy.hold=false;if(dy.tool&&dy.tool.drag){dy.tool.drag=false;const a=act();
 if(dist(dy.tool.x,dy.tool.y,a[3],a[4])<60){dy.tool=null;dy.pT=1;dy.phase='run';dy.msg=''}else{dy.misses++;dy.msg='Not there — drop it on the glowing circle';dy.tool.x=dy.tool.hx;dy.tool.y=dy.tool.hy}}};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
$('dSkip').onclick=()=>{if(!E||dy.fin)return;dy.misses++;dy.tool=null;dy.pT=1;dy.phase='run'};$('dRestart').onclick=()=>setMode('diy');
function diyTick(dt){const rate=+$('dSpeed').value/(D*.85);
 if(dy.hold&&dy.phase!=='done'){dy.pT=Math.min(1,dy.pT+dt*rate*1.1);dy.phase='run'}
 if(dy.phase==='run'){dy.p=Math.min(dy.pT,dy.p+dt*rate);if(dy.p>=1-1e-6){dy.p=1;dy.phase='done';dy.doneAt=performance.now()}}
 if(dy.phase==='done'&&performance.now()-dy.doneAt>750){if(dy.s<E.steps.length-1){dy.s++;setupStep()}else if(!dy.fin){dy.fin=true;finish()}}
 dy.clock+=dt;t=(dy.s+Math.min(dy.p,.999))*D}
function finish(){const m=dy.misses,st=m===0?3:m<=2?2:1;Student.record(E.id,{stars:st});$('finish').querySelector('h3').textContent='Experiment complete!';$('stars').textContent='★'.repeat(st)+'☆'.repeat(3-st);$('finTxt').textContent=(m===0?'Perfect! You did every step correctly.':`Done! ${m} slip${m>1?'s':''} — try again for 3 stars.`)+' Now test yourself with a 5-question quiz.';$('fAgain').textContent='↻ Try again';$('fWatch').hidden=false;$('finish').hidden=false}
function videoEnd(){Student.record(E.id,{watched:true});$('finish').querySelector('h3').textContent='Video complete!';$('stars').textContent='🎬';$('finTxt').textContent='Now do the experiment yourself, or check what you learnt with a 5-question quiz.';$('fAgain').textContent='✋ Do it yourself';$('fWatch').hidden=true;$('finish').hidden=false}
function drawUI(){if(mode!=='diy'||!E||dy.fin){ui.innerHTML='';return}const a=act(),[ty,,ic,x,y]=a,T=dy.clock,col=getComputedStyle(document.documentElement).getPropertyValue('--c').trim()||'#4263eb';let s='';
 if(dy.phase==='done'){s+=`<circle cx="${x}" cy="${y}" r="30" fill="#2b8a3e" opacity=".9"/><path d="M${x-12} ${y}l8 9l16 -18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;ui.innerHTML=s;return}
 if(!(ty==='drag'&&!dy.tool)){const r=32+4*Math.sin(T*5);s+=`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${col}" fill-opacity=".14" stroke="${col}" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${x}" cy="${y}" r="${(r+10+((T*30)%18)).toFixed(1)}" fill="none" stroke="${col}" stroke-opacity="${(.5-((T*30)%18)/40).toFixed(2)}" stroke-width="2"/>`;
  if(ty==='hold'){const ang=dy.p*Math.PI*2-1e-4,x2=x+Math.sin(ang)*40,y2=y-Math.cos(ang)*40;s+=`<circle cx="${x}" cy="${y}" r="40" fill="none" stroke="#dee2e6" stroke-width="6" opacity=".8"/>`+(dy.p>0?`<path d="M${x} ${y-40}A40 40 0 ${ang>Math.PI?1:0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`:'')}
  const lbl=ty==='drag'?'Drop here':ty==='hold'?(dy.hold?'Keep holding…':'Press & hold'):(nTap()>1?`Tap (${dy.taps}/${nTap()})`:'Tap here');
  if(!(ty==='drag'&&dy.tool&&dy.tool.drag))s+=L.tag(x,Math.max(22,y-56),`${ty==='drag'?'':ic+' '}${lbl}`,col)}
 if(dy.tool){const tl=dy.tool;if(!tl.drag)s+=`<path d="M${tl.x} ${tl.y}L${x} ${y}" stroke="${col}" stroke-width="2.5" stroke-dasharray="2 8" stroke-linecap="round" opacity=".55"/>`;
  const bob=tl.drag?0:Math.sin(T*4)*3;s+=`<g transform="translate(${tl.x.toFixed(1)} ${(tl.y+bob).toFixed(1)})"><circle r="${tl.drag?34:30}" fill="#fff" stroke="${col}" stroke-width="3" filter="url(#sh)"/><text y="11" text-anchor="middle" font-size="30">${ic}</text>${tl.drag?'':`<rect x="-34" y="34" width="68" height="20" rx="10" fill="${col}"/><text y="48" text-anchor="middle" class="tg">Drag me</text>`}</g>`}
 if(dy.msg)s+=L.tag(400,425,dy.msg,'#e8590c');ui.innerHTML=s}
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function frame(){if(!E)return;const n=E.steps.length,big=stage.clientWidth<620;stage.classList.toggle('big',big);L.setFS(big?1.3:1);
 const S=mkS(E,t);L.setT(mode==='diy'?dy.clock:t);scene.innerHTML=drawScene(E,t,'m',mode==='diy'?dy.clock:null);drawUI();
 if(S.s!==lastStep){lastStep=S.s;$('stepNo').textContent=`Step ${S.s+1}/${n}`;$('stepTitle').textContent=E.steps[S.s][0];
  if(mode==='diy'){$('stepDesc').textContent='✋ Your turn: '+act()[1];$('stepDesc').className='task';$('stepDesc').title=E.steps[S.s][1]}else{$('stepDesc').textContent=E.steps[S.s][1];$('stepDesc').className='';$('stepDesc').title=''}}
 $('tl').querySelectorAll('.seg').forEach((b,i)=>{b.classList.toggle('on',i===S.s);b.querySelector('i').style.setProperty('--w',(i<S.s?100:i>S.s?0:S.p*100).toFixed(1)+'%')});
 if(mode==='diy')$('dprog').textContent=`Step ${dy.s+1} of ${n} · slips: ${dy.misses}`;else $('tTime').textContent=`${mmss(t)} / ${mmss(n*D)}`;
 const g=t/D;$('obs').querySelectorAll('li').forEach(li=>li.classList.toggle('seen',g>=+li.dataset.s+.6))}
function loop(now){raf=0;if(!E||!document.body.classList.contains('inlab'))return;const dt=Math.min(.1,(now-last)/1000);last=now;
 if(mode==='diy'){diyTick(dt);frame();raf=requestAnimationFrame(loop);return}
 if(playing){const n=E.steps.length,before=Math.floor(t/D);t+=dt*speed;const after=Math.floor(t/D);
  if($('autoPause').checked&&after>before&&after<n){t=after*D;playing=false;updPlay()}
  if(t>=n*D){t=n*D;playing=false;updPlay();videoEnd()}}
 frame();if(playing)raf=requestAnimationFrame(loop)}
function start(){last=performance.now();frame();if((playing||mode==='diy')&&!raf)raf=requestAnimationFrame(loop)}
function stop(){playing=false;if(raf)cancelAnimationFrame(raf);raf=0}
addEventListener('resize',()=>{if(E&&document.body.classList.contains('inlab'))frame()});
/* ---------- other views ---------- */
let ptBuilt=false;function showPT(){view('pt');stop();document.documentElement.style.setProperty('--c','#5f3dc4');if(!ptBuilt){PT.build();ptBuilt=true}}
function showMix(){view('mix');stop();document.documentElement.style.setProperty('--c','#e8590c');Mixer.show(BG)}
function route(){const h=decodeURIComponent(location.hash.slice(1));if(MAP[h]){stop();openLab(h);return}if(h==='periodic-table'){showPT();return}if(h==='mixer'){showMix();return}
 const lm=h.match(/^learn(?:-(\d+))?$/);if(lm){view('learn');stop();Student.renderLearn(lm[1]?+lm[1]:null);return}
 if(h==='profile'){view('prof');stop();Student.renderProfile();return}
 if(h==='teacher'){view('teach');stop();Student.renderTeacher();return}const m=h.match(/^class-(\d+)$/);showHome(m&&CLS[m[1]]?+m[1]:curCls)}
window.addEventListener('hashchange',route);Student.init();route();fitH();
})();
