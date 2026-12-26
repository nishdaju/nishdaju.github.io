// One little square-wave speaker, like the old PCs.
let ac,mute=false,tune=0,tuneT;
try{mute=localStorage.kanchhaMute==='1'}catch(e){}
function wake(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{});if(!tuneT)tuneT=setInterval(song,150)}catch(e){}}
function beep(f,to,len,vol=.05,type='square',when=0){if(!ac||mute||ac.state!=='running')return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+len);g.gain.setValueAtTime(vol,t);g.gain.setValueAtTime(vol,t+len*.7);g.gain.linearRampToValueAtTime(0,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.02)}
function hiss(len,vol,f=700){if(!ac||mute||ac.state!=='running')return;const n=ac.sampleRate*len|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;l.type='lowpass';l.frequency.value=f;g.gain.value=vol;s.connect(l).connect(g).connect(ac.destination);s.start()}
const seq=(a,d,v)=>a.forEach((f,i)=>beep(f,f,d*.9,v,'square',i*d));
const SND={jump:()=>beep(220,520,.13),land:()=>beep(120,70,.05,.04),throw:()=>beep(900,300,.1,.04),crack:()=>{beep(1500,700,.05,.03);beep(1100,500,.05,.03,'square',.06)},fall:()=>beep(300,60,.2,.04),smash:()=>hiss(.18,.25,2400),
 tick:()=>beep(1400,900,.03,.02),kill:()=>seq([500,350,220],.05,.05),hurt:()=>beep(260,160,.12),snort:()=>beep(110,75,.25,.07,'sawtooth'),growl:()=>beep(95,60,.35,.08,'sawtooth'),
 rumble:()=>hiss(3.4,.5,160),slide:()=>hiss(1.9,.6,900),wind:()=>hiss(4.2,.22,1300),gasp:()=>beep(420,300,.16,.03,'triangle'),motor:()=>beep(70,160,.4,.06,'sawtooth'),off:()=>beep(160,50,.3,.05,'sawtooth'),
 camp:()=>seq([523,659,784],.07,.05),life:()=>seq([523,659,784,1047,784,1047],.08,.05),die:()=>seq([440,370,311,262,196,131],.09,.06),needflag:()=>beep(180,170,.18),
 summit:()=>seq([523,587,659,784,880,784,880,1047],.11,.06),over:()=>seq([330,294,247,220,196,165],.2,.05),pick:()=>beep(660,660,.05),go:()=>seq([392,523,784],.08,.05)};
const GET={momo:()=>seq([880,1175],.05,.04),jewel:()=>seq([784,988,1319],.05,.05),flag:()=>seq([523,784,1047,784,1047,1319],.08,.06),axe:()=>seq([392,587,784],.08,.05),motor:()=>beep(80,240,.5,.06,'sawtooth'),o2:()=>{hiss(.3,.2,3000);beep(440,880,.2,.04,'triangle')}};
// an original hill-song on five notes
const MEL=[9,0,12,0,14,12,9,0,7,9,0,7,4,0,0,0,4,7,9,0,12,9,7,0,4,2,4,0,0,0,0,0,12,0,14,16,0,14,12,0,9,12,0,9,7,0,0,0,4,7,9,7,4,2,0,2,-3,0,0,0,0,0,0,0], REST=new Set([1,3,7,10,13,14,15,19,23,27,28,29,30,31,33,36,39,42,45,46,47,54,57,58,59,60,61,62,63]);
let songOn=false;function song(){if(!songOn||document.hidden)return;const i=tune++%64,f=n=>262*2**(n/12);if(!REST.has(i))beep(f(MEL[i]),f(MEL[i]),.13,.014);if(i%8===0)beep(f(-24+(i%32<16?9:4)),f(-24+(i%32<16?9:4)),.2,.03,'triangle');if(i%8===4||i%8===6)beep(f(-12),f(-12),.05,.018,'triangle')}
