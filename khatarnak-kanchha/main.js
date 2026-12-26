{
const cv=document.getElementById('game'),X=cv.getContext('2d'),VH=208,TOP=16; // 320 x 240, drawn three times larger
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const I={},touch={},keys={},tap={}; // tap: pressed since the last frame, so quick taps are never lost
const MAP={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'jump',KeyZ:'jump',KeyX:'axe',KeyF:'axe',KeyJ:'axe',KeyC:'motor',ShiftLeft:'motor',ShiftRight:'motor',KeyK:'motor'};
let mode='title',G=null,sel=0,best=0,bg,tiles,cam=0,parts=[],clock=0,modeT=0,msg='',msgT=0,shake=0,titleBg={},last=0,acc=0,paused=false,entry={score:0,lives:5,nextLife:20000};
try{sel=Math.max(0,Math.min(7,+localStorage.kanchhaSel||0));best=+localStorage.kanchhaBest||0}catch(e){}
const keep=()=>{try{localStorage.kanchhaSel=sel;localStorage.kanchhaBest=best}catch(e){}};
const crumbleImg=crumbleTile(), bgs={}, bgFor=i=>bgs[i]||(bgs[i]=paintPeak(PEAKS[i],i+1));
const say=(s,t=210)=>{msg=s;msgT=t};
const $=id=>document.getElementById(id);

function begin(i,k){G=newLevel(i,k);entry={score:G.score,lives:G.lives,nextLife:G.nextLife};bg=bgFor(i);tiles=paintTiles(G,PEAKS[i]);cam=G.p.y-130;parts=[];mode='play';modeT=0;paused=false;songOn=true;say(PEAKS[i].names?PEAKS[i].names[0]:PEAKS[i].tip,300);pads()}
function pads(){$('axe').hidden=!(G&&G.axe&&mode==='play');$('motor').hidden=!(G&&(G.fuel>0||G.fly)&&mode==='play')}
function press(code){ // menu keys
  if(mode==='title'){
    if(code==='l'||code==='r'){sel=(sel+(code==='r'?1:7))%8;SND.pick()}
    if(code==='go'){SND.go();begin(sel);keep();window.ARCADE?.play()}
  } else if(mode==='over'&&code==='go'&&modeT>40){G.over=0;G.lives=5;G.score=0;G.nextLife=20000;spawn(G);mode='play';songOn=true;pads()} // carry on from the last camp
  else if(mode==='win'&&code==='go'&&modeT>120){mode='title';songOn=false;window.ARCADE?.home(true)}
}
addEventListener('keydown',e=>{ if(e.metaKey||e.ctrlKey||e.altKey)return; wake();const a=MAP[e.code];
  if(a||e.code==='Enter')e.preventDefault(); if(e.repeat)return;
  if(e.code==='KeyM')return toggleMute();
  if(mode==='play'&&(e.code==='KeyP'||e.code==='Escape'))return setPause(!paused);
  if(paused){if(e.code==='KeyR'){window.ARCADE?.score(G.score);window.ARCADE?.home(true);mode='title';sel=G.i;paused=false;songOn=false;pads()}else if(e.code==='Enter'||e.code==='Space')setPause(false);return}
  if(a)keys[a]=tap[a]=1; if(e.code==='Enter'||e.code==='Space')press('go');else if(a)press(a)});
addEventListener('keyup',e=>{const a=MAP[e.code];if(a)keys[a]=0});
const drop=()=>{for(const k in keys)keys[k]=0;for(const k in touch)touch[k]=0;for(const k in tap)tap[k]=0};
addEventListener('blur',()=>{drop();if(mode==='play')setPause(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')setPause(true)});
function setPause(v){window.ARCADE?.home(v);paused=v;songOn=!v;$('pause').textContent=v?'Resume':'Pause';if(v)drop()}
function toggleMute(){mute=!mute;try{localStorage.kanchhaMute=mute?'1':'0'}catch(e){}$('mute').textContent=mute?'Sound on':'Sound off'}
$('mute').textContent=mute?'Sound on':'Sound off';
$('mute').onclick=e=>{wake();toggleMute();e.currentTarget.blur()};
$('pause').onclick=e=>{if(mode==='play')setPause(!paused);e.currentTarget.blur()};
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;
  b.addEventListener('pointerdown',e=>{e.preventDefault();wake();b.setPointerCapture(e.pointerId);touch[k]=tap[k]=1;b.classList.add('on');if(paused)return setPause(false);press(k==='jump'?'go':k)});
  for(const n of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>{touch[k]=0;b.classList.remove('on')});
  b.addEventListener('contextmenu',e=>e.preventDefault())});
cv.addEventListener('pointerdown',e=>{wake();if(paused)return setPause(false);if(mode==='title'){const u=(e.offsetX/cv.clientWidth);press(u<.2?'l':u>.8?'r':'go')}else press('go')});

// ---- words ----
const PIX='"Silkscreen","Courier New",monospace', DEV='"Yatra One","Kohinoor Devanagari",serif';
function text(s,x,y,o={}){const {size=8,c='#fff',al='left',font=PIX,out='#1d1426',w=2}=o;X.font=`${size}px ${font}`;X.textAlign=al;X.textBaseline='alphabetic';X.lineJoin='round';if(out){X.strokeStyle=out;X.lineWidth=w;X.strokeText(s,x,y)}X.fillStyle=c;X.fillText(s,x,y)}
const box=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x,y,w,h)}, img=(c,x,y)=>X.drawImage(c,Math.round(x),Math.round(y));
const num=n=>String(n).replace(/\B(?=(\d{3})+$)/g,',');

function puff(x,y,c,n,v=1.4,g=.08){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*2*v,vy:(Math.random()-.8)*v,c,t:20+Math.random()*24,g,s:1+Math.random()*2|0})}
const WHY={spikes:'Ice spikes',icicle:'Mind the icicles',yak:'Never argue with a yak',yeti:'The yeti says hello',crow:'Pecked off the mountain',ball:'Flattened by a snowball',snow:'Yeti has good aim',avalanche:'Shelter under a ledge next time',air:'Out of oxygen'};
function events(){for(const [k,a,b,c] of G.ev){
  if(k==='get'){GET[a]();puff(b+8,c+8,'#ffe48f',8);const S={momo:'100',jewel:'500',flag:'1000'}[a];if(S)parts.push({x:b+8,y:c,vx:0,vy:-.5,t:45,g:0,txt:S});
    if(a==='flag')say('You have the flag. Climb to the chorten!',260);if(a==='axe')say('Ice axe! X to throw');if(a==='motor')say('Paramotor! C to fly, arrows to steer',260);if(a==='o2')say('Fresh oxygen',90);pads()}
  else SND[k]&&SND[k]();
  if(k==='die'){puff(G.p.x+5,G.p.y+7,'#e02b3c',14,2.2);say(WHY[a]||'Ouch',110);if(!calm)shake=10}
  if(k==='ouch'){puff(G.p.x+5,G.p.y+7,'#e02b3c',8,1.6);say(WHY[a]||'Ouch',100);SND.hurt();if(!calm)shake=5}
  if(k==='smash')puff(a+3,b+3,'#dff8ff',9);if(k==='tick')puff(a+4,b+4,'#fff',4);if(k==='kill')puff(a,b,c==='yeti'?'#fff':'#ffc93c',16,2);if(k==='hurt')puff(a+7,b+8,'#fff',6);
  if(k==='crack')puff(a+8,b+4,'#fff',3,.8);if(k==='fall')puff(a+8,b+6,'#dff0ff',9);if(k==='land')puff(G.p.x+5,G.p.y+14,'#fff',3,.7);
  if(k==='camp'){puff(a+8,b+4,'#ffc93c',8);say('Camp reached',100)} if(k==='needflag')say('The chorten waits for a flag. Go back and find it');
  if(k==='rumble')say('Avalanche! Get under a ledge',260);if(k==='wind')say(G.wdir>0?'Wind from the left. Hold down to brace':'Wind from the right. Hold down to brace',150);
  if(k==='sec'&&PEAKS[G.i].names)say(PEAKS[G.i].names[a],150);if(k==='off')pads();if(k==='life')say('Extra life!',120)}
  G.ev=[]}

function tick(){clock++;modeT++;
  if(mode==='play'){for(const k of ['l','r','u','d','jump','axe','motor']){I[k]=keys[k]||touch[k]||tap[k]?1:0;tap[k]=0}
    const p=G.p;step(G,I);events();
    if(G.p.dead<1||G.p!==p){const want=G.p.y-118;cam+=(want-cam)*(G.p!==p?1:.12)} cam=Math.max(-24,Math.min(cam,G.H*16-VH));
    if(G.fly&&clock%2)parts.push({x:G.p.x+5-G.p.face*9,y:G.p.y+8,vx:-G.p.face*1.5,vy:(Math.random()-.5),c:'#dfe6ee',t:14,g:0,s:2});
    if(msgT>0)msgT--;if(shake>0)shake--;
    best=Math.max(best,G.score);
    if(G.over){window.ARCADE?.score(G.score);mode='over';modeT=0;songOn=false;SND.over();keep();pads()}
    if(G.won>110){window.ARCADE?.score(G.score);sel=Math.min(7,G.i+1);keep();mode=G.i===7?'win':'trail';modeT=0;pads()}
  } else if(mode==='trail'&&modeT>300)begin(G.i+1,G);
  for(const q of parts){q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;q.t--}parts=parts.filter(q=>q.t>0)}

function heroImg(p){const L=p.face<0;if(p.climb)return (p.walk>>3)%2?S_.climb:S_.climbL;if(p.duck)return L?S_.duckL:S_.duck;const f=G.fly?2:!p.ground?3:Math.abs(p.vx)>.25&&(p.walk>0)?[1,0,2,0][(p.walk>>2)%4]:0;return (L?S_.heroL:S_.hero)[f]}
function world(){const L=PEAKS[G.i],p=G.p,prog=1-Math.max(0,Math.min(1,cam/(G.H*16-VH)));
  X.save();X.beginPath();X.rect(0,TOP,320,VH);X.clip();X.translate(0,TOP);
  X.drawImage(bg,0,-Math.round((BGH-VH)*(1-prog)*.55+4));
  if(shake)X.translate((Math.random()-.5)*4,(Math.random()-.5)*4);
  const rum=L.av&&!G.av&&G.avT>1300; if(rum&&!calm)X.translate(Math.sin(clock*1.7)*1.1,0);
  X.save();X.translate(0,-Math.round(cam));
  const vis=y=>y>cam-40&&y<cam+VH+40;
  chorten(X,G.exit.x-8,G.exit.y-18,clock);bunting(X,G.exit.x+8,G.exit.y-16,G.exit.x-44,G.exit.y+6,7,clock,9);bunting(X,G.exit.x+8,G.exit.y-16,G.exit.x+58,G.exit.y+6,7,clock,9);
  for(const e of G.ents)if(e.k==='cave'){box('#1d1426',e.x,e.y-4,16,20);box('#fff',e.x-1,e.y-6,18,4);box('#3a3050',e.x+3,e.y+2,10,13);if(e.t%300>10&&e.t%300<40)img(S_.ball,e.x+2,e.y+3)}
  X.drawImage(tiles,0,0);
  for(let r=Math.max(0,cam/16|0);r<Math.min(G.H,(cam+VH)/16+1);r++)for(let c=0;c<20;c++)if(G.rows[r][c]==='~'){const k=G.crumb[r*20+c]||0;if(k<=75)img(crumbleImg,c*16+(k?Math.sin(clock*2+c)*1.2:0),r*16);else if(k<101){X.globalAlpha=1-(k-75)/26;img(crumbleImg,c*16,r*16+(k-75)*(k-75)*.09);X.globalAlpha=1}}
  for(const it of G.items){if(!vis(it.y))continue;
    if(it.k==='camp'){const on=it.off;box('#1d1426',it.x+7,it.y-8,3,24);box(on?'#ffc93c':'#8d93a8',it.x+8,it.y-7,1,23);bunting(X,it.x+8,it.y-7,it.x-10,it.y+12,2,on?clock:0,3);bunting(X,it.x+8,it.y-7,it.x+26,it.y+12,2,on?clock:0,3);continue}
    if(it.off)continue;const s=S_[it.k];img(s,it.x+8-s.width/2,it.y+15-s.height+Math.sin(clock/16+it.x)*1.5-1);
    if((clock+it.x)%70<5&&it.k!=='momo'){box('#fff',it.x+11,it.y+2,1,5);box('#fff',it.x+9,it.y+4,5,1)}}
  for(const e of G.ents){if(!vis(e.y))continue;const l=e.vx<0;
    if(e.k==='yak'){const f=(e.t>>(e.s===2?2:4))%2;img((l?S_.yakL:S_.yak)[f],e.x-3+(e.s===1?Math.sin(clock*2):0),e.y-1);if(e.s===1)text('!',e.x+10,e.y-4,{size:10,c:'#ffc93c',al:'center'})}
    if(e.k==='yeti'){img((l?S_.yetiL:S_.yeti)[e.s>175?1:0],e.x-1,e.y-1);if(e.s>175)img(S_.snow,e.x+4,e.y-9)}
    if(e.k==='crow')img((l?S_.crowL:S_.crow)[(e.t>>3)%2],e.x-1,e.y);
    if(e.k==='icicle'&&e.s!==3)img(S_.icicle,e.x+(e.s===1?Math.sin(clock*2):0),e.y);
    if(e.k==='ball'){X.save();X.translate(Math.round(e.x+6),Math.round(e.y+6));X.rotate(Math.round(e.x/9)*Math.PI/2);X.drawImage(S_.ball,-6,-6);X.restore()}}
  for(const s of G.shots){if(s.k==='axe'){X.save();X.translate(Math.round(s.x+5),Math.round(s.y+5));X.rotate((s.t>>2)*Math.PI/2*Math.sign(s.vx));X.drawImage(S_.axe,-5,-5);X.restore()}else img(S_.snow,s.x,s.y)}
  if(!p.dead&&!(p.safe>0&&clock%8<3&&p.safe<118)){const s=heroImg(p);
    if(G.fly){img(S_.motor,p.x-2-p.face*6,p.y-1);const w=(clock%4<2)?13:7;box('rgba(255,255,255,.75)',p.x+5-p.face*13-1,p.y+7-w/2,2,w)}
    img(s,p.x-2,p.y+PH-s.height);if(G.won)img(S_.flag,p.x+5,p.y-16)}
  if(p.dead&&p.dead<50){X.save();X.translate(p.x+5,p.y+7-p.dead*1.6+p.dead*p.dead*.07);X.rotate(p.dead*.25);X.drawImage(S_.hero[3],-7,-8);X.restore()}
  if(rum||G.av){const a=G.av,y0=a?a.y0:p.y-170; for(let c=0;c<20;c++){let r=F(y0);while(r<G.H&&!solid(G,c,r)&&at(G,c,r)!=='-')r++;const end=r*16;
      if(!a){for(let n=0;n<4;n++)box('#fff',c*16+rnd(c*3+n)*15|0,Math.min(end-2,y0+((clock*2.6+rnd(c+n*7)*260)%260)),2,3)}
      else{const f=Math.min(end,a.y0+a.t*5),st=a.y0+Math.max(0,a.t-105)*14;if(f>st){box('#eaf5ff',c*16,st,16,f-st);for(let n=0;n<14;n++)box(n%2?'#b9d3ee':'#fff',c*16+rnd(n+c)*12|0,st+((clock*6+rnd(n*3+c)*400)%Math.max(8,f-st-4)),4,5);X.fillStyle='#fff';X.beginPath();X.arc(c*16+8,f-3,9+Math.sin(clock+c)*2,0,7);X.fill()}}}}
  for(const q of parts)q.txt?text(q.txt,q.x,q.y,{al:'center',c:'#ffe48f'}):box(q.c,q.x|0,q.y|0,q.s,q.s);
  X.restore();
  const snowN=L.av||L.o2?46:22; for(let n=0;n<snowN;n++){const sp=.4+rnd(n)*.9,wx=G.wind*5+(L.wind?.6:.25),x=((rnd(n+50)*320+clock*wx*sp)%320+320)%320,y=(rnd(n+90)*VH+clock*sp-cam*sp*.6);const yy=((y%VH)+VH)%VH;box('#fff',x|0,yy|0,G.wind?7:rnd(n)>.6?2:1,G.wind?1:rnd(n)>.6?2:1)}
  X.restore()}

function hud(){const L=PEAKS[G.i];box('#1d1426',0,0,320,16);box('#1d1426',0,224,320,16);box('#e02b3c',0,15,320,1);box('#e02b3c',0,224,320,1);
  const span=(G.H-4)*16-G.exit.y-16,alt=Math.round(L.from+(L.m-L.from)*Math.max(0,Math.min(1,1-(G.p.y+PH-G.exit.y-16)/span)));
  const o={out:null};text('Score '+String(G.score).padStart(6,'0'),6,11,o);text(num(alt)+' m',160,11,{...o,al:'center',c:'#ffc93c'});
  const hd=S_.hero[0];for(let i=0;i<Math.min(6,G.lives);i++)X.drawImage(hd,2,0,11,8,302-i*13,4,11,8);if(G.lives>6)text('+',222,11,o);
  img(S_.flag,4,225.5);if(!G.flag){X.globalAlpha=.78;box('#1d1426',3,225,17,15);X.globalAlpha=1}
  let x=316;const bar=(n,v,c)=>{x-=52;box('#5a4c70',x,230,50,6);box(v<25&&clock%20<10?'#fff':c,x+1,231,48*v/100,4);X.font=`8px ${PIX}`;const w=X.measureText(n).width;x-=w+4;text(n,x,236,o);x-=8};
  if(L.o2)bar('Air',G.o2,'#38c6c9');if(G.fuel>0)bar('Fuel',G.fuel,'#ffc93c');
  if(G.axe)img(S_.axe,22,227);
  for(let i=0;i<HEARTS;i++){const c=i<G.p.hp?'#ff4d5e':'#5a4c70',a=38+i*11;box(c,a,229,3,3);box(c,a+4,229,3,3);box(c,a,231,7,2);box(c,a+1,233,5,1);box(c,a+2,234,3,1);box(c,a+3,235,1,1)}
  const goal=G.flag?G.exit:G.items.find(q=>q.k==='flag'),up=goal.y<G.p.y-20,dn=goal.y>G.p.y+36; // which way to the flag, or the top
  text((G.flag?'Top ':'Flag ')+(up?'above':dn?'below':'here'),76,236,{...o,c:'#ffc93c'});
  if(msgT>0){X.font=`8px ${PIX}`;const w=X.measureText(msg).width+16;X.globalAlpha=Math.min(1,msgT/15);box('#e02b3c',160-w/2,206,w,14);box('#fff',160-w/2,205,w,1);text(msg,160,216,{al:'center',out:null});X.globalAlpha=1}
  else if(!L.o2&&!G.fuel)text(L.name+'  '+num(L.m)+' m',314,235,{...o,al:'right',c:'#c9b9dc'})}

function title(){const L=PEAKS[sel];X.drawImage(bgFor(sel),0,-26);
  for(let i=0;i<320;i++){const y=196+Math.round((noise(i/19)*13)+(i-130)*(i-130)/2600);box('#1d1426',i,y-1,1,60);box('#fff',i,y,1,5);box(L.shade,i,y+5,1,2);box(L.rock,i,y+7,1,60)}
  for(let n=0;n<60;n++){const y=212+rnd(n)*28,x=rnd(n+70)*320;box('rgba(20,8,34,.35)',x|0,y|0,4+rnd(n+9)*8,1)}
  bunting(X,-4,8,324,6,26,calm?0:clock,34);
  text('खतरनाक काञ्छा',160,62,{size:34,font:DEV,al:'center',c:'#fff',out:'#a3142b',w:7});
  text('Khatarnak Kanchha',160,80,{size:14,al:'center',c:'#ffc93c',w:4});
  X.drawImage(S_.hero[calm?0:[1,0,2,0][(clock>>4)%4]],112,146,42,48);X.drawImage(S_.yak[(clock>>5)%2],176,158,78,42);X.drawImage(S_.flag,143,132,28,32);
  text(L.ne,160,110,{size:15,font:DEV,al:'center',w:4});
  text(L.name+'  '+num(L.m)+' m',160,124,{size:10,al:'center',w:3});
  for(const s of [-1,1]){const x=160+s*140;for(let n=0;n<8;n++){box('#1d1426',x+s*(4-n)-1,112-n,3,2*n+2)}for(let n=1;n<6;n++)box('#ffc93c',x+s*(4-n),112-n,1,2*n)}
  for(let i=0;i<8;i++)box(i===sel?'#ffc93c':'#fff',133+i*7,129,5,3);
  box('#1d1426',0,222,320,18);
  text(clock%60<42||calm?(coarse()?'Tap to climb':'Press Enter to climb'):'',182,234,{al:'center',out:null});
  text('Games by NishDaju',6,234,{out:null,c:'#ffc93c'});
  text('Best '+best,314,234,{al:'right',out:null,c:'#c9b9dc'})}
const coarse=()=>matchMedia('(pointer: coarse)').matches;
function trail(){const n=7-G.i,L=PEAKS[G.i+1],t=modeT;X.drawImage(bgFor(G.i+1),0,-40);box('#1d1426',0,171,320,70);box('#fff',0,172,320,6);box(L.shade,0,178,320,2);box(L.rock,0,180,320,60);
  bunting(X,-4,104,324,104,16,clock,34);
  text('Shabash! Good climb!',160,50,{size:14,al:'center',c:'#ffc93c',w:4});text(n===1?'Only 1 more to go':'Only '+n+' more to go',160,68,{size:10,al:'center',w:3});
  const x=-30+t*1.25;X.drawImage(S_.yak[(t>>3)%2],x-34,158);img(S_.hero[[1,0,2,0][(t>>2)%4]],x,156);
  text('Next: '+L.name+', '+num(L.m)+' m',160,208,{size:10,al:'center',w:3});text(L.tip,160,224,{al:'center',c:'#e8dcf5'})}
function win(){X.drawImage(bgFor(7),0,-14);box('#1d1426',0,189,320,60);box('#fff',0,190,320,60);box('#c9dcee',0,206,320,40);
  X.save();X.translate(160,190);X.scale(2,2);chorten(X,-40,-34,clock);X.restore();bunting(X,112,124,330,60,24,clock,24);bunting(X,112,124,-10,60,18,clock,14);
  X.drawImage(S_.hero[0],170,146,42,48);X.drawImage(S_.flag,204,128,42,48);
  if(!calm&&clock%5===0)parts.push({x:Math.random()*320,y:-4,vx:.3,vy:.6,c:LUNG[Math.random()*5|0],t:260,g:.002,s:3});for(const q of parts)if(!q.txt)box(q.c,q.x|0,q.y|0,q.s,q.s);
  text('सगरमाथा, 8,849 m',160,40,{size:22,font:DEV,al:'center',out:'#a3142b',w:6});text('Kanchha stands on top of the world',160,58,{al:'center',c:'#ffc93c'});
  text('Final score '+num(G.score),160,220,{size:10,al:'center',out:null,c:'#a3142b'});text(coarse()?'Tap to go home':'Press Enter to go home',160,234,{al:'center',out:null,c:'#1d1426'})}
function shade(a,b,c){X.globalAlpha=.72;box('#1d1426',0,0,320,240);X.globalAlpha=1;text(a,160,104,{size:22,al:'center',c:'#ffc93c',w:5});text(b,160,128,{size:10,al:'center',w:3});if(c)text(c,160,146,{al:'center'})}
function draw(){X.setTransform(3,0,0,3,0,0);X.imageSmoothingEnabled=false;
  if(mode==='title')title();else if(mode==='trail')trail();else if(mode==='win')win();else{world();hud();
    if(mode==='over')shade('Game over',coarse()?'Tap to go on from camp':'Press Enter to go on from camp','Score '+num(G.score));
    else if(paused)shade('Paused',coarse()?'Tap to climb on':'Press P to climb on',coarse()?'':'Press R to choose another peak')}}
function frame(t){acc+=Math.min(60,t-last||0);last=t;while(acc>=16.6){acc-=16.667;if(!paused)tick()}draw();requestAnimationFrame(frame)}
const start=d=>{if(d&&d.mode==='play'&&PEAKS[d.i]){begin(d.i,d.entry);setPause(true)}requestAnimationFrame(frame)};
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({mode:mode==='play'?'play':'title',i:G?G.i:0,entry}));
if(document.fonts)document.fonts.load('8px Silkscreen').catch(()=>{}),document.fonts.load('30px "Yatra One"','खत').catch(()=>{});
hot&&hot.ready?hot.ready(start):start(hot&&hot.data);
window.__kanchha={begin,get G(){return G},set(m,s){mode=m;modeT=60;if(s!=null)sel=s},input:keys,tick,draw,pause(v){paused=v}};
}
