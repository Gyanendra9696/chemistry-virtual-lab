/* Virtual Chemistry Lab — SVG apparatus library. Every helper returns an SVG string. */
(function(){
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};
const f=n=>Math.round(n*10)/10;
const f2=n=>Math.round(n*100)/100;
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const hex=c=>{c=c.replace('#','');if(c.length===3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);t=clamp(t);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')};
const mixN=(cols,t)=>{t=clamp(t)*(cols.length-1);const i=Math.min(cols.length-2,Math.floor(t));return mix(cols[i],cols[i+1],t-i)};
const G='#8aa4b8';
let uid=0,pre='',FS=1,TT=0;
const id=p=>pre+(p||'c')+(uid++);

function text(x,y,t,o={}){if(y>=388&&y<404)y=405;if(y>=338&&!o.fill&&!o.c)o={...o,fill:'#e6edf6'};return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||'middle'}" class="${o.c||'lb'}"${o.fill||o.size?` style="${o.fill?`fill:${o.fill};`:''}${o.size?`font-size:${o.size}px`:''}"`:''}${o.op!=null?` opacity="${f2(clamp(o.op))}"`:''}${o.w?` font-weight="${o.w}"`:''}>${t}</text>`}
function callout(x,y,tx,ty,t,o={}){const op=o.op??1;if(op<=0)return'';const w=t.length*6.8*FS+20,col=o.col||'#22324a',hh=25*FS;
  return `<g opacity="${f2(clamp(op))}"><path d="M${f(x)} ${f(y)}L${f(tx)} ${f(ty)}" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".7"/><circle cx="${f(x)}" cy="${f(y)}" r="3.2" fill="${col}"/><rect x="${f(tx-w/2)}" y="${f(ty-hh/2)}" width="${f(w)}" height="${f(hh)}" rx="${f(hh/2)}" fill="${o.bg||'#ffffff'}" stroke="${col}" stroke-opacity=".22" filter="url(#sh)"/><text x="${f(tx)}" y="${f(ty+4.5*FS)}" text-anchor="middle" class="co" fill="${col}">${t}</text></g>`}
function tag(x,y,t,col,op=1){if(op<=0)return'';const w=t.length*7*FS+22,hh=26*FS;return `<g opacity="${f2(clamp(op))}"><rect x="${f(x-w/2)}" y="${f(y-hh/2)}" width="${f(w)}" height="${f(hh)}" rx="${f(hh/2)}" fill="${col}"/><text x="${f(x)}" y="${f(y+4.5*FS)}" text-anchor="middle" class="tg">${t}</text></g>`}
function panel(x,y,w,lines,o={}){const op=o.op??1;if(op<=0)return'';const lh=(o.lh||21)*FS,tt=o.title?30*FS:12,h=tt+lines.length*lh+6;w=Math.max(w,Math.max(...lines.map(l=>l.length),(o.title||'').length)*7.4*FS+32);if(x+w>796)x=Math.max(4,796-w);
  let s=`<g opacity="${f2(clamp(op))}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#ffffff" fill-opacity=".96" stroke="#d9e2ec" filter="url(#sh)"/>`;
  if(o.title)s+=`<text x="${x+16}" y="${y+22*FS}" class="pt">${o.title}</text>`;
  lines.forEach((l,i)=>{s+=`<text x="${x+16}" y="${y+tt+lh*(i+.75)}" class="pl"${o.mono?' font-family="IBM Plex Mono,monospace"':''}>${l}</text>`});
  return s+'</g>'}
function arrow(x1,y1,x2,y2,col='#22324a',w=2,op=1){if(op<=0)return'';const a=Math.atan2(y2-y1,x2-x1),h=8;
  return `<g opacity="${f2(clamp(op))}"><path d="M${f(x1)} ${f(y1)}L${f(x2-Math.cos(a)*h*.6)} ${f(y2-Math.sin(a)*h*.6)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${f(x2)} ${f(y2)}L${f(x2-h*Math.cos(a-.45))} ${f(y2-h*Math.sin(a-.45))}L${f(x2-h*Math.cos(a+.45))} ${f(y2-h*Math.sin(a+.45))}Z" fill="${col}"/></g>`}

function bubbles(x0,x1,yt,yb,n,T,k,o={}){k=clamp(k);if(k<=0||yb-yt<4)return'';let s='';const m=Math.max(1,Math.round(n*k)),sp=o.sp||.7,R=o.r||2;
  for(let i=0;i<m;i++){const ph=(T*sp*(.6+rnd(i)*.8)+rnd(i+40))%1,x=x0+rnd(i+9)*(x1-x0)+Math.sin(T*4+i)*1.5,y=yb-ph*(yb-yt),r=R*(.6+rnd(i+3)*1.1)*(.7+ph*.6);
    s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" fill-opacity=".45" stroke="${o.col||'#6f8ea6'}" stroke-width=".9" stroke-opacity=".8"/>`;if(r>1.6)s+=`<circle cx="${f(x-r*.35)}" cy="${f(y-r*.38)}" r="${f(r*.32)}" fill="#fff"/>`}
  return s}
function pile(x0,x1,yb,h,col,op=1){if(h<=.3||op<=0)return'';const m=(x0+x1)/2;
  const d=`M${f(x0)} ${f(yb)}L${f(x0)} ${f(yb-h*.35)}Q${f(m)} ${f(yb-h*1.65)} ${f(x1)} ${f(yb-h*.35)}L${f(x1)} ${f(yb)}Z`;
  return `<path d="${d}" fill="${col}" opacity="${f2(op)}"/><path d="${d}" fill="url(#grain)" opacity="${f2(op*.55)}"/>`}
function specks(x0,x1,y0,y1,n,col,seed=0,r=1.4){let s='';for(let i=0;i<n;i++)s+=`<circle cx="${f(x0+rnd(i+seed)*(x1-x0))}" cy="${f(y0+rnd(i+seed+77)*(y1-y0))}" r="${r}" fill="${col}"/>`;return s}

/* ---------- glassware ---------- */
function liquidFx(lp,o,box){let s=`<path d="${lp}" fill="${o.col||'#d6ecf7'}" fill-opacity="${o.alpha??.62}"/>`;
  if(o.cloud>0)s+=`<path d="${lp}" fill="${o.cloudCol||'#ffffff'}" fill-opacity="${f2(clamp(o.cloud)*.85)}"/>`;
  if(o.inLiquid){const c=id('lq');s+=`<clipPath id="${c}"><path d="${lp}"/></clipPath><g clip-path="url(#${c})">${o.inLiquid}</g>`}
  s+=`<path d="${lp}" fill="url(#liqShade)"/>`;return s}
function bkY(yb,h,lv){return yb-4-clamp(lv)*(h-16)}
function surf(cx,y,rx,ry,col){/* liquid surface: gently wobbling ellipse with a moving glint */rx=Math.max(0,rx);const w=1+.14*Math.sin(TT*2.3+cx*.07),r2=Math.max(0,ry*w),gx=cx-rx*.38+Math.sin(TT*.9+cx)*rx*.12;
  return `<ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(r2)}" fill="${mix(col,'#ffffff',.45)}" fill-opacity=".88" stroke="${mix(col,'#335577',.35)}" stroke-opacity=".5" stroke-width=".9"/>`+(rx>8?`<ellipse cx="${f(gx)}" cy="${f(y-r2*.15)}" rx="${f(rx*.22)}" ry="${f(Math.max(.6,r2*.32))}" fill="#fff" opacity=".75"/><ellipse cx="${f(cx+rx*.35)}" cy="${f(y+r2*.2)}" rx="${f(rx*.1)}" ry="${f(Math.max(.4,r2*.2))}" fill="#fff" opacity=".4"/>`:'')}
function beaker(x,yb,o={}){const w=o.w||110,h=o.h||130,x0=x-w/2,x1=x+w/2,y0=yb-h,lv=clamp(o.level||0),yL=bkY(yb,h,lv),e=Math.min(9,w*.075),col=o.col||'#d6ecf7';
  let s=`<g${o.op!=null?` opacity="${f2(o.op)}"`:''}><ellipse cx="${x}" cy="${yb+1}" rx="${w/2+10}" ry="${e+2}" fill="#0b2239" opacity=".16" filter="url(#blur2)"/>`;
  if(lv>0)s+=`<ellipse cx="${x+6}" cy="${yb+3}" rx="${w/2+4}" ry="${e+3}" fill="${col}" opacity=".45" filter="url(#blur4)"/>`;
  s+=`<path d="M${x0} ${y0}V${yb-e}A${w/2} ${e} 0 0 0 ${x1} ${yb-e}V${y0}Z" fill="url(#glassBody)"/>`;
  s+=`<ellipse cx="${x}" cy="${y0}" rx="${w/2}" ry="${e}" fill="none" stroke="${G}" stroke-width="1.4" opacity=".55"/>`;
  if(o.back)s+=o.back;
  if(lv>0){const yy=Math.min(yL,yb-e-1);const lp=`M${x0+2.5} ${f(yy)}V${f(yb-e)}A${w/2-2.5} ${e-1} 0 0 0 ${x1-2.5} ${f(yb-e)}V${f(yy)}Z`;
    s+=liquidFx(lp,o);
    if(o.ppt)s+=pile(x0+5,x1-5,yb-4,o.ppt*(o.pptH||22),o.pptCol||'#f1f3f5');
    s+=surf(x,yy,w/2-2.5,e*.85,o.cloud>.3?mix(col,o.cloudCol||'#fff',o.cloud):col);
    s+=bubbles(x0+9,x1-9,yy+3,yb-6,o.bn||18,o.T||0,o.bubbles||0,{col:o.bcol,sp:o.bsp,r:o.br});
    if((o.bubbles||0)>.45){const fk=clamp((o.bubbles-.45)*2);for(let i=0;i<14;i++){const fx=x0+8+i*(w-16)/13+Math.sin(TT*3+i)*2,fr=2+rnd(i+7)*2.6;s+=`<circle cx="${f(fx)}" cy="${f(yy-1+Math.sin(TT*4+i*2)*1.2)}" r="${f(fr*fk)}" fill="#fff" fill-opacity=".85" stroke="#9fb6c8" stroke-width=".6"/>`}}}
  else if(o.ppt)s+=pile(x0+5,x1-5,yb-4,o.ppt*(o.pptH||22),o.pptCol||'#f1f3f5');
  if(o.inside)s+=o.inside;
  const out=`M${x0-5} ${y0-1}Q${x0} ${y0} ${x0} ${y0+4}V${yb-e}A${w/2} ${e} 0 0 0 ${x1} ${yb-e}V${y0+4}Q${x1} ${y0} ${x1+3} ${y0-2}`;
  s+=`<path d="${out}" fill="none" stroke="${G}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="${out}" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity=".75" stroke-linejoin="round"/>`;
  s+=`<path d="M${x0} ${y0+1}A${w/2} ${e} 0 0 0 ${x1} ${y0+1}" fill="none" stroke="${G}" stroke-width="2" opacity=".9"/>`;
  s+=`<rect x="${x0+6}" y="${y0+12}" width="6" height="${Math.max(0,h-34)}" rx="3" fill="#fff" opacity=".75"/><rect x="${x0+15}" y="${y0+16}" width="2" height="${Math.max(0,h-48)}" rx="1" fill="#fff" opacity=".5"/><rect x="${x1-12}" y="${y0+20}" width="3" height="${Math.max(0,h-50)}" rx="1.5" fill="#fff" opacity=".4"/>`;
  if(o.marks!==false&&h>60){const cap=o.cap||(w>=180?400:w>=125?200:100);for(let i=1;i<=3;i++){const yy=yb-e-i*(h-e-14)/4;s+=`<path d="M${x1-24} ${f(yy)}H${x1-8}" stroke="${G}" stroke-width="1.2" opacity=".85"/>`;if(w>=90)s+=`<text x="${x1-27}" y="${f(yy+3)}" class="gr" text-anchor="end">${Math.round(cap*i/4)}</text>`}
    if(w>=90)s+=`<text x="${x}" y="${y0+18}" class="gr" text-anchor="middle">mL</text>`}
  if(o.front)s+=o.front;
  if(o.label)s+=text(x,yb+24,o.label);
  return s+'</g>'}
function tube(x,yb,o={}){const r=o.r||13,h=o.h||120,lv=clamp(o.level||0),R=r-2.2,er=r*.32;
  let s=`<g transform="translate(${f(x)},${f(yb)}) rotate(${f(o.angle||0)})"${o.op!=null?` opacity="${f2(o.op)}"`:''}>`;
  s+=`<path d="M${-r} ${-h}V${-r}A${r} ${r} 0 0 0 ${r} ${-r}V${-h}Z" fill="url(#glassBody)"/>`;
  if(o.mirror>0){s+=`<path d="M${-r+1} ${-h*.82}V${-r}A${r-1} ${r-1} 0 0 0 ${r-1} ${-r}V${-h*.82}Z" fill="url(#silver)" opacity="${f2(clamp(o.mirror))}"/>`}
  if(lv>0){const yL=-(5+lv*(h-12));let lp;
    if(yL<=-r)lp=`M${-R} ${f(yL)}V${-r}A${R} ${R} 0 0 0 ${R} ${-r}V${f(yL)}Z`;
    else{const dy=yL+r,c=Math.sqrt(Math.max(0,R*R-dy*dy));lp=`M${f(-c)} ${f(yL)}A${R} ${R} 0 0 0 ${f(c)} ${f(yL)}Z`}
    s+=liquidFx(lp,o);
    if(o.mirror>0)s+=`<path d="${lp}" fill="url(#silver)" opacity="${f2(clamp(o.mirror)*.55)}"/>`;
    if(o.ppt>0){const ph=r+o.ppt*(o.pptH||18);s+=`<path d="M${-R} ${f(-ph)}Q0 ${f(-ph-4)} ${R} ${f(-ph)}V${-r}A${R} ${R} 0 0 0 ${-R} ${-r}Z" fill="${o.pptCol||'#f1f3f5'}" opacity="${f2(clamp(o.ppt*1.6))}"/>`}
    if(yL<=-r)s+=surf(0,yL,R,er*.8,o.cloud>.3?mix(o.col||'#cfe8f5',o.cloudCol||'#fff',o.cloud):(o.col||'#cfe8f5'));
    s+=bubbles(-R+3,R-3,yL+3,-4,o.bn||10,o.T||0,o.bubbles||0,{col:o.bcol,r:o.br||1.6})}
  if(o.inside)s+=o.inside;
  const out=`M${-r-3} ${-h}H${-r}V${-r}A${r} ${r} 0 0 0 ${r} ${-r}V${-h}H${r+3}`;
  s+=`<path d="${out}" fill="none" stroke="${G}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><path d="${out}" fill="none" stroke="#fff" stroke-width=".9" stroke-opacity=".7"/>`;
  s+=`<ellipse cx="0" cy="${-h}" rx="${r+1.5}" ry="${f(er)}" fill="none" stroke="${G}" stroke-width="1.8"/>`;
  s+=`<rect x="${-r+3.2}" y="${-h+8}" width="4" height="${h-r-12}" rx="2" fill="#fff" opacity=".8"/><rect x="${r-5}" y="${-h+14}" width="1.8" height="${Math.max(0,h-r-28)}" rx="1" fill="#fff" opacity=".45"/>`;
  if(o.cork)s+=`<path d="M${-r+1} ${-h-10}H${r-1}L${r-2} ${-h+6}H${-r+2}Z" fill="url(#cork)"/><ellipse cx="0" cy="${-h-10}" rx="${r-1}" ry="${f(er*.8)}" fill="#d4a373"/>`;
  s+=`</g>`;
  if(o.label)s+=text(x,yb+(o.ly||24),o.label);
  return s}
function flask(x,yb,o={}){const w=o.w||120,h=o.h||150,nw=o.nw||34,nh=o.nh||45,y0=yb-h,yn=y0+nh,lv=clamp(o.level||0),e=Math.min(8,w*.06),col=o.col||'#d6ecf7';
  const hw=y=>nw/2+(w/2-nw/2)*clamp((y-yn)/(yb-yn));const yL=yb-4-lv*(h-nh-12);
  let s=`<g transform="rotate(${f(o.angle||0)} ${x} ${yb})"${o.op!=null?` opacity="${f2(o.op)}"`:''}><ellipse cx="${x}" cy="${yb+1}" rx="${w/2+10}" ry="${e+2}" fill="#0b2239" opacity=".16" filter="url(#blur2)"/>`;
  if(lv>0)s+=`<ellipse cx="${x+6}" cy="${yb+3}" rx="${w/2+4}" ry="${e+3}" fill="${col}" opacity=".45" filter="url(#blur4)"/>`;
  s+=`<path d="M${x-nw/2} ${y0}V${yn}L${x-w/2} ${yb-e}A${w/2} ${e} 0 0 0 ${x+w/2} ${yb-e}L${x+nw/2} ${yn}V${y0}Z" fill="url(#glassBody)"/>`;
  if(lv>0){const a=hw(yL)-2.5;const lp=`M${f(x-a)} ${f(yL)}L${x-w/2+3} ${yb-e}A${w/2-3} ${e-1} 0 0 0 ${x+w/2-3} ${yb-e}L${f(x+a)} ${f(yL)}Z`;
    s+=liquidFx(lp,o);
    if(o.ppt)s+=pile(x-w/2+8,x+w/2-8,yb-4,o.ppt*(o.pptH||16),o.pptCol||'#f1f3f5');
    s+=surf(x,yL,a,e*.8*(a/(w/2)),o.cloud>.3?mix(col,o.cloudCol||'#fff',o.cloud):col);
    s+=bubbles(x-a+6,x+a-6,yL+3,yb-6,o.bn||14,o.T||0,o.bubbles||0,{col:o.bcol})}
  if(o.inside)s+=o.inside;
  const out=`M${x-nw/2-4} ${y0}H${x-nw/2}V${yn}L${x-w/2} ${yb-e}A${w/2} ${e} 0 0 0 ${x+w/2} ${yb-e}L${x+nw/2} ${yn}V${y0}H${x+nw/2+4}`;
  s+=`<path d="${out}" fill="none" stroke="${G}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="${out}" fill="none" stroke="#fff" stroke-width=".9" stroke-opacity=".7" stroke-linejoin="round"/>`;
  s+=`<ellipse cx="${x}" cy="${y0}" rx="${nw/2+3}" ry="${f(nw*.16)}" fill="none" stroke="${G}" stroke-width="1.8"/>`;
  s+=`<path d="M${x-nw/2+5} ${y0+8}V${yn+4}L${x-w/2+12} ${yb-18}" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".7" fill="none"/>`;
  if(o.cork)s+=`<path d="M${x-nw/2+1} ${y0-12}H${x+nw/2-1}L${x+nw/2-2} ${y0+8}H${x-nw/2+2}Z" fill="url(#cork)"/><ellipse cx="${x}" cy="${y0-12}" rx="${nw/2-1}" ry="${f(nw*.13)}" fill="#d4a373"/>`;
  if(o.front)s+=o.front;
  s+='</g>';if(o.label)s+=text(x,yb+24,o.label);return s}
function rflask(x,cy,R,o={}){const lv=clamp(o.level||0),nw=o.nw||22,nh=o.nh||60,yL=cy+R-4-lv*(2*R-8),col=o.col||'#d6ecf7';
  let s=`<g>`;s+=`<circle cx="${x}" cy="${cy}" r="${R}" fill="url(#glassRound)"/>`;
  if(lv>0){const Rr=R-2.5,dy=yL-cy,c=Math.sqrt(Math.max(0,Rr*Rr-dy*dy));const lp=`M${f(x-c)} ${f(yL)}A${Rr} ${Rr} 0 ${dy<0?1:0} 0 ${f(x+c)} ${f(yL)}Z`;
    s+=liquidFx(lp,o);s+=surf(x,yL,c,c*.16,col);s+=bubbles(x-c+8,x+c-8,yL+3,cy+R-8,o.bn||14,o.T||0,o.bubbles||0)}
  const a=Math.asin(nw/2/R),sy=Math.cos(a)*R;
  const out=`M${f(x-nw/2)} ${cy-R-nh}V${f(cy-sy)}A${R} ${R} 0 1 0 ${f(x+nw/2)} ${f(cy-sy)}V${cy-R-nh}`;
  s+=`<path d="${out}" fill="none" stroke="${G}" stroke-width="3"/><path d="${out}" fill="none" stroke="#fff" stroke-width=".9" stroke-opacity=".7"/><ellipse cx="${x}" cy="${cy-R-nh}" rx="${nw/2+2}" ry="3.5" fill="none" stroke="${G}" stroke-width="1.8"/>`;
  s+=`<path d="M${x-R*.62} ${cy-R*.35}A${R*.75} ${R*.75} 0 0 1 ${x-R*.2} ${cy-R*.72}" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`;
  if(o.inside)s+=o.inside;
  return s+'</g>'}
function rack(x,yb,w,part){if(part==='front')return `<rect x="${x-w/2}" y="${yb-78}" width="${w}" height="12" rx="3" fill="url(#wood)"/><rect x="${x-w/2}" y="${yb-78}" width="${w}" height="2.5" fill="#fff" opacity=".3"/><rect x="${x-w/2}" y="${yb-68}" width="${w}" height="2" fill="#5c3a1a" opacity=".35"/>`;
  return `<ellipse cx="${x}" cy="${yb+2}" rx="${w/2+8}" ry="5" fill="#0b2239" opacity=".13"/><rect x="${x-w/2}" y="${yb-12}" width="${w}" height="12" rx="3" fill="url(#wood)"/><rect x="${x-w/2+4}" y="${yb-78}" width="9" height="70" fill="#a8743f"/><rect x="${x+w/2-13}" y="${yb-78}" width="9" height="70" fill="#a8743f"/>`}

/* ---------- heat & support ---------- */
function flame(x,y,H,T,o={}){if(H<=1)return'';const fl=1+.07*Math.sin(T*23)+.05*Math.sin(T*37+1),h=H*fl,w=H*.4*(o.wide||1),sw=Math.sin(T*9)*H*.06;
  return `<circle cx="${f(x)}" cy="${f(y-h*.55)}" r="${f(H*1.25)}" fill="${o.outer||'#ffa41b'}" opacity=".22" filter="url(#blur10)"/><g filter="url(#glow)"><path d="M${f(x+sw)} ${f(y-h*1.15)}C${f(x+w)} ${f(y-h*.5)} ${f(x+w*.9)} ${y} ${x} ${y}C${f(x-w*.9)} ${y} ${f(x-w)} ${f(y-h*.5)} ${f(x+sw)} ${f(y-h*1.15)}Z" fill="${o.outer||'#ffa41b'}" opacity=".88"/><path d="M${f(x+sw*.5)} ${f(y-h*.68)}C${f(x+w*.5)} ${f(y-h*.3)} ${f(x+w*.45)} ${y} ${x} ${y}C${f(x-w*.45)} ${y} ${f(x-w*.5)} ${f(y-h*.3)} ${f(x+sw*.5)} ${f(y-h*.68)}Z" fill="${o.inner||'#fff1a8'}"/><ellipse cx="${x}" cy="${f(y-h*.08)}" rx="${f(w*.42)}" ry="${f(h*.12)}" fill="#4dabf7" opacity=".55"/></g>`}
function lamp(x,yb,on,T,o={}){let s=`<ellipse cx="${x}" cy="${yb+2}" rx="40" ry="5" fill="#0b2239" opacity=".13"/>`;
  s+=`<path d="M${x-34} ${yb}Q${x-38} ${yb-40} ${x-12} ${yb-46}H${x+12}Q${x+38} ${yb-40} ${x+34} ${yb}Z" fill="#e7f1f7" fill-opacity=".7" stroke="${G}" stroke-width="2"/><path d="M${x-30} ${yb-4}Q${x-32} ${yb-22} ${x-24} ${yb-24}H${x+24}Q${x+32} ${yb-22} ${x+30} ${yb-4}Z" fill="#a7d3f0" opacity=".7"/>`;
  s+=`<rect x="${x-9}" y="${yb-56}" width="18" height="11" rx="2" fill="#adb5bd"/><rect x="${x-2}" y="${yb-64}" width="4" height="9" fill="#f1e3c6"/><path d="M${x-27} ${yb-30}Q${x-30} ${yb-14} ${x-22} ${yb-6}" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>`;
  s+=flame(x,yb-62,(o.size||30)*clamp(on),T,o);if(o.label)s+=text(x,yb+24,o.label);return s}
function bunsen(x,yb,on,T,o={}){let s=`<ellipse cx="${x}" cy="${yb+2}" rx="40" ry="5" fill="#0b2239" opacity=".13"/><path d="M${x-34} ${yb}L${x-28} ${yb-12}H${x+28}L${x+34} ${yb}Z" fill="#495057"/><rect x="${x-8}" y="${yb-96}" width="16" height="86" fill="url(#metal)"/><rect x="${x-11}" y="${yb-36}" width="22" height="12" rx="2" fill="url(#metal)" stroke="#868e96"/><ellipse cx="${x-4}" cy="${yb-30}" rx="2.6" ry="3.2" fill="#343a40"/><ellipse cx="${x+4}" cy="${yb-30}" rx="2.6" ry="3.2" fill="#343a40"/><rect x="${x-9}" y="${yb-99}" width="18" height="5" rx="1.5" fill="#adb5bd"/><path d="M${x+30} ${yb-6}C${x+70} ${yb-6} ${x+70} ${yb+10} ${x+110} ${yb+8}" stroke="#e8590c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x+30} ${yb-7}C${x+70} ${yb-7} ${x+70} ${yb+9} ${x+110} ${yb+7}" stroke="#ff922b" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`;
  s+=flame(x,yb-96,(o.size||42)*clamp(on),T,{outer:o.outer||'#6fb6ff',inner:o.inner||'#d7ecff',wide:.8});if(o.label)s+=text(x,yb+24,o.label);return s}
function tripod(x,yb,h=95,w=120){return `<ellipse cx="${x}" cy="${yb+1}" rx="${w/2+16}" ry="4" fill="#000" opacity=".18"/><path d="M${x-w/2+6} ${yb-h}L${x-w/2-12} ${yb}M${x+w/2-6} ${yb-h}L${x+w/2+12} ${yb}" stroke="#495057" stroke-width="5" stroke-linecap="round"/><path d="M${x+4} ${yb-h}L${x+8} ${yb-6}" stroke="#343a40" stroke-width="4" stroke-linecap="round" opacity=".6"/><rect x="${x-w/2-6}" y="${yb-h-5}" width="${w+12}" height="6" rx="2" fill="url(#mesh)" stroke="#495057"/><ellipse cx="${x}" cy="${yb-h-2}" rx="${w*.26}" ry="2.6" fill="#f1f3f5" stroke="#ced4da" stroke-width=".6"/>`}
function stand(x,yb,h,arms=[]){let s=`<ellipse cx="${x+25}" cy="${yb+1}" rx="62" ry="4" fill="#000" opacity=".2"/><path d="M${x-34} ${yb}L${x-28} ${yb-11}H${x+76}L${x+82} ${yb}Z" fill="#2b3038"/><path d="M${x-28} ${yb-11}H${x+76}" stroke="#6c757d" stroke-width="1.5"/><rect x="${x-3.5}" y="${yb-h}" width="7" height="${h-10}" rx="3.5" fill="url(#metal)" stroke="#868e96" stroke-width=".6"/>`;
  arms.forEach(([ay,ax])=>{s+=`<rect x="${Math.min(x,ax)}" y="${ay-3}" width="${Math.abs(ax-x)}" height="6" rx="3" fill="#868e96"/><rect x="${x-7}" y="${ay-7}" width="14" height="14" rx="3" fill="#495057"/><rect x="${ax-9}" y="${ay-8}" width="18" height="16" rx="4" fill="#495057" opacity=".9"/>`});return s}
function thermo(x,yt,len,temp,o={}){const mn=o.min??-10,mx=o.max??110,fr=clamp((temp-mn)/(mx-mn)),yb=yt+len,col=yb-8-fr*(len-22);
  let s=`<g${o.angle?` transform="rotate(${o.angle} ${x} ${yb})"`:''}><rect x="${x-5}" y="${yt}" width="10" height="${len}" rx="5" fill="#fff" fill-opacity=".85" stroke="${G}" stroke-width="1.4"/><rect x="${x-1.8}" y="${f(col)}" width="3.6" height="${f(yb-col)}" fill="#e03131"/><circle cx="${x}" cy="${yb}" r="7" fill="#e03131" stroke="${G}" stroke-width="1.4"/>`;
  for(let i=1;i<6;i++)s+=`<path d="M${x+1} ${f(yt+8+i*(len-22)/6)}H${x+5}" stroke="${G}" stroke-width="1"/>`;s+='</g>';
  if(o.read!==false){const tx=o.rx??x+14,ty=o.ry??yt+4,t=`${temp.toFixed(o.dp??0)} °C`;s+=`<rect x="${tx}" y="${ty-12}" width="${t.length*8*FS+14}" height="24" rx="8" fill="#1d2b3a"/><text x="${tx+7}" y="${ty+5}" class="rd">${t}</text>`}
  return s}

/* ---------- transfer tools ---------- */
function dropper(x,y,o={}){const col=o.col||'#cfe8f5',sq=o.sq||0;let s=`<g>`;
  s+=`<path d="M${x-5} ${y-70}V${y-14}L${x-1.6} ${y}H${x+1.6}L${x+5} ${y-14}V${y-70}Z" fill="#fff" fill-opacity=".6" stroke="${G}" stroke-width="1.5"/>`;
  if((o.fill??.6)>0)s+=`<path d="M${x-3.5} ${f(y-14-(o.fill??.6)*40)}V${y-14}L${x-1} ${y-2}H${x+1}L${x+3.5} ${y-14}V${f(y-14-(o.fill??.6)*40)}Z" fill="${col}" opacity=".9"/>`;
  s+=`<path d="M${x-7} ${y-70}H${x+7}V${y-80}Q${x+9-sq*3} ${y-104} ${x} ${y-106}Q${x-9+sq*3} ${y-104} ${x-7} ${y-80}Z" fill="#c92a2a"/><path d="M${x-4} ${y-98}Q${x-3} ${y-88} ${x-3} ${y-80}" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>`;
  const d=o.drop;if(d>0&&d<1){const yy=y+5+d*(o.fall||60);s+=`<path d="M${x} ${f(yy-5)}Q${x+3.6} ${f(yy+1)} ${x} ${f(yy+3.5)}Q${x-3.6} ${f(yy+1)} ${x} ${f(yy-5)}Z" fill="${col}" stroke="${mix(col,'#000000',.25)}" stroke-width=".7"/>`}
  return s+'</g>'}
function drops(x,y,fall,p,n,col){/* n drops spread over p 0..1 */let s='';for(let i=0;i<n;i++){const d=p*n-i;if(d>0&&d<1){const yy=y+d*fall;s+=`<path d="M${x} ${f(yy-5)}Q${x+3.4} ${f(yy+1)} ${x} ${f(yy+3.4)}Q${x-3.4} ${f(yy+1)} ${x} ${f(yy-5)}Z" fill="${col}" stroke="${mix(col,'#000000',.25)}" stroke-width=".7"/>`}}return s}
function stream(x1,y1,x2,y2,col,op=1,w=4){if(op<=0)return'';return `<path d="M${f(x1)} ${f(y1)}C${f(x1+(x2-x1)*.55)} ${f(y1-4)} ${f(x2)} ${f(y1+(y2-y1)*.25)} ${f(x2)} ${f(y2)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${f2(clamp(op)*.85)}"/>`}
function grains(x,y0,y1,T,k,o={}){if(k<=0||k>=1)return'';let s='';const n=o.n||16,sp=o.spread||10;
  for(let i=0;i<n;i++){const ph=(T*1.3+rnd(i))%1,xx=x+(rnd(i+5)-.5)*sp*(1+ph),yy=y0+ph*(y1-y0);s+=`<circle cx="${f(xx)}" cy="${f(yy)}" r="${o.r||1.8}" fill="${o.col||'#ffffff'}" stroke="${o.stroke||'#9aa8b5'}" stroke-width=".5"/>`}return s}
function spatula(x,y,ang,o={}){let s=`<g transform="rotate(${f(ang)} ${x} ${y})"><rect x="${x}" y="${y-2.5}" width="95" height="5" rx="2.5" fill="url(#metal)"/><ellipse cx="${x}" cy="${y}" rx="15" ry="7" fill="#ced4da" stroke="#868e96"/>`;
  if(o.heap>0)s+=`<ellipse cx="${x}" cy="${y-3}" rx="${f(11*o.heap)}" ry="${f(6*o.heap)}" fill="${o.col||'#fff'}" stroke="${o.stroke||'#adb5bd'}" stroke-width=".6"/>`;return s+'</g>'}
function rod(x1,y1,x2,y2){return `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="#d0e3ef" stroke-width="6" stroke-linecap="round" opacity=".95"/><path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${G}" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>`}
function stirRod(x,yb,yt,T,k){if(k<=0||k>=1)return'';const a=Math.sin(T*7)*16;return rod(x+a*.4,yt,x+a,yb)}

/* ---------- other apparatus ---------- */
function dish(x,yb,w,o={}){const top=yb-30;let s=`<ellipse cx="${x}" cy="${yb+2}" rx="${w/2}" ry="5" fill="#0b2239" opacity=".13"/><path d="M${x-w/2} ${top}Q${x} ${yb+16} ${x+w/2} ${top}Z" fill="#f8f9fa" stroke="#adb5bd" stroke-width="2"/>`;
  const lv=clamp(o.level||0);if(lv>0){const ww=(w/2-6)*(.45+.55*lv),ys=yb-8-lv*16;s+=`<path d="M${f(x-ww)} ${f(ys)}Q${x} ${f(yb+6-lv*4)} ${f(x+ww)} ${f(ys)}Z" fill="${o.col||'#cfe8f5'}" opacity=".85"/><path d="M${f(x-ww)} ${f(ys)}H${f(x+ww)}" stroke="#fff" stroke-width="2" opacity=".8"/>`}
  const n=Math.round((o.crystals||0)*26);for(let i=0;i<n;i++){const cx=x+(rnd(i+3)-.5)*w*.55,cy=yb-6-rnd(i+8)*10,r=2+rnd(i)*2.4;s+=`<path d="M${f(cx)} ${f(cy-r)}L${f(cx+r)} ${f(cy)}L${f(cx)} ${f(cy+r)}L${f(cx-r)} ${f(cy)}Z" fill="${o.ccol||'#ffffff'}" stroke="#adb5bd" stroke-width=".6"/>`}
  if(o.inside)s+=o.inside;s+=`<path d="M${x-w/2} ${top}H${x+w/2}" stroke="#ced4da" stroke-width="3" stroke-linecap="round"/>`;if(o.label)s+=text(x,yb+24,o.label);return s}
function watchGlass(x,yb,w,o={}){let s=`<path d="M${x-w/2} ${yb-12}Q${x} ${yb+8} ${x+w/2} ${yb-12}" fill="#e9f3f8" fill-opacity=".6" stroke="${G}" stroke-width="2"/>`;if(o.heap>0)s+=pile(x-w*.32,x+w*.32,yb-3,o.heap*14,o.col||'#fff');if(o.inside)s+=o.inside;if(o.label)s+=text(x,yb+22,o.label);return s}
function funnel(x,y,o={}){const lv=clamp(o.level||0);let s=``;
  s+=`<path d="M${x-50} ${y}L${x-6} ${y+66}V${y+128}H${x+6}V${y+66}L${x+50} ${y}" fill="#fff" fill-opacity=".25"/>`;
  s+=`<path d="M${x-42} ${y+4}L${x} ${y+62}L${x+42} ${y+4}Z" fill="#fbfaf5" stroke="#d6d3c4"/><path d="M${x-14} ${y+5}L${x} ${y+62}" stroke="#d6d3c4"/>`;
  if(lv>0){const yy=y+60-lv*48,hw=(60-48*lv)/58*38;s+=`<path d="M${f(x-(42-(yy-y-4)*0.72))} ${f(yy)}L${x} ${y+60}L${f(x+(42-(yy-y-4)*0.72))} ${f(yy)}Z" fill="${o.col||'#cfe8f5'}" opacity=".75"/>`}
  if(o.residue>0)s+=`<path d="M${f(x-14*o.residue-4)} ${f(y+50-o.residue*12)}L${x} ${y+60}L${f(x+14*o.residue+4)} ${f(y+50-o.residue*12)}Q${x} ${f(y+44-o.residue*16)} ${f(x-14*o.residue-4)} ${f(y+50-o.residue*12)}Z" fill="${o.rcol||'#d4a373'}"/>`;
  s+=`<path d="M${x-50} ${y}L${x-6} ${y+66}V${y+128}M${x+50} ${y}L${x+6} ${y+66}V${y+128}" fill="none" stroke="${G}" stroke-width="2.2"/>`;
  if(o.drip)s+=drops(x,y+128,o.fall||60,o.drip,o.nd||6,o.col||'#cfe8f5');return s}
function magnet(x,y,o={}){return `<g transform="rotate(${o.angle||0} ${x} ${y})"><path d="M${x-24} ${y+36}V${y}A24 24 0 0 1 ${x+24} ${y}V${y+36}" fill="none" stroke="#e03131" stroke-width="15"/><path d="M${x+24} ${y}A24 24 0 0 0 ${x} ${y-24}" fill="none" stroke="#1c7ed6" stroke-width="15"/><rect x="${x-31.5}" y="${y+30}" width="15" height="12" fill="#ced4da"/><rect x="${x+16.5}" y="${y+30}" width="15" height="12" fill="#ced4da"/><text x="${x-24}" y="${y+22}" class="mg">N</text><text x="${x+24}" y="${y+22}" class="mg">S</text></g>`}
function bulb(x,y,on){on=clamp(on);let s='';if(on>0)s+=`<circle cx="${x}" cy="${y}" r="70" fill="url(#bulbGlow)" opacity="${f2(on)}"/>`;
  s+=`<circle cx="${x}" cy="${y}" r="24" fill="${mix('#f1f3f5','#fff3a0',on)}" fill-opacity=".9" stroke="${G}" stroke-width="2"/><path d="M${x-8} ${y+18}L${x-5} ${y}L${x-2} ${y+4}L${x+2} ${y-4}L${x+5} ${y}L${x+8} ${y+18}" fill="none" stroke="${on>0?'#f08c00':'#868e96'}" stroke-width="1.8"/><rect x="${x-11}" y="${y+21}" width="22" height="16" rx="3" fill="#adb5bd"/><path d="M${x-11} ${y+26}H${x+11}M${x-11} ${y+31}H${x+11}" stroke="#868e96"/>`;return s}
function cell(x,y,lbl='1.5 V'){return `<rect x="${x-40}" y="${y-16}" width="80" height="32" rx="6" fill="#343a40"/><rect x="${x-40}" y="${y-16}" width="22" height="32" rx="6" fill="#f59f00"/><rect x="${x+40}" y="${y-6}" width="6" height="12" rx="2" fill="#adb5bd"/><text x="${x+8}" y="${y+5}" class="tg">${lbl}</text>`}
function wire(pts,col='#d9480f',w=3){return `<path d="M${pts.map(p=>p.map(f).join(' ')).join('L')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`}
function along(pts,u){let L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const tot=L[L.length-1],d=((u%1)+1)%1*tot;
  for(let i=1;i<pts.length;i++)if(d<=L[i]){const t=(d-L[i-1])/(L[i]-L[i-1]||1);return[lerp(pts[i-1][0],pts[i][0],t),lerp(pts[i-1][1],pts[i][1],t)]}return pts[pts.length-1]}
function flow(pts,T,n,k,o={}){if(k<=0)return'';let s='';for(let i=0;i<n;i++){const[px,py]=along(pts,T*(o.sp||.12)+i/n);s+=`<circle cx="${f(px)}" cy="${f(py)}" r="${o.r||3.6}" fill="${o.col||'#1c7ed6'}" opacity="${f2(clamp(k))}"/>${o.lbl?`<text x="${f(px)}" y="${f(py+3)}" text-anchor="middle" class="el">${o.lbl}</text>`:''}`}return s}
function steam(x,y,k,T,o={}){if(k<=0)return'';let s='';const n=o.n||7,w=o.w||40,hh=o.h||90;for(let i=0;i<n;i++){const ph=(T*(o.sp||.35)+rnd(i))%1,px=x+(rnd(i+2)-.5)*w+Math.sin(T*1.5+i)*7*ph,py=y-ph*hh,r=5+ph*14;
  s+=`<circle cx="${f(px)}" cy="${f(py)}" r="${f(r)}" fill="${o.col||'#ffffff'}" opacity="${f2(clamp(k)*(1-ph)*.75)}" filter="url(#blur4)"/>`}return s}
function smell(x,y,k,T,col='#e64980'){if(k<=0)return'';let s='';for(let j=0;j<3;j++){const ph=(T*.5+j/3)%1;let d=`M${x+(j-1)*18} ${y}`;for(let i=1;i<=6;i++)d+=` Q${f(x+(j-1)*18+(i%2?9:-9))} ${f(y-i*12+6)} ${f(x+(j-1)*18)} ${f(y-i*12)}`;
  s+=`<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" opacity="${f2(clamp(k)*(1-ph*.6))}" transform="translate(0 ${f(-ph*20)})"/>`}return s}
function bottle(x,yb,lbl,col,o={}){let s=`<ellipse cx="${x}" cy="${yb+2}" rx="34" ry="4" fill="#0b2239" opacity=".12"/><path d="M${x-28} ${yb}V${yb-62}Q${x-28} ${yb-76} ${x-12} ${yb-80}V${yb-92}H${x+12}V${yb-80}Q${x+28} ${yb-76} ${x+28} ${yb-62}V${yb}Z" fill="${o.amber?'#b8742a':'#eaf3f8'}" fill-opacity="${o.amber?.75:.7}" stroke="${G}" stroke-width="2"/>`;
  if(col)s+=`<path d="M${x-25} ${yb-3}V${yb-48}H${x+25}V${yb-3}Z" fill="${col}" opacity=".75"/>`;
  s+=`<rect x="${x-14}" y="${yb-102}" width="28" height="12" rx="3" fill="#495057"/><rect x="${x-22}" y="${yb-58}" width="44" height="30" rx="4" fill="#fff" stroke="#dee2e6"/><text x="${x}" y="${yb-39}" text-anchor="middle" class="bl">${lbl}</text>`;return s}
function balance(x,yb,reading,o={}){return `<ellipse cx="${x}" cy="${yb+2}" rx="92" ry="5" fill="#0b2239" opacity=".14"/><path d="M${x-88} ${yb}L${x-80} ${yb-46}H${x+80}L${x+88} ${yb}Z" fill="url(#bal)"/><rect x="${x-66}" y="${yb-6-6}" width="0" height="0"/><rect x="${x-62}" y="${yb-38}" width="74" height="26" rx="4" fill="#0f2418"/><text x="${x-25}" y="${yb-20}" text-anchor="middle" class="lcd">${reading}</text><text x="${x+40}" y="${yb-21}" text-anchor="middle" class="bl" fill="#dee2e6">g</text><circle cx="${x+62}" cy="${yb-25}" r="5" fill="#40c057"/><rect x="${x-70}" y="${yb-52}" width="140" height="6" rx="3" fill="#ced4da" stroke="#adb5bd"/>${o.label?text(x,yb+24,o.label):''}`}
function stopwatch(x,y,sec,o={}){const a=(sec%60)/60*Math.PI*2;return `<circle cx="${x}" cy="${y}" r="27" fill="#fff" stroke="#343a40" stroke-width="3"/><rect x="${x-5}" y="${y-36}" width="10" height="7" rx="2" fill="#343a40"/><path d="M${x} ${y}L${f(x+Math.sin(a)*20)} ${f(y-Math.cos(a)*20)}" stroke="#e03131" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="#343a40"/><rect x="${x-26}" y="${y+33}" width="52" height="22" rx="7" fill="#1d2b3a"/><text x="${x}" y="${y+49}" text-anchor="middle" class="rd">${sec.toFixed(o.dp??0)} s</text>`}
function meter(x,y,val,max,unit,o={}){const a=(-60+120*clamp(val/max))*Math.PI/180;let s=`<rect x="${x-62}" y="${y-44}" width="124" height="88" rx="12" fill="#f8f9fa" stroke="#343a40" stroke-width="3"/><path d="M${x-44} ${y+8}A50 50 0 0 1 ${x+44} ${y+8}" fill="none" stroke="#adb5bd" stroke-width="2"/>`;
  for(let i=0;i<=6;i++){const b=(-60+i*20)*Math.PI/180;s+=`<path d="M${f(x+Math.sin(b)*46)} ${f(y+30-Math.cos(b)*46)}L${f(x+Math.sin(b)*40)} ${f(y+30-Math.cos(b)*40)}" stroke="#495057"/>`}
  s+=`<path d="M${x} ${y+30}L${f(x+Math.sin(a)*44)} ${f(y+30-Math.cos(a)*44)}" stroke="#e03131" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="${y+30}" r="4" fill="#343a40"/><text x="${x}" y="${y+40}" text-anchor="middle" class="bl">${o.label||''}</text><rect x="${x-34}" y="${y+48}" width="68" height="22" rx="7" fill="#1d2b3a"/><text x="${x}" y="${y+64}" text-anchor="middle" class="rd">${val.toFixed(o.dp??2)} ${unit}</text>`;return s}
function inset(x,y,R,content,title,op=1){if(op<=0)return'';const c=id('in');return `<g opacity="${f2(clamp(op))}"><circle cx="${x}" cy="${y}" r="${R+6}" fill="#fff" filter="url(#sh)"/><clipPath id="${c}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#${c})"><rect x="${x-R}" y="${y-R}" width="${2*R}" height="${2*R}" fill="#f4f9fc"/>${content}</g><circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="#4c6ef5" stroke-width="2.5"/>${title?tag(x,y+R+14,title,'#4c6ef5'):''}</g>`}
function ice(x,y,s,op=1){if(s<=1||op<=0)return'';return `<g opacity="${f2(op)}"><rect x="${f(x-s/2)}" y="${f(y-s/2)}" width="${f(s)}" height="${f(s)}" rx="${f(s*.22)}" fill="#e3f4ff" stroke="#9ccbe8" stroke-width="1.2" transform="rotate(${f(rnd(x)*30-15)} ${f(x)} ${f(y)})"/><rect x="${f(x-s/3)}" y="${f(y-s/3)}" width="${f(s*.25)}" height="${f(s*.12)}" rx="2" fill="#fff"/></g>`}
function glow(x,y,r,col,op){if(op<=0)return'';return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${f2(clamp(op))}" filter="url(#blur10)"/>`}
function burst(x,y,k,col='#ffd43b',n=12,R=40){if(k<=0||k>=1)return'';let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(i)*.3,r0=R*.3+k*R*.6,r1=r0+R*.35*(1-k);s+=`<path d="M${f(x+Math.cos(a)*r0)} ${f(y+Math.sin(a)*r0)}L${f(x+Math.cos(a)*r1)} ${f(y+Math.sin(a)*r1)}" stroke="${col}" stroke-width="3" stroke-linecap="round" opacity="${f2(1-k)}"/>`}return s}
function particles(x0,y0,w,h,state,T,o={}){/* state: 0 solid,1 liquid,2 gas */let s='';const n=o.n||24,r=o.r||5,col=o.col||'#4dabf7',cols=6,rows=Math.ceil(n/cols);
  for(let i=0;i<n;i++){const gx=x0+(i%cols+.5)*w/cols*.55+w*.22,gy=y0+h-(Math.floor(i/cols)+.6)*r*2.15;
    const lx=x0+r+rnd(i)*(w-2*r)+Math.sin(T*1.6+i)*8,ly=y0+h-r-rnd(i+20)*(h*.55)+Math.cos(T*1.3+i*2)*5;
    const gxx=x0+r+((rnd(i)+T*.13*(1+rnd(i+5)))%1)*(w-2*r),gyy=y0+r+Math.abs(((rnd(i+3)+T*.11*(1+rnd(i+6)))%2)-1)*(h-2*r);
    let px,py;if(state<=1){const t=clamp(state);px=lerp(gx+Math.sin(T*20+i)*1.2,lx,t);py=lerp(gy+Math.cos(T*22+i)*1.2,ly,t)}else{const t=clamp(state-1);px=lerp(lx,gxx,t);py=lerp(ly,gyy,t)}
    s+=`<circle cx="${f(px)}" cy="${f(py)}" r="${r}" fill="${typeof col==='function'?col(i):col}" stroke="#fff" stroke-width="1"/>`}return s}

window.Lab={surf,clamp,lerp,ease,mix,mixN,rnd,f,f2,id,reset:x=>{uid=0;pre=x||''},setFS:v=>{FS=v},setT:v=>{TT=v||0},text,callout,tag,panel,arrow,bubbles,pile,specks,bkY,beaker,tube,flask,rflask,rack,flame,lamp,bunsen,tripod,stand,thermo,dropper,drops,stream,grains,spatula,rod,stirRod,dish,watchGlass,funnel,magnet,bulb,cell,wire,along,flow,steam,smell,bottle,balance,stopwatch,meter,inset,ice,glow,burst,particles,G};
window.EXP=[];
})();
