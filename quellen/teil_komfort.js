/* ---------- Komfort: Pause, neu versuchen, Szenen springen, Controller ---------- */
// Pause, sobald die Seite in den Hintergrund geht oder am PC die Maus frei wird
document.addEventListener('visibilitychange',()=>{if(document.hidden){schlagAus();joy.x=joy.y=0;if(zustand==='spiel'&&!offen())menu();ac?.suspend?.()}else ac?.resume?.()});
addEventListener('pointerdown',()=>{if(ac&&ac.state!=='running')ac.resume?.()},true);
let mausWar=false;document.addEventListener('pointerlockchange',()=>{const da=document.pointerLockElement===C;if(mausWar&&!da&&zustand==='spiel'&&!offen()&&!touch&&!PAD.an)setTimeout(()=>{if(zustand==='spiel'&&!offen()&&document.pointerLockElement!==C)menu()},60);mausWar=da});
/* Nach einem Boss-Tod geht es direkt vor dem Boss weiter */
let vorBoss=null;tod=(f=>()=>{const k=K.kampf,b=K.boss;vorBoss=k&&b&&!innen&&!EPI.ph&&([11,13,15,16].includes(D.kap)&&D.hoer===D.kap||HILF_.mini)?{x:HILF_.mini?.x??k.c.x,z:HILF_.mini?.z??k.c.z,r:HILF_.mini?7:b.typ==='rex'?36:23,n:b.boss}:null;f()})(tod);
function nachTod(){const w=vorBoss;vorBoss=null;anFeuer(D.letztes);if(!w)return;let b=null,bw=1e9;for(let r=w.r;r<w.r+7&&!b;r+=2)for(let i=0;i<20;i++){const a=i*.314,p={x:w.x+Math.sin(a)*r,z:w.z+Math.cos(a)*r};if(!frei(p.x,p.z,1.2)||Math.abs(p.x)>GX-3||Math.abs(p.z)>GZ-3)continue;const e=D.verl?abst(p,D.verl):i,n=e+CAMPS.reduce((s,c)=>s+(!c.leer&&abst(c,p)<16?60:0),0);if(n<bw){bw=n;b=p}}if(!b)return;const y=winkel(b,w);Object.assign(roggo,b,{y:0,yaw:y,ri:y,sp:0});cam.yaw=y;cam.pitch=.18;cam.neu=0;cam.dd=undefined;P.iv=2.5;waldTick(0,true);nachher(.4,()=>hinweis(w.n+' wartet. Neuer Versuch, volles Leben',3))}
/* Im Film zur nächsten Szene springen */
function szWeiter(){if(!KI.L||KI.t<.35&&KI.i>0)return;const j=KI.L.findIndex((s,i)=>i>KI.i&&s.neu);if(j<0)return kinoVor();stStopp();KI.aufr?.();KI.i=j-1;kinoWeiter()}
$('kSz').onclick=e=>{e.stopPropagation();szWeiter()};
/* Controller (Standardbelegung: A unten, B rechts, X links, Y oben) */
const PAD={an:false,v:[],t:0,rep:0};const padText=s=>PAD.an?s.replace('Rechtsklick oder C','LB').replace('Mit Linksklick','Mit RB').replace('Leertaste','B').replace('Umschalt','LT').replace('Drück R','Drück Y').replace('Mit F bleibst','Drück den rechten Stick: So bleibst').replace('Mit X oder den Zahlen','Mit dem Steuerkreuz nach rechts').replace('Drück H','Drück das Steuerkreuz nach oben').replace(' (M)','').replace(' (E)',' (A)'):s;
zeig=(f=>(t,...r)=>f(padText(t),...r))(zeig);
function padLies(){let L=[];try{L=[...(navigator.getGamepads?.()||[])]}catch{return null}return L.find(p=>p&&p.connected&&p.buttons.length>=10)||null}
function padRumms(s,d=110){if(!PAD.an||REG.ruck<=0)return;try{PAD.g?.vibrationActuator?.playEffect?.('dual-rumble',{duration:d,strongMagnitude:clamp(s,0,1),weakMagnitude:clamp(s*.7,0,1)})?.catch?.(()=>{})}catch{}}
knall=(f=>(k,a)=>{padRumms(k*.55,70+k*70);f(k,a)})(knall);
function padMenue(neu,g){const box=!$('titel').hidden&&zustand==='titel'?$('titel'):$('menu'),L=[...box.querySelectorAll('button,input,select')].filter(b=>!b.disabled&&!b.closest('[hidden]')&&b.offsetParent!==null);if(!L.length)return;let i=L.indexOf(document.activeElement);const y=(g.buttons[13]?.pressed?1:0)-(g.buttons[12]?.pressed?1:0)||(Math.abs(g.axes[1])>.6?Math.sign(g.axes[1]):0),x=(g.buttons[15]?.pressed?1:0)-(g.buttons[14]?.pressed?1:0)||(Math.abs(g.axes[0])>.6?Math.sign(g.axes[0]):0);
 if(y||x){if(PAD.t>=PAD.rep){PAD.rep=PAD.t+(PAD.rep?.14:.34);const a=L[i];if(x&&a?.type==='range'){a.value=+a.value+x*(+a.step||.1);a.oninput?.()}else{i=i<0?0:(i+(y||x)+L.length)%L.length;L[i].focus();L[i].scrollIntoView({block:'nearest'})}}}else{PAD.rep=0;PAD.t=.001}
 if(neu(0))(L[i]||L[0]).click();if(neu(1)&&box===$('menu')){const z=$('zu');if(z)z.click()}}
function padTick(r){const g=padLies();if(!g){if(PAD.an){PAD.an=false;joy.x=joy.y=0;taste.ShiftLeft=0;schlagAus();if(zustand==='spiel'&&!offen())menu()}return}PAD.g=g;PAD.t+=r;const B=g.buttons.map(b=>b.pressed||b.value>.45),neu=i=>B[i]&&!PAD.v[i],los=i=>!B[i]&&PAD.v[i];
 if(!PAD.an){if(!B.some(Boolean)&&!g.axes.some(a=>Math.abs(a)>.5))return;PAD.an=true;document.body.classList.add('pad');PAD.v=B.map(()=>true)}
 const tot=(x,y)=>{const l=Math.hypot(x,y);if(l<.16)return[0,0];const k=Math.min(1,(l-.16)/.80)/l;return[x*k,y*k]};
 if(zustand==='titel'||offen())padMenue(neu,g);
 else if(zustand==='kino'){if(neu(0)&&!$('kSz').hidden)szWeiter();if(neu(9))kinoVor()}
 else if(zustand==='rede'){if(neu(0)||neu(1))weiter()}
 else{const[x,y]=tot(g.axes[0]||0,g.axes[1]||0);joy.x=x;joy.y=y;const[u,v]=tot(g.axes[2]||0,g.axes[3]||0);if(!P.ziel)cam.yaw-=u*Math.abs(u)*3.4*r*REG.empf;cam.pitch=clamp(cam.pitch+v*Math.abs(v)*1.9*r*REG.empf*(REG.umk?-1:1),-.1,.9);taste.ShiftLeft=B[6]||B[10]?1:0;
  for(const i of[5,7,2]){if(neu(i))schlagAn();if(los(i))schlagAus()}for(const[i,t]of[[0,'nutz'],[1,'rolle'],[3,'saft'],[4,'parry'],[11,'fokus'],[12,'tipp'],[13,'karte'],[14,'reiten'],[15,'waffe'],[8,'karte']])if(neu(i))TUN[t]();if(neu(9))menu()}
 if(zustand!=='spiel'){joy.x=joy.y=0;taste.ShiftLeft=0}PAD.v=B}
schritt=(f=>dt=>{padTick(dt);f(dt)})(schritt);
addEventListener('gamepadconnected',()=>{if(zustand==='spiel')zeig('Controller verbunden',2.5)});
