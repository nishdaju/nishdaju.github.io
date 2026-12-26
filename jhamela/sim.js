/* ---------- state ---------- */
const KEY='jhamela2';let sv={cash:200,done:{},tune:0,city:'ktm',mute:0,jobs:0,biz:{},own:['bike'],ride:'bike',seen:{},easy:1};try{sv={...sv,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}if(!CITIES[sv.city])sv.city='ktm';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv))}catch(e){}};
let mode='title',P,vehs=[],peds=[],crit=[],props=[],parts=[],items=[],skids=[],bub=[],T=0,day=16*60,heat=0,crimes={},unseen=0,lastSeen=null,copT=0,bust=0,M=null,way=null,gps=null,gpsT=0,shake=0,combo=0,comboT=0,rain=0,rainT=60,blackout=0,cab=null,viewR=900,balls=[],TK=null,CR=null,LE=[],LN=[],loadSay=0,toastQ=[];
const LV=[12,38,75,125,190],stars=()=>LV.filter(v=>heat>=v).length;
const keys={},joy={x:0,y:0,on:0};
const darkness=()=>{const h=day/60%24;return h<5||h>=20?.62:h<7?.62*(7-h)/2:h>17.5?.62*(h-17.5)/2.5:0};

function earn(n,x,y,why){sv.cash=max(0,sv.cash+n);save();if(n>0)window.ARCADE?.score(sv.cash,true);if(x!==undefined)parts.push({k:'txt',x,y,vx:0,vy:-34,t:1.5,s:(n>=0?'+':'\u2212')+RUP(abs(n))+(why?' '+why:''),c:n>=0?'#c8ff7a':'#ff9a8a'})}
function toast(s,big){const d=document.createElement('div');if(big)d.className='big';d.textContent=s;$('toast').append(d);while($('toast').children.length>3)$('toast').firstChild.remove();setTimeout(()=>d.remove(),big?2600:3200)}
function say(e,s,t=2.4){if(bub.length>7||bub.some(b=>b.e===e))return;bub.push({e,s,t})}
function crime(n,label,fine){if(mode!=='play'||CR)return;const b=stars();heat=min(240,heat+n*(sv.easy&&n<50?.6:1));crimes[label]=crimes[label]||{n:0,f:fine};crimes[label].n++;unseen=0;lastSeen={x:P.x,y:P.y};if(stars()>b){sfx.whistle();toast(['','The police noticed. Politely.','Two stars! Someone\u2019s aunty made a call.','Three stars! They have sent the van.','Four stars! Tea break is cancelled.','Five stars! The whole station is here.'][stars()])}}
function hurt(n){if(P.inv>0)return;if(sv.easy&&n<200)n*=.5;P.hp-=n;if(P.hp<=0)embarrassed()}
const boom=(x,y,n,c,sp=120)=>{for(let i=0;i<n;i++){const a=random()*TAU,s=random()*sp;parts.push({k:'dot',x,y,vx:cos(a)*s,vy:sin(a)*s,t:.4+random()*.6,c:Array.isArray(c)?pick(c):c,r:1.5+random()*3,h:8+random()*14,vh:40+random()*sp*.9})}};
const stop4=(ms)=>{if(!calm)shake=max(shake,ms)};

/* ---------- entities ---------- */
const mkV=(type,x,y,a,m,o)=>({type,col:pick(VT[type].cols),x,y,a,vx:0,vy:0,m,hp:100,rider:null,s:random()*9,...o});
const circles=v=>{const t=VT[v.type],r=t.two?8:t.W/2,n=max(2,round(t.L/t.W)),o=t.L/2-r,c=cos(v.a),s=sin(v.a),a=[];for(let i=0;i<n;i++){const q=lerp(-o,o,i/(n-1));a.push([v.x+c*q,v.y+s*q,r])}return a};
const laneW=(a,b)=>{const L=hypot(b.x-a.x,b.y-a.y),dx=(b.x-a.x)/L,dy=(b.y-a.y)/L,ox=dy*LANE,oy=-dx*LANE;return[{x:a.x+dx*(HW+14)+ox,y:a.y+dy*(HW+14)+oy},{x:b.x-dx*(HW+22)+ox,y:b.y-dy*(HW+22)+oy}]};
function extend(v){const o=v.nb.adj.filter(n=>n!==v.na),n=pick(o.length?o:v.nb.adj),l=laneW(v.nb,n);v.wp.push(...l);v.na=v.nb;v.nb=n}
function weighted(t){let s=0;for(const k in t)s+=t[k];s*=random();for(const k in t)if((s-=t[k])<0)return k;return'bike'}
function spawnTraffic(first){for(let k=0;k<12;k++){const e=pick(LE);if(!e)return;const t=.15+random()*.6,x=lerp(e.a.x,e.b.x,t),y=lerp(e.a.y,e.b.y,t),d=hypot(x-P.x,y-P.y);if(d>viewR+430||d<(first?200:viewR+50))continue;
  const [a,b]=random()<.5?[e.a,e.b]:[e.b,e.a],l=laneW(a,b),q=random()*.7,type=weighted(e.hw?HWT:e.a.cw?.C.traf||HWT),x1=lerp(l[0].x,l[1].x,q),y1=lerp(l[0].y,l[1].y,q);if(vehs.some(o=>hypot(o.x-x1,o.y-y1)<100))continue;
  vehs.push(mkV(type,x1,y1,atan2(b.y-a.y,b.x-a.x),'traffic',{rx:x1,ry:y1,wp:[l[1]],na:a,nb:b,sp:60,ox:0,oy:0,av:0,kx:0,ky:0,wait:0,ghost:0,scan:0,rider:riderLook(),cr:VT[type].cruise*(.85+random()*.35)*(e.hw?1.5:1)}));return}}
function parkAt(type,p,o){const hz=p.a.y===p.b.y,s=hz?sign(p.y-p.a.y):sign(p.x-p.a.x),q=(random()<.5?-1:1)*(o?.mine?26:60);const v=mkV(type,hz?p.x+q:p.a.x+s*(HW-11),hz?p.a.y+s*(HW-11):p.y+q,hz?0:Math.PI/2,'free',o);vehs.push(v);return v}
const sign=Math.sign;
function corners(b){return[[b.x+15,b.y+15],[b.x+b.w-15,b.y+15],[b.x+b.w-15,b.y+b.h-15],[b.x+15,b.y+b.h-15]]}
function railer(b,o){const c=corners(b),k=floor(random()*4),n=(k+1)%4,t=random();return{x:lerp(c[k][0],c[n][0],t)+random()*8-4,y:lerp(c[k][1],c[n][1],t)+random()*8-4,b,k:0,ci:n,dir:1,a:0,vx:0,vy:0,ph:random()*9,...o}}
function nextCorner(p){if(random()<.35){const m=[[[-1,0,1],[0,-1,3]],[[1,0,0],[0,-1,2]],[[1,0,3],[0,1,1]],[[-1,0,2],[0,1,0]]][p.ci],q=pick(m),b=p.b.cw.blk(p.b.i+q[0],p.b.j+q[1]);if(b){p.b=b;p.ci=q[2];p.cross=1;return}}p.cross=0;if(random()<.12)p.dir*=-1;p.ci=(p.ci+p.dir+4)%4}
function spawnPed(first){const L=W.blocks.filter(b=>{const d=hypot(b.x+b.w/2-P.x,b.y+b.h/2-P.y);return d<viewR+520});if(!L.length)return;const p=railer(pick(L),{o:outfit(),sp:32+random()*26,st:'walk',t:0});const d=hypot(p.x-P.x,p.y-P.y);if(!first&&d<viewR+20)return;peds.push(p)}
function newCrit(kind,x,y,o){const c={k:kind,x,y,a:random()*TAU,vx:0,vy:0,s:random()*9,t:random()*8,st:'idle',c:pick({cow:['#efe6d4','#c9a27a','#8a5a3c','#e8dccb','#5a4a42'],dog:['#c98f4e','#e8d6b0','#5b4636','#a8703c'],goat:['#f4efe4','#8a6a4c','#d9c9a8'],monkey:['#8d6644'],duck:['#fff'],pants:['#2c58a8','#e2382c','#ffb81f','#8a4fb5','#17a99f','#f2689a']}[kind]||['#fff']),c2:pick(['#8a6a55','#d8c3a5','#40332c']),...o};return c}

const HWT={truck:6,bus:4,micro:5,bike:5,car:3,taxi:2,scooter:1};
function initWorld(){vehs=[];crit=[];props=W.props.map(p=>({...p,ok:1}));P={x:0,y:0,a:0,vx:0,vy:0,hp:100,v:null,ph:0,inv:2,slow:0,h:0,vh:0,gh:0};
 for(const w of W.cities){MIS[w.id].forEach((m,i)=>{const p=w.places.find(p=>p.poi==='m'+i);p.mis=m;if(m.veh)parkAt(m.veh==='any'?'tempo':m.veh,p,{keep:1})});QST[w.id].forEach((m,i)=>{const p=w.places.find(p=>p.poi==='q'+i);if(p){p.mis=m;if(sv.done[m.id]){p.poi=null;p.mis=null}}});for(const p of w.places)if(p.poi&&p.poi[0]==='m'&&p.poi!=='momo'&&!p.mis)p.poi=null;
  for(const p of w.places)if(random()<.3&&!p.poi)parkAt(pick(w.C.snow?['bike']:['bike','scooter','taxi','car','scooter']),p,{keep:1});
  for(let i=0;i<w.C.cows;i++){const e=pick(w.edges),t=.1+random()*.8,o=random()*60-30;crit.push(newCrit('cow',lerp(e.a.x,e.b.x,t)+(e.a.x===e.b.x?o:0),lerp(e.a.y,e.b.y,t)+(e.a.y===e.b.y?o:0),w.C.yak?{skin:'yak',c:'#3a2d28',c2:'#57443b'}:{}))}
  if(w.rhinoAt)for(let i=0;i<w.C.rhino;i++){const b=i<4?w.rhinoAt:pick(w.blocks);crit.push(newCrit('cow',b.x+b.w*(.2+random()*.6),b.y+(i<4?b.h*(.2+random()*.6):-60),{skin:'rhino',c:'#8d8a8c',c2:'#757276'}))}
  for(let i=0;i<9;i++){const r=railer(pick(w.blocks));crit.push(newCrit('dog',r.x,r.y))}
  const mb=w.blocks.find(b=>b.land&&b.land.includes('Monkey'))||w.blocks.find(b=>b.type==='pagoda'||b.type==='stupa');if(mb)for(let i=0;i<w.C.monkeys;i++)crit.push({...newCrit('monkey',0,0),...railer(mb),k:'monkey',thief:1,home:mb})}
 for(const L of W.links)for(let i=2;i<L.pts.length-2;i+=2){const a=L.pts[i],b=L.pts[i+1],t=random(),l=hypot(b.x-a.x,b.y-a.y),o=(random()<.5?-1:1)*(18+random()*60);crit.push(newCrit('cow',lerp(a.x,b.x,t)-(b.y-a.y)/l*o,lerp(a.y,b.y,t)+(b.x-a.x)/l*o,terrainKind(a.x,a.y).f>.62?{skin:'yak',c:'#3a2d28',c2:'#57443b'}:{}))}
 for(const c of crit)if(c.k==='cow'){c.hx=c.x;c.hy=c.y}
 balls=W.cities.flatMap(c=>c.balls.map(b=>({...b,vx:0,vy:0,h:0,vh:0,r:0})))}
function local(){const near2=(x,y)=>max(abs(x-P.x),abs(y-P.y));CUR=W.cities.reduce((a,c)=>{const d=hypot(max(c.OX-P.x,0,P.x-c.OX-c.w),max(c.OY-P.y,0,P.y-c.OY-c.h));return d<a[1]?[c,d]:a},[null,1e9]);onHw=CUR[1]>60;CUR=CUR[0];LE=W.edges.filter(e=>near2((e.a.x+e.b.x)/2,(e.a.y+e.b.y)/2)<1650);LN=W.nodes.filter(n=>near2(n.x,n.y)<1750)}
const dens=()=>onHw?13:round(CUR.C.dens*1.5);
function bringRide(p){if(P.v?.mine)return;vehs=vehs.filter(v=>!v.mine);parkAt(sv.ride,p,{mine:1,...rideCol()})}
/* put the player down in a town: at the start, or off a bus */
/* a vehicle left behind by a respawn or a trip can be taken again */
function letGo(){const v=P.v;P.v=null;if(v&&v.m==='player'){v.m='free';v.vx=v.vy=0}}
function startAt(id,poi='home'){letGo();const w=W.city(id);CUR=w;const h=w.places.find(p=>p.poi===poi)||w.places[0];Object.assign(P,{x:h.sx,y:h.sy,a:0,vx:0,vy:0,v:null,inv:2,h:0,gh:0,slow:0});peds=[];parts=[];skids=[];bub=[];items=[];M=null;way=null;gps=null;cab=null;TK=CR=null;bust=0;heat=0;crimes={};combo=0;blackout=0;sv.city=id;vehs=vehs.filter(v=>v.m!=='traffic'&&v.m!=='cop');CAM.x=P.x;CAM.y=P.y;local();buildNow(w);bringRide(h);for(let i=0;i<dens();i++)spawnTraffic(1);for(let i=0;i<46;i++)spawnPed(1)}

/* ---------- driving ---------- */
function drive(v,thr,st,hand,dt,boost=1){const t=VT[v.type],c=cos(v.a),s=sin(v.a),ox=v.x,oy=v.y;let f=v.vx*c+v.vy*s,l=-v.vx*s+v.vy*c;const mx=t.max*boost*(v.hp<30?.6:1);
 if(thr>0)f+=t.acc*thr*dt*(1-clamp(f/mx,0,1)**2);else if(thr<0)f+=(f>5?-t.acc*2:-t.acc*.7)*-thr*dt;f-=f*(thr?.22:.75)*dt;if(hand)f-=clamp(f,-1,1)*260*dt;f=max(f,-85);if(abs(f)<3&&!thr)f=0;
 l*=Math.exp(-(hand?1.5:rain>.3?3.6:t.heavy?9:7)*dt);
 v.a+=st*t.turn*dt*clamp(f/110,-1,1)*(1-.42*clamp(f/t.max,0,1))*(hand?1.35:1);
 v.lean=lerp(v.lean||0,st*clamp(f/190,0,1)*.42,min(1,dt*7));v.vx=c*f-s*l;v.vy=s*f+c*l;v.x+=v.vx*dt;v.y+=v.vy*dt;v.f=f;v.l=l;if(v===P.v||v.gh>0){const g0=v.gh||0,g1=hgt(v.x,v.y),st=hypot(v.x-ox,v.y-oy);if(g1-g0>st*1.25+.5){v.x=ox;v.y=oy;v.vx*=.4;v.vy*=.4}else{v.gh=g1;v.wh=lerp(v.wh||0,st>.3?atan2(g1-g0,st)*sign(f||1):v.wh||0,min(1,dt*8));if(st>.3){const q=1-(g1-g0)/st*dt*1.5;v.vx*=q;v.vy*=q}}}
 if(abs(l)>55&&!t.two||abs(l)>75){skids.push({x:v.x-c*t.L*.35,y:v.y-s*t.L*.35,a:v.a,w:t.two?3:t.W*.7});if(skids.length>260)skids.shift()}}
function hitWorld(v){let h=0;const n=circles(v).length;for(let i=0;i<n;i++){const q=circles(v)[i];h=max(h,shove(v,...q))}return h}
const spd=v=>hypot(v.vx,v.vy);
function wreck(v,n){if(v.hp<=0)return;v.hp-=n*(VT[v.type].heavy?.4:.7);if(v.hp<=0){v.hp=0;boom(v.x,v.y,26,['#555','#888','#333'],90);sfx.fart();say(v,'*pffffrrrt*');if(P.v===v){toast('Your ride has resigned. Effective immediately.');leave(1)}}}
function enter(v,force){
 if(v.m==='traffic'){vehs.forEach(o=>{});const c=cos(v.a),s=sin(v.a),p={x:v.x+s*24,y:v.y-c*24,b:nearBlock(v.x,v.y),k:0,ci:floor(random()*4),dir:1,a:v.a,vx:s*60,vy:-c*60,ph:0,o:{...outfit(),top:v.rider?.top||'#e2382c'},sp:60,st:'down',t:1.4};peds.push(p);say(p,pick(SAY.rob),3);crime(14,'Extended borrowing of a moving vehicle',120);boom(v.x,v.y,6,'#fff',60)}
 else if(!v.mine&&!v.keep&&!v.stolen&&!force){crime(5,'Borrowing a parked vehicle',60)}
 v.stolen=1;v.m='player';v.rider=VT[v.type].two||v.type==='rick'?MERIDE:null;v.wp=null;P.v=v;P.x=v.x;P.y=v.y;sfx.start();
 if(v.type==='taxi'&&!sv.t1){sv.t1=1;save();toast('You have a taxi. Press T to work for once.')}}
function leave(force){const v=P.v;if(!v)return;const s=spd(v);v.m='free';v.rider=null;P.v=null;P.h=0;const c=cos(v.a),n=sin(v.a),w=VT[v.type].W/2+13;let ok=0;for(const k of[1,-1]){const q={x:v.x+n*w*k,y:v.y-c*w*k,vx:0,vy:0};shove(q,q.x,q.y,8);if(!inWater(q.x,q.y)&&hypot(q.x-v.x,q.y-v.y)>w-4){P.x=q.x;P.y=q.y;ok=1;break}}if(!ok){P.x=v.x;P.y=v.y}
 P.vx=v.vx*.4;P.vy=v.vy*.4;P.a=v.a;if(s>140&&!force){hurt(s*.06);toast('You are supposed to stop first.');P.slow=.7}}
const nearBlock=(x,y)=>W.blocks.reduce((a,b)=>{const d=hypot(b.x+b.w/2-x,b.y+b.h/2-y);return d<a[1]?[b,d]:a},[W.blocks[0],1e9])[0];

/* ---------- traffic ---------- */
function ahead(v,ux,uy){const t=VT[v.type],R=t.L/2+20+v.sp*.5,hw=t.W/2;let best=null;
 const test=(x,y,r,e,k)=>{const dx=x-v.x,dy=y-v.y,al=dx*ux+dy*uy;if(al<=0||al>R+r)return;if(abs(-dx*uy+dy*ux)<hw+r*.8+2){const g=al-r-t.L/2;if(!best||g<best.g)best={g,e,k}}};
 for(const o of vehs)if(o!==v&&abs(o.x-v.x)<200&&abs(o.y-v.y)<200){const same=abs(angd(o.a,v.a));test(o.x,o.y,same<.6||same>2.5?VT[o.type].L/2:VT[o.type].L*.42,o,o.m==='traffic'?'car':'still')}
 for(const c of crit)if(c.k==='cow'||c.k==='dog')if(abs(c.x-v.x)<160&&abs(c.y-v.y)<160)test(c.x,c.y,c.k==='cow'?17:7,c,'still');
 for(const p of peds)if(p.cross||p.st!=='walk')if(abs(p.x-v.x)<120&&abs(p.y-v.y)<120)test(p.x,p.y,8,p,'ped');
 if(!P.v&&!cab)test(P.x,P.y,10,P,'still');return best}
function traffic(v,dt){
 if(!v.wp.length)v.cab?arriveCab():extend(v);if(!v.wp.length)return;
 let t=v.wp[0],dx=t.x-v.rx,dy=t.y-v.ry,d=hypot(dx,dy);if(d<max(5,v.sp*dt*1.5)){v.wp.shift();return}
 const ux=dx/d,uy=dy/d;v.scan-=dt;if(v.scan<=0){v.scan=.1+random()*.08;v.blk=v.ghost>0?null:ahead(v,ux,uy)}
 const b=v.blk,cr=v.cab?190:v.cr;let want=b?clamp((b.g-7)*2,0,cr):cr;const turn=abs(angd(v.a,atan2(uy,ux)));if(turn>.5)want=min(want,70);
 v.sp+=clamp(want-v.sp,-520*dt,130*dt);v.ghost-=dt;if(v.sp<8){v.wait+=dt;if(random()<dt*.16&&v.wait>1.4){sfx.horn(v);if(random()<.22)say(v,pick(SAY.jam))}}else v.wait=max(0,v.wait-dt*2);
 if(v.wait>1.5&&b&&b.k==='still'&&!v.avT){v.avT=3.2;v.wait=0}if(v.wait>(v.cab?2:4+v.s*.3)){v.ghost=1.5;v.wait=0}
 if(v.avT>0){v.avT-=dt;if(v.avT<=0)v.avT=0}const av=v.avT?40:0;v.ox=lerp(v.ox,-uy*av,min(1,dt*2.6));v.oy=lerp(v.oy,ux*av,min(1,dt*2.6));
 v.rx+=ux*v.sp*dt;v.ry+=uy*v.sp*dt;v.kx*=Math.exp(-1.3*dt);v.ky*=Math.exp(-1.3*dt);v.a+=clamp(angd(v.a,atan2(uy,ux)),-1,1)*min(1,dt*(3+v.sp*.045));v.a+=(v.spin||0)*dt;v.spin=(v.spin||0)*Math.exp(-4*dt);
 v.x=v.rx+v.ox+v.kx;v.y=v.ry+v.oy+v.ky;v.vx=ux*v.sp;v.vy=uy*v.sp}
/* player taxi ride */
function rideTo(v,pl){const r=path(v.nb,pathLen(v.nb,pl.a)<pathLen(v.nb,pl.b)?pl.a:pl.b),w=v.wp.slice(0,1);let last=v.nb;for(let i=1;i<r.length;i++){w.push(...laneW(r[i-1],r[i]));last=r[i]}const o=last===pl.a?pl.b:pl.a,l=laneW(last,o),dx=l[1].x-l[0].x,dy=l[1].y-l[0].y,q=clamp(((pl.x-l[0].x)*dx+(pl.y-l[0].y)*dy)/(dx*dx+dy*dy),0,1);w.push(l[0],{x:l[0].x+dx*q,y:l[0].y+dy*q});
 v.wp=w;v.na=last;v.nb=o;v.cab=1;v.avT=0;cab={v,pl};P.v=null;sfx.start();say(v,pick(['Meter is broken, boss.','I know a shortcut!','No AC. Window also no.','Hold the door closed please.']),3)}
const pathLen=(a,b)=>{const p=path(a,b);let L=0;for(let i=1;i<p.length;i++)L+=hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);return L};
function arriveCab(){const {v,pl}=cab;v.cab=0;cab=null;P.x=pl.sx;P.y=pl.sy;P.vx=P.vy=0;P.inv=1;P.a=0;if(way&&hypot(way.x-pl.x,way.y-pl.y)<80)way=null;extend(v);toast('Arrived at '+pl.name)}
function nap(){if(!cab)return;const {v,pl}=cab;fade('Zzz...',()=>{if(!cab)return;const l=v.wp[v.wp.length-1];v.rx=l.x;v.ry=l.y;v.x=l.x;v.y=l.y;v.ox=v.oy=0;v.wp=[];day+=20;arriveCab();CAM.x=P.x;CAM.y=P.y})}
function fade(t,f){const e=$('fade');e.textContent=t;e.style.opacity=1;setTimeout(()=>{f();e.style.opacity=0},480)}

/* ---------- police ---------- */
function spawnCop(l){const type=l>=3&&random()<.55?'cvan':'cbike',c=lastSeen||P;let best=null;for(let k=0;k<30;k++){const n=pick(LN);if(!n||n.dead)continue;const d=hypot(n.x-P.x,n.y-P.y);if(d>430&&d<1700&&(d>950||!los(n.x,n.y,P.x,P.y))&&(!best||d<best.d))best={n,d}}if(!best)return;const n=best.n,to=path(n,nearNode(c.x,c.y))[1]||n.adj[0];const l1=laneW(n,to)[0];
 vehs.push(mkV(type,l1.x,l1.y,atan2(to.y-n.y,to.x-n.x),'cop',{rider:type==='cbike'?{k:'cop',helm:'#f4f4f4',top:'#7fb2dc',skin:'#b57a4c'}:null,nav:0,stk:0,rev:0,out:0}))}
function cop(v,dt){
 const d=hypot(P.x-v.x,P.y-v.y),L=stars();if(!L){v.give=(v.give||0)+dt;if(d>viewR+150)v.dead=1}
 if(v.out){v.vx*=.9;v.vy*=.9;const o=peds.find(p=>p.cv===v);if(!o){v.out=0;v.rider=v.type==='cbike'?{k:'cop',helm:'#f4f4f4',top:'#7fb2dc',skin:'#b57a4c'}:null}hitWorld(v);return}
 const see=d<460&&los(v.x,v.y,P.x,P.y);if(see&&L){unseen=0;lastSeen={x:P.x,y:P.y};if(random()<dt*.14)say(v,pick(SAY.cop))}
 if(!P.v&&!cab&&see&&d<115&&L){v.out=1;v.rider=null;peds.push({x:v.x+sin(v.a)*20,y:v.y-cos(v.a)*20,b:nearBlock(v.x,v.y),ci:0,dir:1,a:0,vx:0,vy:0,ph:0,o:COP,sp:138+L*4,st:'cop',cv:v,t:0});return}
 v.nav-=dt;if(v.nav<=0){v.nav=.35;const g=L?(see?P:lastSeen||P):W.poi('police');if(see&&L)v.tg={x:P.x+P.vx*.25,y:P.y+P.vy*.25,dir:1};else{const a=nearNode(v.x,v.y),p=path(a,nearNode(g.x,g.y));let n=p[0];if(p[1]){const n1=p[1];if(hypot(v.x-n.x,v.y-n.y)<75||hypot(v.x-n1.x,v.y-n1.y)<hypot(n.x-n1.x,n.y-n1.y))n=n1}else if(hypot(v.x-n.x,v.y-n.y)<80||hypot(v.x-g.x,v.y-g.y)<200)n=g;v.tg={x:n.x,y:n.y}}}
 const g=v.tg,da=angd(v.a,atan2(g.y-v.y,g.x-v.x)),gd=hypot(g.x-v.x,g.y-v.y);let thr=abs(da)>1.2?.35:1;if(v.tg.dir&&gd<200&&spd(P)<60)thr=(v.f||0)>85?-1:gd<58?-.5:.4;if((v.f||0)>200&&abs(da)>.5)thr=-.5;if(!L)thr*=.4;
 if(v.rev>0){v.rev-=dt;drive(v,-1,-sign(da)||1,0,dt)}else{drive(v,thr,clamp(da*2.6,-1,1),0,dt,.86+L*.035);if(abs(v.f)<18&&thr>0){v.stk+=dt;if(v.stk>1){v.rev=.9;v.stk=0;v.fail=(v.fail||0)+1}}else v.stk=max(0,v.stk-dt)}
 if(d>viewR+950||(v.fail>5&&d>viewR+60)||inWater(v.x,v.y))v.dead=1;
 hitWorld(v)}

/* ---------- busted and embarrassed ---------- */
function respawn(k){const p=W.poi(k);P.x=p.sx;P.y=p.sy;P.vx=P.vy=0;P.hp=100;P.inv=3;letGo();heat=0;crimes={};bust=0;unseen=0;for(const v of vehs)if(v.m==='cop')v.dead=1;peds=peds.filter(q=>q.st!=='cop');P.gh=0;P.h=0;CAM.x=P.x;CAM.y=P.y;if(!vehs.some(v=>v.mine&&hypot(v.x-P.x,v.y-P.y)<300)){bringRide(p)}}
function bill(title,text,rows,btn,k){mode='bill';stopKeys();$('billP').hidden=false;const b=$('bill');b.querySelector('h2').textContent=title;b.querySelector('p').textContent=text;let tot=0;const ul=b.querySelector('ul');ul.textContent='';const row=(a,c,cl)=>{const li=document.createElement('li');if(cl)li.className=cl;const x=document.createElement('span'),y=document.createElement('span');x.textContent=a;y.textContent=c;li.append(x,y);ul.append(li)};for(const [a,c] of rows){tot+=c;row(a,(c<0?'\u2212':'')+RUP(abs(c)))}tot=max(0,tot);const pay=min(tot,sv.cash);row('Total',RUP(tot),'tot');if(pay<tot)row('What you actually have',RUP(pay));$('pay').textContent=btn;$('pay').onclick=()=>{sv.cash-=pay;save();$('billP').hidden=true;respawn(k);mode='play';last=performance.now()};$('pay').focus()}
function dropV(){if(P.v){P.v.m='free';P.v.rider=null;P.v.vx=P.v.vy=0;P.v=null}if(M)failM('Mission over: you were busy.')}
function busted(){const r=Object.entries(crimes).map(([k,c])=>[k+(c.n>1?' \u00d7'+c.n:''),c.f*c.n]);if(!r.length)r.push(['Looking suspicious',50]);r.push(['Officer\u2019s cold tea',20],['Discount for saying namaste',-15]);sfx.whistle();dropV();bill('Chalan!','Caught by the police. The form had to be filled in three times.',r,'Pay up and look sorry','police')}
function embarrassed(){P.hp=0;sfx.fart();dropV();bill('Laaj maryo!','You have run out of dignity. The health post gave you a bandage and a long look.',[['One very small bandage',40],['Glucose water',25],['Pretending nobody saw',35]],'Walk out casually','health')}

/* ---------- missions ---------- */
let talkT=0,talkQ=[];const talk=(who,lines)=>{for(const l of lines)talkQ.push([who,l]);if(talkT<=0)nextTalk()};
function nextTalk(){const q=talkQ.shift();if(!q){$('talk').hidden=true;talkT=0;return}$('talk').hidden=false;portrait($('talk').querySelector('canvas'),q[0]);$('talk').querySelector('b').textContent=q[0];$('talk').querySelector('p').textContent=q[1];talkT=1.6+q[1].length*.052;sfx.blip()}
function farPlace(mn=600,mx=2000,av=[]){const A=CUR.places.filter(p=>!av.includes(p)),c=A.filter(p=>{const d=hypot(p.x-P.x,p.y-P.y);return d>mn&&d<mx});return pick(c.length?c:A)}
const findPlace=k=>typeof k==='string'&&k[0]==='@'?W.city(k.slice(1)).places.find(p=>p.poi==='bus'):typeof k==='string'?CUR.places.find(p=>p.type===k):typeof k==='object'?k:null;
function startM(def,duty){const nv=def.veh,sp=W.places.find(p=>p.mis===def);if(nv&&nv!=='foot'&&sp&&!(P.v&&okVeh(nv))&&!vehs.some(v=>v.m==='free'&&hypot(v.x-P.x,v.y-P.y)<420&&(nv==='any'||v.type===nv||nv==='two'&&VT[v.type].two)))parkAt(nv==='any'?'tempo':nv==='two'?'scooter':nv,sp,{keep:1});M={def,i:-1,duty,used:[],soft:100};if(def.job&&def.lines===0){}else if(!duty){talkQ=[];talkT=0;talk(def.who,def.say);toast(def.n,1);stepM()}else dutyFind()}
function stepM(){M.i++;const s=M.def.steps[M.i];M.s=s;M.tg=null;M.time=0;items=items.filter(i=>!i.mis);crit=crit.filter(c=>!c.pet);M.soft=s?.soft?(M.i&&M.def.steps[M.i-1].soft?M.soft:100):100;M.n=0;if(!s)return winM();
 if(s.go){M.tg=findPlace(s.go)||farPlace(650,1900,M.used);M.used.push(M.tg);if(s.time)M.time=route(P.x,P.y,M.tg).len/108*s.time+18*s.time}
 if(s.lead){const c=newCrit('cow',P.x+40,P.y+30,{pet:1,c:'#efe6d4',c2:'#c98a6a',st:'follow'});crit.push(c);M.cow=c;M.time=0}
 if(s.collect){M.time=s.time||0;const L=W.blocks.filter(b=>{const d=hypot(b.x+b.w/2-P.x,b.y+b.h/2-P.y);return d<1500&&b.cw===CUR});for(let i=0;i<s.collect;i++){if(s.kind==='crop'){const F=CUR.blocks.filter(b=>b.type==='field'),b=pick(F);let x,y,q=0;do{x=b.x+50+random()*(b.w-100);y=b.y+50+random()*(b.h-100)}while(q++<20&&near(x,y).some(o=>x>o.x-14&&x<o.x+o.w+14&&y>o.y-14&&y<o.y+o.h+14));items.push({...newCrit('crop',x,y),mis:1});continue}const r=railer(L[floor(i*L.length/s.collect)]||pick(W.blocks));items.push({...newCrit(s.kind,0,0),...r,k:s.kind,mis:1,run:['monkey','goat','duck'].includes(s.kind),item:s.kind==='monkey'})}}
 if(s.race){M.cps=[];let n=nearNode(P.x,P.y),pv=null,L=0;for(let i=0;i<s.race;i++)for(let q=0;q<2;q++){const o=n.adj.filter(a=>a!==pv&&!M.cps.includes(a));const nx=pick(o.length?o:n.adj);L+=hypot(nx.x-n.x,nx.y-n.y);pv=n;n=nx;if(q)M.cps.push(n)}M.time=s.time?L/118*s.time+14:0;M.tg=M.cps[0]}
 if(s.dodge)M.time=s.time||0;if(sv.easy)M.time*=1.8;gpsT=0}
function winM(){const d=M.def,pay=M.duty?M.fare:round((d.pay*(sv.done[d.id]?.5:1)*(.6+.4*M.soft/100))/10)*10;earn(pay,P.x,P.y-20);sfx.win();if(!M.duty){const f=!d.job&&!sv.done[d.id];if(d.job)jobDone(d);else sv.done[d.id]=1;sv.last=0;save();if(d.q){const p=W.places.find(p=>p.mis===d);if(p){p.mis=null;p.poi=null}if(f)gift(qDone())}if(d.end)talk(d.who,[d.end]);toast('Job done! +'+RUP(pay),1);if(f&&!d.q&&MIS[CUR.id].every(m=>sv.done[m.id]))toast(CUR.name+' complete. They named a pothole after you.')}M=null;gps=null}
function failM(w){if(!M)return;toast(w);sfx.fart();if(!M.duty&&!M.def.job){sv.last=M.def.id;toast('No problem. Press Q to try again.')}items=items.filter(i=>!i.mis);crit=crit.filter(c=>!c.pet);M=null;gps=null;talkQ=[]}
const okVeh=q=>!q||(q==='foot'?!P.v&&!cab:q==='two'?!!P.v&&!!VT[P.v.type].two:q==='any'?!!P.v||!!cab:P.v?.type===q||(q==='taxi'&&!!cab));
function jolt(n){if(M?.s?.soft){M.soft-=n*(M.def.job?.2:.6)*(sv.easy?.5:1);if(M.soft<=0)failM(M.duty?'Your passenger jumped out and walked.':M.s.soft+': gone. All of it.')}}
function updM(dt){const s=M.s;if(M.time>0){M.time-=dt;if(M.time<=0)return failM(pick(['Too late! Nepali time has limits too.','Time up. The customer has grown a beard.','Too slow. A snail filed a complaint.']))}
 if(s.melt){M.soft-=s.melt*dt;if(M.soft<=0)return failM('It is water now. Technically still delivered?')}
 if(s.go&&!s.lead&&M.tg&&hypot(P.x-M.tg.x,P.y-M.tg.y)<64&&(!P.v||spd(P)<90)&&okVeh(s.veh)&&!cab){sfx.coin();boom(P.x,P.y,14,['#ffb81f','#f2689a','#17a99f']);if(M.duty)dutyNext();else stepM();return}
 if(s.lead&&M.cow&&hypot(M.cow.x-M.tg.x,M.cow.y-M.tg.y)<95)return stepM();
 if(s.collect&&M.n>=s.collect)return stepM();if(s.act&&M.n>=s.num)return stepM();if(s.heat&&stars()>=s.heat)return stepM();if(s.lose&&!stars())return stepM();if(s.dodge&&M.n>=s.dodge)return stepM();
 if(s.race&&hypot(P.x-M.tg.x,P.y-M.tg.y)<85){sfx.coin();M.cps.shift();M.n++;gpsT=0;if(!M.cps.length)return stepM();M.tg=M.cps[0]}}
/* taxi duty */
function duty(){if(M?.duty){failM('Off duty. The meter sighs.');return}if(M||P.v?.type!=='taxi')return;startM({n:'Taxi duty',steps:[]},1)}
function dutyNext(){if(M.pick){M.fare=round((60+M.dist*.13)*(.6+.4*M.soft/100)/5)*5;const tip=M.soft>85?40:0;earn(M.fare+tip,P.x,P.y-24,tip?'with tip!':'');M.count=(M.count||0)+1;say(P.v,M.soft>60?'Keep the change. There is none.':'My soul left at the second turn.',3);dutyFind()}
 else{M.pick=1;const t=farPlace(700,2600);M.tg=t;M.dist=route(P.x,P.y,t).len;M.soft=100;M.time=(M.dist/112*1.35+16)*(sv.easy?1.8:1);M.s={go:1,veh:'taxi',soft:'Passenger mood',t:'Take the passenger to '+t.name};say(P.v,t.name+', please. Slowly fast.',3);gpsT=0}}
function dutyFind(){M.pick=0;M.time=0;M.tg=farPlace(260,1100);M.s={go:1,veh:'taxi',t:'Pick up a passenger at '+M.tg.name};gpsT=0}
