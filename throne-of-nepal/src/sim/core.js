// Game state, helpers, modifiers, characters and setup. State `S` is plain JSON so it can be saved directly.
import * as W from '../data/world.js';
import {REALMS,SCENARIOS,parseOwn} from '../data/scenarios.js';
export const G={S:null,P:[],byName:{},ui:null,cache:{},diff:1};
export const REB='REB',YDAYS=360;
export const clamp=(v,a,b)=>v<a?a:v>b?b:v, r1=v=>Math.round(v*10)/10;
export function rnd(){let t=G.S.seed=(G.S.seed+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;}
export const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)), pick=a=>a[Math.floor(rnd()*a.length)], chance=p=>rnd()<p;
export const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
export const nat=t=>G.S.N[t], me=()=>G.S.N[G.S.player], ruler=t=>G.S.C[nat(t)?.ruler], chr=id=>G.S.C[id], prov=i=>G.S.P[i], pid=n=>G.byName[n];
export const alive=()=>Object.keys(G.S.N).filter(t=>G.S.N[t].alive);
export const owned=t=>G.cache.own?.[t]||[];
export function reindex(){const o={};G.S.P.forEach((p,i)=>(o[p.o]??=[]).push(i));G.cache={own:o,mod:{}};}
export const dirty=t=>{if(t)delete G.cache.mod[t];else G.cache.mod={};};
export const pdev=p=>p.dt+p.dp+p.dm, ndev=t=>owned(t).reduce((s,i)=>s+pdev(prov(i)),0);
export const age=c=>Math.floor((G.S.day-c.b)/YDAYS);
export const season=()=>{const m=G.S.m;return m>=6&&m<=9?'monsoon':m==12||m<=2?'winter':m<=5?'spring':'autumn';};
export const seasonNp={monsoon:'बर्खा · Monsoon',winter:'हिउँद · Winter',spring:'बसन्त · Spring',autumn:'शरद · Autumn'};
export function log(txt,type='info',tag,loc){const S=G.S;if(tag&&tag!==S.player&&type!=='world')return;S.log.unshift({t:`${S.d} ${MONTHS[S.m-1].slice(0,3)} ${S.y}`,x:txt,k:type,loc});if(S.log.length>250)S.log.pop();G.ui?.onLog?.(S.log[0]);}
export const nm=t=>t===REB?'Rebels':nat(t)?.name||REALMS[t]?.name||t;
// ---------- modifiers
export function mods(t){
 if(G.cache.mod[t])return G.cache.mod[t];
 const n=nat(t),m={};if(!n)return m;const add=(e,k=1)=>{for(const a in e)m[a]=(m[a]||0)+e[a]*k;};
 const src=G.cache.src??={};
 if(W.NATID[t])add(W.NATID[t][1]);add(W.RELIGIONS[n.rel].eff);
 for(const c of['adm','dip','mil'])add(W.TECH[c].eff,n.tech[c]);
 for(const g in n.ideas)for(let i=0;i<n.ideas[g];i++)add(W.IDEAS[g].l[i][1]);
 const ru=chr(n.ruler);if(ru){for(const tr of ru.tr)add(W.TRAITS[tr][2]);if(ru.focus)add(W.FOCUS[ru.focus][2]);}
 const cs=(r,k)=>{const c=chr(n.council[r]);return c?c.sk[k]:0;};
 add({tax:cs('kaji',2)*.007,adm:cs('kaji',2)*.05,morale:cs('senapati',1)*.006,mil:cs('senapati',1)*.05,improve:cs('vakil',0)*.02,dip:cs('vakil',0)*.05,trade:cs('khajanchi',2)*.01,build:-cs('khajanchi',2)*.004,legit:cs('rajguru',4)*.05,tech:-cs('rajguru',4)*.004,spy:cs('jasus',3)*.025});
 for(const x of n.mods)add(x.e);
 for(const e in n.privs)for(const id of n.privs[e]){const p=W.PRIVS[e].find(q=>q[0]===id);if(p)add(p[3]);}
 for(const i of owned(t)){const b=prov(i).b;for(const k in b){const B=W.BUILDINGS[k];if(B?.nat)add(B.nat);}}
 add({unrest:-n.stab,tax:n.stab*.02,legit:0});
 if(n.pres>0)add({morale:n.pres*.001,diprep:n.pres*.01});else add({morale:n.pres*.001});
 add({unrest:(50-n.legit)*.03+n.wex*.16});
 const lo=n.loy;add({morale:lo.nobles>60?.05:lo.nobles<30?-.1:0,manp:lo.nobles>60?.1:0,tech:lo.clergy>60?-.05:0,legit:lo.clergy<30?-.6:0,trade:lo.merchants>60?.1:lo.merchants<30?-.15:0,tax:lo.raiti>60?.05:lo.raiti<30?-.1:0,unrest:lo.raiti<30?2:lo.raiti>65?-1:0});
 if(n.gold<0)add({morale:-.15,unrest:1});
 if(n.regency)add({legit:-.5,adm:-.3});
 const od=overext(t);if(od>0)add({unrest:clamp(od/(20+ndev(t)*.25),0,2.5)*2.6,diprep:-od*.02});
 if(t!==G.S.player&&G.S.hist&&(t==='GOR'||t==='NEP')&&G.S.y<1812&&G.S.y>=1743)add({morale:.2,disc:.08,manp:.5,siege:.3,tax:.4,core:-.3,ae:-.3});
 if(t!==G.S.player&&G.diff!==1)add({manp:(G.diff-1)*.5,tax:(G.diff-1)*.5,morale:(G.diff-1)*.15});
 return G.cache.mod[t]=m;}
export const M=(t,k)=>mods(t)[k]||0;
export const overext=t=>{let s=0;for(const i of owned(t)){const p=prov(i);if(!p.cores.includes(t))s+=pdev(p);}return s;};
// ---------- economy figures
export const provMul=(p,k)=>{let v=1;for(const b in p.b){const e=W.BUILDINGS[b]?.eff;if(e?.[k])v+=e[k];}return v;};
export const provTax=i=>{const p=prov(i);return p.c!==p.o?0:p.dt*.17*provMul(p,'tax')*(.25+.75*p.ctrl/100);};
export const provProd=i=>{const p=prov(i);return p.c!==p.o?0:p.dp*.055*W.GOODS[p.good][1]*provMul(p,'prod')*(.25+.75*p.ctrl/100);};
export const provMan=i=>{const p=prov(i);return p.c!==p.o?0:p.dm*220*provMul(p,'manp')*(.3+.7*p.ctrl/100);};
export const ROUTES=[ // historic trade routes between Tibet and the plains
 {n:'Kerung Road',np:'केरुङ',v:9,p:['Shigatse','Dzongka','Kyirong','Rasuwagadhi','Dhunche','Nuwakot','Kathmandu','Chisapani','Makwanpur','Parsa','Bettiah','Patna']},
 {n:'Kuti Road',np:'कुती',v:9,p:['Lhasa','Gyantse','Sakya','Tingri','Kuti','Listi','Chautara','Banepa','Bhaktapur','Patan','Thankot','Chisapani','Makwanpur','Bara','Patna']},
 {n:'Kali Gandaki Salt Road',np:'नुन बाटो',v:7,p:['Drongpa','Lo Manthang','Kagbeni','Thak','Beni','Baglung','Galkot','Gulmi','Palpa','Butwal','Gorakhpur']},
 {n:'Walung Pass',np:'वलुङ',v:4,p:['Shigatse','Dingkye','Walungchung','Taplejung','Terhathum','Dhankuta','Vijayapur','Morang','Purnia']},
 {n:'Karnali Trail',np:'कर्णाली',v:4,p:['Ngari','Purang','Humla','Gamgadhi','Sinja','Jumla','Kalikot','Dullu','Surkhet','Banke','Bahraich']},
 {n:'Mahakali Trail',np:'महाकाली',v:3.5,p:['Purang','Byans','Darchula','Baitadi','Ajaymerukot','Brahmadev','Pilibhit']},
 {n:'Hill Highway',np:'मूलबाटो',v:4,p:['Kathmandu','Dhading','Gorkha','Tanahun','Kaski','Kusma','Baglung','Musikot','Pyuthan','Salyan','Jajarkot','Dailekh','Achham','Doti']},
 {n:'Chumbi Road',np:'चुम्बी',v:5,p:['Lhasa','Gyantse','Phari','Lachung','Rabdentse','Darjeeling','Baikunthapur','Rangpur']}];
export const provTrade=i=>{const p=prov(i);if(p.c!==p.o)return 0;let v=0;for(const r of G.routes)if(r.ids.includes(i))v+=r.v*(r.live)/r.ids.length*1.5;v+=W.GOODS[p.good][1]*.03*p.dp**.6;return v*provMul(p,'trade')*(.4+.6*p.ctrl/100);};
export function updateRoutes(){for(const r of G.routes){let bl=0;for(let k=1;k<r.ids.length;k++){const a=prov(r.ids[k-1]).o,b=prov(r.ids[k]).o;if(a!==b&&(atWar(a,b)||nat(a)?.embargo?.includes(b)||nat(b)?.embargo?.includes(a)))bl++;}r.live=Math.max(.25,1-bl*.3)*(season()==='winter'?.7:season()==='monsoon'?.85:1);}}
export const flimit=t=>{let v=5;for(const i of owned(t))if(prov(i).c===t)v+=pdev(prov(i))*.42*(.4+.6*prov(i).ctrl/100);return Math.floor(v*(1+M(t,'manp')*.3))+(nat(t)?.off?.fl||0);};
export const armiesOf=t=>Object.values(G.S.A).filter(a=>a.o===t);
export const men=a=>{let s=0;for(const k in a.u)s+=a.u[k];return s;}, regs=a=>{let s=0;for(const k in a.r)s+=a.r[k];return s;};
export const totMen=t=>armiesOf(t).reduce((s,a)=>s+men(a),0), totRegs=t=>armiesOf(t).reduce((s,a)=>s+regs(a),0)+(nat(t)?.queue.reduce((s,q)=>s+q.n,0)||0);
export function budget(t){const n=nat(t),b={tax:2.2,prod:0,trade:0,vassal:0,army:0,forts:0,court:0,lord:0,interest:0,build:0};
 for(const i of owned(t)){b.tax+=provTax(i);b.prod+=provProd(i);b.trade+=provTrade(i);b.forts+=Math.max(0,prov(i).fort-1)*.12;}
 b.tax*=(1+M(t,'tax'))*[.7,1,1.35][n.taxl];b.prod*=1+M(t,'prod');b.trade*=1+M(t,'trade');
 for(const a of armiesOf(t))for(const k in a.u)b.army+=W.UNITS[k].up*a.u[k]/100;b.army*=(1+M(t,'maint'))*[.5,1][n.maint];const fl=flimit(t),tr=totRegs(t);if(tr>fl)b.army*=1+(tr-fl)/fl*1.5;
 b.court=(Object.values(n.council).filter(Boolean).length*.12+.3)+.011*ndev(t)**1.33;b.interest=n.loans*.6;
 const gross=b.tax+b.prod+b.trade;if(n.lord)b.lord=gross*.2;for(const v of vassals(t)){let g=2;for(const i of owned(v))g+=provTax(i)+provProd(i);b.vassal+=g*.2;}
 b.off=n.off?.inc||0;b.inc=gross+b.vassal+b.off;b.exp=b.army+b.forts+b.court+b.lord+b.interest;b.net=b.inc-b.exp;return b;}
export const vassals=t=>alive().filter(v=>nat(v).lord===t);
export const manMax=t=>Math.round((400+owned(t).reduce((s,i)=>s+provMan(i),0))*(1+M(t,'manp')))+(nat(t).off?.man||0);
// ---------- diplomacy basics
export const atWar=(a,b)=>{if(a===b)return false;if(a===REB||b===REB)return true;for(const w of G.S.W){const A=w.a.includes(a),D=w.d.includes(a);if(A&&w.d.includes(b)||D&&w.a.includes(b))return true;}return false;};
export const warsOf=t=>G.S.W.filter(w=>w.a.includes(t)||w.d.includes(t));
export const allied=(a,b)=>!!nat(a)?.allies.includes(b);
export const truce=(a,b)=>(nat(a)?.truce[b]||0)>G.S.day;
export const opmod=(a,b,k,v,dec=0)=>{const n=nat(a);if(!n||a===b)return;const o=(n.op[b]??={});o[k]=[v,dec];};
export const opadd=(a,b,k,v,dec=2,cap=100)=>{const n=nat(a);if(!n)return;const o=(n.op[b]??={});o[k]=[clamp((o[k]?.[0]||0)+v,-cap,cap),dec];};
export function opinionParts(a,b){const A=nat(a),B=nat(b),o=[];if(!A||!B)return o;if(allied(a,b))o.push(['Alliance',40]);if(A.rivals.includes(b))o.push(['Rivals',-60]);if(B.rivals.includes(a))o.push(['Rivalled by them',-30]);if(A.marr.includes(b))o.push(['Marriage ties',20]);if(A.mit.includes(b))o.push(['Mit brotherhood',30]);if(A.lord===b)o.push(['Suzerain',15]);if(B.lord===a)o.push(['Vassal',20]);
 if(A.rel===B.rel)o.push(['Same faith',8]);if(A.dyn===B.dyn)o.push(['Same dynasty',12]);const rb=ruler(b);if(rb?.tr.includes('honest'))o.push(['Honest ruler',5]);if(rb?.tr.includes('cruel'))o.push(['Cruel ruler',-10]);if(atWar(a,b))o.push(['At war',-60]);const dr=M(b,'diprep');if(dr)o.push(['Reputation',Math.round(dr*3)]);
 if(isNbr(a,b)&&!allied(a,b))o.push(['Border friction',-10]);
 for(const k in A.op[b]||{})o.push([k,Math.round(A.op[b][k][0])]);return o;}
export const opinion=(a,b)=>clamp(opinionParts(a,b).reduce((s,x)=>s+x[1],0),-200,200);
export const nbrs=t=>{const s=new Set();for(const i of owned(t))for(const[j]of G.P[i].adj){const o=prov(j).o;if(o!==t&&o)s.add(o);}return[...s];};
export const isNbr=(a,b)=>{const c=(G.cache.nb??={});return(c[a]??=new Set(nbrs(a))).has(b);};
export const power=t=>{let s=0;for(const a of armiesOf(t))for(const k in a.u)s+=a.u[k]*(W.UNITS[k].fire+W.UNITS[k].shock)/1.7;const n=nat(t);return(s+n.manp*.35)*(1+M(t,'morale')*.6+M(t,'disc'));};
export const sidePower=(t,def)=>{let p=power(t);for(const v of vassals(t))p+=power(v)*.8;if(def){for(const a of nat(t).allies)p+=power(a)*.6;if(nat(t).lord)p+=power(nat(t).lord)*.8;}return p;};
// ---------- characters
const SK='dmsil';
export function mkChar(o){const S=G.S,id='c'+S.nid++;const g=W.NAMES[o.nm]||W.NAMES.khas,sex=o.sex||'m';const yrs=o.age??ri(20,45);
 const c={id,n:o.name||pick(g[sex]),dyn:o.dyn||'',sx:sex,b:S.day-Math.floor(yrs*YDAYS)-ri(0,300),nat:o.nat,sk:o.sk||[0,0,0,0,0].map(()=>clamp(Math.round(3+rnd()*6+rnd()*6),1,18)),tr:o.tr?[...o.tr]:[],nm:o.nm,hl:o.hl??ri(5,8),op:o.op??ri(35,65),ps:ri(0,1e6),role:o.role||'court',h:o.h?1:0,par:o.par||[],sp:null,kids:[]};
 if(!o.tr&&yrs>=16){const k=ri(1,3),T=Object.keys(W.TRAITS).filter(x=>!['mad','genius','coinmaster','architect'].includes(x));for(let i=0;i<k;i++)addTrait(c,pick(T));if(chance(.02))addTrait(c,'genius');}
 S.C[id]=c;return c;}
export function addTrait(c,t){if(!c||c.tr.includes(t)||c.tr.length>=6)return false;const op=W.TRAITS[t][3];if(op)c.tr=c.tr.filter(x=>x!==op);c.tr.push(t);dirty(c.nat);return true;}
export const sk=(c,k)=>{const i=SK.indexOf(k);let v=c.sk[i];for(const t of c.tr)v+=W.TRAITS[t][1][k]||0;return clamp(v,0,25);};
export const cname=c=>c?`${c.n}${c.dyn&&!c.n.includes(c.dyn)?' '+c.dyn:''}`:'—';
export const courtOf=t=>Object.values(G.S.C).filter(c=>c.nat===t&&!c.dead);
export const title=t=>{const n=nat(t),g=n.gov,k=n.kingTitle;if(k)return k;return({Company:'Governor-General',Theocracy:'Regent of Tibet','Druk Desi':'Druk Desi',Chogyal:'Chogyal',Gyalpo:'Gyalpo',Subah:'Nawab',Badshahi:'Padishah',Sultanate:'Sultan',Confederacy:n.nm==='kirat'?'Hang':'Mukhiya',Adhirajya:'Maharajadhiraja',Samrajya:'Samrat',Thakurai:'Raja'})[g]||'Maharaja';};
export function marry(a,b){a.sp=b.id;b.sp=a.id;}
export function death(c,why='of illness'){if(c.dead)return;const S=G.S,n=nat(c.nat);c.dead=S.day;c.why=why;if(!n)return;for(const r in n.council)if(n.council[r]===c.id)n.council[r]=null;for(const a of Object.values(S.A))if(a.gen===c.id)a.gen=null;if(c.sp&&chr(c.sp))chr(c.sp).sp=null;
 S.plots=S.plots.filter(p=>p.tgt!==c.id);
 if(n.ruler===c.id)succession(c.nat,c,why);else if(n.heir===c.id){n.heir=null;pickHeir(c.nat);log(`${cname(c)}, heir of ${n.name}, has died ${why}.`,'court',c.nat);}else if(c.nat===S.player)log(`${cname(c)} has died ${why}.`,'court',c.nat);dirty(c.nat);}
export function pickHeir(t){const n=nat(t);const ru=chr(n.ruler);if(n.heir&&chr(n.heir)&&!chr(n.heir).dead)return chr(n.heir);const kin=courtOf(t).filter(c=>c.id!==n.ruler&&c.kin&&c.sx==='m');const kids=kin.filter(c=>ru&&c.par.includes(n.ruler)).sort((a,b)=>a.b-b.b);const h=kids[0]||kin.sort((a,b)=>a.b-b.b)[0];n.heir=h?h.id:null;return h;}
export function succession(t,old,why){const n=nat(t),S=G.S;let h=pickHeir(t);const crisis=!h;if(!h){h=mkChar({nm:n.nm,dyn:n.dyn,nat:t,age:ri(18,40),role:'royal'});h.kin=1;}
 n.ruler=h.id;n.heir=null;h.role='ruler';h.focus=null;n.reign=S.day;pickHeir(t);n.legit=clamp(crisis?30:h.sx==='f'?45:55+(n.legit-50)*.3+M(t,'legit')*4,10,95);if(crisis)n.stab=clamp(n.stab-1,-3,3);n.pres=clamp(n.pres*.7,-100,100);n.regency=age(h)<16;dirty(t);
 for(const c of courtOf(t))if(c.id!==h.id)c.op=clamp(c.op+ri(-15,10),0,100);n.reigns.push([cname(old),S.y,why]);
 if(t===S.player){log(`${title(t)} ${cname(old)} has died ${why}. ${cname(h)} takes the throne.`,'crown',t);S.pend.push({id:'_succ',d:{old:old.id,neu:h.id,crisis}});}else if(isNbr(t,S.player)||allied(t,S.player))log(`${cname(h)} now rules ${n.name}.`,'world',t);}
export function mkFamily(t,data){const S=G.S,n=nat(t);const mk=(r,role,kin)=>{const c=mkChar({name:r.name,nm:n.nm,dyn:kin?n.dyn:(r.clan||''),nat:t,age:S.y-r.born,sk:r.sk,tr:r.tr,sex:r.sex,h:1,role,hl:7});c.kin=kin?1:0;c.op=60;return c;};
 const ru=data?.r?mk(data.r,'ruler',1):Object.assign(mkChar({nm:n.nm,dyn:n.dyn,nat:t,age:ri(24,50),role:'ruler'}),{kin:1});n.ruler=ru.id;n.regency=age(ru)<16;
 if(age(ru)>=16){const sp=data?.sp?mk({...data.sp,sex:'f'},'spouse',0):mkChar({nm:n.nm,sex:'f',nat:t,age:Math.max(17,age(ru)-ri(1,8)),role:'spouse'});marry(ru,sp);}
 if(data?.heir){const h=mk(data.heir,'royal',1);if(data.heir.rel==='son'){h.par=[ru.id];ru.kids.push(h.id);}n.heir=h.id;}else if(age(ru)>24&&chance(.75)){const h=mkChar({nm:n.nm,dyn:n.dyn,nat:t,age:clamp(age(ru)-ri(20,26),1,30),role:'royal',par:[ru.id]});h.kin=1;ru.kids.push(h.id);n.heir=h.id;}
 for(const c of data?.c||[]){const x=mk(c,'court',c.clan===n.dyn);if(c.role)n.council[c.role]=x.id;}
 const cl=n.nm==='khas'||n.nm==='hill'?W.CLANS:n.nm==='newar'?W.CLANSN:null;const want=t===S.player?9:5;
 while(courtOf(t).filter(c=>c.role==='court').length<want)newCourtier(t);
 for(const r in W.COUNCIL)if(!n.council[r])autoCouncil(t,r);pickHeir(t);}
export function newCourtier(t,o={}){const n=nat(t),cl=n.nm==='newar'?W.CLANSN:['khas','hill','tarai'].includes(n.nm)?W.CLANS:null;return mkChar({nm:n.nm,dyn:cl?pick(cl):'',nat:t,age:ri(20,48),...o});}
export function autoCouncil(t,r){const n=nat(t),k=W.COUNCIL[r][2],used=new Set(Object.values(n.council));const c=courtOf(t).filter(c=>c.role==='court'&&!used.has(c.id)&&!c.jail&&age(c)>=16).sort((a,b)=>sk(b,k)-sk(a,k))[0];if(c)n.council[r]=c.id;dirty(t);}
// ---------- setup
export function init(map){G.P=map.provs;G.P.forEach((p,i)=>{p.id=i;G.byName[p.name]=i;});G.routes=ROUTES.map(r=>({...r,ids:r.p.map(pid),live:1}));}
export const ownership=id=>{const s=SCENARIOS.find(x=>x.id===id);return{...(s.base?ownership(s.base):{}),...parseOwn(s.own)};};
export function mkNation(t,tech=3){const R=REALMS[t];return{tag:t,name:R.name,np:R.np,dyn:R.dyn,col:R.col,emb:R.emb,nm:R.nm,gov:R.gov,rel:R.rel,cap:null,alive:true,gold:60,manp:800,pres:0,legit:60,stab:1,adm:60,dip:60,mil:60,tech:{adm:tech,dip:tech,mil:tech},ideas:{},allies:[],rivals:[],marr:[],mit:[],lord:null,op:{},truce:{},claims:[],mods:[],privs:{},loy:{nobles:50,clergy:50,merchants:50,raiti:50},council:{kaji:null,senapati:null,vakil:null,khajanchi:null,rajguru:null,jasus:null},ruler:null,heir:null,wex:0,loans:0,taxl:1,maint:1,queue:[],done:[],flags:{},reigns:[],embargo:[],dipl:{},hist:[],aiT:0};}
export function newGame(sc,player,opt={}){const s=SCENARIOS.find(x=>x.id===sc);
 const S=G.S={v:1,seed:opt.seed??(Date.now()&0x7fffffff),scen:sc,player,y:s.y,m:s.m,d:1,day:0,N:{},P:[],C:{},A:{},W:[],B:[],nid:1,log:[],plots:[],pend:[],fired:{},flags:{},diff:opt.diff??1,hist:opt.hist??true,score:0,started:s.y};
 S.day=s.y*YDAYS+(s.m-1)*30;G.diff=S.diff;const own=ownership(sc);
 G.P.forEach((p,i)=>{const o=own[p.name];const era=sc==='1382'?.75:sc==='1482'?.85:sc==='1559'?.92:sc==='1814'?1.1:1;const d=Math.max(3,Math.round(p.dev*era+1));const m=Math.max(1,Math.round(d*(p.ter==='plains'||p.cul==='newar'?.2:.36))),t=Math.max(1,Math.round((d-m)*.52));
  S.P.push({o,c:o,dt:t,dp:Math.max(1,d-m-t),dm:m,cul:p.cul,rel:o==='BEN'&&p.cul==='bengali'?'islam':W.CULREL[p.cul],good:p.name==='Ilam'&&s.y<1860?'cardamom':p.name==='Darjeeling'&&s.y<1840?'timber':p.good,fort:p.fort,b:{},ctrl:100,cores:[o],rev:0,sg:null,un:0});
  if(p.fort>=2)S.P[i].b.mandir=1;if(p.dev>=15)S.P[i].b.bazaar=1;});
 for(const c of['Kathmandu','Patan','Bhaktapur'])if(s.y>1500){S.P[pid(c)].b.dhunge=1;}
 for(const t of new Set(Object.values(own))){const big=['DEL','BEN','AWA','ROH','JAU','TIB','EIC'].includes(t);S.N[t]=mkNation(t,s.tech[t]??(big?s.tech.big:s.tech.hill));}
 reindex();
 if(sc==='1814')S.N.EIC.off={inc:150,fl:270,man:32000};
 for(const t in S.N){const n=S.N[t],c=pid(REALMS[t].cap);n.cap=own[REALMS[t].cap]===t?c:owned(t).sort((a,b)=>pdev(prov(b))-pdev(prov(a)))[0];if(!prov(n.cap).fort)prov(n.cap).fort=1;}
 for(const v in s.vas)S.N[v].lord=s.vas[v];const l2=(k,a,b)=>{S.N[a][k].push(b);S.N[b][k].push(a);};for(const[a,b]of s.ally)l2('allies',a,b);for(const[a,b]of s.rival){l2('rivals',a,b);}
 for(const t in S.N){mkFamily(t,s.r[t]);const n=S.N[t];n.manp=Math.round(manMax(t)*.8);n.gold=30+ndev(t)*1.1;const fl=flimit(t);const k=Math.max(3,Math.round(fl*(t==='NEP'?.4:t===player?.6:.62)));spawnStart(t,k);}
 if(sc==='1743'){S.N.GOR.claims=[pid('Nuwakot')];S.N.GOR.manp+=400;for(const p of['Butwal','Lumbini'])S.P[pid(p)].cores.push('AWA');}
 if(sc==='1814'){const free={KUM:['Almora','Champawat','Sor','Askot','Johar','Bageshwar','Kashipur'],GAH:['Garhwal','Chandpur','Joshimath','Tehri','Uttarkashi','Dehradun'],SIR:['Sirmur'],PAL:['Palpa','Butwal'],SIK:['Darjeeling','Ilam'],DOT:['Doti','Ajaymerukot'],JUM:['Jumla','Sinja'],VIJ:['Vijayapur','Morang'],MAK:['Makwanpur']};for(const t in free)for(const p of free[t]){const q=S.P[pid(p)];if(!q.cores.includes(t))q.cores.push(t);if(['KUM','GAH','SIR','SIK'].includes(t)){q.cores=q.cores.filter(x=>x!=='NEP');q.ctrl=55;}}
  S.P.forEach((p,i)=>{if(p.o==='NEP'&&p.ctrl>60&&!['Gorkha','Kathmandu','Patan','Bhaktapur','Nuwakot'].includes(G.P[i].name))p.ctrl=48;});S.N.NEP.mods.push({n:'Stretched from Sutlej to Tista',e:{manp:-.4,maint:.15},until:S.day+YDAYS*12});S.N.EIC.off={inc:150,fl:270,man:32000};S.N.EIC.claims=['Butwal','Dehradun','Almora','Garhwal'].map(pid);S.N.NEP.gold+=120;S.N.NEP.manp=9000;S.N.NEP.ideas={gorkhali:3,raikar:2};}
 if(sc==='1559')S.N.DEL.off={inc:40,fl:50,man:9000};
 if(sc==='1382'){for(const p of S.P)if(p.o==='DOT'||p.o==='PAR')p.cores.push('KHS');S.N.KHS.stab=-1;S.N.KHS.legit=40;}
 updateRoutes();dirty();S.N[player].seen=1;if(s.war)S.startWar=s.war;return S;}
export function spawnStart(t,k){const n=nat(t),u={},T=n.tech.mil;const plain=['DEL','AWA','BEN','ROH','EIC','JAU','BET','COO','TIR'].includes(t);const add=(x,c)=>{if(c>0)u[x]=(u[x]||0)+c;};
 if(plain){add('art',T>=8?Math.floor(k*.12):0);add('cav',Math.floor(k*.25));add('mus',T>=6?Math.floor(k*.35):0);add('ele',Math.floor(k*.04));}else{add('art',T>=9?Math.floor(k*.08):0);add('mus',T>=6?Math.floor(k*(t==='NEP'?.55:.15)):0);add('arc',Math.floor(k*.3));}
 add('inf',Math.max(1,k-Object.values(u).reduce((a,b)=>a+b,0)));const parts=k>30?Math.ceil(k/22):1;for(let i=0;i<parts;i++){const r={};for(const x in u){const c=Math.floor(u[x]/parts)+(i<u[x]%parts?1:0);if(c)r[x]=c;}const own=owned(t).filter(j=>G.P[j].ter!=='waste');const a=mkArmy(t,i?pick(own):n.cap,r);if(!i&&n.council.senapati)a.gen=n.council.senapati;}}
export function mkArmy(t,loc,r){const S=G.S,id='a'+S.nid++;const NMS=['Shri Nath','Kali Bux','Bhairav Nath','Purano Gorakh','Devi Datta','Barda Bahadur','Sabuj','Taradal','Singhanath','Ranabhim','Shri Mehar','Gorakh Bux','Jagannath','Pashupati Prasad'];
 const a={id,o:t,n:t===REB?'Rebels':pick(NMS)+' Company',loc,path:[],pr:0,need:0,u:{},r:{...r},mo:1,gen:null,b:null,ret:0};for(const k in r)a.u[k]=r[k]*100;return S.A[id]=a;}
