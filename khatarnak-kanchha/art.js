// All pictures are made here: small pixel sprites, painted mountains and tiles.
const INK={k:'#1d1426',s:'#e2a06e',S:'#b8734a',r:'#e02b3c',R:'#9c1630',b:'#2e4fa8',B:'#1c2f6e',w:'#ffffff',W:'#c9dcee',
 y:'#ffc93c',Y:'#d98a1f',g:'#39b578',n:'#7a4a2e',N:'#4a2a22',p:'#e96aa0',t:'#38c6c9',T:'#177e92',e:'#8d93a8',E:'#565b73',o:'#f07a2c',i:'#a9e4f5',l:'#f3e3c3',L:'#d5b684'};
function spr(rows,map){const a=rows.trim().split('\n'),c=document.createElement('canvas');c.width=Math.max(...a.map(r=>r.length));c.height=a.length;const x=c.getContext('2d');
  a.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.'){x.fillStyle=(map&&map[q])||INK[q];x.fillRect(i,j,1,1)}}));return c}
const flip=c=>{const d=document.createElement('canvas');d.width=c.width;d.height=c.height;const x=d.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return d};
const HEAD=`
.....kkkkk....
....kpyrgpk...
...kygpyrpyk..
...kkkkkkkkk..
...kNNsssssk..
...kNssskskk..
...kNsssssSk..
....kkssSSk...
`, BODY=`
.kkkrrrrrk....
kYykrrwrrrk...
kyykrRrrrsk...
kYykRrrrrsk...
.kkkkrrrkk....
`;
const LEGS=[`
...kbbbbbk....
...kbkkbBk....
...kNk.kNNk...`,`
..kbbbbbbk....
.kbbk.kbBkk...
.kNNk..kNNk...`,`
...kbbbbk.....
...kkbbBk.....
....kNNNk.....`,`
..kbbbbbbkk...
.kbbkkkkbNNk..
.kNk....kkk...`];
const hero=LEGS.map(l=>spr([HEAD,BODY,l].map(s=>s.replace(/^\n|\n$/g,'')).join('\n')));
const CLIMB=`
s....kkkkk....
s...kpyrgpk...
rk.kygpyrpyk..
rk.kkkkkkkkk..
rRkkNNNNNNNk..
.kRkNNNNNNNk..
..krkNNNNNkrk.
...rrkkkkkrRk.
...krYyyyYrkrk
...krYyyyYrkks
...krYYYYYrk..
....krrrrrk...
....kbbbbbk...
...kbbkkbBk...
...kNk..kNk...
........kNk...`;
const DUCK=`
.....kkkkk....
....kpyrgpk...
...kygpyrpyk..
...kkkkkkkkk..
.kkkNssskskk..
kYykkssssSk...
kyykrrrrrsk...
kYykRrrrssk...
.kkkbbbbbbk...
...kNNkkNNk...`;
const S_={hero, climb:spr(CLIMB), duck:spr(DUCK),};
S_.yak=[`
..........................
...kkkkkkkkkkkkk....kk....
..kNnNNNNNNNNNNNkk...kwk..
.kNNNNNnNNNnNNNNNNkkkkwk..
kNkNNNNNNNNNNNNNNNNNkwwk..
kNkNNnNNNNNNNnNNNNkNNkkk..
kNkNNNNNNnNNNNNNNNkwNNNNk.
kwkNNNNNNNNNNNNNNNNNNNLlk.
.k.kNNNnNNNNnNNNNNkNNlLkk.
...kNkNNkNNkNNkNNNk.kkk...
...kNkkNNkNNkNNkNNk.......
....kNNkk..kkkNNkNNk......
....kNNk.......kNkNk......
....kkkk.......kkkkk......`,`
..........................
...kkkkkkkkkkkkk....kk....
..kNnNNNNNNNNNNNkk...kwk..
.kNNNNNnNNNnNNNNNNkkkkwk..
kNkNNNNNNNNNNNNNNNNNkwwk..
kNkNNnNNNNNNNnNNNNkNNkkk..
kNkNNNNNNnNNNNNNNNkwNNNNk.
kwkNNNNNNNNNNNNNNNNNNNLlk.
.k.kNNNnNNNNnNNNNNkNNlLkk.
...kNkNNkNNkNNkNNNk.kkk...
...kNkkNNkNNkNNkNNk.......
...kNNkkk...kkkkNNNk......
..kNNk........kNkkNNk.....
..kkk.........kkk.kkk.....`].map(s=>spr(s));
S_.yeti=[`
.....kkkkkk.....
....kwwwwwwk....
...kwwEEEEEEk...
...kwEEyEEykk...
...kwEEEEEEEk...
...kwWEkkkkEk...
..kkwwEwkwkEk...
.kwwwwWEEEEkkk..
kwwwwwwwwwwwwwk.
kwWwwwwwwwwwWwwk
kwWkwwwWwwwkWwwk
kwWkwwwwwwwkWwwk
kwwkwWwwwwwkkwwk
kwwkwwwwWwwk.kwk
kEEkwwwwwwwkkEEk
.kkkwwWwwwwk.kk.
...kwwwwwwwk....
...kwwwkwwwk....
...kwWk.kwWk....
...kwwk.kwwk....
..kEEEk.kEEEk...`,`
kkk..kkkkkk..kkk
kEEkkwwwwwwkkEEk
kwwkwwEEEEEEkwwk
kwwkwEEyEEykkwwk
kwWkwEEEEEEEkWwk
kwWkwWEkkkkEkWwk
kwwkwwEwkwkEkwwk
.kwwwwWEEEEkwwk.
.kwwwwwwwwwwwwk.
..kwwwwwwwwwwk..
...kwwwWwwwwk...
...kwwwwwwwwk...
...kwWwwwwwk....
...kwwwwWwwk....
...kwwwwwwwk....
...kwwWwwwwk....
...kwwwwwwwk....
...kwwwkwwwk....
...kwWk.kwWk....
...kwwk.kwwk....
..kEEEk.kEEEk...`].map(s=>spr(s));
S_.crow=[`
...kk.........
...kEkk..kkk..
.kkkEEkkkkwkk.
kkEEkkkkkkkkyy
..kkkkkkkkkkk.
....kkkkkkk...
......yy......`,`
..............
.........kkk..
.kkkkkkkkkwkk.
kkEEkkkkkkkkyy
..kkEEkkkkkkk.
...kEEkkkkk...
...kEk........
....k.........`].map(s=>spr(s));
S_.ball=spr(`
....kkkk....
..kkwwwwkk..
.kwwwwwwwWk.
.kwwWwwwwWk.
kwwwwwwwwWWk
kwwwwWwwwwWk
kwwwwwwwWwWk
kwWwwwwwwWWk
.kwwwWwwWWk.
.kWwwwwWWWk.
..kkWWWWkk..
....kkkk....`);
S_.snow=spr(`
..kkk..
.kwwwk.
kwwwwWk
kwwwwWk
kwwwWWk
.kWWWk.
..kkk..`);
S_.icicle=spr(`
kkkkkk
kwwiik
kwiiTk
kwiitk
.kwik.
.kwtk.
.kwik.
.kitk.
..kk..
..kik.
..kk..
...k..`);
S_.axe=spr(`
...kkkkk..
.kkeewweek
keeekkkkek
.kkkooK.k.
...kook...
...koYk...
..kook....
..koYk....
..kook....
...kk.....`.replace('K','k'));
S_.momo=spr(`
.....kk.....
...kkwwkk...
..kwlkwkwk..
.kwwlwlwwwk.
kwwlwwwlwwwk
kwwwwwwwwlLk
kLwwwwwwwLLk
.kkLLLLLLkk.
...kkkkkk...`);
S_.jewel=spr(`
...kkkkkk...
..kwiitttk..
.kwikttkttk.
kwittttttTTk
kkkkkkkkkkkk
.kittkttTTk.
..kitkttTk..
...kittTk...
....ktTk....
.....kk.....`);
S_.flag=spr(`
kk............
kYkk..........
kYbbkk........
kYbrrbkk......
kYbrrrrbkk....
kYbrwrwrrbkk..
kYbrrwrrrrrbk.
kYbrrrrrbbbbk.
kYbrrbbbkkkk..
kYbrrrrbkk....
kYbrrwrrrbkk..
kYbrwwwrrrrbk.
kYbrrwrrrrrrbk
kYbbbbbbbbbbbk
kYkkkkkkkkkkkk
kYk...........`);
S_.o2=spr(`
...kkk...
..kEwEk..
...kek...
.kkkkkkk.
kwoooooYk
kwoooooYk
kwwwwwwWk
kwbwbbwWk
kwbwwbwWk
kwwwwwwWk
kwoooooYk
kwoooooYk
kwoooooYk
.kkkkkkk.`);
S_.motor=spr(`
.....kkkkk.....
...kkeeeeekk...
..kee.kEk.eek..
.kek.kwEEk.kek.
.ke..kwEEk..ek.
kek.kkkkkkk.kek
ke.krrrrrrrk.ek
keekrwrrrrRkeek
ke.krwrrrrRk.ek
kek.krrrrRk.kek
.ke..kkkkk..ek.
.kek.kyyYk.kek.
..kee.kkk.eek..
...kkeeeeekk...
.....kkkkk.....`);
S_.heroL=S_.hero.map(flip);S_.duckL=flip(S_.duck);S_.climbL=flip(S_.climb);S_.yakL=S_.yak.map(flip);S_.yetiL=S_.yeti.map(flip);S_.crowL=S_.crow.map(flip);S_.motorL=S_.motor;

// ---- painting ----
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const noise=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return rnd(i)*(1-u)+rnd(i+1)*u};
const fbm=x=>noise(x)*.5+noise(x*2.1+9)*.3+noise(x*4.3+4)*.2;
const noise2=(x,y)=>{const j=Math.floor(y),f=y-j,u=f*f*(3-2*f);return noise(x+j*57.3)*(1-u)+noise(x+(j+1)*57.3)*u};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);
function shapeAt(pts,x){for(let i=1;i<pts.length;i++)if(x<=pts[i][0]){const a=pts[i-1],b=pts[i],t=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t}return pts.at(-1)[1]}
const BGH=380;
function paintPeak(L,seed,W=320,HH=BGH,drop=40){ // a mountain portrait, pixel by pixel, with ordered dither
  const c=document.createElement('canvas');c.width=W;c.height=HH;const x=c.getContext('2d'),im=x.createImageData(W,HH),d=im.data;
  const A=rgb(L.sky[0]),B=rgb(L.sky[1]),sn=rgb(L.snow),sh=rgb(L.shade),rk=rgb(L.rock);
  const far=mix(B,sh,.45),farL=mix(B,sn,.5);
  const top=[],back=[];
  for(let i=0;i<W;i++){const u=i*320/W;top[i]=shapeAt(L.shape,u)+drop+(fbm(u/9+seed*7)-.5)*13;back[i]=drop+118+(fbm(u/26+seed*13)-.5)*80+(fbm(u/6+seed)-.5)*10}
  for(let j=0;j<HH;j++)for(let i=0;i<W;i++){
    const bay=BAYER[(j&3)*4+(i&3)]; let col;
    const g=Math.min(1,Math.max(0,j/(drop+165))); col=mix(A,B,Math.round((g+bay*.1)*14)/14);
    if(L.stars&&j<110&&rnd(i*3.7+j*91.3)>.9965)col=[255,240,220];
    if(j>back[i]){const s=fbm((i+(j-back[i])*.7)/11+seed*3); col=s+bay*.2>.5?farL:far; col=mix(col,B,Math.min(.8,(j-back[i])/110))}
    if(j>top[i]){const dep=j-top[i], w=i+Math.sin(j/13+seed)*3;
      const a=fbm((w+dep*.62)/15+seed*5), b=fbm((w-dep*.75)/17+seed*11);
      const lit=a-b+(top[Math.max(0,i-3)]-top[Math.min(W-1,i+3)])*.035;
      const lean=lit>0?.55:-.6, rocky=noise2((w+dep*lean)/7+seed*9,dep/26)*.65+noise2((w+dep*lean)/2.6,dep/9+seed)*.35-Math.max(0,.2-dep/200);
      col=lit+bay*.16>0?sn:sh; if(rocky+bay*.07>.64)col=mix(rk,sh,lit>0?.6:.4);
      col=mix(col,B,Math.min(.6,.06+Math.max(0,dep-30)/300)) }
    const k=(j*W+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255}
  x.putImageData(im,0,0);return c}

function paintTiles(G,L){ // the whole climb as one tall picture
  const c=document.createElement('canvas');c.width=320;c.height=G.H*16;const x=c.getContext('2d');
  const rk=rgb(L.rock),css=a=>`rgb(${a.map(v=>v|0)})`, dk=css(mix(rk,[10,6,24],.55)),md=css(mix(rk,[10,6,24],.12)),lt=css(mix(rk,[255,255,255],.24)),line='#1d1426';
  const box=(f,a,b,w,h)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
  for(let r=0;r<G.H;r++)for(let q=0;q<20;q++){const t=at(G,q,r),X=q*16,Y=r*16,R=n=>rnd(q*17.3+r*5.9+n);
    if(t==='#'){box(md,X,Y,16,16);
      for(let n=0;n<5;n++)box(n%2?dk:lt,X+(R(n)*13|0),Y+4+(R(n+9)*10|0),2+(R(n+3)*5|0),1+(R(n+5)*2|0));
      box(dk,X,Y+13,16,3); if(at(G,q-1,r)!=='#')box(line,X,Y,1,16);if(at(G,q+1,r)!=='#')box(line,X+15,Y,1,16);
      if(at(G,q,r+1)!=='#')box(line,X,Y+15,16,1);
      if(at(G,q,r-1)!=='#'&&at(G,q,r-1)!=='='){for(let i=0;i<16;i++){const h=3+(noise((X+i)/3.1+r)*4|0);box('#fff',X+i,Y,1,h);box(L.shade,X+i,Y+h,1,1)}box(line,X,Y-1,16,1)}}
    else if(t==='='){box('#8fdcf0',X,Y,16,16);box('#dff8ff',X,Y+1,16,3);box('#4aa6cf',X,Y+12,16,4);box('#fff',X+3+(R(1)*4|0),Y+5,1,5);box('#fff',X+5+(R(2)*5|0),Y+6,1,3);box('#62bfe0',X+10,Y+6,3,1);
      box(line,X,Y,16,1);box(line,X,Y+15,16,1);if(at(G,q-1,r)!=='=')box(line,X,Y,1,16);if(at(G,q+1,r)!=='=')box(line,X+15,Y,1,16)}
    else if(t==='-'){box(line,X,Y,16,5);box('#c98a4b',X,Y+1,7,3);box('#a96a35',X+8,Y+1,7,3);box('#e8b06c',X,Y+1,7,1);box('#e8b06c',X+8,Y+1,7,1)}
    else if(t==='H'){box(line,X+1,Y,4,16);box(line,X+11,Y,4,16);for(let n=2;n<16;n+=5){box(line,X+4,Y+n-1,8,4);box('#ffd24a',X+4,Y+n,8,2)}box('#ffe48f',X+2,Y,2,16);box('#e5a52a',X+12,Y,2,16)}
    else if(t==='R'){box(line,X+6,Y,5,16);for(let n=0;n<16;n++)box((n>>1)%2?'#ff5c4d':'#ffd9a0',X+7,Y+n,3,1);if(r%1===0)box('#38c6c9',X+6,Y+13,5,2);if(at(G,q,r-1)!=='R'){box(line,X+3,Y-2,11,5);box('#8d93a8',X+4,Y-1,9,3)}}
    else if(t==='^'){const up=solid(G,q,r+1);x.save();if(!up){x.translate(0,2*Y+16);x.scale(1,-1)}
      for(const [o,h] of [[0,10],[5,13],[10,9]])for(let i=0;i<6;i++){const hh=h*(1-Math.abs(i-2.5)/3);if(hh<1)continue;box(line,X+o+i,Y+15-hh,1,hh+1);box(i<2?'#fff':i<4?'#5cc4f2':'#1f78c4',X+o+i,Y+16-hh,1,hh)}x.restore()}
  }
  return c}
function crumbleTile(){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');
  x.fillStyle='#1d1426';x.fillRect(0,0,16,11);x.fillStyle='#f4fbff';x.fillRect(1,1,14,5);x.fillStyle='#9fc3e6';x.fillRect(1,6,14,4);x.fillStyle='#1d1426';for(const [a,b,h] of [[5,3,4],[6,6,3],[11,1,4],[10,5,3],[2,7,3]])x.fillRect(a,b,1,h);return c}
function chorten(x,X,Y,t){ // the goal: a small stupa with eyes, top left at X,Y (32 x 34)
  const b=(f,a,c,w,h)=>{x.fillStyle=f;x.fillRect(X+a,Y+c,w,h)},k='#1d1426';
  b(k,1,28,30,6);b('#fff',2,29,28,4);b('#c9dcee',2,31,28,2);b(k,4,24,24,5);b('#fff',5,25,22,3);
  b(k,6,17,20,8);b(k,8,15,16,3);b('#fff',7,18,18,6);b('#fff',9,16,14,3);b('#c9dcee',19,18,6,6);
  b(k,10,9,12,7);b('#ffc93c',11,10,10,5);b('#fff',12,11,3,2);b('#fff',17,11,3,2);b('#2e4fa8',13,11,1,2);b('#2e4fa8',18,11,1,2);b('#e02b3c',15,13,2,1);
  b(k,12,3,8,7);b('#ffc93c',13,4,6,1);b('#d98a1f',13,6,6,1);b('#ffc93c',13,8,6,1);b(k,14,0,4,4);b('#ffc93c',15,0,2,3);
}
const LUNG=['#2e6fd0','#ffffff','#e02b3c','#39b578','#ffc93c'];
function bunting(x,x1,y1,x2,y2,sag,t,n){for(let i=0;i<=n*4;i++){const u=i/(n*4),X=x1+(x2-x1)*u,Y=y1+(y2-y1)*u+Math.sin(u*Math.PI)*sag;x.fillStyle='#1d1426';x.fillRect(X|0,Y|0,2,1);
  if(i%4===2){const w=Math.sin(t/14+i)*1.2;x.fillStyle=LUNG[(i>>2)%5];x.fillRect((X-2+w*.4)|0,(Y+1)|0,5,5);x.fillRect((X-2+w)|0,(Y+4)|0,5,2)}}}
