'use strict';
const A={"baum1":[0,0,44,58],"baum2":[44,0,44,58],"baum6":[88,0,44,58],"tanne":[132,0,34,58],"t0_0":[166,0,56,56],"t0_1":[222,0,56,56],"t0_2":[278,0,56,56],"t0_3":[334,0,56,56],"t0_4":[390,0,56,56],"t0_5":[446,0,56,56],"t0_6":[502,0,56,56],"t0_7":[558,0,56,56],"t0_8":[614,0,56,56],"t0_9":[670,0,56,56],"t0_10":[726,0,56,56],"t0_11":[782,0,56,56],"t0_12":[838,0,56,56],"t0_13":[894,0,56,56],"t0_14":[950,0,56,56],"t0_15":[0,58,56,56],"t0_16":[56,58,56,56],"t0_17":[112,58,56,56],"t0_18":[168,58,56,56],"t0_19":[224,58,56,56],"t0_20":[280,58,56,56],"t0_21":[336,58,56,56],"t0_22":[392,58,56,56],"t0_23":[448,58,56,56],"t0_24":[504,58,56,56],"t0_25":[560,58,56,56],"t0_26":[616,58,56,56],"t0_27":[672,58,56,56],"t0_28":[728,58,56,56],"t0_29":[784,58,56,56],"t0_30":[840,58,56,56],"t0_31":[896,58,56,56],"t1_0":[952,58,56,56],"t1_1":[0,114,56,56],"t1_2":[56,114,56,56],"t1_3":[112,114,56,56],"t1_4":[168,114,56,56],"t1_5":[224,114,56,56],"t1_6":[280,114,56,56],"t1_7":[336,114,56,56],"t1_8":[392,114,56,56],"t1_9":[448,114,56,56],"t1_10":[504,114,56,56],"t1_11":[560,114,56,56],"t1_12":[616,114,56,56],"t1_13":[672,114,56,56],"t1_14":[728,114,56,56],"t1_15":[784,114,56,56],"t1_16":[840,114,56,56],"t1_17":[896,114,56,56],"t1_18":[952,114,56,56],"t1_19":[0,170,56,56],"t1_20":[56,170,56,56],"t1_21":[112,170,56,56],"t1_22":[168,170,56,56],"t1_23":[224,170,56,56],"t1_24":[280,170,56,56],"t1_25":[336,170,56,56],"t1_26":[392,170,56,56],"t1_27":[448,170,56,56],"t1_28":[504,170,56,56],"t1_29":[560,170,56,56],"t1_30":[616,170,56,56],"t1_31":[672,170,56,56],"t2_0":[728,170,56,56],"t2_1":[784,170,56,56],"t2_2":[840,170,56,56],"t2_3":[896,170,56,56],"t2_4":[952,170,56,56],"t2_5":[0,226,56,56],"t2_6":[56,226,56,56],"t2_7":[112,226,56,56],"t2_8":[168,226,56,56],"t2_9":[224,226,56,56],"t2_10":[280,226,56,56],"t2_11":[336,226,56,56],"t2_12":[392,226,56,56],"t2_13":[448,226,56,56],"t2_14":[504,226,56,56],"t2_15":[560,226,56,56],"t2_16":[616,226,56,56],"t2_17":[672,226,56,56],"t2_18":[728,226,56,56],"t2_19":[784,226,56,56],"t2_20":[840,226,56,56],"t2_21":[896,226,56,56],"t2_22":[952,226,56,56],"t2_23":[0,282,56,56],"t2_24":[56,282,56,56],"t2_25":[112,282,56,56],"t2_26":[168,282,56,56],"t2_27":[224,282,56,56],"t2_28":[280,282,56,56],"t2_29":[336,282,56,56],"t2_30":[392,282,56,56],"t2_31":[448,282,56,56],"t3_0":[504,282,56,56],"t3_1":[560,282,56,56],"t3_2":[616,282,56,56],"t3_3":[672,282,56,56],"t3_4":[728,282,56,56],"t3_5":[784,282,56,56],"t3_6":[840,282,56,56],"t3_7":[896,282,56,56],"t3_8":[952,282,56,56],"t3_9":[0,338,56,56],"t3_10":[56,338,56,56],"t3_11":[112,338,56,56],"t3_12":[168,338,56,56],"t3_13":[224,338,56,56],"t3_14":[280,338,56,56],"t3_15":[336,338,56,56],"t3_16":[392,338,56,56],"t3_17":[448,338,56,56],"t3_18":[504,338,56,56],"t3_19":[560,338,56,56],"t3_20":[616,338,56,56],"t3_21":[672,338,56,56],"t3_22":[728,338,56,56],"t3_23":[784,338,56,56],"t3_24":[840,338,56,56],"t3_25":[896,338,56,56],"t3_26":[952,338,56,56],"t3_27":[0,394,56,56],"t3_28":[56,394,56,56],"t3_29":[112,394,56,56],"t3_30":[168,394,56,56],"t3_31":[224,394,56,56],"t4_0":[280,394,56,56],"t4_1":[336,394,56,56],"t4_2":[392,394,56,56],"t4_3":[448,394,56,56],"t4_4":[504,394,56,56],"t4_5":[560,394,56,56],"t4_6":[616,394,56,56],"t4_7":[672,394,56,56],"t4_8":[728,394,56,56],"t4_9":[784,394,56,56],"t4_10":[840,394,56,56],"t4_11":[896,394,56,56],"t4_12":[952,394,56,56],"t4_13":[0,450,56,56],"t4_14":[56,450,56,56],"t4_15":[112,450,56,56],"t4_16":[168,450,56,56],"t4_17":[224,450,56,56],"t4_18":[280,450,56,56],"t4_19":[336,450,56,56],"t4_20":[392,450,56,56],"t4_21":[448,450,56,56],"t4_22":[504,450,56,56],"t4_23":[560,450,56,56],"t4_24":[616,450,56,56],"t4_25":[672,450,56,56],"t4_26":[728,450,56,56],"t4_27":[784,450,56,56],"t4_28":[840,450,56,56],"t4_29":[896,450,56,56],"t4_30":[952,450,56,56],"t4_31":[0,506,56,56],"sh_baum1":[56,506,83,39],"sh_baum2":[139,506,83,39],"sh_baum6":[222,506,83,39],"sh_tanne":[305,506,73,39],"md0":[378,506,32,34],"md1":[410,506,32,34],"md2":[442,506,32,34],"md3":[474,506,32,34],"md9":[506,506,32,34],"mdb":[538,506,32,34],"ms0":[570,506,32,34],"ms1":[602,506,32,34],"ms2":[634,506,32,34],"ms3":[666,506,32,34],"ms9":[698,506,32,34],"msb":[730,506,32,34],"mu0":[762,506,32,34],"mu1":[794,506,32,34],"mu2":[826,506,32,34],"mu3":[858,506,32,34],"mu9":[890,506,32,34],"stein0":[922,506,32,34],"stein1":[954,506,32,34],"stein2":[986,506,32,34],"stein3":[0,562,32,34],"gold0":[32,562,32,34],"gold1":[64,562,32,34],"gold2":[96,562,32,34],"gold3":[128,562,32,34],"kristall0":[160,562,32,34],"kristall1":[192,562,32,34],"kristall2":[224,562,32,34],"kristall3":[256,562,32,34],"sh_stein0":[288,562,57,27],"sh_kristall0":[345,562,57,27],"busch":[402,562,28,24],"sh_busch":[430,562,46,22],"l_stein":[476,562,13,13],"l_gold":[489,562,13,13],"l_kristall":[502,562,13,13]}, M={"gx": 17, "gy": 12, "ox": 112, "oy": 92, "w": 632, "h": 472, "qu": [[5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8]]}, T=24;
const $=i=>document.getElementById(i), cv=$('c'), g=cv.getContext('2d',{alpha:false});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s});
let atlas,white,bg=[];

// ---------- Werte zum Feintunen ----------
const MAT=['stein','gold','kristall'];
// Schläge bis zum Bruch: [Stein, Gold, Kristall] je Werkzeugstufe
const TOOLS=[
 {n:'Alte Hacke',     hits:[5,9,14], t:.50, reach:1},
 {n:'Stahlhacke',     hits:[4,7,11], t:.41, reach:1, cost:[8,0,0]},
 {n:'Goldhacke',      hits:[3,5,8],  t:.35, reach:2, cost:[14,6,0]},
 {n:'Kristallhacke',  hits:[1,3,5],  t:.29, reach:3, cost:[0,14,8]},
 {n:'Laser',          sec:[.16,.32,.6], cost:[0,20,20]}];
const TUNE={stop:{n:'Einfrieren beim Treffer',v:1},shake:{n:'Wackeln',v:calm?.2:1},chips:{n:'Splitter',v:1},speed:{n:'Schlagtempo',v:1},vol:{n:'Lautstärke',v:.8}};
const COL={stein:['#dbe3e6','#a9b4c4','#7c86a3','#565d7e'],gold:['#fff0a0','#f7bf3d','#d5852c','#7c86a3'],kristall:['#f6e6ff','#c795ff','#9450ea','#5a2bb0'],erde:['#ecc99a','#dbb07e','#b07f55'],laub:['#b5dd63','#74bf4f','#439750']};

// ---------- Klang (alles live erzeugt) ----------
let ac,out,wet,noiseB,hum;
// Kleine WAV-Datei im Speicher bauen (f = Wert -1..1 je Zeitpunkt)
function wav(sec,f){const r=22050,n=sec*r|0,b=new Uint8Array(44+n*2),v=new DataView(b.buffer),w=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,r,true);v.setUint32(28,r*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,f(i/r)))*32000,true);let t='';for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode(...b.subarray(i,i+8192));return'data:audio/wav;base64,'+btoa(t)}
// iPhone: als Medienton anmelden, sonst schaltet der Lautlos-Modus alles stumm
let still,limiter,viaEl=null;
function session(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}
 if(touchy){if(!still){still=new Audio(wav(.5,()=>0));still.loop=true;still.setAttribute('playsinline','')}if(still.paused)still.play().catch(()=>{})}}
function wake(){session();if(ac&&ac.state!=='running')ac.resume().catch(()=>{});if(viaEl&&viaEl.paused)viaEl.play().catch(()=>{})}
// Ersatzweg: Spielton ueber ein Audio-Element statt direkt ausgeben
function useEl(on){if(!ac)return;limiter.disconnect();if(on){const d=ac.createMediaStreamDestination();limiter.connect(d);viaEl=viaEl||new Audio;viaEl.setAttribute('playsinline','');viaEl.srcObject=d.stream;viaEl.play().catch(()=>{})}else{if(viaEl)viaEl.pause();viaEl=null;limiter.connect(ac.destination)}try{localStorage.klonkTon=on?'b':'a'}catch(e){}}
function audio(){
 if(ac){wake();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 session();ac=new C;const cp=limiter=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=5;cp.attack.value=.002;cp.release.value=.12;
 out=ac.createGain();out.gain.value=TUNE.vol.v*.7;out.connect(cp);cp.connect(ac.destination);
 noiseB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);{const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const ir=ac.createBuffer(2,ac.sampleRate*.9,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,4)}
 const cv=ac.createConvolver();cv.buffer=ir;wet=ac.createGain();wet.gain.value=.22;wet.connect(cv);cv.connect(out);
 {const q=ac.createBufferSource();q.buffer=ac.createBuffer(1,1,ac.sampleRate);q.connect(ac.destination);q.start(0)}
 wake();let b='a';try{b=localStorage.klonkTon}catch(e){}if(b==='b')useEl(true);
}
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
function tone(f,dec,vol,{type='sine',to=0,at=0,rev=.5}={}){
 if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dec*.8);
 v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol,t+.0015);v.gain.exponentialRampToValueAtTime(.0004,t+dec);o.connect(v);v.connect(out);if(rev){const r=ac.createGain();r.gain.value=rev;v.connect(r);r.connect(wet)}o.start(t);o.stop(t+dec+.02)}
function hiss(dec,vol,{type='bandpass',f=2000,to=0,q=1,at=0,att=.001}={}){
 if(!ac)return;const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),v=ac.createGain();s.buffer=noiseB;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+dec);
 v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol,t+att);v.gain.exponentialRampToValueAtTime(.0004,t+dec);s.connect(b);b.connect(v);v.connect(out);v.connect(wet);s.start(t,Math.random()*.4);s.stop(t+dec+.02)}
// Eigenschwingungen je Material: Frequenz, Nachklang, Lautstärke
const MODES={stein:[[430,.13,.34],[905,.09,.22],[1510,.055,.14],[2380,.03,.08]],
 gold:[[690,.2,.2],[1240,.42,.17],[1985,.34,.12],[3110,.26,.08],[4630,.16,.04]],
 kristall:[[1320,.3,.13],[2110,.55,.14],[3370,.45,.1],[5080,.32,.06],[6900,.2,.03]]};
let lastPitch=0;
function klonk(m,dmg){ // dmg 0..1: je kaputter, desto höher
 let p=pick([-.03,-.012,.008,.026]);if(p===lastPitch)p+=.017;lastPitch=p;
 const k=Math.pow(2,dmg*6/12)*(1+p);
 for(const[f,d,v]of MODES[m])tone(f*k*(1+rnd(-.006,.006)),d*rnd(.88,1.12),v*rnd(.85,1.1));
 tone(150,.11,.6,{to:58,rev:0});hiss(.022,.5,{type:'highpass',f:m==='stein'?1500:3200});hiss(.07,.22,{f:900*k,q:.8});
}
let chain=0,chainT=-9;
function sching(m){
 chain=now-chainT<1.1?Math.min(chain+1,7):0;chainT=now;const s=Math.pow(2,[0,2,4,7,9,12,14,16][chain]/12);
 tone(110,.24,.75,{to:38,rev:0});hiss(.26,.5,{f:700,to:240,q:.6});hiss(.05,.5,{type:'highpass',f:2500});
 hiss(.42,.13,{type:'bandpass',f:4200,to:9500,q:2.2,at:.02,att:.05});
 const b=m==='stein'?1046:m==='gold'?1318:1568;[1,1.5,2.006,3.01].forEach((h,i)=>tone(b*s*h,.55-.08*i,.12/(1+i*.6),{at:.03+i*.012,rev:1}));
 for(let i=0;i<5;i++)hiss(.03,.12,{f:rnd(900,2600),q:3,at:.09+i*rnd(.035,.06)});
 if(m!=='stein')for(let i=0;i<4;i++)tone(rnd(2600,5200),.18,.035,{at:.08+i*.045,rev:1})}
let plN=0,plT=-9;
function pling(k){plN=now-plT<.7?plN+1:0;plT=now;const sc=[0,2,4,7,9],n=Math.min(plN,14),s=sc[n%5]+12*(n/5|0),f=[587,740,880][k]*Math.pow(2,s/12);tone(f,.13,.17,{type:'triangle'});tone(f*2,.2,.06,{at:.012,rev:1});hiss(.012,.12,{type:'highpass',f:4000})}
const whoosh=()=>hiss(.13,.11,{f:500,to:1900,q:1.1,att:.05}), dull=()=>{tone(200,.09,.35,{to:95});hiss(.12,.14,{f:2600,q:.6})}, step=()=>hiss(.04,.045,{f:rnd(500,800),q:.8});
function fanfare(){[523,659,784,1046,1318].forEach((f,i)=>{tone(f,.4,.16,{type:'triangle',at:i*.075,rev:1});tone(f*2,.3,.05,{at:i*.075,rev:1})});hiss(.8,.1,{f:3000,to:9000,q:2,at:.28,att:.2});tone(90,.3,.6,{to:45,at:.3,rev:0})}
function humOn(on){if(!ac)return;if(on&&!hum){const a=ac.createOscillator(),b=ac.createOscillator(),l=ac.createBiquadFilter(),v=ac.createGain();a.type='sawtooth';b.type='sawtooth';a.frequency.value=110;b.frequency.value=221.5;l.type='lowpass';l.frequency.value=1500;l.Q.value=6;v.gain.value=0;v.gain.linearRampToValueAtTime(.09,ac.currentTime+.05);a.connect(l);b.connect(l);l.connect(v);v.connect(out);a.start();b.start();hum={a,b,v,l};tone(400,.2,.2,{to:1600})}
 else if(!on&&hum){const h=hum;hum=null;h.v.gain.cancelScheduledValues(ac.currentTime);h.v.gain.setTargetAtTime(0,ac.currentTime,.03);h.a.stop(ac.currentTime+.2);h.b.stop(ac.currentTime+.2)}}

// ---------- Welt ----------
let now=0,W=0,H=0,S=1;
const key=(x,y)=>x+','+y, grid=new Map, quarry=M.qu.map(q=>key(...q)), regrow=[];
const px=x=>M.ox+x*T+T/2, py=y=>M.oy+y*T+T/2;
const P={x:px(8),y:py(9)+4,vx:0,vy:0,dir:'d',fx:0,fy:1,walk:0,swing:-1,dur:.5,struck:false,lvl:0,res:[0,0,0],lean:0,blink:2,cheer:0,cell:null,cells:[]};
const parts=[],loot=[],fx=[],texts=[];let shake=0,shx=0,shy=0,stop=0,flash=0;const cam={x:P.x,y:P.y};
function put(x,y,m,quiet){grid.set(key(x,y),{x,y,m,k:MAT.indexOf(m),dmg:0,hurt:0,hx:0,hy:0,born:quiet?-9:now,flip:Math.random()<.5,wh:0})}
function randMat(){const r=Math.random();return r<.56?'stein':r<.83?'gold':'kristall'}
function deco(n,x,y){grid.set(key(x,y),{x,y,deco:n,hurt:0,hx:0,hy:0,born:-9,flip:false,wh:0,ph:Math.random()*6})}
function world(){grid.clear();regrow.length=0;
 for(const q of M.qu){if((q[0]*7+q[1]*3)%11<6&&!(q[0]===8&&q[1]>6))put(q[0],q[1],randMat(),1)}
 put(8,7,'stein',1);put(7,8,'gold',1);put(9,8,'kristall',1);
 [['baum1',0,2],['baum2',1,3],['tanne',2,1],['baum6',4,1],['tanne',1,7],['baum1',0,9],['busch',2,10],['tanne',12,1],['baum2',14,2],['baum6',16,3],['busch',15,5],['tanne',16,8],['baum1',15,10],['busch',12,10],['busch',7,1]].forEach(d=>deco(...d))}
const isLand=(x,y)=>{const a=(x-M.ox)/T,b=(y-M.oy)/T;return(a>.15&&a<M.gx-.15&&b>1.1&&b<M.gy-1.1)||(a>2.3&&a<M.gx-3.3&&b>.2&&b<M.gy-.3)};

// ---------- Eingabe ----------
const keys={},inp={x:0,y:0,hit:false,mode:'key',mx:0,my:0,mouse:false,padHit:false,btnHit:false};let padY=false,started=false,stickId=null,sx=0,sy=0;
const touchy=matchMedia('(pointer:coarse)').matches;if(touchy)document.body.classList.add('touch');
$('how').textContent=touchy?'Links wischen zum Laufen, rechts draufhalten zum Schlagen':'WASD laufen, Leertaste oder Maus halten zum Schlagen, E verbessert. Controller geht auch: A schlägt, Y verbessert';
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.code;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))e.preventDefault();if(!started&&(k==='Space'||k==='Enter')){e.preventDefault();begin();return}keys[k]=1;if(k==='KeyE'&&!e.repeat)upgrade();if(k!=='Tab')inp.mode='key'});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0;inp.mouse=inp.btnHit=false});
const mpos=e=>{inp.mx=e.clientX/innerWidth*W;inp.my=e.clientY/innerHeight*H};
cv.addEventListener('pointerdown',e=>{audio();if(e.pointerType==='mouse'){mpos(e);inp.mode='mouse';if(e.button===0)inp.mouse=true;return}
 document.body.classList.add('touch');inp.mode='touch';if(stickId===null){stickId=e.pointerId;cv.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;const s=$('stick');s.style.display='block';s.style.left=sx+'px';s.style.top=sy+'px';s.firstChild.style.transform=''}});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mpos(e);if(started&&(e.movementX||e.movementY))inp.mode='mouse';return}if(e.pointerId!==stickId)return;let x=e.clientX-sx,y=e.clientY-sy,l=Math.hypot(x,y),m=46;if(l>m){x*=m/l;y*=m/l}$('stick').firstChild.style.transform=`translate(${x}px,${y}px)`;const d=l<9?0:Math.min(1,l/m);inp.x=l?x/Math.hypot(x,y||1e-6)*d:0;inp.y=l?y/Math.hypot(x||1e-6,y)*d:0});
const upS=e=>{if(e.pointerType==='mouse')inp.mouse=false;if(e.pointerId===stickId){stickId=null;inp.x=inp.y=0;$('stick').style.display='none'}};addEventListener('pointerup',upS);addEventListener('pointercancel',upS);
{const h=$('hit');h.addEventListener('pointerdown',e=>{audio();inp.mode='touch';inp.btnHit=true;h.classList.add('on');h.setPointerCapture(e.pointerId)});for(const n of['pointerup','pointercancel','lostpointercapture'])h.addEventListener(n,()=>{inp.btnHit=false;h.classList.remove('on')})}
addEventListener('contextmenu',e=>e.preventDefault());
let pad=null;
function readPad(){pad=null;let l=[];try{l=navigator.getGamepads()}catch(e){}for(const p of l)if(p&&p.connected){pad=p;break}if(!pad){inp.padHit=false;return null}
 const b=i=>pad.buttons[i]&&pad.buttons[i].pressed;let x=pad.axes[0]||0,y=pad.axes[1]||0;if(Math.hypot(x,y)<.22)x=y=0;if(b(14))x=-1;if(b(15))x=1;if(b(12))y=-1;if(b(13))y=1;
 inp.padHit=b(0)||b(2)||b(7);if(x||y||inp.padHit){inp.mode='pad';if(!started&&inp.padHit)begin()}if(b(3)&&!padY)upgrade();padY=b(3);return[x,y]}
function rumble(ms,s,w){if(pad&&pad.vibrationActuator&&inp.mode==='pad')pad.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:w}).catch(()=>{});else if(inp.mode==='touch'&&navigator.vibrate)navigator.vibrate(ms*.4|0)}

// ---------- Zielen ----------
function target(){
 const cx=(P.x-M.ox)/T,cy=(P.y-4-M.oy)/T,here=[Math.floor(cx),Math.floor(cy)];
 if(inp.mode==='mouse'){let mx=(inp.mx+camX-M.ox)/T,my=(inp.my+camY-M.oy)/T;let c=[Math.floor(mx),Math.floor(my)];const o=grid.get(key(...c));if(!o){const u=grid.get(key(c[0],c[1]+1));if(u&&my-c[1]>.55)c=[c[0],c[1]+1]}
  if(Math.hypot(c[0]+.5-cx,c[1]+.5-cy)<1.95&&(c[0]!==here[0]||c[1]!==here[1]))return c;
  const a=Math.atan2(my-cy,mx-cx),r=Math.round(a/(Math.PI/4))*Math.PI/4;return[here[0]+Math.round(Math.cos(r)),here[1]+Math.round(Math.sin(r))]}
 let best=null,bs=.28;for(let y=here[1]-2;y<=here[1]+2;y++)for(let x=here[0]-2;x<=here[0]+2;x++){const o=grid.get(key(x,y));if(!o||o.deco)continue;const dx=x+.5-cx,dy=y+.5-cy,d=Math.hypot(dx,dy);if(d>1.75)continue;const s=(dx*P.fx+dy*P.fy)/d-(d-.8)*.55;if(s>bs){bs=s;best=[x,y]}}
 if(best)return best;const ax=Math.abs(P.fx)>Math.abs(P.fy);return[here[0]+(ax?Math.sign(P.fx):0),here[1]+(ax?0:Math.sign(P.fy))]}
function area(c){const r=TOOLS[P.lvl].reach||1,here=[Math.floor((P.x-M.ox)/T),Math.floor((P.y-4-M.oy)/T)];let dx=c[0]-here[0],dy=c[1]-here[1];if(Math.abs(dx)>=Math.abs(dy)){dx=Math.sign(dx)||1;dy=0}else{dy=Math.sign(dy);dx=0}
 const o=[c];if(r===2)o.push([c[0]+dx,c[1]+dy]);if(r===3)o.push([c[0]+dy,c[1]+dx],[c[0]-dy,c[1]-dx]);return o}
const D4=()=>P.dir==='d'?[0,1]:P.dir==='u'?[0,-1]:[P.left?-1:1,0];
function face(x,y){if(!x&&!y)return;P.fx=x;P.fy=y;if(Math.abs(x)>Math.abs(y)*.9){P.dir='s';P.left=x<0}else P.dir=y<0?'u':'d'}

// ---------- Wirkung ----------
function chip(x,y,z,c,n,pow,big){n=Math.round(n*TUNE.chips.v);for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(.25,1)*pow;parts.push({x,y,z:z+rnd(-3,3),vx:Math.cos(a)*s,vy:Math.sin(a)*s*.6,vz:rnd(40,130)*(big?1.15:1),c:pick(c),s:big&&Math.random()<.45?3:Math.random()<.5?2:1,l:rnd(.4,.85),t:0})}if(parts.length>420)parts.splice(0,parts.length-420)}
function dust(x,y,n){for(let i=0;i<n;i++){const a=i/n*6.28+rnd(0,.5);fx.push({k:'dust',x:x+Math.cos(a)*6,y:y+Math.sin(a)*4,vx:Math.cos(a)*rnd(18,36),vy:Math.sin(a)*rnd(10,20)-6,r:rnd(3,5.5),t:0,l:rnd(.28,.5)})}}
function kick(a,dx,dy){shake=Math.max(shake,a*TUNE.shake.v);shx=dx;shy=dy}
function damage(o,amt,dx,dy,laser){
 if(o.deco){if(laser&&Math.random()>.1)return;o.hurt=.35;o.hx=dx;o.hy=dy;dull();chip(px(o.x),py(o.y),30,COL.laub,laser?2:7,40);if(!laser){kick(1,dx,dy);stop=Math.max(stop,.02*TUNE.stop.v)}return}
 o.dmg+=amt;o.hx=dx;o.hy=dy;o.hurt=.22;o.wh=laser?.02:.03;const X=px(o.x),Y=py(o.y);
 if(o.dmg>=.995){shatter(o,dx,dy,laser);return}
 if(laser){if(Math.random()<.5)chip(X,Y+4,rnd(4,16),COL[o.m],1,55);return}
 klonk(o.m,o.dmg);chip(X-dx*6,Y+4-dy*4,12,COL[o.m],7,60);fx.push({k:'star',x:X-dx*7,y:Y-8-dy*5,t:0,l:.09,r:8});dust(X,Y+8,3);
 kick(2.2,dx,dy);stop=Math.max(stop,.048*TUNE.stop.v);rumble(70,.45,.6)}
function shatter(o,dx,dy,laser){
 const X=px(o.x),Y=py(o.y);grid.delete(key(o.x,o.y));sching(o.m);
 chip(X,Y+3,10,COL[o.m],laser?16:26,95,1);chip(X,Y+6,2,COL.erde,5,50);dust(X,Y+7,7);
 fx.push({k:'ring',x:X,y:Y+3,t:0,l:.26,r:26,c:COL[o.m][0]},{k:'star',x:X,y:Y-6,t:0,l:.12,r:15});
 kick(laser?2:4.6,dx,dy);stop=Math.max(stop,(laser?.02:.085)*TUNE.stop.v);rumble(150,1,.8);
 const n=2+(Math.random()<.35);for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(22,58);loot.push({k:o.k,x:X,y:Y+2,z:10,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.7,vz:rnd(95,150),t:-i*.07,go:0,b:0})}
 regrow.push(now+rnd(3.5,7))}
function strike(){const c=target(),cs=area(c),dx=Math.sign(c[0]+.5-(P.x-M.ox)/T),dy0=c[1]+.5-(P.y-4-M.oy)/T,dx0=c[0]+.5-(P.x-M.ox)/T;const ax=Math.abs(dx0)>Math.abs(dy0),ux=ax?Math.sign(dx0):0,uy=ax?0:Math.sign(dy0);let hit=0;
 for(const q of cs){const o=grid.get(key(...q));if(!o||now-o.born<.15)continue;if(o.deco&&hit)continue;hit++;damage(o,o.deco?0:1/TOOLS[P.lvl].hits[o.k],ux,uy)}
 if(!hit){const[ex,ey]=[px(c[0]),py(c[1])];if(isLand(ex,ey)){dull();chip(ex,ey,1,COL.erde,3,30)}}}
let beam=null,laserT=0;
function laser(dt){
 const[dx,dy]=D4(),hx=Math.floor((P.x-M.ox)/T),hy=Math.floor((P.y-4-M.oy)/T);const fxx=dx?hx:(Math.floor((P.x-M.ox)/T)),x0=P.x+dx*15,y0=P.y-7+dy*8;beam={x0,y0,x1:dx?px(hx+dx*6)+dx*8:px(fxx),y1:dy?py(hy+dy*6)+dy*8:py(hy),dx,dy};
 for(let i=1;i<=6;i++){const o=grid.get(key(hx+dx*i,hy+dy*i));if(!o||now-o.born<.15)continue;damage(o,o.deco?0:dt/TOOLS[4].sec[o.k],dx,dy,1)}
 kick(.8,rnd(-1,1),rnd(-1,1));laserT+=dt;if(laserT>.08){laserT=0;hiss(.04,.05,{type:'highpass',f:rnd(3000,6000)});if(hum)hum.l.frequency.setTargetAtTime(rnd(1100,2300),ac.currentTime,.02);rumble(60,.2,.4)}}
function canUp(){const n=TOOLS[P.lvl+1];return n&&n.cost.every((c,i)=>P.res[i]>=c)}
function upgrade(){if(!started||!canUp())return;TOOLS[P.lvl+1].cost.forEach((c,i)=>P.res[i]-=c);setLvl(P.lvl+1);party()}
function party(){fanfare();P.cheer=.9;P.swing=-1;flash=.5;kick(3,0,1);rumble(260,.8,1);fx.push({k:'ring',x:P.x,y:P.y,t:0,l:.5,r:54,c:'#ffe27d'},{k:'ring',x:P.x,y:P.y,t:-.12,l:.5,r:38,c:'#fff'});for(let i=0;i<30;i++)chip(P.x,P.y,20,['#ffe27d','#fff','#6ff5e4','#ff7a78'],1,95,1)}
function setLvl(l){P.lvl=l;P.swing=-1;humOn(false);beam=null;hud()}

// ---------- Ablauf ----------
let camX=0,camY=0,buffer=0;
function update(dt){
 const pv=readPad();let mx=0,my=0;
 if(inp.mode==='touch'){mx=inp.x;my=inp.y}else if(pv&&inp.mode==='pad')[mx,my]=pv;
 else{mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);my=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}}
 const hold=started&&(keys.Space||keys.KeyJ||inp.mouse||inp.padHit||inp.btnHit);
 if(!started)mx=my=0;buffer=hold?.12:Math.max(0,buffer-dt);
 if(P.cheer>0){P.cheer-=dt;mx=my=0}
 const isL=P.lvl===4,busy=P.swing>=0;
 if(inp.mode==='mouse'&&!busy&&started){const c=target();face(c[0]+.5-(P.x-M.ox)/T,c[1]+.5-(P.y-4-M.oy)/T)}else if((mx||my)&&!busy&&!(isL&&hold))face(mx,my);
 const sp=(busy||isL&&hold?44:92);P.vx+=(mx*sp-P.vx)*Math.min(1,dt*16);P.vy+=(my*sp-P.vy)*Math.min(1,dt*16);
 const free=(x,y)=>{for(const[ox,oy]of[[-6,-3],[6,-3],[-6,4],[6,4]]){if(!isLand(x+ox,y+oy))return false;const o=grid.get(key(Math.floor((x+ox-M.ox)/T),Math.floor((y+oy-M.oy)/T)));if(o&&o.deco!=='busch0'){return false}}return true};
 const stuck=!free(P.x,P.y);let nx=P.x+P.vx*dt,ny=P.y+P.vy*dt;
 if(stuck||free(nx,P.y))P.x=nx;else{if(!my)for(const s of[-1,1])if(free(nx,P.y+s*7)){P.y+=s*50*dt;break}P.vx*=.5}
 if(stuck||free(P.x,ny))P.y=ny;else{if(!mx)for(const s of[-1,1])if(free(P.x+s*8,ny)){P.x+=s*50*dt;break}P.vy*=.5}
 P.x=Math.max(M.ox+8,Math.min(M.ox+M.gx*T-8,P.x));P.y=Math.max(M.oy+8,Math.min(M.oy+M.gy*T-8,P.y));
 const v=Math.hypot(P.vx,P.vy);if(v>12){const a=Math.floor(P.walk);P.walk+=dt*v*.115;if(Math.floor(P.walk)!==a&&Math.floor(P.walk)%2){step();if(v>60)fx.push({k:'dust',x:P.x,y:P.y+4,vx:-P.vx*.12,vy:-4,r:2,t:0,l:.25})}}else P.walk=0;
 P.blink-=dt;if(P.blink<-.12)P.blink=rnd(1.5,4);
 // Schlag oder Laser
 if(isL){const on=hold&&P.cheer<=0;humOn(on);if(on){if(inp.mode!=='mouse'||1)laser(dt)}else beam=null}
 else{if(P.swing<0&&buffer>0&&P.cheer<=0){P.swing=0;P.struck=false;P.dur=TOOLS[P.lvl].t/TUNE.speed.v;P.cells=null;const c=target();face(c[0]+.5-(P.x-M.ox)/T,c[1]+.5-(P.y-4-M.oy)/T)}
  if(P.swing>=0){const b=P.swing;P.swing+=dt/P.dur;if(b<.34&&P.swing>=.34)whoosh();if(!P.struck&&P.swing>=.5){P.struck=true;strike()}if(P.swing>=1)P.swing=-1}}
 for(const o of grid.values()){if(o.hurt>0)o.hurt-=dt;if(o.wh>0)o.wh-=dt}
 for(let i=regrow.length;i--;)if(now>regrow[i]){const f=quarry.filter(k=>!grid.has(k)&&Math.hypot(px(+k.split(',')[0])-P.x,py(+k.split(',')[1])-P.y)>40);if(f.length){const[x,y]=pick(f).split(',').map(Number);put(x,y,randMat());regrow.splice(i,1);dust(px(x),py(y)+6,5)}}
 for(let i=loot.length;i--;){const l=loot[i];l.t+=dt;if(l.t<0)continue;
  if(!l.go){l.x+=l.vx*dt;l.y+=l.vy*dt;l.z+=l.vz*dt;l.vz-=430*dt;if(l.z<0){l.z=0;if(l.b<2&&l.vz<-40){l.b++;l.vz*=-.42;l.vx*=.55;l.vy*=.55;tone(rnd(500,700)*(l.k+1),.04,.04)}else{l.vz=l.vx=l.vy=0}}if(l.t>.52)l.go=1}
  else{l.go+=dt*5;const dx=P.x-l.x,dy=P.y-8-l.y,d=Math.hypot(dx,dy)||1,s=Math.min(d/dt,70*l.go*l.go);l.x+=dx/d*s*dt;l.y+=dy/d*s*dt;l.z+=(6-l.z)*dt*8;if(d<9){loot.splice(i,1);P.res[l.k]++;pling(l.k);P.lean=.1;for(let n=0;n<3;n++)parts.push({x:P.x,y:P.y,z:16,vx:rnd(-30,30),vy:rnd(-10,10),vz:rnd(30,70),c:COL[MAT[l.k]][0],s:1,l:.3,t:0});const o=texts.find(t=>t.k===l.k&&t.t<.5);if(o){o.n++;o.t=Math.min(o.t,.12)}else texts.push({k:l.k,n:1,t:0,y:texts.length%3*11});hud(l.k)}}}
 if(P.lean>0)P.lean-=dt;
}
function fxTick(dt){for(let i=parts.length;i--;){const p=parts[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz-=460*dt;if(p.z<0){p.z=0;p.vz*=-.4;p.vx*=.5;p.vy*=.5}if(p.t>p.l)parts.splice(i,1)}
 for(let i=fx.length;i--;){const f=fx[i];f.t+=dt;if(f.vx!==undefined){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-3*dt;f.vy*=1-3*dt}if(f.t>f.l)fx.splice(i,1)}
 for(let i=texts.length;i--;){texts[i].t+=dt;if(texts[i].t>.95)texts.splice(i,1)}shake*=Math.pow(.0006,dt);if(shake<.15)shake=0;flash=Math.max(0,flash-dt)}

// ---------- Zeichnen ----------
const spr=(n,x,y,fl,src=atlas,w=0,h=0)=>{const a=A[n];x=Math.round(x);y=Math.round(y);w=w||a[2];h=h||a[3];if(fl){g.save();g.translate(x+w,y);g.scale(-1,1);g.drawImage(src,a[0],a[1],a[2],a[3],0,0,w,h);g.restore()}else g.drawImage(src,a[0],a[1],a[2],a[3],x,y,w,h)};
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
function disc(x,y,r,c){g.fillStyle=c;r=Math.max(0,r);for(let i=-Math.floor(r);i<=r;i++){const w=Math.floor(Math.sqrt(r*r-i*i));g.fillRect(Math.round(x)-w,Math.round(y)+i,2*w+1,1)}}
function ring(x,y,rx,ry,c,th){g.fillStyle=c;const n=Math.ceil(rx*5);for(let i=0;i<n;i++){const a=i/n*6.283;g.fillRect(Math.round(x+Math.cos(a)*rx),Math.round(y+Math.sin(a)*ry),th,th)}}
let shc,shg;
function angle(){ // Winkel der Hacke: 0 = oben, im Uhrzeigersinn
 const d=P.dir,q=d==='s'?[38,-55,112]:d==='d'?[-42,-10,-186]:[38,72,-22];if(P.cheer>0)return 0;if(P.swing<0)return q[0]+Math.sin(now*2.4)*2;const s=P.swing;
 if(s<.34){const t=s/.34;return q[0]+(q[1]-q[0])*(1-(1-t)**3)}if(s<.5){const t=(s-.34)/.16;return q[1]+(q[2]-q[1])*t*t}const t=(s-.5)/.5;return t<.3?q[2]:q[2]+(q[0]-q[2])*((t-.3)/.7)**2*(3-2*(t-.3)/.7)}
let lastA=0;
function drawTool(bx,by){
 const t=P.lvl;let a,hx,hy;
 if(t===4&&P.cheer<=0){const[dx,dy]=D4();a=Math.atan2(dx,-dy)*180/Math.PI;hx=bx+(dx?0:6)+dx*9-(beam?dx*rnd(0,1.6):0);hy=by-8+dy*3-(beam?dy*rnd(0,1.6):0)}
 else{a=angle();const d=P.dir;hx=bx+(P.cheer>0?0:d==='s'?7:d==='d'?-8:8);hy=by-(P.cheer>0?27:8);if(P.swing>=0){const r=a*Math.PI/180;hx+=Math.sin(r)*4;hy-=Math.cos(r)*3}if(d==='s'&&P.left){a=-a;hx=2*bx-hx}}
 const i=((Math.round(a/11.25)%32)+32)%32,n=`t${t}_${i}`;
 if(P.swing>.36&&P.swing<.62&&t<4){const a0=lastA*Math.PI/180,a1=a*Math.PI/180;const from=P.dir==='s'?(P.left?55:-55):P.dir==='d'?-10:72,f0=from*Math.PI/180,f=P.swing<.5?1:1-(P.swing-.5)/.12;for(let r=13;r<21;r++){const n=40;for(let k=0;k<n;k++){const u=k/n;if(u<1-f*.75-(r-13)*.02)continue;const q=f0+(a1-f0)*u;g.fillStyle=u>.75?'#fff':'#ffffff99';g.fillRect(Math.round(hx+Math.sin(q)*r),Math.round(hy-Math.cos(q)*r),1,1)}}}
 lastA=a;spr(n,hx-28,hy-28)}
function drawP(){
 const v=Math.hypot(P.vx,P.vy),f=v>12?['0','1','2','3'][Math.floor(P.walk)%4]:P.blink<0&&P.dir!=='u'?'b':P.swing<0&&Math.sin(now*3)<-.35?'9':'0';
 let ox=0,oy=0,sw=0,sh=0;const[dx,dy]=D4();
 if(P.swing>=0){const s=P.swing;if(s<.34){ox=-dx*2*s/.34;oy=-dy*1.5*s/.34;sh=1}else if(s<.7){ox=dx*3;oy=dy*2;if(s>.48){sh=-2;sw=2}}}
 if(P.cheer>0){const j=Math.abs(Math.sin((.9-P.cheer)*9))*7*Math.min(1,P.cheer*2);oy-=j}
 const bx=P.x+ox,by=P.y+oy+5,d=P.cheer>0?'d':P.dir,n='m'+d+(P.cheer>0?'0':f),back=d==='u'&&P.cheer<=0;
 if(back)drawTool(bx,by);if(P.cheer>0)drawTool(bx,by);
 const a=A[n];spr(n,bx-a[2]/2-sw/2,by-a[3]+1-sh,d==='s'&&P.left,P.lean>.05?white:atlas,a[2]+sw,a[3]+sh);
 if(!back&&P.cheer<=0)drawTool(bx,by)}
function drawO(o){
 const X=px(o.x),Y=py(o.y);if(o.deco){const a=A[o.deco],h=a[3],w=a[2],s=Math.sin(now*1.3+o.ph)*.7+(o.hurt>0?Math.sin(o.hurt*45)*o.hurt*8*(o.hx||.6):0),cut=o.deco==='busch'?h-7:h-19;g.drawImage(atlas,a[0],a[1]+cut,w,h-cut,Math.round(X-w/2),Math.round(Y+9-h+cut),w,h-cut);const c2=cut>>1;g.drawImage(atlas,a[0],a[1]+c2,w,cut-c2,Math.round(X-w/2+s*.5),Math.round(Y+9-h+c2),w,cut-c2);g.drawImage(atlas,a[0],a[1],w,c2,Math.round(X-w/2+s),Math.round(Y+9-h),w,c2);return}
 const st=Math.min(3,Math.floor(o.dmg*4+.001)),a=A[o.m+st];let w=a[2],h=a[3],ox=0,oy=0;const age=now-o.born;
 if(age<.35){const t=age/.35,s=1+Math.sin(t*Math.PI)*.22*(1-t)-(1-t)**3;h=Math.max(2,Math.round(h*s));w=Math.round(w*(.5+.5*Math.min(1,t*1.6)))}
 if(o.hurt>0){const k=o.hurt/.22,c=Math.cos((1-k)*15)*k*3.4*TUNE.shake.v;ox=(o.hx||0)*c;oy=(o.hy||0)*c*.7;if(k>.72){h-=3;w+=3}else if(k>.45){h+=1}}
 spr(o.m+st,X-w/2+ox,Y+13-h+oy,o.flip,o.wh>0?white:atlas,w,h);
 if(o.m!=='stein'&&age>1){const t=(now*.7+o.x*.37+o.y*.61)%2.6;if(t<.32){const r=t<.08||t>.24?1:2,gx=Math.round(X+(o.flip?5:-5)),gy=Math.round(Y-(o.m==='gold'?9:13));R(gx-r,gy,2*r+1,1,'#fff');R(gx,gy-r,1,2*r+1,'#fff')}}}
const DG={'+':'02720','0':'75557','1':'26227','2':'71747','3':'71317','4':'55711','5':'74717','6':'74757','7':'71122','8':'75757','9':'75717'};
function num(s,x,y,c){for(const[dx,dy,cc]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1],[0,2],[0,0,c]]){let X=x;g.fillStyle=cc||'#1f1b33';for(const ch of s){const d=DG[ch];for(let r=0;r<5;r++)for(let b=0;b<3;b++)if(+d[r]>>(2-b)&1)g.fillRect(X+b*2+dx,y+r*2+dy,2,2);X+=8}}}
function draw(){
 const tx=Math.max(W/2,Math.min(M.w-W/2,P.x+P.fx*8)),ty=Math.max(H/2,Math.min(M.h-H/2,P.y+P.fy*6-(document.body.classList.contains('touch')&&H>W?-H*.07:0)));
 cam.x+=(tx-cam.x)*.09;cam.y+=(ty-cam.y)*.09;const w=Math.sin(now*0+performance.now()*.09)*shake;
 camX=Math.round(Math.max(0,Math.min(M.w-W,cam.x-W/2))+shx*w+(shy?rnd(-.3,.3)*shake:0));camY=Math.round(Math.max(0,Math.min(M.h-H,cam.y-H/2))+shy*w+(shx?rnd(-.3,.3)*shake:0));
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#216da3';g.fillRect(0,0,W,H);g.translate(-camX,-camY);g.imageSmoothingEnabled=false;
 g.drawImage(bg[Math.floor(performance.now()/210)%6],0,0);
 // Zielfeld
 if(started&&P.cheer<=0){let cs;if(P.lvl===4){const[dx,dy]=D4(),hx=Math.floor((P.x-M.ox)/T),hy=Math.floor((P.y-4-M.oy)/T);cs=[1,2,3,4,5,6].map(i=>[hx+dx*i,hy+dy*i])}else cs=area(target());
  cs.forEach((c,i)=>{const X=M.ox+c[0]*T,Y=M.oy+c[1]*T;if(!isLand(X+12,Y+12))return;const o=grid.get(key(...c)),q=(o&&!o.deco)?(Math.sin(performance.now()*.007)>0?0:1):1;g.fillStyle=o&&!o.deco?'#fff':'#ffffff88';for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){const x=a?X+T-1-q:X+q,y=b?Y+T-1-q:Y+q;g.fillRect(a?x-5:x,y,6,1);g.fillRect(x,b?y-5:y,1,6)}})}
 // Schatten gesammelt, damit sie sich nicht überlagern
 shg.clearRect(0,0,W,H);shg.save();shg.translate(-camX,-camY);
 for(const o of grid.values()){const n='sh_'+(o.deco||(o.m==='kristall'?'kristall0':'stein0')),a=A[n];if(now-o.born<.2)continue;const bw=A[o.deco||o.m+'0'][2];shg.drawImage(atlas,...a,Math.round(px(o.x)-bw/2-2),Math.round(py(o.y)+(o.deco?9:13)-a[3]+5),a[2],a[3])}
 const g0=g;{const sd=(x,y,rx,ry)=>{shg.fillStyle='#141e46';for(let i=-ry;i<=ry;i++){const w=Math.round(rx*Math.sqrt(1-i*i/(ry*ry+.6)));shg.fillRect(Math.round(x)-w,Math.round(y)+i,2*w,1)}};sd(P.x+1,P.y+4,10,4);for(const l of loot)if(l.t>=0)sd(l.x,l.y+3,Math.max(2,4-l.z/14)|0,1)}
 shg.restore();g.globalAlpha=.34;g.drawImage(shc,camX,camY);g.globalAlpha=1;
 const L=[...grid.values()].map(o=>[py(o.y)+8,()=>drawO(o)]);L.push([P.y+4,drawP]);
 for(const l of loot)if(l.t>=0)L.push([l.y+(l.go?30:2),()=>{const n='l_'+MAT[l.k];spr(n,l.x-7,l.y-9-l.z,false,l.t<.06?white:atlas)}]);
 L.sort((a,b)=>a[0]-b[0]);for(const l of L)l[1]();
 if(beam){const b=beam,wv=2+Math.round(Math.random()),x0=Math.min(b.x0,b.x1),y0=Math.min(b.y0,b.y1),lw=Math.abs(b.x1-b.x0),lh=Math.abs(b.y1-b.y0);g.globalCompositeOperation='lighter';for(const[r,c]of[[wv+4,'#0e3a44'],[wv+1,'#1e8f96'],[wv-1,'#c9fff6']])b.dx?R(x0,b.y0-r-3,lw,2*r+1,c):R(b.x0-r+6*0,y0,2*r+1,lh,c);disc(b.x1,b.dx?b.y0-3:b.y1,5+wv,'#1e8f96');disc(b.x0,b.dx?b.y0-3:b.y0,4+wv,'#1e8f96');g.globalCompositeOperation='source-over';disc(b.x0,b.dx?b.y0-3:b.y0,wv+1,'#fff')}
 for(const f of fx){if(f.t<0)continue;const t=f.t/f.l;if(f.k==='dust'){g.globalAlpha=.75*(1-t);disc(f.x,f.y,f.r*(1-t*.4),'#f3e2c4');g.globalAlpha=1}
  if(f.k==='ring')ring(f.x,f.y,f.r*(1-(1-t)**2.4),f.r*.62*(1-(1-t)**2.4),f.c,t<.4?3:t<.75?2:1);
  if(f.k==='star'){const r=f.r*(1-t*.5);for(let i=0;i<8;i++){const a=i*.785+f.x,l=i%2?r*.42:r*1.15;for(let k=0;k<l;k++){const s=Math.max(1,Math.round((1-k/l)*3));R(f.x+Math.cos(a)*k-s/2,f.y+Math.sin(a)*k-s/2,s,s,'#fff')}}}}
 for(const p of parts){const s=p.s;if(p.t>p.l-.1&&s>1&&Math.random()<.5)continue;if(s>2)R(p.x-1,p.y-p.z-1,s+2,s+2,'#1f1b33');R(p.x,p.y-p.z,s,s,p.c)}
 for(const t of texts){const e=Math.min(1,t.t*7),y=Math.round(P.y-46-t.y-e*8-t.t*9),x=Math.round(P.x-15);if(t.t>.75&&Math.floor(t.t*30)%2)continue;num('+'+t.n,x,y,COL[MAT[t.k]][t.k===2?1:0]);spr('l_'+MAT[t.k],x+(t.n>9?25:17),y-2)}
 if(flash>0){g.globalAlpha=flash*.9;R(camX,camY,W,H,'#fff8dc');g.globalAlpha=1}
}
function size(){const d=Math.min(3,devicePixelRatio||1),dw=innerWidth*d,dh=innerHeight*d;S=Math.max(1,Math.round(Math.min(dw,dh)/(dw<dh?205:235)),Math.ceil(dw/(M.w-10)),Math.ceil(dh/(M.h-10)));W=Math.ceil(dw/S);H=Math.ceil(dh/S);cv.width=W;cv.height=H;shc=document.createElement('canvas');shc.width=W;shc.height=H;shg=shc.getContext('2d');cam.x=P.x;cam.y=P.y}
let last=0;
function loop(t){requestAnimationFrame(loop);let dt=Math.min(.033,(t-last)/1000||0);last=t;if(document.hidden)return;if(stop>0){stop-=dt;shake=Math.max(shake,.01);draw();return}now+=dt;update(dt);fxTick(dt);draw()}

// ---------- Anzeige ----------
let ic=[];
function hud(p){P.res.forEach((v,i)=>{$('r'+i).lastElementChild.textContent=v});if(p!==undefined){const e=$('r'+p);e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
 const n=TOOLS[P.lvl+1],u=$('up');u.classList.toggle('go',!!canUp());u.disabled=!canUp();
 const html=n?`<span>${canUp()?'Kaufen: ':'Nächste: '}${n.n}</span><small>${n.cost.map((c,i)=>c?`<b class="${P.res[i]<c?'no':''}"><i class="ic" style="${ic[i]}"></i>${c}</b>`:'').join('')}</small>`:'<span>Laser! Mehr gibt es noch nicht</span>';if(u._h!==html)u.innerHTML=u._h=html;
 [...$('lv').children].forEach((b,i)=>b.classList.toggle('on',i===P.lvl))}
$('up').onclick=e=>{upgrade();e.currentTarget.blur()};
$('gear').onclick=e=>{const t=$('tune');t.hidden=!t.hidden;$('gear').textContent=t.hidden?'Regler':'Schließen';$('gear').setAttribute('aria-expanded',!t.hidden);e.currentTarget.blur()};
for(let i=0;i<5;i++){const b=document.createElement('button');b.textContent=i<4?i+1:'Laser';b.title=TOOLS[i].n;b.onclick=()=>{audio();setLvl(i);b.blur()};$('lv').append(b)}
const slide=()=>{$('sl').innerHTML=Object.entries(TUNE).map(([k,t])=>`<label for="s_${k}">${t.n}<output id="o_${k}">${Math.round(t.v*100)} %</output></label><input type="range" id="s_${k}" min="${k==='speed'?50:0}" max="${k==='vol'?100:k==='speed'?200:250}" value="${Math.round(t.v*100)}">`).join('')};
const def=Object.fromEntries(Object.entries(TUNE).map(([k,t])=>[k,t.v]));
$('sl').addEventListener('input',e=>{const k=e.target.id.slice(2);TUNE[k].v=e.target.value/100;$('o_'+k).textContent=e.target.value+' %';if(k==='vol'&&out)out.gain.value=TUNE.vol.v*.7});
$('rs').onclick=()=>{for(const k in TUNE)TUNE[k].v=def[k];if(out)out.gain.value=TUNE.vol.v*.7;slide();P.res=[0,0,0];setLvl(0);world();P.x=px(8);P.y=py(9)+4;loot.length=0};
function begin(){if(started)return;started=true;document.body.classList.add('play');audio();$('start').hidden=true;pling(0)}
$('start').onclick=e=>{begin()};
// iOS gibt Ton nur bei echten Fingertipps frei: bei jedem Loslassen nachfassen, solange er nicht läuft
for(const n of['touchend','pointerup','click','keydown'])addEventListener(n,()=>{if(started&&(!ac||ac.state!=='running'))audio()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){humOn(false);ac&&ac.suspend();still&&still.pause();viaEl&&viaEl.pause()}else if(ac&&started)wake()});
let ping;
function report(){const a=ac?ac.currentTime:0;setTimeout(()=>{$('info').textContent='Version 3, '+(!ac?'kein Ton-System':ac.state+', '+(ac.currentTime>a?'läuft':'steht')+', '+ac.sampleRate+' Hz')+(viaEl?', Ersatzweg':'')},500)}
$('snd').onclick=e=>{audio();e.currentTarget.blur();klonk('stein',.2);setTimeout(()=>klonk('gold',.4),260);setTimeout(()=>sching('gold'),520);report()};
$('snd2').onclick=e=>{audio();e.currentTarget.blur();ping=ping||new Audio(wav(.9,t=>.8*[690,1240,1985].reduce((a,f,i)=>a+Math.sin(6.283*f*t)*Math.exp(-t*(6+i*3))*[.5,.3,.2][i],0)*Math.min(1,t*500)));ping.currentTime=0;ping.play().catch(x=>$('info').textContent='Ton 2: '+x.name);report()};
$('alt').onclick=e=>{audio();useEl(!viaEl);e.currentTarget.textContent=viaEl?'Ersatzweg ist an':'Nur Ton 2 gehört? Tippen';e.currentTarget.blur();klonk('gold',.3);report()};
(async()=>{
 [atlas,...bg]=await Promise.all(['atlas.png',0,1,2,3,4,5].map(n=>load(typeof n==='string'?n:`bg${n}.png`)));
 const w=document.createElement('canvas');w.width=atlas.width;w.height=atlas.height;const c=w.getContext('2d');c.drawImage(atlas,0,0);c.globalCompositeOperation='source-in';c.fillStyle='#fff';c.fillRect(0,0,w.width,w.height);white=w;
 ic=MAT.map(m=>{const a=A['l_'+m];return`background-image:url(atlas.png);background-size:${atlas.width*2}px;background-position:-${a[0]*2}px -${a[1]*2}px`});MAT.forEach((m,i)=>$('r'+i).firstElementChild.style.cssText=ic[i]);
 const keep=window.claude&&window.claude.hot,go=d=>{if(d&&d.res){P.res=d.res;P.lvl=d.lvl;for(const k in d.tune||{})if(TUNE[k])TUNE[k].v=d.tune[k]}slide();world();size();hud();requestAnimationFrame(loop)};
 if(keep){keep.snapshot&&keep.snapshot(()=>({res:P.res,lvl:P.lvl,tune:Object.fromEntries(Object.entries(TUNE).map(([k,t])=>[k,t.v]))}));keep.ready?keep.ready(go):go(keep.data||{})}else go({})
})();
addEventListener('resize',size);
