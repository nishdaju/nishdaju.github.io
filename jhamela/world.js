/* ---------- city generation ---------- */
const HW=62,SW=34,LANE=30,MARG=340,CELL=256;
let W=null;
function genCity(id,OX,OY){
 const C=CITIES[id],R=rng(C.seed),nx=C.nx,ny=C.ny;
 const w={id,C,OX,OY,name:C.name,bells:[],crick:[],balls:[],xs:[],ys:[],nodes:[],edges:[],galli:[],blocks:[],bld:[],tall:[],water:[],props:[],poles:[],wires:[],places:[],holes:[],lamps:[],crit:[],grid:new Map(),awn:[],smoke:[],shops:shuffle([...SHOPS],R)};
 const line=(n,o)=>{const a=[];let p=o+MARG;for(let i=0;i<n;i++){a.push(round(p));p+=C.sp[0]+R()*C.sp[1]}return a};
 w.xs=line(nx,OX);w.ys=line(ny,OY);w.w=w.xs[nx-1]+MARG-OX;w.h=w.ys[ny-1]+MARG-OY;w.cx=OX+w.w/2;w.cy=OY+w.h/2;w.r=hypot(w.w,w.h)/2;
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)w.nodes.push({cw:w,i,j,id:j*nx+i,x:w.xs[i],y:w.ys[j],adj:[],dead:!!(C.lake&&i===0)});
 const N=(i,j)=>w.nodes[j*nx+i],link=(a,b)=>{a.adj.push(b);b.adj.push(a)},cut=(a,b)=>{a.adj=a.adj.filter(q=>q!==b);b.adj=b.adj.filter(q=>q!==a)};
 const prs=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=N(i,j);if(a.dead)continue;if(i<nx-1&&!N(i+1,j).dead){link(a,N(i+1,j));if(j>0&&j<ny-1)prs.push([a,N(i+1,j)])}if(j<ny-1){link(a,N(i,j+1));if(i>(C.lake?1:0)&&i<nx-1)prs.push([a,N(i,j+1)])}}
 const live=w.nodes.filter(n=>!n.dead);
 const conn=()=>{const s=new Set([live[0]]),q=[live[0]];while(q.length)for(const b of q.pop().adj)if(!s.has(b)){s.add(b);q.push(b)}return s.size===live.length};
 for(const [a,b] of shuffle(prs,R))if(R()<C.gap&&a.adj.length>2&&b.adj.length>2){cut(a,b);if(conn())w.galli.push({a,b});else link(a,b)}
 for(const a of live)for(const b of a.adj)if(a.id<b.id)w.edges.push({a,b,len:hypot(a.x-b.x,a.y-b.y)});
 /* blocks */
 for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){if(C.lake&&i===0)continue;
  const b={cw:w,i,j,x:w.xs[i]+HW,y:w.ys[j]+HW};b.w=w.xs[i+1]-HW-b.x;b.h=w.ys[j+1]-HW-b.y;w.blocks.push(b)}
 w.blk=(i,j)=>w.blocks.find(b=>b.i===i&&b.j===j);
 if(C.lake){const e=w.xs[1]-HW-54;const y0=OY+40,y1=OY+w.h-40,q=y=>{const t=clamp(min(y-y0,y1-y)/420,0,1);return 1-(1-t)**2.4};w.y0=y0;w.y1=y1;w.shore=y=>{const m=OX-560;return m+(e-30-m)*q(y)+sin(y/130)*22*q(y)+sin(y/47)*8};w.shoreW=y=>{const m=OX-560;return m-(900+sin(y/300)*160)*q(y)};w.water.push({lake:1,cw:w,hit:(x,y)=>y>y0&&y<y1&&x<w.shore(y)&&x>w.shoreW(y)})}
 const order=shuffle([...w.blocks],R);
 for(const [t,nm] of C.spec){const k=order.findIndex(b=>!b.type&&b.w>250&&b.h>240&&(nm.includes('Lakeside')?b.i===1:true)&&!w.blocks.some(o=>o.land&&abs(o.i-b.i)+abs(o.j-b.j)<2));const b=order[k<0?order.findIndex(b=>!b.type):k];b.type=t;b.land=nm}
 const bag=[];for(const k in C.mix)for(let n=0;n<C.mix[k];n++)bag.push(k);
 for(const b of w.blocks)if(!b.type)b.type=pick(bag,R);
 for(const b of w.blocks)fillBlock(w,b,R);
 /* margins: scattered farm houses and trees */
 for(let k=0;k<(C.dry?14:C.snow?40:80);k++){const s=floor(R()*4),t=R();let x=OX+(s<2?t*w.w:(s===2?R()*(MARG-130):w.w-R()*(MARG-130))),y=OY+(s<2?(s?R()*(MARG-130):w.h-R()*(MARG-130)):t*w.h);
  if(C.lake&&x<w.xs[1]+20)continue;tree(w,x,y,R()*8+17,R)}
 /* poles, lamps, wires */
 for(const e of w.edges){const hz=e.a.y===e.b.y,n=max(2,round((e.len-150)/150));let pv=null;for(let k=0;k<=n;k++){const t=95+(e.len-190)*k/n;const p={x:hz?e.a.x+t:e.a.x+HW+8,y:hz?e.a.y+HW+8:e.a.y+t,z:.17};
  w.poles.push(p);if(pv)w.wires.push([pv,p,R()*10+6]);pv=p;w.lamps.push({p,x:hz?p.x:p.x-26,y:hz?p.y-26:p.y})}}
 for(const e of w.edges)if(R()<.55){const t=.2+R()*.6,o=(R()<.5?-1:1)*LANE+R()*14-7,hz=e.a.y===e.b.y;w.holes.push({x:hz?lerp(e.a.x,e.b.x,t):e.a.x+o,y:hz?e.a.y+o:lerp(e.a.y,e.b.y,t),r:7+R()*6})}
 /* gallis: market stalls and flags */
 for(const g of w.galli){const hz=g.a.y===g.b.y,L=hypot(g.a.x-g.b.x,g.a.y-g.b.y);for(let t=100;t<L-90;t+=46+R()*30)for(const s of[-1,1])if(R()<.8){const o=s*(38+R()*8);w.props.push({k:'stall',x:hz?g.a.x+t:g.a.x+o,y:hz?g.a.y+o:g.a.y+t,hz,c:pick(['#e2382c','#ffb81f','#17a99f','#f2689a','#f4ede0'],R),v:pick(['#e33b2e','#f2932a','#5c9b38','#d9d34a','#7a3f8f'],R)})}
  for(let t=120;t<L-90;t+=120)w.wires.push(hz?[{x:g.a.x+t,y:g.a.y-HW,z:.16},{x:g.a.x+t+20,y:g.a.y+HW,z:.16},4,1]:[{x:g.a.x-HW,y:g.a.y+t,z:.16},{x:g.a.x+HW,y:g.a.y+t+20,z:.16},4,1])}
 /* named places */
 const names=shuffle([...TOLES],R);
 for(const b of w.blocks){const S=shuffle([['n',N(b.i,b.j),N(b.i+1,b.j)],['s',N(b.i,b.j+1),N(b.i+1,b.j+1)],['w',N(b.i,b.j),N(b.i,b.j+1)],['e',N(b.i+1,b.j),N(b.i+1,b.j+1)]].filter(s=>s[1].adj.includes(s[2])),R);const nm=b.land||names.pop()||'Some Corner';for(let k=0;k<min(S.length,C.town?3:2);k++){
  const [s,a,c]=S[k],t=.35+R()*.3,hz=a.y===c.y,sg=s==='n'||s==='w'?1:-1;const px=lerp(a.x,c.x,t),py=lerp(a.y,c.y,t);
  w.places.push({x:hz?px:a.x+sg*(HW-15),y:hz?a.y+sg*(HW-15):py,sx:hz?px:a.x+sg*(HW+19),sy:hz?a.y+sg*(HW+19):py,a,b:c,block:b,cw:w,name:k?'Behind '+nm:nm,type:k?'side':b.type})}}
 const free=shuffle(w.places.filter(p=>!p.block.land||p.type==='side'),R);for(const p of shuffle(w.places.filter(p=>!free.includes(p)),R))free.push(p);const kinds=['home',...MIS[id].map((m,i)=>'m'+i),'police','health','momo','tea','garage','bus','jobs','sale','biz','q0','q1','q2','q3','q4','momo','tea','garage','jobs'];
 kinds.forEach(k=>{const p=free.shift();if(p)p.poi=k});
 w.poi=k=>w.places.find(p=>p.poi===k)||w.places[0];
 return w}
const tree=(w,x,y,r,R)=>{w.tall.push({k:'tree',x,y,r,c:pick(['#3f7d3a','#4f8f3c','#2f6b3f','#6a9a3a'],R),s:R()*6});w.bld.push({x:x-5,y:y-5,w:10,h:10,ghost:1})};
function solid(w,x,y,ww,h){w.bld.push({x,y,w:ww,h,ghost:1})}
function fillBlock(w,b,R){
 const C=w.C,x=b.x+SW,y=b.y+SW,W2=b.w-2*SW,H2=b.h-2*SW,cx=x+W2/2,cy=y+H2/2;
 const trees=n=>{for(let i=0;i<n;i++){const s=floor(R()*4),t=R();tree(w,s<2?x+t*W2:(s===2?x+8:x+W2-8),s<2?(s?y+8:y+H2-8):y+t*H2,15+R()*9,R)}};
 const T=b.type;
 if(T==='res'){const cut=(x,y,ww,h)=>{if((ww>165||h>165||(max(ww,h)>125&&R()<.45))&&max(ww,h)>100){const t=.4+R()*.2;if(ww>h){cut(x,y,ww*t,h);cut(x+ww*t,y,ww*(1-t),h)}else{cut(x,y,ww,h*t);cut(x,y+h*t,ww,h*(1-t))}}
   else if(R()<.07)tree(w,x+ww/2,y+h/2,22,R);else house(w,b,x+2,y+2,ww-4,h-4,R)};cut(x,y,W2,H2)}
 else if(T==='stupa'){w.tall.push({k:'stupa',x:cx,y:cy,r:min(W2,H2)*.36});w.bells.push({k:'wheel',x:cx,y:y+H2-4});const r=min(W2,H2)*.36;w.bld.push({circ:1,x:cx-r,y:cy-r,w:2*r,h:2*r,cx,cy,r,ghost:1});for(let i=0;i<8;i++){const a=i/8*TAU+.4,p={x:cx+cos(a)*r*1.35,y:cy+sin(a)*r*1.35,z:.1};w.poles.push(p);w.wires.push([{x:cx,y:cy,z:.36},p,2,1])}}
 else if(T==='pagoda'){const s=min(W2,H2)*.26;w.tall.push({k:'pagoda',x:cx,y:cy,r:s,n:2+floor(R()*2)});solid(w,cx-s*1.15,cy-s*1.15,s*2.3,s*2.3);w.bells.push({k:'bell',x:cx,y:y+H2-2});trees(5)}
 else if(T==='clock'){w.tall.push({k:'clock',x:cx,y:cy,r:26});solid(w,cx-30,cy-30,60,60);trees(6)}
 else if(T==='palace'){const pw=W2*.8,ph=H2*.4,px=cx-pw/2,py=cy-ph/2;w.tall.push({k:'palace',x:cx,y:cy,hw:pw/2,hh:ph/2,r:90});solid(w,px,py,pw,ph);trees(6)}
 else if(T==='gate'){w.tall.push({k:'gate',x:cx,y:cy,r:70,hw:92,hh:22});solid(w,cx-86,cy-20,44,40);solid(w,cx+42,cy-20,44,40);trees(4)}
 else if(T==='factory'){house(w,b,x+4,y+4,W2*.55,H2-8,R,'tin');house(w,b,x+W2*.62,y+H2*.45,W2*.36,H2*.5,R,'tin');const p={k:'chim',x:x+W2*.8,y:y+H2*.2,r:15};w.tall.push(p);w.smoke.push(p);solid(w,p.x-15,p.y-15,30,30)}
 else if(T==='pond'){const rx=W2*.44,ry=H2*.42;w.water.push({cx,cy,rx,ry,hit:(X,Y)=>((X-cx)/rx)**2+((Y-cy)/ry)**2<1});trees(6)}
 else if(T==='cricket'){w.crick.push({x:cx,y:cy});w.balls.push({x:cx+90,y:cy});trees(4)}
 else if(T==='park'||T==='bigpark'){w.balls.push({x:cx+50,y:cy+10});if(C.rhino&&T==='bigpark')w.rhinoAt=b;trees(T==='park'?13:8);for(let i=0;i<4;i++)tree(w,x+W2*(.25+R()*.5),y+H2*(.25+R()*.5),24,R)}
 else if(T==='field'){if(R()<.8)house(w,b,x+W2-95,y+5,88,78,R,'tile');trees(4)}
}
function house(w,b,x,y,ww,h,R,force){
 const C=w.C,z=force==='tin'?.12:.1+R()*R()*.24,roof=force||(R()<C.tile?'tile':'flat');
 const o={x,y,w:ww,h,z:roof==='tile'?min(z,.16):z,wall:pick(C.walls,R),roofc:pick(C.roofs,R),roof,det:[],lit:floor(R()*9)};
 if(roof==='flat'){const n=2+floor(R()*3);for(let i=0;i<n;i++)o.det.push({k:pick(['tank','tank','cloth','solar','pots','dish','room','rebar'],R),x:14+R()*max(1,ww-44),y:14+R()*max(1,h-40),c:pick(['#e2382c','#17a99f','#ffb81f','#f2689a','#f7f2e4'],R)})}
 w.bld.push(o);w.tall.push(o);o.edge=[];
 const bx=b.x+SW,by=b.y+SW,m=8;const S=o.edge;
 if(y<by+m)S.push('n');if(y+h>by+b.h-2*SW-m)S.push('s');if(x<bx+m)S.push('w');if(x+ww>bx+b.w-2*SW-m)S.push('e');
 for(const s of S)if(R()<.72&&b.type==='res'){const L=(s==='n'||s==='s'?ww:h)-10;w.awn.push({b:o,s,L,x:s==='w'?x:s==='e'?x+ww:x+ww/2,y:s==='n'?y:s==='s'?y+h:y+h/2,t:w.shops[w.awn.length%w.shops.length],c:pick(['#e2382c','#0f8f88','#e89a10','#d94f86','#2c58a8','#3b8a45'],R)})}
}

/* ---------- the whole country: cities at their real places, joined by highways ---------- */
const WX=l=>(l-79.9)*6500,WY=l=>(30.05-l)*7400;let CUR=null,onHw=false;
function genWorld(){
 const w={cities:[],hams:[],links:[],segs:[],grid:new Map(),w:54950,h:27800};const A=['nodes','edges','galli','blocks','bld','tall','water','props','poles','wires','places','holes','lamps','bells','crick'];for(const k of A)w[k]=[];
 for(const id in CITIES){const C=CITIES[id],q=genCity(id,0,0),c=genCity(id,round(WX(C.lon)-q.w/2),round(WY(C.lat)-q.h/2));w.cities.push(c)}
 w.city=id=>w.cities.find(c=>c.id===id);
 const R=rng(99),used=new Set();
 const exit=(c,t)=>{let best=null,bs=1e9;const nx=c.C.nx,ny=c.C.ny;for(const n of c.nodes){if(n.dead||used.has(n))continue;for(const [ok,dx,dy] of[[n.i===0&&!c.C.lake,-1,0],[n.i===nx-1,1,0],[n.j===0,0,-1],[n.j===ny-1,0,1]]){if(!ok)continue;const ax=t.cx-n.x,ay=t.cy-n.y,d=hypot(ax,ay),s=d*(1.6-(ax*dx+ay*dy)/d)+(n.i===0||n.i===nx-1?(n.j===0||n.j===ny-1?500:0):0);if(s<bs){bs=s;best={n,dx,dy}}}}used.add(best.n);return best};
 LINKS.forEach(([a,b,name],li)=>{const A1=w.city(a),B1=w.city(b),p=exit(A1,B1),q=exit(B1,A1),D=hypot(p.n.x-q.n.x,p.n.y-q.n.y),k=clamp(D*.36,450,2600),P=[[p.n.x,p.n.y],[p.n.x+p.dx*k,p.n.y+p.dy*k],[q.n.x+q.dx*k,q.n.y+q.dy*k],[q.n.x,q.n.y]],n=max(5,round(D/430)),pts=[p.n];
  const hill=min(1,terrainKind((p.n.x+q.n.x)/2,(p.n.y+q.n.y)/2).f*2.2);
  const at=t=>{const u=1-t;return[0,1].map(i=>u*u*u*P[0][i]+3*u*u*t*P[1][i]+3*u*t*t*P[2][i]+t*t*t*P[3][i])};
  for(let i=1;i<n;i++){const t=i/n,[x,y]=at(t),[x2,y2]=at(t+.01),l=hypot(x2-x,y2-y),o=sin(i*1.7+li)*190*hill*clamp(min(t,1-t)*6-.6,0,1);pts.push({hw:li,x:x-(y2-y)/l*o,y:y+(x2-x)/l*o,adj:[],id:1e5+li*200+i})}pts.push(q.n);
  const L={a,b,name,pts,len:0};for(let i=1;i<pts.length;i++){const s=pts[i-1],e=pts[i],len=hypot(s.x-e.x,s.y-e.y);s.adj.push(e);e.adj.push(s);w.edges.push({a:s,b:e,len,hw:L});w.segs.push([s.x,s.y,e.x,e.y]);L.len+=len;if(i<pts.length-1)w.nodes.push(e)}w.links.push(L)});
 for(const c of w.cities)for(const k of A)w[k].push(...c[k]);
 /* hamlets by the road */
 const sd=(x,y)=>{let m=1e9;for(const s of w.segs)if(abs(s[0]-x)<900&&abs(s[1]-y)<900)m=min(m,segD(x,y,s));return m};let tn=0;
 for(const L of w.links)for(let i=3;i<L.pts.length-3;i+=3){const a=L.pts[i],b=L.pts[i+1],len=hypot(b.x-a.x,b.y-a.y),ux=(b.x-a.x)/len,uy=(b.y-a.y)/len,mx=(a.x+b.x)/2,my=(a.y+b.y)/2;if(w.cities.some(c=>mx>c.OX-300&&mx<c.OX+c.w+300&&my>c.OY-300&&my<c.OY+c.h+300))continue;
  const C=terrainKind(mx,my).f>.85?CITIES.nam:CITIES.lum,h={rural:1,C:{...C,tile:.8},id:'h'+w.hams.length,cx:mx,cy:my,r:420};for(const k of A)h[k]=[];h.awn=[];h.smoke=[];h.balls=[];
  for(const s of[-1,1])for(let k=-1;k<=1;k++)if(R()<.72){const W3=62+R()*34,H3=58+R()*30,o=s*(HW+88+R()*50),x=mx+ux*k*135-uy*o,y=my+uy*k*135+ux*o;if(sd(x,y)<HW+66)continue;house(h,{x:-1e9,y:-1e9,w:4e9,h:4e9},x-W3/2,y-H3/2,W3,H3,R);if(R()<.6)tree(h,x+W3*.8,y+H3*.75,18,R)}
  const s=R()<.5?-1:1,o=s*(HW-16);h.places.push({x:mx-uy*o,y:my+ux*o,sx:mx-uy*s*(HW+16),sy:my+ux*s*(HW+16),a,b,block:{},cw:h,name:'Highway Tea No. '+ ++tn,type:'side',poi:'tea'});
  h.props.push({k:'stall',x:mx-uy*s*(HW+36)+ux*50,y:my+ux*s*(HW+36)+uy*50,hz:abs(ux)>abs(uy),c:'#c4122f',v:'#f2932a'});for(const k of A)w[k].push(...h[k]);w.hams.push(h)}
 /* nothing may stand on a highway */
 for(const L of[...w.cities,...w.hams,w]){const ok=(x,y,r)=>sd(x,y)>HW+r;L.tall=L.tall.filter(t=>t.k!=='tree'||ok(t.x,t.y,34));L.bld=L.bld.filter(b=>!(b.ghost&&b.w===10)||ok(b.x+5,b.y+5,34));L.poles=L.poles.filter(p=>!p.hwx)}
 for(const b of w.bld)for(let gx=floor((b.x-40)/CELL);gx<=floor((b.x+b.w+40)/CELL);gx++)for(let gy=floor((b.y-40)/CELL);gy<=floor((b.y+b.h+40)/CELL);gy++){const k=gx*1000+gy;(w.grid.get(k)||w.grid.set(k,[]).get(k)).push(b)}
 w.poi=k=>CUR.places.find(p=>p.poi===k)||CUR.places[0];return w}
const segD=(x,y,s)=>{const dx=s[2]-s[0],dy=s[3]-s[1],t=clamp(((x-s[0])*dx+(y-s[1])*dy)/(dx*dx+dy*dy),0,1);return hypot(x-s[0]-dx*t,y-s[1]-dy*t)};
/* which strip of Nepal is this? f runs from 0 at the southern plains to 1 at the northern peaks */
const NB=BORDER.slice(2,25),SB=BORDER.slice(28).concat([BORDER[0]]).reverse(),yAt=(L,x)=>{if(x<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(x<L[i][0])return lerp(L[i-1][1],L[i][1],(x-L[i-1][0])/((L[i][0]-L[i-1][0])||1));return L[L.length-1][1]};
function terrainKind(x,y){const lon=x/6500+79.9,lat=30.05-y/7400,s=yAt(SB,lon),n=yAt(NB,lon),f=clamp((lat-s)/(n-s),0,1.3);const d=clamp((min(lon-83.12-.1*sin(lat*17),84.58+.1*sin(lat*13)-lon))*7,0,1)*clamp((f-.62)*12,0,1);return{f,dry:d>.5,d}}
const vh2=(x,y)=>{const n=sin(x*127.1+y*311.7)*43758.5453;return n-floor(n)},vn=(x,y)=>{const i=floor(x),j=floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(vh2(i,j),vh2(i+1,j),a),lerp(vh2(i,j+1),vh2(i+1,j+1),a),b)};
/* ground height: flat on roads and in towns, hills everywhere else */
function hgt(x,y,segs=W.segs){let d=1e9;for(const c of W.cities){const L=c.C.lake?1560:0,dx=max(c.OX-L-x,0,x-c.OX-c.w),dy=max(c.OY-y,0,y-c.OY-c.h);if(dx<1100&&dy<1100)d=min(d,hypot(dx,dy)+130)}if(d<=130)return 0;for(const s of segs)if(min(s[0],s[2])-1000<x&&max(s[0],s[2])+1000>x&&min(s[1],s[3])-1000<y&&max(s[1],s[3])+1000>y)d=min(d,segD(x,y,s));if(d<=210)return 0;
 const {f}=terrainKind(x,y),k=clamp((d-210)/900,0,1),A=f<.16?34:f<.75?lerp(60,560,(f-.16)/.59):lerp(560,1900,clamp((f-.75)/.25,0,1)),n=vn(x/1500,y/1500)*.62+vn(x/560+9,y/560)*.27+vn(x/190,y/190+5)*.11;return A*k*k*(3-2*k)*(.18+n)}
const near=(x,y)=>W.grid.get(floor(x/CELL)*1000+floor(y/CELL))||[];
const inWater=(x,y)=>W.water.some(w=>w.hit(x,y));
const los=(ax,ay,bx,by)=>{const d=hypot(bx-ax,by-ay),n=d/22|0;for(let i=1;i<n;i++){const x=lerp(ax,bx,i/n),y=lerp(ay,by,i/n);for(const b of near(x,y))if(b.z&&x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)return false}return true};
/* push a circle out of solids; returns impact speed */
function shove(o,x,y,r){let hit=0;
 for(const b of near(x,y)){let nx,ny,p;
  if(b.circ){const dx=x-b.cx,dy=y-b.cy,d=hypot(dx,dy)||1;p=r+b.r-d;if(p<=0)continue;nx=dx/d;ny=dy/d}
  else{const qx=clamp(x,b.x,b.x+b.w),qy=clamp(y,b.y,b.y+b.h);let dx=x-qx,dy=y-qy,d=hypot(dx,dy);
   if(d>=r)continue;if(d>.01){nx=dx/d;ny=dy/d;p=r-d}else{const l=x-b.x,rr=b.x+b.w-x,t=y-b.y,u=b.y+b.h-y,m=min(l,rr,t,u);nx=m===l?-1:m===rr?1:0;ny=nx?0:m===t?-1:1;p=m+r}}
  o.x+=nx*p;o.y+=ny*p;x+=nx*p;y+=ny*p;const v=o.vx*nx+o.vy*ny;if(v<0){hit=max(hit,-v);o.vx-=nx*v*1.35;o.vy-=ny*v*1.35}}
 const m=30;if(x<m||y<m||x>W.w-m||y>W.h-m){o.x=clamp(o.x,m,W.w-m);o.y=clamp(o.y,m,W.h-m);o.vx*=.5;o.vy*=.5;o.edge=1}
 return hit}
const nearNode=(x,y)=>{let b=null,d=1e9;for(const n of W.nodes){if(n.dead)continue;const q=(n.x-x)**2+(n.y-y)**2;if(q<d){d=q;b=n}}return b};
function path(a,b){if(a===b)return[a];const dist=new Map([[a,0]]),prev=new Map(),open=new Set([a]);
 while(open.size){let c=null,m=1e9;for(const n of open)if(dist.get(n)<m){m=dist.get(n);c=n}open.delete(c);if(c===b)break;for(const n of c.adj){const d=m+hypot(n.x-c.x,n.y-c.y);if(d<(dist.get(n)??1e9)){dist.set(n,d);prev.set(n,c);open.add(n)}}}
 const r=[b];while(r[0]!==a&&prev.has(r[0]))r.unshift(prev.get(r[0]));return r}
/* path of points from anywhere to a place (or raw point) */
function route(x,y,pl){const e=pl.a?.adj?[pl.a,pl.b]:[nearNode(pl.x,pl.y)],n0=nearNode(x,y);let best=null,bl=1e9;
 for(const s of new Set([n0,...n0.adj]))for(const q of e){const p=path(s,q);let L=hypot(s.x-x,s.y-y)*1.05+hypot(q.x-pl.x,q.y-pl.y);for(let i=1;i<p.length;i++)L+=hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);if(L<bl){bl=L;best=p}}
 if(hypot(x-pl.x,y-pl.y)<260)return{pts:[],len:hypot(x-pl.x,y-pl.y)*1.2,nodes:best};
 return{pts:best,len:bl,nodes:best}}


/* ---------- ground painting ---------- */
function ground(g,x0,y0,x1,y1,R){
 const C=GW.C,vis=(x,y,w,h)=>x<x1&&y<y1&&x+w>x0&&y+h>y0,F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 F(C.grass,x0,y0,x1-x0,y1-y0);const DX=x1-x0,DY=y1-y0;
 /* paddy patchwork */
 const P=C.snow?['#e6ecef','#d9e3e8','#cfdbe0','#eef3f4','#c9d6cf']:C.dry?['#cfa66c','#c2965c','#d9b47e','#b98c56','#a9a35e']:C.tea?['#4f9a3f','#5aa648','#458c38','#67b050','#3f8434']:['#8fae4a','#a9bb54','#6f9a44','#c3b85c','#7fa84e'];
 for(let x=floor(x0/112)*112;x<x1;x+=112)for(let y=floor(y0/84)*84;y<y1;y+=84){const h=abs(sin(x*12.9+y*78.2)*43758)%1;F(P[floor(h*5)],x+2,y+2,108,80);g.strokeStyle='#0000000f';g.lineWidth=2;g.beginPath();for(let k=8;k<80;k+=9){g.moveTo(x+4,y+k);g.lineTo(x+106,y+k)}g.stroke()}
 if(GW.shore){const lk=(o,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x0-5,y0-5);for(let y=y0-5;y<=y1+10;y+=8)g.lineTo(GW.shore(y)+o,y);g.lineTo(x0-5,y1+10);if(GW.shore(y0)+60>x0)g.fill()};lk(46,'#d8c79a');lk(6,'#b9d6c0');lk(0,'#3d95a8');}
 const rd=C.road;
 for(const s of[...GW.galli]){const hz=s.a.y===s.b.y,x=hz?s.a.x+HW:s.a.x-HW,y=hz?s.a.y-HW:s.a.y+HW,w=hz?s.b.x-s.a.x-2*HW:2*HW,h=hz?2*HW:s.b.y-s.a.y-2*HW;if(!vis(x,y,w,h))continue;F('#b98262',x,y,w,h);g.strokeStyle='#8f5d45';g.lineWidth=1;g.beginPath();for(let q=y,r=0;q<y+h;q+=10,r++){g.moveTo(x,q);g.lineTo(x+w,q);for(let p=x+(r%2)*10;p<x+w;p+=20){g.moveTo(p,q);g.lineTo(p,q+10)}}g.stroke()}
 for(const e of GW.edges){const hz=e.a.y===e.b.y,x=min(e.a.x,e.b.x)-HW,y=min(e.a.y,e.b.y)-HW,w=(hz?e.len:0)+2*HW,h=(hz?0:e.len)+2*HW;if(!vis(x-14,y-14,w+28,h+28))continue;F('#a39272',x-12,y-12,w+24,h+24)}
 for(const e of GW.edges){const hz=e.a.y===e.b.y,x=e.a.x-HW,y=e.a.y-HW,w=(hz?e.len:0)+2*HW,h=(hz?0:e.len)+2*HW;if(vis(x,y,w,h))F(rd,x,y,w,h)}
 for(const e of GW.edges){const hz=e.a.y===e.b.y,x=e.a.x,y=e.a.y;if(!vis(x-HW,y-HW,(hz?e.len:0)+2*HW,(hz?0:e.len)+2*HW))continue;
  g.fillStyle='#00000012';for(const o of[-LANE,LANE])hz?g.fillRect(x+HW,y+o-15,e.len-2*HW,8):g.fillRect(x+o-15,y+HW,8,e.len-2*HW);
  for(const o of[-LANE,LANE])hz?g.fillRect(x+HW,y+o+7,e.len-2*HW,8):g.fillRect(x+o+7,y+HW,8,e.len-2*HW);
  g.fillStyle='#efe9d2';for(let t=HW+34;t<e.len-HW-30;t+=40)hz?g.fillRect(x+t,y-1.5,20,3):g.fillRect(x-1.5,y+t,3,20);
  for(const [n,s] of[[e.a,1],[e.b,-1]])if(n.adj.length>2)for(let q=-HW+7;q<HW-8;q+=16)hz?g.fillRect(n.x+s*(HW+4)+(s<0?-20:0),y+q,20,8):g.fillRect(x+q,n.y+s*(HW+4)+(s<0?-20:0),8,20)}
 for(let i=0;i<DX*DY/2900;i++){g.fillStyle=R()<.5?'#00000009':'#ffffff08';g.beginPath();g.ellipse(x0+R()*DX,y0+R()*DY,4+R()*22,3+R()*12,R()*3,0,TAU);g.fill()}
 for(const h of GW.holes)if(vis(h.x-20,h.y-20,40,40)){g.fillStyle='#3a3530';g.beginPath();g.ellipse(h.x,h.y,h.r+3,h.r,1,0,TAU);g.fill();g.fillStyle='#7d6a50';g.beginPath();g.ellipse(h.x+1,h.y+1,h.r,h.r-3,1,0,TAU);g.fill();g.fillStyle='#b9a98c';g.beginPath();g.ellipse(h.x-2,h.y-2,h.r*.45,h.r*.22,1,0,TAU);g.fill()}
 for(const b of GW.blocks){if(!vis(b.x-4,b.y-4,b.w+40,b.h+40))continue;const T=b.type;
  F('#c9bda6',b.x,b.y,b.w,b.h);g.strokeStyle='#ab9f8a';g.lineWidth=1;g.beginPath();for(let q=b.x;q<b.x+b.w;q+=17){g.moveTo(q,b.y);g.lineTo(q,b.y+b.h)}for(let q=b.y;q<b.y+b.h;q+=17){g.moveTo(b.x,q);g.lineTo(b.x+b.w,q)}g.stroke();
  g.lineWidth=5;g.strokeStyle='#26242b';g.strokeRect(b.x+1,b.y+1,b.w-2,b.h-2);g.strokeStyle='#f0c52e';g.setLineDash([17,17]);g.strokeRect(b.x+1,b.y+1,b.w-2,b.h-2);g.setLineDash([]);
  const x=b.x+SW,y=b.y+SW,w=b.w-2*SW,h=b.h-2*SW,cx=x+w/2,cy=y+h/2,el=(c,rx,ry,X=cx,Y=cy)=>{g.fillStyle=c;g.beginPath();g.ellipse(X,Y,rx,ry,0,0,TAU);g.fill()};
  if(T==='res')F('#8f7f69',x,y,w,h);
  else if(T==='park'||T==='bigpark'){F('#7cab4c',x,y,w,h);g.strokeStyle='#d9c08a';g.lineWidth=16;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx+40,cy-30,x+w,y+h);g.moveTo(x+w,y);g.quadraticCurveTo(cx-30,cy,x,y+h);g.stroke();el('#d9c08a',38,38);el('#e2382c',22,22);el('#fff2d3',14,14);if(T==='bigpark'){g.strokeStyle='#fff8';g.lineWidth=5;g.beginPath();g.arc(cx,cy,70,0,TAU);g.stroke()}}
  else if(T==='field'){for(let k=0,q=y;q<y+h;q+=46,k++){F(P[k%5],x,q,w,43);g.fillStyle='#2f6b2f55';for(let a=x+6;a<x+w;a+=10)for(let c=q+7;c<q+40;c+=11)g.fillRect(a+(k%2)*4,c,3,5)}}
  else if(T==='pond'){F('#8db257',x,y,w,h);el('#cbb68a',w*.49,h*.475);el('#a8855e',w*.465,h*.445);el('#4a9a9a',w*.44,h*.42);el('#3a8790',w*.34,h*.32);for(let k=0;k<9;k++){const a=R()*TAU;el('#5fa24a',9,7,cx+cos(a)*w*.35,cy+sin(a)*h*.33)}}
  else if(T==='cricket'){F('#c9ac74',x,y,w,h);el('#a7b25a',w*.47,h*.47);el('#c9ac74',w*.2,h*.24);F('#e6d3a0',cx-8,cy-44,16,88);F('#fff',cx-9,cy-36,18,2);F('#fff',cx-9,cy+34,18,2);g.strokeStyle='#fff';g.setLineDash([8,8]);g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,w*.45,h*.45,0,0,TAU);g.stroke();g.setLineDash([])}
  else if(T==='factory')F('#a59a88',x,y,w,h);
  else{F('#c97f5c',x,y,w,h);g.strokeStyle='#a9634533';g.lineWidth=2;g.beginPath();for(let q=y;q<y+h;q+=14){g.moveTo(x,q);g.lineTo(x+w,q)}g.stroke();for(let r=min(w,h)*.48;r>30;r-=26){g.strokeStyle='#e8b48c66';g.lineWidth=3;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke()}}
 }
}

/* ---------- map picture of one town (shared by minimap and town map) ---------- */
let GW=null;const MS=.3;
function paintMap(c){if(c.pic)return c.pic;GW=c;const q=document.createElement('canvas');q.width=c.w*MS;q.height=c.h*MS;const g=q.getContext('2d');g.scale(MS,MS);g.translate(-c.OX,-c.OY);g.fillStyle=c.C.snow?'#cfdadd':c.C.dry?'#c79c62':'#6f9a4c';g.fillRect(c.OX,c.OY,c.w,c.h);
 if(c.shore){g.fillStyle='#2f8fab';g.beginPath();g.moveTo(c.OX-9,c.y0);for(let y=c.y0;y<=c.y1;y+=20)g.lineTo(max(c.OX-9,c.shore(y)),y);g.lineTo(c.OX-9,c.y1);g.fill()}
 g.lineCap='square';g.strokeStyle='#c79a72';g.lineWidth=2*HW-30;for(const s of c.galli){g.beginPath();g.moveTo(s.a.x,s.a.y);g.lineTo(s.b.x,s.b.y);g.stroke()}
 const col={res:'#e6d8bd',park:'#8abf57',bigpark:'#8abf57',field:'#b3c75f',pond:'#8abf57',cricket:'#c4b46c',factory:'#b9b3aa'};
 for(const b of c.blocks){g.fillStyle=col[b.type]||'#e8916a';g.fillRect(b.x,b.y,b.w,b.h)}
 g.fillStyle='#bfa787';for(const b of c.bld)if(b.z)g.fillRect(b.x,b.y,b.w,b.h);
 g.fillStyle='#2f8fab';for(const w of c.water)if(w.cx){g.beginPath();g.ellipse(w.cx,w.cy,w.rx,w.ry,0,0,TAU);g.fill()}
 g.strokeStyle='#ffffff';g.lineWidth=2*HW-6;for(const e of c.edges){g.beginPath();g.moveTo(e.a.x,e.a.y);g.lineTo(e.b.x,e.b.y);g.stroke()}
 return c.pic=q}
