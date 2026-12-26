/* ---------- main update ---------- */
let locT=0;
function update(dt){
 T+=dt;locT-=dt;if(locT<=0){locT=.5;const o=CUR,h=onHw;local();if(CUR!==o||h!==onHw)arrived(o,h)}play3(dt);unwedge(dt);day+=dt*2.4;P.inv-=dt;P.slow-=dt;if(sv.easy&&P.hp<100)P.hp=min(100,P.hp+dt*1.5);comboT-=dt;if(comboT<=0)combo=0;if(talkT>0){talkT-=dt;if(talkT<=0)nextTalk()}
 rainT-=dt;if(rainT<0){if(rain>0){rain=0;rainT=100+random()*120}else{rain=.01;rainT=40+random()*25;toast('Monsoon! Roads are now a suggestion.')}}if(rain>0)rain=min(1,rain+dt*.25);
 if(blackout>0){blackout-=dt;if(blackout<=0)toast('Lights are back! Everybody cheer.')}else if(darkness()>.5&&random()<dt/50){blackout=16;toast('Load-shedding! Who has a candle?')}
 if(cab){P.x=cab.v.x;P.y=cab.v.y;P.vx=cab.v.vx;P.vy=cab.v.vy}else player(dt);if(mode!=='play')return;
 for(const v of vehs){if(v.m==='traffic')traffic(v,dt);else if(v.m==='cop')cop(v,dt);else if(v.m==='free'){if(abs(v.vx)+abs(v.vy)>2){drive(v,0,0,1,dt);hitWorld(v);if(inWater(v.x,v.y)){boom(v.x,v.y,20,'#bfe9f0');sfx.splash();v.dead=1}}}
  if(v.hp<35&&random()<dt*9)parts.push({k:'dot',x:v.x+cos(v.a)*12,y:v.y+sin(v.a)*12,vx:random()*20,vy:-20,t:.9,c:v.hp<15?'#333':'#999',r:4});
  const d=hypot(v.x-P.x,v.y-P.y);if((v.m==='traffic'&&!v.cab&&d>viewR+800)||(v.m==='free'&&!v.mine&&!v.keep&&d>viewR+900))v.dead=1}
 vehCollide(dt);if(mode!=='play')return;
 vehs=vehs.filter(v=>!v.dead&&!(v.loan&&v.m==='free'&&!M&&hypot(v.x-P.x,v.y-P.y)>700));let n=0;for(const v of vehs)if(v.m==='traffic')n++;if(n<dens()&&random()<.3)spawnTraffic();
 people(dt);if(mode!=='play')return;animals(dt);if(mode!=='play')return;collect(dt);
 /* wanted */
 const L=stars();if(heat>0){unseen+=dt;if(!L)heat=max(0,heat-dt*.8);else if(unseen>(sv.easy?4.5:7)){heat=L>1?LV[L-2]+1:0;unseen=1.5;if(!stars()){heat=0;crimes={};toast('You lost them. Whistle innocently.')}}}
 if(L){copT-=dt;const c=vehs.reduce((a,v)=>a+(v.m==='cop'),0);if(copT<=0&&c<[0,1,2,3,5,6][L]){spawnCop(L);copT=2.2}}
 let grab=0;if(L&&spd(P)<55&&!cab){for(const v of vehs)if(v.m==='cop'&&hypot(v.x-P.x,v.y-P.y)<80&&P.v)grab=1;for(const p of peds)if(p.st==='cop'&&hypot(p.x-P.x,p.y-P.y)<(P.v?50:24))grab=1.5}bust=clamp(bust+(grab?grab*dt*(sv.easy?.45:.8):-dt*.9),0,1);if(bust>=1){busted();return}
 if(M)updM(dt);
 if(way&&hypot(way.x-P.x,way.y-P.y)<90)way=null;gpsT-=dt;if(gpsT<=0){gpsT=.7;const t=M?.tg||way;gps=t?route(P.x,P.y,t):null;if(gps)gps.to=t}
 for(const p of parts){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='dot'){p.vx*=.95;p.vy*=.95;p.vh-=260*dt;p.h=max(1,p.h+p.vh*dt)}else if(p.k==='heart')p.h+=dt*26}parts=parts.filter(p=>p.t>0);if(parts.length>260)parts.splice(0,60);
 for(const b of bub)b.t-=dt;bub=bub.filter(b=>b.t>0);
 for(const s of CUR.smoke)if(random()<dt*4)parts.push({k:'smoke',x:s.x,y:s.y,vx:14,vy:-18,t:3.4});
}
let pot=0;
function player(dt){
 const K=k=>keys[k]?1:0;let ix=K('d')+K('arrowright')-K('a')-K('arrowleft'),iy=K('s')+K('arrowdown')-K('w')-K('arrowup');ix=clamp(ix,-1,1);iy=clamp(iy,-1,1);const v=P.v;
 if(TK||CR){P.vx=P.vy=0;return}
 if(v){let thr=-iy,st=ix;if(joy.on&&hypot(joy.x,joy.y)>.2){st=clamp(joy.x*1.25,-1,1);thr=abs(joy.y)<.18?.25:-joy.y}
  if(abs(st)<.18){if(joy.on)st=0;assist(v,dt)}drive(v,thr,st,K(' '),dt,v.type==='rick'?1:1+sv.tune*.08);if(K(' ')&&abs(v.l)>70&&random()<dt*6)sfx.squeal();const h=hitWorld(v);if(h>95){sfx.bump(h);stop4(h/28);wreck(v,h*.06);jolt(h*.09);boom(v.x+cos(v.a)*15,v.y+sin(v.a)*15,8,['#ffd35c','#fff']);if(VT[v.type].two&&h>250&&P.v){hurt(h*.06);if(mode==='play'&&P.v){leave(1);P.slow=1;toast('Physics: 1. You: 0.')}}else hurt(h*.02);if(mode!=='play')return}
  pot-=dt;if(pot<=0&&(v.f||0)>90)for(const q of CUR.holes)if(hypot(q.x-v.x,q.y-v.y)<q.r+4){pot=.6;v.vx*=.8;v.vy*=.8;v.a+=random()*.24-.12;v.vh=70;stop4(6);sfx.bump(90);wreck(v,2);jolt(4);boom(q.x,q.y,7,'#8f7a5c',70);break}
  if(P.v){P.x=v.x;P.y=v.y;P.vx=v.vx;P.vy=v.vy;P.a=v.a;P.gh=v.gh||0}
  if(v.edge){v.edge=0;if(!(P.et>T)){P.et=T+8;toast('The country ends here. So does your visa.')}}
 }else{if(joy.on){ix=joy.x;iy=joy.y}const l=hypot(ix,iy);let s=P.slow>0?0:(K('shift')||l>.96&&joy.on?172:104)*(M?.s?.load?.72:1);if(l>.15){P.dance=0;const a=atan2(iy,ix)+CAM.yaw+Math.PI/2;P.a+=angd(P.a,a)*min(1,dt*14);P.vx=lerp(P.vx,cos(a)*s,min(1,dt*12));P.vy=lerp(P.vy,sin(a)*s,min(1,dt*12))}else{P.vx*=Math.exp(-11*dt);P.vy*=Math.exp(-11*dt)}
  const ox=P.x,oy=P.y;P.x+=P.vx*dt;P.y+=P.vy*dt;const g1=hgt(P.x,P.y);if(g1-P.gh>hypot(P.x-ox,P.y-oy)*1.5+.6){P.x=ox;P.y=oy}else P.gh=g1;P.ph+=spd(P)*dt*.11;shove(P,P.x,P.y,8);if(P.vh||P.h>0){P.vh-=330*dt;P.h=max(0,P.h+P.vh*dt);if(P.h<=0)P.vh=0}}
 if(inWater(P.x,P.y)){boom(P.x,P.y,34,['#bfe9f0','#fff','#6fc3d3'],170);sfx.splash();toast(P.v?'The water has accepted your vehicle.':'You cannot swim. Nobody told you either.');if(P.v){P.v.dead=1;P.v=null}const lost=min(40,sv.cash);if(lost)earn(-lost,P.x,P.y,'soggy');const p=CUR.places.reduce((a,b)=>hypot(a.x-P.x,a.y-P.y)<hypot(b.x-P.x,b.y-P.y)?a:b);P.x=p.sx;P.y=p.sy;P.vx=P.vy=0;hurt(12);jolt(100)}}
function vehCollide(dt){const L=vehs.filter(v=>v.m==='player'||v.m==='cop'||(v.m==='free'&&spd(v)>20));
 for(const a of L)for(const b of vehs){if(a===b||b.dead||a.dead||abs(a.x-b.x)>110||abs(a.y-b.y)>110||(b.m==='player')||(a.m==='cop'&&b.m==='cop'&&a.s<b.s))continue;
  let P0=null;for(const p of circles(a))for(const q of circles(b)){const dx=p[0]-q[0],dy=p[1]-q[1],d=hypot(dx,dy)||1,o=p[2]+q[2]-d;if(o>0&&(!P0||o>P0[2]))P0=[dx/d,dy/d,o]}
  if(!P0)continue;const [nx,ny,o]=P0,ma=VT[a.type].heavy?.25:.5,rv=-((a.vx-b.vx)*nx+(a.vy-b.vy)*ny);a.x+=nx*o*ma;a.y+=ny*o*ma;const kb=1-ma;
  if(b.m==='traffic'){b.kx-=nx*(o*kb+max(0,rv)*.05);b.ky-=ny*(o*kb+max(0,rv)*.05);b.kx=clamp(b.kx,-46,46);b.ky=clamp(b.ky,-46,46);b.sp*=.8;b.spin=(b.spin||0)+clamp(rv,0,200)*.006*(random()<.5?-1:1)}else{b.x-=nx*o*kb;b.y-=ny*o*kb;if(rv>0){b.vx-=nx*rv*.55;b.vy-=ny*rv*.55}if(b.m==='free')hitWorld(b)}
  a.vx0=a.vx;a.vy0=a.vy;if(rv>0){a.vx+=nx*rv*.75;a.vy+=ny*rv*.75}
  if(rv>75){const me=a.m==='player';sfx.bump(rv*vol(a));wreck(b,rv*.05);if(me){stop4(rv/34);wreck(a,rv*.045);jolt(rv*.1);hurt(rv*(VT[a.type].two?.04:.015));boom((a.x+b.x)/2,(a.y+b.y)/2,8,['#ffd35c','#fff','#ff8a3a']);if(mode!=='play')return;b.near=0;const mine=-(a.vx0*nx+a.vy0*ny)>60;if(!mine);else if(b.m==='cop')crime(14,'Bumping a police vehicle',150);else if(b.m==='traffic'&&!(b.ct>T)){b.ct=T+2;crime(5,'Parking inside another vehicle',50);say(b,pick(SAY.jam))}}else if(b===P.v)jolt(rv*.08)}}
 /* cops ram player */
 if(P.v)for(const b of vehs)if(b.m==='traffic'&&spd(P)>190){const d=hypot(b.x-P.x,b.y-P.y);if(d<52)b.near=1;else if(b.near&&d>75){b.near=0;combo++;comboT=4;did('close');earn(5*min(combo,6),P.x,P.y-20,combo>1?'close! x'+combo:'close!')}}}
function people(dt){
 for(const p of peds){const d=hypot(p.x-P.x,p.y-P.y);p.t-=dt;
  if(p.st==='cop'){const v=p.cv;if(!stars()||(P.v&&d>170)||d>430||v.dead||cab){const q=hypot(v.x-p.x,v.y-p.y);if(q<26||v.dead||d>700){p.dead=1;continue}goto(p,v.x,v.y,120,dt)}else{if(p.lt===undefined)p.lt=0;if(d<18)goto(p,P.x,P.y,30,dt);else goto(p,P.x,P.y,p.sp,dt);if(random()<dt*.2)say(p,pick(SAY.cop));if(los(p.x,p.y,P.x,P.y)){unseen=0;lastSeen={x:P.x,y:P.y}}}shove(p,p.x,p.y,8);if(P.v&&P.v.f>90&&d<22&&!(p.ht>T)){p.ht=T+2;p.vx=P.vx;p.vy=P.vy;crime(20,'Startling an officer',200)}continue}
  if(p.st==='talk'){p.a+=angd(p.a,atan2(P.y-p.y,P.x-p.x))*min(1,dt*8);if(!TK||TK.p!==p)p.st='walk'}else if(p.st==='dance'){if(p.t<=0)p.st='walk'}
  else if(p.st==='down'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.93;p.vy*=.93;shove(p,p.x,p.y,7);if(p.t<=0){p.st='walk';p.sp*=1.3}}
  else if(p.st==='dodge'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.ph+=dt*16;shove(p,p.x,p.y,7);if(p.t<=0)p.st='walk'}
  else if(p.st==='idle'){if(p.t<=0)p.st='walk'}
  else{const c=corners(p.b)[p.ci],q=hypot(c[0]-p.x,c[1]-p.y);if(q<9)nextCorner(p);else{const s=p.sp*(heat>LV[2]&&d<200?2:1);goto(p,c[0],c[1],p.cross?s*1.4:s,dt);const ox=p.x,oy=p.y;shove(p,p.x,p.y,7);if(hypot(ox-p.x,oy-p.y)>1){p.stk=(p.stk||0)+1;if(p.stk>40){p.stk=0;p.ci=(p.ci+1)%4}}}if(random()<dt*.03){p.st='idle';p.t=2+random()*4;if(d<350)say(p,pick(SAY.idle),3)}}
  /* player vehicle near */
  if(P.v&&p.st!=='down'&&d<130){const s=spd(P);if(s>95){const dx=p.x-P.x,dy=p.y-P.y,ux=P.vx/s,uy=P.vy/s,al=dx*ux+dy*uy,la=-dx*uy+dy*ux,t=VT[P.v.type];
    if(abs(al)<t.L/2+7&&abs(la)<t.W/2+7){p.st='down';p.t=2.6;p.vx=ux*s*.7+(la>0?-uy:uy)*60;p.vy=uy*s*.7+(la>0?ux:-ux)*60;say(p,pick(SAY.hit),2.8);boom(p.x,p.y,10,['#fff2d3','#ffd35c','#f2689a']);sfx.bump(110);stop4(4);P.v.vx*=.8;P.v.vy*=.8;jolt(9);crime(10,'Startling a pedestrian',80)}
    else if(al>0&&al<40+s*.34&&abs(la)<t.W/2+13&&p.st!=='dodge'&&random()<.55){const k=la>0?1:-1;p.st='dodge';p.t=.42;p.vx=-uy*k*165;p.vy=ux*k*165;p.a=atan2(p.vy,p.vx);if(random()<.5)say(p,pick(SAY.dodge),2)}}}
  if(d>viewR+500)p.dead=1}
 peds=peds.filter(p=>!p.dead);if(peds.length<58)spawnPed()}
function goto(p,x,y,s,dt){const a=atan2(y-p.y,x-p.x);p.a+=angd(p.a,a)*min(1,dt*9);p.x+=cos(a)*s*dt;p.y+=sin(a)*s*dt;p.ph+=s*dt*.13;p.mv=s>0}
function animals(dt){
 for(const c of crit){const d=hypot(c.x-P.x,c.y-P.y);if(d>1700&&!c.pet)continue;if(c.eat>T)continue;if(c.fol>T&&c.k==='dog'){if(d>34)goto(c,P.x,P.y,min(230,60+d),dt);shove(c,c.x,c.y,6);continue}c.t-=dt;c.mv=0;const pv=P.v,s=spd(P);
  if(c.k==='cow'){
   if(c.pet){if(d>420&&random()<dt)say(c,'Moo? (lonely)');if(c.t<=0){c.t=5+random()*6;c.nib=random()<.35?1.6:0;if(c.nib)say(c,'*munch*')}c.nib-=dt;if(d>42&&d<330&&!(c.nib>0)){goto(c,P.x,P.y,pv&&s>120?0:88,dt);shove(c,c.x,c.y,13)}}
   else if(c.t<=0){c.t=4+random()*10;c.st=random()<.45?'walk':'idle';const a=random()*TAU,r=random()*70;c.tx=c.hx+cos(a)*r;c.ty=c.hy+sin(a)*r;if(random()<.2&&d<420){say(c,pick(SAY.cow));sfx.moo(.4)}}
   else if(c.st==='walk'){if(hypot(c.tx-c.x,c.ty-c.y)<6)c.st='idle';else{goto(c,c.tx,c.ty,c.hurry>T?70:20,dt);shove(c,c.x,c.y,13)}}
   for(const v of vehs){if((v.m!=='player'&&v.m!=='cop'&&v.m!=='free')||abs(v.x-c.x)>90||abs(v.y-c.y)>90)continue;for(const q of circles(v))for(const k of[-9,10]){const cx=c.x+cos(c.a)*k,cy=c.y+sin(c.a)*k,dx=q[0]-cx,dy=q[1]-cy,e=hypot(dx,dy)||1,o=q[2]+11-e;if(o>0){const nx=dx/e,ny=dy/e,rv=-(v.vx*nx+v.vy*ny);v.x+=nx*o;v.y+=ny*o;if(rv>0){v.vx+=nx*rv*1.5;v.vy+=ny*rv*1.5}if(v===pv&&rv>70&&!(c.ct>T)){c.ct=T+2;c.nm=0;sfx.moo();sfx.bump(rv);stop4(8);say(c,'MOO!',2.5);wreck(v,rv*.06);jolt(rv*.1);crime(30,'Disrespecting a '+(c.skin||'cow'),300);toast(c.skin==='rhino'?'You hit a rhino. The rhino barely noticed.':'You hit a '+(c.skin||'cow')+'! The whole street gasped.');combo=0;if(P.v)hurt(rv*.05);if(mode!=='play')return}}}}
   if(P.v){if(d<58&&s>140)c.nm=1;else if(c.nm&&d>80){c.nm=0;if(!(c.ct>T)&&s>90){combo++;comboT=5;if(M?.s?.dodge)M.n++;sfx.coin();earn(15*min(combo,8),P.x,P.y-20,(c.skin||'cow')+' dodge'+(combo>1?' x'+combo:''))}}}
   else if(!pv&&d<24){const a=atan2(P.y-c.y,P.x-c.x);P.x=c.x+cos(a)*24;P.y=c.y+sin(a)*24}}
  else if(c.k==='dog'){if(pv&&VT[pv.type].two&&s>70&&d<170&&c.st!=='tired'){if(c.st!=='chase'){c.st='chase';c.t=5;say(c,'WOOF!')}}
   if(c.st==='chase'){if(d>26)goto(c,P.x,P.y,205,dt);shove(c,c.x,c.y,6);if(c.t<=0||d>330){c.st='tired';c.t=7}}
   else if(c.t<=0){c.t=5+random()*8;c.st=random()<.4?'walk':'idle';c.tx=c.x+random()*90-45;c.ty=c.y+random()*90-45}else if(c.st==='walk'){if(hypot(c.tx-c.x,c.ty-c.y)<5)c.st='idle';else goto(c,c.tx,c.ty,34,dt);shove(c,c.x,c.y,6)}}
  else if(c.k==='monkey'){if(c.loot){rail(c,d<170?128:60,dt);if(d<20){earn(c.loot,P.x,P.y-20,'back!');c.loot=0;c.item=0;c.t=25;sfx.coin()}else if(d>900){c.loot=0;c.item=0}}
   else if(mode==='play'&&!TK&&!pv&&!cab&&d<105&&c.t<=0&&sv.cash>20){goto(c,P.x,P.y,168,dt);if(d<17){c.loot=min(50,floor(sv.cash));earn(-c.loot,P.x,P.y-20,'monkey!');toast('A monkey took your money. Chase it!');c.item=1;c.t=20}}else rail(c,42,dt)}}}
function rail(c,s,dt){const q=corners(c.b)[c.ci];if(hypot(q[0]-c.x,q[1]-c.y)<9){if(c.thief){c.ci=(c.ci+c.dir+4)%4}else nextCorner(c)}else goto(c,q[0],q[1],s,dt)}
const GOT={monkey:['Sunglasses recovered!','It bit the lens. Still fine.'],pants:['Trousers secured!','Still warm. Do not ask.'],duck:['Quack counted!','One more civil servant.'],goat:['Order in the house!','The honourable goat agrees.'],slipper:['One slipper. Left foot.','Smells peaceful.'],apple:['Apple! Barely bruised.','Got it before the wind did.'],crop:['Harvested!','Fresh from the mud.'],kite:['Kite saved! Slightly chewed.','It still wants to fly.'],book:['Knowledge recovered.','One page is a noodle menu.'],letter:['Got it! Private. You read it anyway.','Paper caught mid-escape.'],umbrella:['Umbrella secured. Rain begins to worry.','It opened. Bad luck for somebody else.'],flower:['Smells like a wedding.','Picked with respect.'],cup:['One cup. Still warm?','Not chipped. A miracle.'],hat:['Hat! You look good in it.','A hat without a head is a sad thing.'],coin:['Shiny!','Round and very pleased about it.'],trash:['Street 1% cleaner.','That was someone\u2019s homework.']};
function collect(dt){for(const i of items){const d=hypot(i.x-P.x,i.y-P.y);if(i.run){const f=d<150;rail(i,f?{monkey:134,goat:118,duck:88}[i.k]:30,dt);if(f&&random()<dt*.4)say(i,{monkey:'Ook!',goat:'Mehhh!',duck:'Quack!'}[i.k],1.2)}if(d<(P.v?36:27)&&!cab){i.dead=1;if(M)M.n++;sfx.coin();toast(pick(GOT[i.k]));boom(i.x,i.y,12,['#ffb81f','#fff'])}}items=items.filter(i=>!i.dead);
 for(const p of props)if(p.ok&&P.v&&abs(p.x-P.x)<50&&abs(p.y-P.y)<50&&spd(P)>50)for(const q of circles(P.v))if(p.ok&&hypot(q[0]-p.x,q[1]-p.y)<q[2]+13){p.ok=0;boom(p.x,p.y,24,[p.v,p.v,p.c,'#8a6a45'],190);sfx.bump(150);stop4(3);P.v.vx*=.82;P.v.vy*=.82;jolt(5);crime(7,'Making salad out of a shop',70);if(random()<.5)toast(pick(['Fresh tomatoes! Everywhere!','You break it, you chutney it.','That was a cabbage with a family.']))}
 if(!P.v)for(const p of props)if(p.ok&&hypot(p.x-P.x,p.y-P.y)<20){const a=atan2(P.y-p.y,P.x-p.x);P.x=p.x+cos(a)*20;P.y=p.y+sin(a)*20}}


/* extra bits that run every tick */
function play3(dt){const v=P.v;if(v&&(v.vh||v.h>0)){v.vh=(v.vh||0)-420*dt;v.h=max(0,(v.h||0)+v.vh*dt);if(v.h<=0)v.vh=0}
 for(const b of balls){if(abs(b.x-P.x)>1600||abs(b.y-P.y)>1600)continue;const hit=(x,y,r,vx,vy,k)=>{const dx=b.x-x,dy=b.y-y,d=hypot(dx,dy)||1;if(d<r+7&&b.h<30){const s=hypot(vx,vy);b.x=x+dx/d*(r+7);b.y=y+dy/d*(r+7);if(s>20){b.vx=vx*k+dx/d*70;b.vy=vy*k+dy/d*70;b.vh=30+s*.45;if(s>90&&k>1.2)sfx.kick()}}};if(!v&&!cab){const s0=b.vx+b.vy;hit(P.x,P.y,9,P.vx,P.vy,1.9);if(b.vx+b.vy!==s0&&spd(P)>30&&!(b.kt>T)){b.kt=T+1;did('kick')}}for(const q of peds)if(abs(q.x-b.x)<30&&abs(q.y-b.y)<30)hit(q.x,q.y,8,cos(q.a)*60,sin(q.a)*60,2);if(v&&abs(v.x-b.x)<80&&abs(v.y-b.y)<80)for(const c of circles(v))hit(c[0],c[1],c[2],v.vx,v.vy,1.25);
  if(b.vx||b.vy||b.h>0){b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=hypot(b.vx,b.vy)*dt*.08;const f=Math.exp(-(b.h>1?.2:1.1)*dt);b.vx*=f;b.vy*=f;b.vh-=330*dt;b.h+=b.vh*dt;if(b.h<=0){b.h=0;b.vh=b.vh<-50?-b.vh*.55:0}shove(b,b.x,b.y,7);if(inWater(b.x,b.y)){const p=CUR.balls[0]||b;b.x=p.x;b.y=p.y;b.vx=b.vy=0}if(abs(b.vx)+abs(b.vy)<3)b.vx=b.vy=0}}
 if(P.dance>T&&!v){if(floor(T*2)!==floor((T-dt)*2))for(const p of peds)if(p.st!=='down'&&p.st!=='cop'&&hypot(p.x-P.x,p.y-P.y)<260&&random()<.34){p.st='dance';p.t=5}
  const n=peds.filter(p=>p.st==='dance').length;if(n>=4&&!(P.tip>T)){P.tip=T+25;earn(n*6,P.x,P.y-20,'tips!');P.hp=min(100,P.hp+15);toast(n+' people joined your dance. Nobody asked why.')}}
 if(TK&&(!peds.includes(TK.p)||TK.p.st!=='talk'))endTalk();
 if(CR)cricket(dt);for(const w of CUR.bells)if(w.sp!==undefined&&w.v){w.sp+=w.v*dt;w.v*=Math.exp(-.7*dt);if(w.v<.05)w.v=0}
 for(const k in sv.biz)sv.biz[k]=min(BIZ[k][2]*30,sv.biz[k]+BIZ[k][2]*dt/60)}
function arrived(o,h){if(onHw){if(!h&&mode==='play'){const L=LE.find(e=>e.hw)?.hw;if(L)toast(L.name+'. Mind the cows.')}return}if(mode!=='play')return;const f=!sv.seen[CUR.id];if(!M){const n=QST[CUR.id].filter(q=>!sv.done[q.id]).length;if(n)toast(n+' side quests here. Press Q for the list.')}sv.seen[CUR.id]=1;sv.city=CUR.id;save();toast(CUR.name,1);if(f&&Object.keys(sv.seen).length>1){earn(100,P.x,P.y-20,'new place!');toast('First visit to '+CUR.name+'. '+CUR.C.blurb)}}

/* long vehicles can wedge between poles: after a few seconds of trying, locals push you back on the road */
const WG={t:0,x:0,y:0};
function unwedge(dt){const v=P.v;if(!v||cab||hypot(P.x-WG.x,P.y-WG.y)>70){WG.t=0;WG.x=P.x;WG.y=P.y;return}
 if(!(keys.w||keys.s||keys.arrowup||keys.arrowdown||joy.on))return;WG.t+=dt;if(WG.t<3)return;WG.t=0;
 /* locked together with stopped traffic: the other driver gives up and leaves */
 const jam=vehs.filter(o=>o!==v&&o.m==='traffic'&&hypot(o.x-v.x,o.y-v.y)<95);if(jam.length){for(const o of jam){o.dead=1;boom(o.x,o.y,14,'#fff',90)}toast('The other driver remembered an appointment.');return}
 const R=VT[v.type].L*.6+14;if(!near(v.x,v.y).some(b=>v.x>b.x-R&&v.x<b.x+b.w+R&&v.y>b.y-R&&v.y<b.y+b.h+R))return;
 let best=null,bd=320;for(const e of LE){const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,l=dx*dx+dy*dy,t=clamp(((v.x-e.a.x)*dx+(v.y-e.a.y)*dy)/l,0,1),x=e.a.x+dx*t,y=e.a.y+dy*t,d=hypot(x-v.x,y-v.y);if(d<bd){bd=d;best=[x,y,atan2(dy,dx)]}}
 if(!best)return;const k=cos(v.a-best[2])<0?Math.PI:0;v.x=P.x=best[0];v.y=P.y=best[1];v.a=P.a=best[2]+k;v.vx=v.vy=0;v.f=0;toast('Four locals and a goat pushed you back onto the road.')}
