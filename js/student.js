/* Student profile, progress, Learn section and quizzes */
window.Student=(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CLSC={6:'#e03131',7:'#e8590c',8:'#2f9e44',9:'#0c8599',10:'#3b5bdb',11:'#6741d9',12:'#c2255c'};
const byCls={};EXP.forEach(e=>{(byCls[e.cls]=byCls[e.cls]||[]).push(e)});Object.values(byCls).forEach(l=>l.sort((a,b)=>a.ch-b.ch));
const MAP={};EXP.forEach(e=>MAP[e.id]=e);
const AVATARS=['🧑‍🔬','👩‍🔬','👨‍🔬','🧪','⚗️','🔬','🧬','⚛️','🌋','💡','🚀','🦉'];
const kE=id=>'e_'+id.replace(/-/g,'_'),kC=id=>'c_'+id.replace(/-/g,'_'),kT=c=>'t_'+c;

/* ---------- storage & sign-in ----------
   session types: 'account' (own Claude/Google account, private), 'school' (school code + roll + PIN, shared school area),
   'teacher' (dashboard), none = guest (this device only) */
let db=null,user=null,acct=null,canWrite=null,mode='local',cache={},sdoc=null,spath=null,ready=false;const subs=[];
const LS='vlab:student:v1',SS='vlab:session:v1';
/* Standalone hosting (Blogger + Vercel): set window.VLAB_API='https://<project>.vercel.app' before this script,
   and optionally window.VLAB_GOOGLE_CLIENT_ID for "Sign in with Google". Inside Claude the built-in storage is used. */
const API=String(window.VLAB_API||'').replace(/\/$/,''),GCID=String(window.VLAB_GOOGLE_CLIENT_ID||'');let apiOn=false;
async function call(a,body){let r;try{r=await fetch(API+'/api/vlab?a='+a,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body||{})})}catch(e){throw new Error('Cannot reach the server — check your internet connection.')}
 let j={};try{j=await r.json()}catch(e){}if(!r.ok){const e=new Error(j.error||('Server error '+r.status));e.status=r.status;throw e}return j}
let saveT=null;function apiSave(){clearTimeout(saveT);saveT=setTimeout(()=>{const prog=Object.assign({},cache);let body;
 if(mode==='school'){delete prog.profile;body={token:sess.token,prog,profile:{name:sdoc.name,cls:sdoc.cls,avatar:sdoc.avatar}}}else body={token:sess.token,prog};
 queue('api',()=>call('save',body))},700)}
const online=()=>!!db||apiOn;
const readSess=()=>{try{return JSON.parse(localStorage.getItem(SS)||'null')}catch(e){return null}};
const saveSess=v=>{try{v?localStorage.setItem(SS,JSON.stringify(v)):localStorage.removeItem(SS)}catch(e){}};
let sess=readSess();
function loadLocal(){try{cache=JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){cache={}}}
function saveLocal(){if(mode!=='local')return;try{localStorage.setItem(LS,JSON.stringify(cache))}catch(e){}}
const emit=()=>subs.forEach(f=>{try{f()}catch(e){console.error(e)}});
const pend={};const tm=ms=>new Promise(r=>setTimeout(()=>r('timeout'),ms));
function queue(key,fn){pend[key]=(pend[key]||Promise.resolve()).then(fn).catch(e=>{console.warn('save failed',e);toast('Could not save — check your connection or access')});return pend[key]}
function write(k){if(apiOn&&(mode==='cloud'||mode==='school')){apiSave();return}if(mode==='cloud'){const v=cache[k];queue(k,()=>db.collection('data/users/'+acct.id).doc(k).set(v))}
 else if(mode==='school'){const prog=Object.assign({},cache);delete prog.profile;sdoc=Object.assign({},sdoc,{prog,at:Date.now()});const v=sdoc;queue(spath,()=>db.doc(spath).set(v))}
 else saveLocal()}
function get(k){return cache[k]||null}
function set(k,v){if(mode==='school'&&k==='profile'){sdoc=Object.assign({},sdoc,{name:v.name,cls:v.cls,avatar:v.avatar});cache.profile=schoolProfile();write('profile');emit();return}
 cache[k]=Object.assign({},v,{_k:k,at:Date.now()});write(k);emit()}
async function sha(t){try{const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('vlab:'+t));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of t)h=(h*33+c.charCodeAt(0))>>>0;return 'x'+h.toString(16)}}
const schoolPath=c=>'schools/'+c,studPath=(c,r)=>'schools/'+c+'/students/'+r;
function schoolProfile(){return sdoc?{name:sdoc.name,cls:sdoc.cls,avatar:sdoc.avatar,school:sdoc.schoolName,roll:sdoc.roll,code:sdoc.code,_k:'profile'}:null}
async function init(){loadLocal();emit();
 if(window.claude&&typeof window.claude.use==='function'){try{
  const d=await Promise.race([window.claude.use('db'),tm(15000)]);const u=await Promise.race([window.claude.use('user'),tm(15000)]);
  if(d&&d!=='timeout')db=d;if(u&&u!=='timeout'){user=u;try{const id=await u.id(),me=await u.me();acct={id,name:(me&&me.name)||'',email:(me&&me.email)||''};canWrite=await u.can('data.write')}catch(e){}}}catch(e){console.warn(e)}}
 if(!db&&API)apiOn=true;
 await applySession();ready=true;emit();}
async function applySession(){sdoc=null;spath=null;
 if(apiOn&&sess&&sess.token&&(sess.type==='school'||sess.type==='account')){try{const j=await call('me',{token:sess.token});
   if(j.student){sdoc=Object.assign({},j.student);spath='api';cache=Object.assign({},sdoc.prog||{});cache.profile=schoolProfile();mode='school';emit();return}
   if(j.user){acct={id:'g',name:j.user.name||'',email:j.user.email||''};cache=Object.assign({},j.user.prog||{});mode='cloud';emit();return}}
  catch(e){console.warn(e);if(e.status===401){sess=null;saveSess(null);toast(e.message)}else toast('Offline — progress will stay on this device for now')}
  mode='local';loadLocal();emit();return}
 try{
  if(sess&&sess.type==='account'&&db&&acct){const snap=await Promise.race([db.collection('data/users/'+acct.id).get(),tm(10000)]);if(snap&&snap!=='timeout'){const r={};(snap.docs||[]).forEach(x=>{const v=x.data();const k=x.id||(v&&v._k);if(k)r[k]=v});cache=r;mode='cloud';emit();return}}
  if(sess&&sess.type==='school'&&db){const p=studPath(sess.code,sess.roll),sn=await Promise.race([db.doc(p).get(),tm(10000)]);if(sn&&sn!=='timeout'&&sn.exists){sdoc=Object.assign({},sn.data());spath=p;cache=Object.assign({},sdoc.prog||{});cache.profile=schoolProfile();mode='school';emit();return}}
 }catch(e){console.warn(e)}
 if(sess&&sess.type!=='teacher'&&sess.type!=='guest'){/* could not restore */}
 mode='local';loadLocal();emit()}
async function loginSchool(code,roll,pin){if(apiOn){const j=await call('login',{code,roll,pin});sess={type:'school',code,roll,token:j.token};saveSess(sess);await applySession();return}
 if(!db)throw new Error('School login needs the lab opened while signed in to Claude.');
 const sc=await db.doc(schoolPath(code)).get();if(!sc.exists)throw new Error('No school found with this code.');
 const p=studPath(code,roll),sn=await db.doc(p).get();if(!sn.exists)throw new Error('Roll number not registered in this school. Use “New student”.');
 if(sn.data().pin!==await sha(code+':'+roll+':'+pin))throw new Error('Wrong PIN.');
 sess={type:'school',code,roll};saveSess(sess);await applySession()}
async function registerSchool(o){if(apiOn){const j=await call('register',o);sess={type:'school',code:o.code,roll:o.roll,token:j.token};saveSess(sess);await applySession();return}
 if(!db)throw new Error('Registration needs the lab opened while signed in to Claude.');
 const sc=await db.doc(schoolPath(o.code)).get();if(!sc.exists)throw new Error('No school found with this code. Ask your teacher for the code.');
 const p=studPath(o.code,o.roll),ex=await db.doc(p).get();if(ex.exists)throw new Error('This roll number is already registered. Use “School login”, or ask your teacher to reset your PIN.');
 const doc={code:o.code,roll:o.roll,name:o.name,cls:o.cls,avatar:o.avatar,schoolName:sc.data().name,pin:await sha(o.code+':'+o.roll+':'+o.pin),prog:{},created:Date.now(),at:Date.now()};
 await db.doc(p).set(doc);sess={type:'school',code:o.code,roll:o.roll};saveSess(sess);await applySession()}
async function createSchool(o){if(apiOn){const j=await call('createSchool',o);sess={type:'teacher',code:j.code,token:j.token};saveSess(sess);emit();return j.code}
 if(!db)throw new Error('Needs the lab opened while signed in to Claude.');
 let code='';for(let i=0;i<6;i++){const ex=await db.doc(schoolPath(code=genCode())).get();if(!ex.exists)break}
 await db.doc(schoolPath(code)).set({name:o.name,city:o.city||'',teacher:o.teacher,tpin:await sha(code+':teacher:'+o.pin),created:Date.now()});
 sess={type:'teacher',code};saveSess(sess);emit();return code}
async function loginTeacher(code,pin){if(apiOn){const j=await call('loginTeacher',{code,pin});sess={type:'teacher',code:j.code,token:j.token};saveSess(sess);emit();return}
 if(!db)throw new Error('Needs the lab opened while signed in to Claude.');const sc=await db.doc(schoolPath(code)).get();if(!sc.exists)throw new Error('No school found with this code.');if(sc.data().tpin!==await sha(code+':teacher:'+pin))throw new Error('Wrong teacher PIN.');sess={type:'teacher',code};saveSess(sess);emit()}
function genCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let c='';const r=crypto.getRandomValues?crypto.getRandomValues(new Uint32Array(6)):[...Array(6)].map(()=>Math.random()*1e9);for(let i=0;i<6;i++)c+=A[r[i]%A.length];return c}
async function useGoogle(credential){const j=await call('google',{credential});sess={type:'account',token:j.token};saveSess(sess);await applySession();if(mode!=='cloud')throw new Error('Could not open your account.')}
async function useAccount(){sess={type:'account'};saveSess(sess);await applySession();if(mode!=='cloud')throw new Error('Could not open your account storage.')}
function useGuest(){sess=null;saveSess(null);mode='local';loadLocal();emit()}
function signOut(){const was=sess&&sess.type;clearTimeout(saveT);if(apiOn&&saveT&&sess&&sess.token&&(mode==='cloud'||mode==='school')){/* flush last changes */const prog=Object.assign({},cache);if(mode==='school')delete prog.profile;call('save',{token:sess.token,prog}).catch(()=>{})}saveT=null;if(apiOn)acct=null;try{window.google&&google.accounts&&google.accounts.id.disableAutoSelect()}catch(e){}loginTab='school';sess=null;saveSess(null);sdoc=null;spath=null;mode='local';cache={};loadLocal();emit();toast('Signed out')}
/* ---------- progress helpers ---------- */
const prof=()=>get('profile');
function expP(id){return get(kE(id))||{}}
function record(id,patch){const cur=expP(id);const nx=Object.assign({},cur);
 if(patch.watched)nx.watched=true;if(patch.stars!=null)nx.stars=Math.max(cur.stars||0,patch.stars);
 if(patch.quiz!=null){nx.quizLast=patch.quiz;nx.quizBest=Math.max(cur.quizBest||0,patch.quiz);nx.quizTotal=patch.total;nx.tries=(cur.tries||0)+1}
 set(kE(id),nx)}
const doneExp=id=>{const p=expP(id);return !!(p.watched||p.stars||p.quizBest!=null)};
function stats(){let done=0,stars=0,qs=0,qn=0;EXP.forEach(e=>{const p=expP(e.id);if(doneExp(e.id))done++;stars+=p.stars||0;if(p.quizBest!=null){qs+=p.quizBest/(p.quizTotal||5);qn++}});
 const tests=Object.keys(byCls).map(c=>get(kT(c))).filter(Boolean);return{done,stars,quizAvg:qn?Math.round(qs/qn*100):null,qn,tests}}
function badges(){const s=stats(),b=[];const has=(c,n,d)=>b.push({ic:n,t:d,on:c});
 has(s.done>=1,'🧪','First experiment');has(s.done>=10,'🔟','10 experiments');has(s.done>=EXP.length,'🏆','All experiments');
 has(EXP.some(e=>expP(e.id).stars===3),'⭐','Perfect hands-on (3★)');has(EXP.some(e=>{const p=expP(e.id);return p.quizBest!=null&&p.quizBest===p.quizTotal}),'🎯','Full marks in a quiz');
 has(s.tests.some(t=>t.best/t.total>=.8),'🎓','Scored 80%+ in a class test');
 Object.keys(byCls).forEach(c=>{if(byCls[c].every(e=>doneExp(e.id)))b.push({ic:'🏅',t:`Class ${c} complete`,on:true})});return b}

/* ---------- toast ---------- */
let tmT=0;function toast(msg){let el=$('toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.appendChild(el)}el.textContent=msg;el.classList.add('on');clearTimeout(tmT);tmT=setTimeout(()=>el.classList.remove('on'),2600)}

/* ---------- questions ---------- */
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const Q=(q,o,a,e,src)=>({q,o,a,e,src});
function others(E,f){return shuffle(EXP.filter(x=>x.id!==E.id)).map(f).filter(Boolean)}
function autoObs(E){const right=rnd(E.obs)[1];const wrong=others(E,x=>rnd(x.obs)[1]).filter(t=>t!==right).slice(0,3);return Q('Which of these did you observe in this experiment?',[right,...wrong],0,`In “${E.title}”: ${right}.`)}
function autoEq(E){const wrong=others(E,x=>x.eq).filter(t=>t!==E.eq).slice(0,3);return Q('Which equation / rule belongs to this experiment?',[E.eq,...wrong],0,E.result)}
function autoMat(E){const mine=E.materials.map(m=>m.toLowerCase());const odd=others(E,x=>rnd(x.materials)).find(m=>!mine.some(k=>k.includes(m.toLowerCase().split(' ')[0])||m.toLowerCase().includes(k.split(' ')[0])));
 if(!odd)return null;const right=shuffle(E.materials).slice(0,3);return Q('Which item is NOT needed for this experiment?',[odd,...right],0,`Needed: ${E.materials.join(', ')}.`)}
const fromMCQ=m=>Q(m[0],m[1],m[2],m[3]);
function expQuestions(E){const n=NOTES[E.id];const qs=[Q(E.quiz.q,E.quiz.o,E.quiz.a,E.quiz.e),autoObs(E),autoEq(E),autoMat(E)].filter(Boolean);
 if(n)qs.push(...shuffle(n.mcq).slice(0,5-qs.length).map(fromMCQ));return qs.slice(0,5)}
function chapQuestions(E){const n=NOTES[E.id];return shuffle([...(n?n.mcq.map(fromMCQ):[]),Q(E.quiz.q,E.quiz.o,E.quiz.a,E.quiz.e),autoObs(E)]).slice(0,5)}
function testQuestions(c){let pool=[];byCls[c].forEach(E=>{const n=NOTES[E.id];if(n)pool.push(...n.mcq.map(fromMCQ));pool.push(Q(E.quiz.q,E.quiz.o,E.quiz.a,E.quiz.e),autoEq(E),autoObs(E))});return shuffle(pool).slice(0,15)}

/* ---------- quiz modal ---------- */
let QZ=null,qTimer=0;
function startQuiz(o){/* o: {title, sub, qs, key, kind:'exp'|'chap'|'test', exp, cls, seconds} */
 QZ=Object.assign({i:0,ans:[],score:0,t0:Date.now(),locked:false},o);QZ.items=QZ.qs.map(q=>{const idx=shuffle(q.o.map((_,i)=>i));return{q:q.q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a),e:q.e}});
 $('quizModal').hidden=false;document.body.classList.add('modal');renderQ();clearInterval(qTimer);if(QZ.seconds){QZ.left=QZ.seconds;qTimer=setInterval(()=>{QZ.left--;const el=$('qzTime');if(el)el.textContent=fmtT(QZ.left);if(QZ.left<=0){clearInterval(qTimer);finishQ(true)}},1000)}
 setTimeout(()=>{const b=$('quizModal').querySelector('.qopt');b&&b.focus()},50)}
const fmtT=s=>`${Math.floor(Math.max(0,s)/60)}:${String(Math.max(0,s)%60).padStart(2,'0')}`;
function closeQ(){clearInterval(qTimer);$('quizModal').hidden=true;document.body.classList.remove('modal');QZ=null}
function renderQ(){const z=QZ,it=z.items[z.i],n=z.items.length,test=z.kind==='test';const chosen=z.ans[z.i];
 $('qzBody').innerHTML=`<div class="qzhead"><div><div class="qzsub">${esc(z.sub||'')}</div><h3>${esc(z.title)}</h3></div>${z.seconds?`<span class="qztime">⏱ <b id="qzTime">${fmtT(z.left)}</b></span>`:''}<button class="ib" id="qzX" aria-label="Close">✕</button></div>
 <div class="qzbar"><i style="width:${(z.i/n*100).toFixed(1)}%"></i></div>
 <div class="qzn">Question ${z.i+1} of ${n}</div><p class="qzq">${esc(it.q)}</p>
 <div class="qzopts">${it.o.map((o,j)=>{let c='qopt';if(chosen!=null){if(test){if(j===chosen)c+=' pick'}else{if(j===it.a)c+=' right';else if(j===chosen)c+=' wrong'}}return `<button class="${c}" data-j="${j}"><b>${'ABCD'[j]}</b><span>${esc(o)}</span></button>`}).join('')}</div>
 <div class="qzfb">${chosen!=null&&!test?`<b>${chosen===it.a?'✅ Correct!':'❌ Not quite.'}</b> ${esc(it.e)}`:''}</div>
 <div class="qzfoot"><span class="muted">${test?'Answers are shown at the end':'Choose an answer to see the explanation'}</span><button class="btn primary" id="qzNext" ${chosen==null?'disabled':''}>${z.i<n-1?'Next →':'Finish'}</button></div>`;
 $('qzX').onclick=()=>{if(z.ans.filter(x=>x!=null).length&&!confirmClose())return;closeQ()};
 $('qzBody').querySelectorAll('.qopt').forEach(b=>b.onclick=()=>{if(!test&&z.ans[z.i]!=null)return;z.ans[z.i]=+b.dataset.j;renderQ()});
 $('qzNext').onclick=()=>{if(z.i<n-1){z.i++;renderQ()}else finishQ(false)}}
function confirmClose(){const b=$('qzBody');if(b.dataset.c==='1')return true;b.dataset.c='1';toast('Press ✕ again to leave without saving');setTimeout(()=>b.dataset.c='',2500);return false}
function finishQ(timeUp){clearInterval(qTimer);const z=QZ,n=z.items.length;let sc=0;z.items.forEach((it,i)=>{if(z.ans[i]===it.a)sc++});const pct=Math.round(sc/n*100);
 if(z.kind==='exp'){record(z.exp.id,{quiz:sc,total:n})}
 else if(z.kind==='chap'){const p=get(kC(z.exp.id))||{};set(kC(z.exp.id),{best:Math.max(p.best||0,sc),last:sc,total:n})}
 else if(z.kind==='test'){const p=get(kT(z.cls))||{};set(kT(z.cls),{best:Math.max(p.best||0,sc),last:sc,total:n,tries:(p.tries||0)+1,secs:Math.round((Date.now()-z.t0)/1000)})}
 const msg=pct===100?'Outstanding! 🎉':pct>=80?'Excellent work!':pct>=50?'Good effort — review the ones you missed.':'Keep practising — read the notes and try again.';
 const nx=z.exp&&EXP[EXP.indexOf(z.exp)+1];
 $('qzBody').innerHTML=`<div class="qzhead"><div><div class="qzsub">${esc(z.sub||'')}</div><h3>${esc(z.title)} — result</h3></div><button class="ib" id="qzX" aria-label="Close">✕</button></div>
 <div class="qzres"><div class="ring" style="--p:${pct}"><b>${sc}/${n}</b><small>${pct}%</small></div><div><h4>${timeUp?'⏱ Time is up! ':''}${msg}</h4><p class="muted">${mode==='cloud'||mode==='school'?'Saved to your profile.':'Saved on this device — sign in to keep it.'}</p></div></div>
 <h4 class="qzrh">Review</h4><ol class="qzrev">${z.items.map((it,i)=>{const ok=z.ans[i]===it.a;return `<li class="${ok?'ok':'no'}"><p>${esc(it.q)}</p><div>${ok?'✅':'❌'} Your answer: <b>${z.ans[i]!=null?esc(it.o[z.ans[i]]):'—'}</b>${ok?'':` · Correct: <b>${esc(it.o[it.a])}</b>`}</div><small>${esc(it.e)}</small></li>`}).join('')}</ol>
 <div class="qzfoot"><button class="btn" id="qzAgain">↻ Try again</button>${z.kind!=='test'&&z.exp?`<a class="btn" href="#learn-${z.exp.cls}" id="qzNotes">📚 Read notes</a>`:''}${nx&&z.kind==='exp'?`<a class="btn primary" href="#${nx.id}" id="qzNx">Next experiment →</a>`:`<button class="btn primary" id="qzDone">Done</button>`}</div>`;
 $('qzX').onclick=closeQ;const d=$('qzDone');if(d)d.onclick=closeQ;const nn=$('qzNx');if(nn)nn.onclick=closeQ;const nt=$('qzNotes');if(nt)nt.onclick=closeQ;
 $('qzAgain').onclick=()=>{const o={title:z.title,sub:z.sub,kind:z.kind,exp:z.exp,cls:z.cls,seconds:z.seconds,qs:z.kind==='exp'?expQuestions(z.exp):z.kind==='chap'?chapQuestions(z.exp):testQuestions(z.cls)};startQuiz(o)}}
function quizExp(id){const E=MAP[id];startQuiz({title:E.title,sub:`Class ${E.cls} · Chapter ${E.ch} · Experiment quiz`,kind:'exp',exp:E,qs:expQuestions(E)})}
function quizChap(id){const E=MAP[id];startQuiz({title:E.chTitle,sub:`Class ${E.cls} · Chapter ${E.ch} · Practice`,kind:'chap',exp:E,qs:chapQuestions(E)})}
function quizTest(c){startQuiz({title:`Class ${c} chemistry test`,sub:`${byCls[c].length} chapters · 15 questions · 15 minutes`,kind:'test',cls:c,seconds:15*60,qs:testQuestions(c)})}
document.addEventListener('keydown',e=>{if(!QZ||$('quizModal').hidden)return;if(e.key==='Escape')closeQ();if(['1','2','3','4','a','b','c','d'].includes(e.key.toLowerCase())){const j='1234'.includes(e.key)?+e.key-1:'abcd'.indexOf(e.key.toLowerCase());const b=$('qzBody').querySelectorAll('.qopt')[j];b&&b.click()}if(e.key==='Enter'){const n=$('qzNext');n&&!n.disabled&&n.click()}});

/* ---------- Learn view ---------- */
let learnCls=null;
function renderLearn(c){const p=prof();c=+c||learnCls||(p&&+p.cls)||10;learnCls=c;const col=CLSC[c];document.documentElement.style.setProperty('--c',col);
 const t=get(kT(c));
 $('learnTabs').innerHTML=Object.keys(byCls).map(k=>`<a class="ltab${+k===c?' on':''}" href="#learn-${k}" style="--c:${CLSC[k]}">Class ${k}</a>`).join('');
 $('learnHead').innerHTML=`<div><h2>📚 Class ${c} — study notes</h2><p class="muted">Read each chapter, do its experiment, then practise. Finish with the class test.</p></div><div class="testcard"><div><b>📝 Class ${c} test</b><small>15 questions · 15 min${t?` · best ${t.best}/${t.total}`:''}</small></div><button class="btn primary" id="lTest">Start test</button></div>`;
 $('lTest').onclick=()=>quizTest(c);
 $('learnList').innerHTML=byCls[c].map((E,i)=>{const n=NOTES[E.id]||{pts:[],terms:[],eqs:[],sum:''},ep=expP(E.id),cp=get(kC(E.id));
  return `<details class="chap"${i===0?' open':''}><summary><span class="chno2" style="background:${col}">${E.ch}</span><div class="chs"><b>${esc(E.chTitle)}</b><small>${esc(n.sum)}</small></div><span class="chst">${doneExp(E.id)?'<i title="Experiment done">🧪✓</i>':''}${cp?`<i title="Practice best">📝 ${cp.best}/${cp.total}</i>`:''}</span></summary>
  <div class="chbody"><div class="chcol"><h4>Key points</h4><ul>${n.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="chcol"><h4>Key terms</h4><dl>${n.terms.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><h4>Important equations</h4><div class="eqs">${n.eqs.map(x=>`<div>${esc(x)}</div>`).join('')}</div></div>
  <div class="chact"><a class="btn" href="#${E.id}">🧪 Do the experiment: ${esc(E.title)}</a><button class="btn primary" data-prac="${E.id}">📝 Practice — 5 questions</button></div></div></details>`}).join('');
 $('learnList').querySelectorAll('[data-prac]').forEach(b=>b.onclick=()=>quizChap(b.dataset.prac))}

/* ---------- Profile / login view ---------- */
let editing=false,loginTab='school',guestForm=false;
const modeNote=()=>mode==='cloud'?`<span class="mode ok">🔒 Signed in with your ${apiOn?'Google':'Claude'} account${acct&&acct.email?` (${esc(acct.email)})`:''} — progress is saved privately to your account</span>`:mode==='school'?`<span class="mode ok">🎓 School login · ${esc(sdoc.schoolName)} · Roll ${esc(sdoc.roll)} — progress is saved to your school account</span>`:'<span class="mode guest">📱 Guest — progress is saved on this device only.</span>';
function avPicker(cur){return `<div class="avs"><span>Choose an avatar</span><div>${AVATARS.map(a=>`<button type="button" class="av${cur===a?' on':''}" data-a="${a}" aria-label="Avatar ${a}">${a}</button>`).join('')}</div></div>`}
function bindAv(el,cb){el.querySelectorAll('.av').forEach(b=>b.onclick=()=>{cb(b.dataset.a);el.querySelectorAll('.av').forEach(x=>x.classList.toggle('on',x===b))})}
const clsOpts=v=>Object.keys(byCls).map(c=>`<option value="${c}"${+v===+c?' selected':''}>Class ${c}</option>`).join('');
const errBox=()=>`<p class="perr" id="pErr" role="alert"></p>`;
function busy(btn,on){if(!btn)return;btn.disabled=on;btn.dataset.t=btn.dataset.t||btn.textContent;btn.textContent=on?'Please wait…':btn.dataset.t}
async function run(btn,fn){const e=$('pErr');if(e)e.textContent='';busy(btn,true);try{await fn()}catch(x){if(e)e.textContent=x.message||String(x)}busy(btn,false)}
function loginScreen(){const el=$('profBox');const noDb=!online();
 const tabs=[['school','🎓 School login'],['new','🆕 New student'],['account',apiOn?'👤 Gmail':'👤 Gmail / Claude account'],['teacher','🧑‍🏫 Teacher']];
 let body='';
 if(loginTab==='school')body=`<h3>Log in with your school</h3><p class="muted">Use the school code from your teacher, your roll number and your 4-digit PIN.</p>
  <div class="prow"><label>School code<input id="lCode" maxlength="6" placeholder="e.g. DPS7K2" autocapitalize="characters" style="text-transform:uppercase"></label><label>Roll number<input id="lRoll" maxlength="12" placeholder="e.g. 23"></label></div>
  <label>PIN<input id="lPin" type="password" inputmode="numeric" maxlength="4" placeholder="4 digits"></label>${errBox()}<div class="pbtns"><button class="btn primary" id="lGo">Log in</button></div>`;
 if(loginTab==='new')body=`<h3>Register as a new student</h3><p class="muted">Do this once. Ask your teacher for the school code.</p>
  <div class="prow"><label>School code<input id="rCode" maxlength="6" placeholder="e.g. DPS7K2" style="text-transform:uppercase"></label><label>Roll number<input id="rRoll" maxlength="12" placeholder="e.g. 23"></label></div>
  <div class="prow"><label>Your name<input id="rName" maxlength="40" placeholder="e.g. Aarav Sharma" value="${esc(acct&&acct.name||'')}"></label><label>Class<select id="rCls">${clsOpts(10)}</select></label></div>
  <div class="prow"><label>Choose a 4-digit PIN<input id="rPin" type="password" inputmode="numeric" maxlength="4"></label><label>Confirm PIN<input id="rPin2" type="password" inputmode="numeric" maxlength="4"></label></div>${avPicker(AVATARS[0])}${errBox()}<div class="pbtns"><button class="btn primary" id="rGo">Register & log in</button></div>`;
 if(loginTab==='account'&&apiOn)body=GCID?`<h3>Sign in with Gmail</h3><p class="muted">Use your Google (Gmail) account. Your progress is saved privately to it and works on any phone or computer.</p><div class="gbtnwrap"><div id="gBtn"><span class="spin" style="display:inline-block"></span></div></div>${errBox()}`
  :`<h3>Sign in with Gmail</h3><p class="muted">Gmail sign-in is not switched on for this site yet. Use School login, or continue as a guest.</p>`;
 else if(loginTab==='account')body=acct&&db?`<h3>Continue with your own account</h3><p class="muted">You are signed in to Claude${acct.email?' with <b>'+esc(acct.email)+'</b>':''}. Your progress will be saved privately to this account.</p><div class="acctcard"><span class="g">G</span><div><b>${esc(acct.name||'Your account')}</b><small>${esc(acct.email||'')}</small></div><button class="btn primary" id="aGo">Continue</button></div>${errBox()}<p class="muted small">To use a different Gmail, sign out of Claude and sign in again with that Google account (Claude → “Continue with Google”).</p>`
  :`<h3>Sign in with Gmail</h3><p class="muted">Open this lab while signed in to Claude — use “Continue with Google” on the Claude sign-in page with your Gmail. Then come back here and press Continue.</p><p class="muted small">Not signed in? You can still use the lab as a guest.</p>`;
 if(loginTab==='teacher')body=`<h3>Teacher</h3><p class="muted">Create your school once, then share the school code with your students.</p>
  <div class="tcols"><div><h4>Log in to your school</h4><label>School code<input id="tCode" maxlength="6" style="text-transform:uppercase"></label><label>Teacher PIN<input id="tPin" type="password" inputmode="numeric" maxlength="6"></label><div class="pbtns"><button class="btn primary" id="tGo">Open dashboard</button></div></div>
  <div><h4>Create a new school</h4><label>School name<input id="cName" maxlength="60" placeholder="e.g. Delhi Public School"></label><label>Your name<input id="cT" maxlength="40" value="${esc(acct&&acct.name||'')}"></label><label>City (optional)<input id="cCity" maxlength="40"></label><label>Teacher PIN (4–6 digits)<input id="cPin" type="password" inputmode="numeric" maxlength="6"></label><div class="pbtns"><button class="btn" id="cGo">Create school</button></div></div></div>${errBox()}`;
 el.innerHTML=`<div class="login"><div class="lhero"><span>🧪</span><div><h2>Sign in to your Chemistry Lab</h2><p>Save experiments, stars, quizzes and test scores.</p></div></div>
  <div class="ltabs2" role="tablist">${tabs.map(([k,t])=>`<button role="tab" data-t="${k}" aria-selected="${loginTab===k}">${t}</button>`).join('')}</div>
  <div class="lbody">${noDb&&loginTab!=='account'?'<p class="mode guest">'+(API?'Cannot reach the lab server right now. You can continue as a guest.':'School and teacher login need this lab to be opened while signed in to Claude, with access to save (your teacher shares it with “can interact” access).')+'</p>':''}${body}</div>
  <div class="lguest"><span>Just exploring?</span><button class="btn" id="gGo">Continue as guest</button></div></div>`;
 el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{loginTab=b.dataset.t;loginScreen()});
 $('gGo').onclick=()=>{useGuest();guestForm=true;renderProfile()};
 const U=v=>(v||'').trim().toUpperCase(),T=v=>(v||'').trim(),pinOk=p=>/^\d{4}$/.test(p);
 if(loginTab==='school')$('lGo').onclick=e=>run(e.target,async()=>{const c=U($('lCode').value),r=T($('lRoll').value),p=T($('lPin').value);if(!c||!r||!pinOk(p))throw new Error('Enter school code, roll number and a 4-digit PIN.');await loginSchool(c,r,p);toast('Welcome back, '+((prof()||{}).name||'')+'!');renderProfile()});
 if(loginTab==='new'){let av=AVATARS[0];bindAv(el,a=>av=a);$('rGo').onclick=e=>run(e.target,async()=>{const c=U($('rCode').value),r=T($('rRoll').value),n=T($('rName').value),p=T($('rPin').value);if(!c||!r||!n)throw new Error('Fill in school code, roll number and name.');if(!pinOk(p))throw new Error('PIN must be 4 digits.');if(p!==T($('rPin2').value))throw new Error('PINs do not match.');await registerSchool({code:c,roll:r,name:n,cls:+$('rCls').value,pin:p,avatar:av});toast('Welcome, '+n+'!');renderProfile()})}
 if(loginTab==='account'&&apiOn&&GCID)gsiButton();
 if(loginTab==='account'&&$('aGo'))$('aGo').onclick=e=>run(e.target,async()=>{await useAccount();renderProfile()});
 if(loginTab==='teacher'){$('tGo').onclick=e=>run(e.target,async()=>{const c=U($('tCode').value),p=T($('tPin').value);if(!c||!p)throw new Error('Enter school code and teacher PIN.');await loginTeacher(c,p);location.hash='teacher'});
  $('cGo').onclick=e=>run(e.target,async()=>{const n=T($('cName').value),t=T($('cT').value),p=T($('cPin').value);if(!n||!t)throw new Error('Enter school name and your name.');if(!/^\d{4,6}$/.test(p))throw new Error('Teacher PIN must be 4–6 digits.');const code=await createSchool({name:n,teacher:t,city:T($('cCity').value),pin:p});toast('School created: '+code);location.hash='teacher'})}}
function gsiButton(){const draw=()=>{const box=$('gBtn');if(!box||!window.google||!google.accounts)return;try{
  google.accounts.id.initialize({client_id:GCID,callback:r=>{const e=$('pErr');if(e)e.textContent='';box.innerHTML='<span class="spin" style="display:inline-block"></span> Signing in…';
   useGoogle(r.credential).then(()=>{toast('Signed in as '+(acct&&acct.email||''));renderProfile()}).catch(x=>{if(e)e.textContent=x.message;gsiButton()})}});
  box.innerHTML='';google.accounts.id.renderButton(box,{theme:'filled_blue',size:'large',shape:'pill',text:'signin_with',width:Math.min(320,box.parentNode.clientWidth||320)})}catch(x){box.textContent='Google sign-in could not load.'}};
 if(window.google&&google.accounts)return draw();
 let sc=document.getElementById('gsiScript');if(!sc){sc=document.createElement('script');sc.id='gsiScript';sc.src='https://accounts.google.com/gsi/client';sc.async=true;document.head.appendChild(sc)}
 sc.addEventListener('load',draw);sc.addEventListener('error',()=>{const b=$('gBtn');if(b)b.textContent='Could not load Google sign-in. Check your connection.'})}
function renderProfile(){const p=prof(),el=$('profBox');document.documentElement.style.setProperty('--c',p?CLSC[p.cls]||'#4263eb':'#4263eb');
 if(!ready){el.innerHTML='<p class="muted" style="padding:30px;text-align:center"><span class="spin" style="display:inline-block;vertical-align:-3px"></span> Loading…</p>';return}
 if(mode==='local'&&!p&&!guestForm){loginScreen();return}
 if(!p||editing){const v=p||{};el.innerHTML=`<div class="pform"><h2>${p?'Edit profile':mode==='local'?'Create a guest profile':'Create your profile'}</h2>${modeNote()}
  <label>Your name<input id="pName" maxlength="40" value="${esc(v.name||(mode==='cloud'&&acct&&acct.name)||'')}" placeholder="e.g. Aarav Sharma" autocomplete="name"></label>
  <div class="prow"><label>Class<select id="pCls">${clsOpts(v.cls||10)}</select></label>${mode==='school'?'':`<label>School (optional)<input id="pSchool" maxlength="60" value="${esc(v.school||'')}" placeholder="School name"></label>`}</div>${avPicker(v.avatar||AVATARS[0])}
  <div class="pbtns"><button class="btn" id="pCancel">${p?'Cancel':'Back to sign in'}</button><button class="btn primary" id="pSave">${p?'Save changes':'Create profile'}</button></div></div>`;
  let av=v.avatar||AVATARS[0];bindAv(el,a=>av=a);
  $('pSave').onclick=()=>{const name=$('pName').value.trim();if(!name){$('pName').focus();toast('Please enter your name');return}const sch=$('pSchool');set('profile',{name,cls:+$('pCls').value,school:sch?sch.value.trim():(v.school||''),avatar:av,created:(p&&p.created)||Date.now()});editing=false;guestForm=false;toast(p?'Profile updated':'Welcome, '+name+'!');renderProfile()};
  $('pCancel').onclick=()=>{editing=false;guestForm=false;renderProfile()};return}
 const s=stats(),bs=badges(),my=byCls[p.cls]||[],next=my.find(e=>!doneExp(e.id))||EXP.find(e=>!doneExp(e.id));
 const recent=Object.values(cache).filter(v=>v&&v._k&&v._k!=='profile').sort((a,b)=>b.at-a.at).slice(0,6).map(v=>{const k=v._k;if(k.startsWith('t_'))return`📝 Class ${k.slice(2)} test — ${v.last}/${v.total}`;const id=k.slice(2).replace(/_/g,'-'),E=MAP[id];if(!E)return'';if(k.startsWith('c_'))return`📚 Practice: ${E.chTitle} — ${v.last}/${v.total}`;return`🧪 ${E.title}${v.stars?` — ${'★'.repeat(v.stars)}`:''}${v.quizLast!=null?` · quiz ${v.quizLast}/${v.quizTotal}`:''}`}).filter(Boolean);
 el.innerHTML=`<div class="pcard"><div class="pav">${esc(p.avatar||'🧑‍🔬')}</div><div class="pinfo"><h2>${esc(p.name)}</h2><p>Class ${p.cls}${p.school?' · '+esc(p.school):''}${p.roll?' · Roll '+esc(p.roll):''}</p>${modeNote()}</div><div class="pbtns2"><button class="btn" id="pEdit">✎ Edit</button>${mode==='local'?'<button class="btn primary" id="pIn">Sign in</button>':''}<button class="btn" id="pOut">⎋ Sign out</button></div></div>
 <div class="ptiles"><div><b>${s.done}<small>/${EXP.length}</small></b><span>Experiments done</span></div><div><b>${s.stars}<small>★</small></b><span>Hands-on stars</span></div><div><b>${s.quizAvg!=null?s.quizAvg+'<small>%</small>':'—'}</b><span>Quiz average${s.qn?` (${s.qn})`:''}</span></div><div><b>${s.tests.length}</b><span>Class tests taken</span></div></div>
 ${next?`<a class="pnext" href="#${next.id}"><span>▶</span><div><small>Continue learning</small><b>${esc(next.title)}</b><em>Class ${next.cls} · ${esc(next.chTitle)}</em></div><i>→</i></a>`:'<div class="pnext"><span>🏆</span><div><b>You have done every experiment!</b></div></div>'}
 <h3 class="psec">Badges</h3><div class="badges">${bs.map(b=>`<div class="bdg${b.on?' on':''}" title="${esc(b.t)}"><span>${b.ic}</span><small>${esc(b.t)}</small></div>`).join('')}</div>
 <h3 class="psec">Progress by class</h3><div class="pcls">${Object.keys(byCls).map(c=>{const l=byCls[c],d=l.filter(e=>doneExp(e.id)).length,t=get(kT(c));return `<div class="pc${+c===+p.cls?' mine':''}" style="--c:${CLSC[c]}"><div class="pct"><b>Class ${c}</b><span>${d}/${l.length} experiments</span></div><div class="pbar"><i style="width:${(d/l.length*100).toFixed(0)}%"></i></div><div class="pca"><span>${t?`Test best: <b>${t.best}/${t.total}</b>`:'Test: not taken'}</span><a href="#learn-${c}">Notes</a><button data-test="${c}">Take test</button></div></div>`}).join('')}</div>
 ${recent.length?`<h3 class="psec">Recent activity</h3><ul class="precent">${recent.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}`;
 $('pEdit').onclick=()=>{editing=true;renderProfile()};$('pOut').onclick=()=>{signOut();guestForm=false;editing=false;renderProfile()};const pi=$('pIn');if(pi)pi.onclick=()=>{guestForm=false;loginScreenForce()};
 el.querySelectorAll('[data-test]').forEach(b=>b.onclick=()=>quizTest(+b.dataset.test))}
function loginScreenForce(){loginScreen()}
/* ---------- teacher dashboard ---------- */
let tSort='roll',tFilter='all',tRows=null;
async function renderTeacher(){const el=$('teachBox');document.documentElement.style.setProperty('--c','#2b8a3e');
 if(!ready){el.innerHTML='<p class="muted" style="padding:30px;text-align:center">Loading…</p>';return}
 if(!sess||sess.type!=='teacher'||!online()){el.innerHTML=`<div class="pform"><h2>Teacher dashboard</h2><p class="muted">Log in as a teacher to see your students’ progress.</p><div class="pbtns"><a class="btn primary" href="#profile" id="goT">Teacher login</a></div></div>`;$('goT').onclick=()=>{loginTab='teacher'};return}
 el.innerHTML='<p class="muted" style="padding:30px;text-align:center"><span class="spin" style="display:inline-block;vertical-align:-3px"></span> Loading students…</p>';
 try{let school,snap;if(apiOn){const j=await call('teacherData',{token:sess.token});school=j.school;snap={docs:j.students.map(v=>({id:v.roll,data:()=>v}))}}
  else{const sc=await db.doc(schoolPath(sess.code)).get();school=sc.data()||{};snap=await db.collection(schoolPath(sess.code)+'/students').get()}
  tRows=(snap.docs||[]).map(d=>{const v=d.data()||{};const pr=v.prog||{};let done=0,stars=0,qs=0,qn=0;EXP.forEach(e=>{const p=pr[kE(e.id)]||{};if(p.watched||p.stars||p.quizBest!=null)done++;stars+=p.stars||0;if(p.quizBest!=null){qs+=p.quizBest/(p.quizTotal||5);qn++}});
   const tests={};Object.keys(byCls).forEach(c=>{if(pr[kT(c)])tests[c]=pr[kT(c)]});return{roll:v.roll||d.id,name:v.name||'',cls:v.cls,avatar:v.avatar||'🧑‍🔬',done,stars,quiz:qn?Math.round(qs/qn*100):null,tests,at:v.at||0}});
  drawTeacher(school)}catch(x){if(x.status===401||x.status===403){signOut();location.hash='profile';return}el.innerHTML=`<div class="pform"><h2>Could not load</h2><p class="perr">${esc(x.message||x)}</p></div>`}}
function drawTeacher(school){const el=$('teachBox');let rows=tRows.filter(r=>tFilter==='all'||+r.cls===+tFilter);
 const cmp={roll:(a,b)=>String(a.roll).localeCompare(String(b.roll),undefined,{numeric:true}),name:(a,b)=>a.name.localeCompare(b.name),done:(a,b)=>b.done-a.done,quiz:(a,b)=>(b.quiz||0)-(a.quiz||0),at:(a,b)=>b.at-a.at}[tSort];rows.sort(cmp);
 const avg=rows.length?Math.round(rows.reduce((s,r)=>s+r.done,0)/rows.length*10)/10:0;
 el.innerHTML=`<div class="tdhead"><div><h2>🧑‍🏫 ${esc(school.name||'School')}</h2><p class="muted">${esc(school.teacher||'')}${school.city?' · '+esc(school.city):''}</p></div><div class="codebox"><small>School code — share with students</small><b>${esc(sess.code)}</b><button class="btn" id="tCopyCode">Copy code</button></div><button class="btn" id="tOut">⎋ Sign out</button></div>
 <div class="ptiles"><div><b>${tRows.length}</b><span>Students registered</span></div><div><b>${avg}</b><span>Avg experiments done</span></div><div><b>${(()=>{const q=tRows.filter(r=>r.quiz!=null);return q.length?Math.round(q.reduce((s,r)=>s+r.quiz,0)/q.length)+'<small>%</small>':'—'})()}</b><span>Avg quiz score</span></div><div><b>${tRows.filter(r=>Date.now()-r.at<7*864e5).length}</b><span>Active this week</span></div></div>
 <div class="tbar"><label>Class <select id="tF"><option value="all">All</option>${Object.keys(byCls).map(c=>`<option value="${c}"${tFilter==c?' selected':''}>Class ${c}</option>`).join('')}</select></label><label>Sort <select id="tS">${[['roll','Roll no.'],['name','Name'],['done','Experiments'],['quiz','Quiz %'],['at','Last active']].map(([k,t])=>`<option value="${k}"${tSort===k?' selected':''}>${t}</option>`).join('')}</select></label><span class="grow"></span><button class="btn" id="tRef">↻ Refresh</button><button class="btn" id="tCsv">Copy as CSV</button></div>
 ${rows.length?`<div class="tscroll"><table class="ttable"><thead><tr><th>Roll</th><th>Student</th><th>Class</th><th>Experiments</th><th>Stars</th><th>Quiz avg</th><th>Class tests (best)</th><th>Last active</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.roll)}</td><td><span class="tav">${esc(r.avatar)}</span>${esc(r.name)}</td><td>${esc(r.cls)}</td><td><div class="mini"><i style="width:${(r.done/EXP.length*100).toFixed(0)}%"></i></div>${r.done}/${EXP.length}</td><td>${r.stars}★</td><td>${r.quiz!=null?r.quiz+'%':'—'}</td><td>${Object.entries(r.tests).map(([c,t])=>`C${c}: ${t.best}/${t.total}`).join(' · ')||'—'}</td><td>${r.at?new Date(r.at).toLocaleDateString():'—'}</td><td><button class="lnk" data-reset="${esc(r.roll)}">Reset PIN</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="pform"><p class="muted">No students yet. Share the school code <b>'+esc(sess.code)+'</b> — students choose “New student” on the sign-in page.</p></div>'}`;
 $('tOut').onclick=()=>{signOut();location.hash='profile'};$('tRef').onclick=renderTeacher;$('tF').onchange=e=>{tFilter=e.target.value;drawTeacher(school)};$('tS').onchange=e=>{tSort=e.target.value;drawTeacher(school)};
 $('tCopyCode').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(sess.code).then(()=>toast('Code copied'),()=>toast('Code: '+sess.code))};
 $('tCsv').onclick=()=>{const csv=['Roll,Name,Class,Experiments,Stars,Quiz %,Tests,Last active',...rows.map(r=>[r.roll,r.name,r.cls,r.done,r.stars,r.quiz??'',Object.entries(r.tests).map(([c,t])=>`C${c} ${t.best}/${t.total}`).join(' '),r.at?new Date(r.at).toISOString().slice(0,10):''].map(x=>`"${String(x).replace(/"/g,'""')}"`).join(','))].join('\n');navigator.clipboard&&navigator.clipboard.writeText(csv).then(()=>toast('Copied — paste into Excel or Sheets'),()=>toast('Could not copy'))};
 el.querySelectorAll('[data-reset]').forEach(b=>b.onclick=async()=>{const roll=b.dataset.reset;const np=String(Math.floor(1000+Math.random()*9000));try{if(apiOn){const j=await call('resetPin',{token:sess.token,roll});b.outerHTML=`<b class="newpin">New PIN: ${esc(j.pin)}</b>`;return}const p=studPath(sess.code,roll),sn=await db.doc(p).get();if(!sn.exists)return;const v=Object.assign({},sn.data(),{pin:await sha(sess.code+':'+roll+':'+np)});await db.doc(p).set(v);b.outerHTML=`<b class="newpin">New PIN: ${np}</b>`}catch(x){toast('Could not reset: '+(x.message||x))}})}
function chip(){const p=prof(),a=$('navProf');if(!a)return;if(sess&&sess.type==='teacher'){a.innerHTML='🧑‍🏫 Teacher';a.href='#teacher';return}a.href='#profile';a.innerHTML=p&&mode!=='local'?`<span class="pchip">${esc(p.avatar||'🧑‍🔬')}</span>${esc(p.name.split(' ')[0])}`:p?`<span class="pchip">${esc(p.avatar||'🧑‍🔬')}</span>${esc(p.name.split(' ')[0])} · guest`:'👤 Login'}
subs.push(chip);
subs.push(()=>{if(document.body.classList.contains('inprof')&&!document.querySelector('#profBox .login, #profBox .pform input:focus'))renderProfile();if(document.body.classList.contains('inteach')&&!tRows)renderTeacher();if(document.body.classList.contains('inlearn'))renderLearn(learnCls)});
return{renderTeacher,init,get,set,record,expP,doneExp,stats,onChange:f=>subs.push(f),quizExp,quizChap,quizTest,renderLearn,renderProfile,mode:()=>mode,prof,toast}})();
