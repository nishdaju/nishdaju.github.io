// The rules of the game. No drawing here: step(G, input) moves everything one 60th of a second.
if(typeof module!=='undefined') Object.assign(globalThis, require('./levels.js'));
const HEARTS=3; // hits before a life is lost; camps refill them
const T=16, COLS=20, PW=10, PH=14;
const LADDER={H:1,R:1}, SOLID={'#':1,'=':1};
const SIZE={yak:[20,13],yeti:[14,20],crow:[12,8],ball:[12,12],icicle:[6,13],throw:[7,7]};
const ITEMS={m:'momo',x:'jewel',F:'flag',O:'o2',A:'axe',J:'motor'};

function newLevel(i,keep){
  const L=PEAKS[i], {rows,secRow}=buildMap(i);
  const G={i,t:0,rows,H:rows.length,secRow,ents:[],items:[],shots:[],crumb:{},ev:[],
    score:keep?keep.score:0,lives:keep?keep.lives:5,nextLife:keep?keep.nextLife:20000,
    flag:0,axe:0,fuel:0,fly:0,o2:100,wind:0,windWarn:0,av:null,avT:0,sec:0,won:0,over:0,
    p:null,cp:null,exit:null};
  rows.forEach((r,y)=>r.forEach((c,x)=>{
    const px=x*T, py=y*T; let used=1;
    if(c==='S') G.cp={x:px+3,y:py+2};
    else if(c==='D') G.exit={x:px,y:py};
    else if(ITEMS[c]) G.items.push({k:ITEMS[c],x:px,y:py,off:0});
    else if(c==='C') G.items.push({k:'camp',x:px,y:py,off:0});
    else if(c==='k') ent('yak',px-2,py+3); else if(c==='Y') ent('yeti',px+1,py-4);
    else if(c==='b') ent('crow',px,py+4); else if(c==='v') ent('icicle',px+5,py);
    else if(c==='B') ent('cave',px,py);
    else used=0;
    if(used) r[x]='.';
  }));
  function ent(k,x,y){G.ents.push({k,x,y,x0:x,y0:y,vx:x<152?1:-1,vy:0,t:0,s:0,hp:1})}
  spawn(G); return G;
}
function spawn(G){
  G.p={x:G.cp.x,y:G.cp.y,vx:0,vy:0,face:1,ground:0,climb:0,coy:0,buf:0,cool:0,dead:0,safe:120,hp:HEARTS,walk:0,duck:0,held:0};
  G.o2=100; G.fly=0; G.crumb={}; G.shots=[]; G.av=null; G.avT=0;
  G.ents=G.ents.filter(e=>e.k!=='ball');
  for(const it of G.items) if(it.k==='o2'||it.k==='motor') it.off=0;
}
const at=(G,cx,cy)=>cx<0||cx>=COLS?'#':cy<0?'.':cy>=G.H?'#':G.rows[cy][cx];
function solid(G,cx,cy){const c=at(G,cx,cy); return SOLID[c]||(c==='~'&&!(G.crumb[cy*COLS+cx]>75))}
function oneWay(G,cx,cy){const c=at(G,cx,cy); return c==='-'||(LADDER[c]&&!LADDER[at(G,cx,cy-1)])}
const support=(G,cx,cy)=>solid(G,cx,cy)||oneWay(G,cx,cy);
const F=v=>Math.floor(v/T);
function moveX(G,b,w,h,dx){
  b.x+=dx; if(!dx) return 0;
  const c=F(dx>0?b.x+w-.01:b.x);
  for(let r=F(b.y);r<=F(b.y+h-.01);r++) if(solid(G,c,r)){b.x=dx>0?c*T-w:(c+1)*T;return 1}
  return 0;
}
function moveY(G,b,w,h,dy){ // 1 landed, -1 bumped
  const foot=b.y+h; b.y+=dy;
  const a=F(b.x),z=F(b.x+w-.01);
  if(dy>=0){const r=F(b.y+h); if(b.y+h>=r*T) for(let c=a;c<=z;c++)
    if(solid(G,c,r)||(oneWay(G,c,r)&&foot<=r*T+.01)){b.y=r*T-h;return 1}}
  else {const r=F(b.y); for(let c=a;c<=z;c++) if(solid(G,c,r)){b.y=(r+1)*T;return -1}}
  return 0;
}
const hit=(ax,ay,aw,ah,bx,by,bw,bh)=>ax<bx+bw&&ax+aw>bx&&ay<by+bh&&ay+ah>by;
function points(G,n){G.score+=n; if(G.score>=G.nextLife){G.nextLife+=20000;G.lives++;G.ev.push(['life'])}}
function die(G,why){const p=G.p; if(p.dead||p.safe>0&&why!=='air'||G.won) return;
  if(p.hp>1){p.hp--;p.safe=120;if(why==='air')G.o2=60;if(!p.climb&&!G.fly){p.vy=why==='spikes'?-4.2:-2.6;p.ground=0;p.held=0}G.ev.push(['ouch',why]);return}
  p.hp=0;p.dead=1;p.climb=0;G.fly=0;G.ev.push(['die',why])}

function step(G,I){ // I: l r u d jump axe motor (held = 1)
  G.t++; const L=PEAKS[G.i], p=G.p;
  if(G.over||G.won){if(G.won)G.won++;return}
  if(p.dead){ if(++p.dead>70){ if(--G.lives<=0) G.over=1; else spawn(G) } return }
  if(p.safe>0) p.safe--;
  if(p.cool>0) p.cool--;

  // weather
  if(L.wind){const c=G.t%660; G.windWarn=c>400&&c<=490?1:0; const dir=(G.t/660|0)%2?-1:1;
    G.wdir=dir; G.wind=c>490?dir:0; if(c===401)G.ev.push(['wind'])}
  if(L.av){ if(!G.av){ if(++G.avT===1300) G.ev.push(['rumble']); if(G.avT>=1560){G.avT=0;G.av={y0:p.y-170,t:0};G.ev.push(['slide'])} }
    else { const a=G.av; a.t++; const front=a.y0+a.t*5;
      if(front>=p.y&&a.t<105&&exposed(G,a.y0)) die(G,'avalanche'); if(a.t>120) G.av=null } }
  if(L.o2){G.o2-=100/(60*100); if(G.o2<=0){G.o2=0;die(G,'air');return}
    if(G.o2<25&&G.t%50===0)G.ev.push(['gasp'])}

  // climber
  const jumpEdge=I.jump&&!p.hj, upEdge=I.u&&!p.hu, axeEdge=I.axe&&!p.ha, motEdge=I.motor&&!p.hm;
  p.hj=I.jump;p.hu=I.u;p.ha=I.axe;p.hm=I.motor;
  const dir=(I.r?1:0)-(I.l?1:0); if(dir) p.face=dir;
  const cx=()=>F(p.x+PW/2), foot=()=>at(G,cx(),F(p.y+PH-1)), below=()=>at(G,cx(),F(p.y+PH+1));
  if(motEdge&&(G.fly||G.fuel>0)){G.fly=G.fly?0:1;p.climb=0;G.ev.push([G.fly?'motor':'off'])}
  p.duck=0;
  if(G.fly){
    G.fuel-=100/(60*24); if(G.fuel<=0){G.fuel=0;G.fly=0;G.ev.push(['off'])}
    p.vx+=(dir*1.5-p.vx)*.15; p.vy+=(((I.d?1:0)-(I.u||I.jump?1:0))*1.5+.12-p.vy)*.15;
    moveX(G,p,PW,PH,p.vx+G.wind*.2); p.ground=moveY(G,p,PW,PH,p.vy)===1?1:0; p.coy=0;
  } else {
    if(!p.climb&&(I.u||I.d)){ // forgiving grab: touching a ladder with either side counts
      const r=F(I.u?p.y+PH-1:p.y+PH+1); if(!LADDER[at(G,cx(),r)])for(const c of [F(p.x),F(p.x+PW-.01)])if(LADDER[at(G,c,r)]&&!solid(G,c,F(p.y))){p.x=c*T+(c>cx()?-PW/2:T-PW/2-.01);break}}
    const onL=LADDER[foot()];
    if(!p.climb&&((I.u&&onL&&p.vy>-2.2)||(I.d&&LADDER[below()]&&(p.ground||onL)&&!solid(G,cx(),F(p.y+PH+1))))){p.climb=1;p.vx=p.vy=0}
    if(p.climb){
      p.x+=(cx()*T+3-p.x)*.5; if(Math.abs(cx()*T+3-p.x)<.6)p.x=cx()*T+3;
      const v=(I.d?1:0)-(I.u?1:0); p.walk+=v?1:0; p.vy=0;
      if(jumpEdge){p.climb=0;p.vy=I.d?0:-3.7;p.vx=dir*1.5;G.ev.push(['jump'])}
      else if(v<0){p.y-=1.15; if(!LADDER[foot()]){p.y=(F(p.y+PH-1)+1)*T-PH;p.climb=0;p.ground=1}
        else if(solid(G,cx(),F(p.y)))p.y=(F(p.y)+1)*T}
      else if(v>0){p.y+=1.3; if(solid(G,cx(),F(p.y+PH))){p.y=F(p.y+PH)*T-PH;p.climb=0;p.ground=1} else if(!LADDER[foot()])p.climb=0}
      else if(dir&&!solid(G,cx()+dir,F(p.y+2))&&!solid(G,cx()+dir,F(p.y+PH-1))){p.climb=0;p.vx=dir*1.2}
    } else {
      const under=p.ground?[F(p.x+1),F(p.x+PW-1)].map(c=>[c,F(p.y+PH+1)]):[];
      const icy=under.length&&under.every(([c,r])=>at(G,c,r)==='='||!support(G,c,r));
      p.duck=I.d&&p.ground?1:0;
      const want=p.duck?0:dir*1.5, k=!p.ground?.13:icy?.035:.3;
      p.vx+=(want-p.vx)*k; if(Math.abs(p.vx)<.04)p.vx=0;
      if(p.ground&&dir) p.walk++;
      if(jumpEdge||(upEdge&&!onL)) p.buf=10; else if(p.buf>0)p.buf--;
      if(p.ground)p.coy=10; else if(p.coy>0)p.coy--;
      if(p.buf&&p.coy){p.vy=-4.75;p.buf=p.coy=0;p.ground=0;p.held=1;G.ev.push(['jump'])}
      if(p.held&&p.vy<-1.9&&!I.jump&&!I.u)p.vy=-1.9; if(p.vy>=0)p.held=0;
      p.vy=Math.min(p.vy+.22,4.6);
      const w=G.wind*(p.ground?(p.duck?0:.2):.25);
      if(moveX(G,p,PW,PH,p.vx+w))p.vx=0;
      const was=p.ground,v0=p.vy,m=moveY(G,p,PW,PH,p.vy);
      p.ground=m===1?1:0; if(m)p.vy=0; if(m===1&&!was&&v0>1.5)G.ev.push(['land']);
      if(p.ground) for(const c of new Set([F(p.x),F(p.x+PW-.01)])){const r=F(p.y+PH+1);
        if(at(G,c,r)==='~'&&!G.crumb[r*COLS+c]){G.crumb[r*COLS+c]=1;G.ev.push(['crack',c*T,r*T])}}
    }
    if(axeEdge&&G.axe&&!p.cool&&!p.climb&&G.shots.filter(s=>s.k==='axe').length<2){
      p.cool=16;G.shots.push({k:'axe',x:p.x+PW/2+p.face*6-5,y:p.y,vx:p.face*3.6,t:0});G.ev.push(['throw'])}
  }
  for(const k in G.crumb){ if(++G.crumb[k]>230){const c=k%COLS,r=(k-c)/COLS;
    if(!hit(p.x,p.y,PW,PH,c*T,r*T,T,T))delete G.crumb[k]; else G.crumb[k]=225} else if(G.crumb[k]===76)G.ev.push(['fall',(k%COLS)*T,(k/COLS|0)*T]) }

  // spikes
  for(let r=F(p.y+2);r<=F(p.y+PH-1);r++)for(let c=F(p.x+2);c<=F(p.x+PW-2);c++)
    if(at(G,c,r)==='^'){const up=solid(G,c,r+1),yy=p.y+(up?PH:0)-r*T; if(up?yy>9:yy<7)die(G,'spikes')}

  // things to pick up
  for(const it of G.items){
    if(it.off){ if(it.k==='motor'&&it.off>0&&++it.off>600)it.off=0; continue }
    if(!hit(p.x,p.y,PW,PH,it.x+2,it.y+1,12,15))continue;
    if(it.k==='camp'){it.off=-1;G.cp={x:it.x+3,y:it.y+2};p.hp=HEARTS;G.ev.push(['camp',it.x,it.y]);continue}
    if(it.k==='motor'&&G.fuel>90)continue;
    it.off=it.k==='motor'?1:-1;
    if(it.k==='momo')points(G,100); if(it.k==='jewel')points(G,500);
    if(it.k==='flag'){G.flag=1;points(G,1000)} if(it.k==='axe')G.axe=1;
    if(it.k==='motor')G.fuel=100; if(it.k==='o2'){G.o2=Math.min(100,G.o2+80);points(G,50)}
    G.ev.push(['get',it.k,it.x,it.y]);
  }

  // animals and falling things
  for(const e of G.ents){
    if(Math.abs(e.y-p.y)>210&&e.k!=='ball')continue;
    e.t++; const S=SIZE[e.k]||[0,0],[w,h]=S;
    if(e.k==='cave'){ if(e.t%300===40)G.ents.push({k:'ball',x:e.x+2,y:e.y+3,vx:e.x<152?0.8:-0.8,vy:0,t:0,s:0,hp:1}); continue }
    if(e.k==='yak'){
      const see=Math.abs(p.y+PH-e.y-h)<14&&(p.x-e.x)*e.vx>0&&Math.abs(p.x-e.x)<115;
      if(e.s===0&&see&&e.t>50){e.s=1;e.c=0;G.ev.push(['snort'])}
      if(e.s===1&&++e.c>45)e.s=2;
      const d=Math.sign(e.vx), v=e.s===2?.85:e.s===1?0:.35, nx=e.x+(d>0?w:0)+d*2;
      if(!support(G,F(nx),F(e.y+h+3))||solid(G,F(nx),F(e.y+4))||nx<1||nx>319){e.vx=-d;if(e.s===2){e.s=0;e.t=0}} else e.x+=d*v;
    } else if(e.k==='yeti'){
      const d=p.x<e.x?-1:1;
      if(Math.abs(p.y-e.y)<44&&Math.abs(p.x-e.x)<190){e.vx=d; if(++e.s===175)G.ev.push(['growl']); if(e.s>=215){e.s=0;
        G.shots.push({k:'snow',x:e.x+4+d*6,y:e.y+4,vx:d*1.1,t:0})}}
      else {e.s=Math.min(e.s,60); const D=Math.sign(e.vx),nx=e.x+(D>0?w:0)+D*2;
        if(!support(G,F(nx),F(e.y+h+3))||solid(G,F(nx),F(e.y+8))||Math.abs(e.x+D-e.x0)>28)e.vx=-D; else e.x+=D*.3}
    } else if(e.k==='crow'){
      e.x+=e.vx*.5; e.y=e.y0+Math.sin(e.t/22)*9;
      if(Math.abs(e.x-e.x0)>70||e.x<2||e.x>306||solid(G,F(e.x+(e.vx>0?w:0)),F(e.y+4)))e.vx=e.x>e.x0?-1:1;
    } else if(e.k==='icicle'){
      if(e.s===0){const dy=p.y-e.y; if(dy>0&&dy<100&&Math.abs(p.x+5-e.x-3)<13){e.s=1;e.c=0;G.ev.push(['crack',e.x-5,e.y])}}
      else if(e.s===1){if(++e.c>38){e.s=2;e.vy=0}}
      else if(e.s===2){e.vy=Math.min(e.vy+.16,4);e.y+=e.vy; if(support(G,F(e.x+3),F(e.y+h))){e.s=3;e.c=0;G.ev.push(['smash',e.x,e.y+6])}}
      else if(++e.c>260){e.s=0;e.y=e.y0}
      if(e.s===3)continue;
    } else if(e.k==='ball'){
      e.vy=Math.min(e.vy+.2,4); if(moveX(G,e,w,h,e.vx))e.vx=-e.vx; if(moveY(G,e,w,h,e.vy)===1)e.vy=0;
      if(e.t>760){e.hp=0;G.ev.push(['smash',e.x,e.y])}
    }
    if(e.hp>0&&hit(p.x+1,p.y+(p.duck?7:1),PW-2,PH-(p.duck?7:1),e.x+1,e.y+1,w-2,h-1))die(G,e.k);
  }
  for(const s of G.shots){
    s.x+=s.vx;s.t++; const w=s.k==='axe'?10:7;
    if(s.t>(s.k==='snow'?150:90)||s.x<-8||s.x>324||solid(G,F(s.x+w/2),F(s.y+4))){s.t=999;G.ev.push(['tick',s.x,s.y]);continue}
    if(s.k==='snow'){if(hit(p.x+1,p.y+(p.duck?7:1),PW-2,PH-(p.duck?7:1),s.x,s.y,7,7)){s.t=999;die(G,'snow')}}
    else for(const e of G.ents){ if(e.k==='cave'||e.hp<=0||(e.k==='icicle'&&e.s===3))continue; const [ew,eh]=SIZE[e.k];
      if(hit(s.x,s.y,10,10,e.x,e.y,ew,eh)){s.t=999; if(--e.hp<=0){points(G,e.k==='yeti'?600:e.k==='icicle'||e.k==='ball'?50:300);G.ev.push(['kill',e.x+ew/2,e.y+eh/2,e.k])} else {e.s=0;G.ev.push(['hurt',e.x,e.y])} break}}
  }
  G.shots=G.shots.filter(s=>s.t<900); G.ents=G.ents.filter(e=>e.hp>0);

  let n=0; for(let i=0;i<G.secRow.length;i++) if(p.y+PH<=(i?G.secRow[i-1]*T:1e9)+1)n=i;
  if(n!==G.sec){G.sec=n;G.ev.push(['sec',n])}
  if(hit(p.x,p.y,PW,PH,G.exit.x+2,G.exit.y,12,16)&&!p.dead){
    if(G.flag){G.won=1;G.fly=0;points(G,2000+Math.max(0,180-(G.t/60|0))*10);G.ev.push(['summit'])}
    else if(G.t%90===0)G.ev.push(['needflag'])}
}
function exposed(G,y0){const p=G.p,c=F(p.x+PW/2); for(let r=F(p.y)-1;r>=F(y0);r--)if(solid(G,c,r)||at(G,c,r)==='-')return 0; return 1}
if(typeof module!=='undefined') module.exports={newLevel,step,spawn,PEAKS,T,F,at,solid,support,exposed};
