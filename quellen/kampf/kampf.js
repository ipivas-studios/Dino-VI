// Die Dino-Kassette VI, Etappe 1: Kampf-Test. Spieler, Gegner, Kamera, Anzeigen
const C=$('c'),touch=grob,ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Z={};let satzT=0,innen=null,pause=false,zustand='titel',zt=0,musikArt='';
const cam={yaw:0,pitch:.2,x:0,y:2,z:9,lx:0,ly:1,lz:0,neu:0},taste={},joy={x:0,y:0};
const abst=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),winkel=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),diff=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
const RAND=22.4;function collide(o,r=.3){const l=Math.hypot(o.x,o.z),m=RAND-r;if(l>m){o.x*=m/l;o.z*=m/l;return true}return false}

/* ---------- Roggo und seine Waffen ---------- */
const roggo=new Mensch('roggo',{faust:1});roggo.ri=0;alleM.push(roggo);
const deckel=new T.Group();{const b=new Bau();b.add('metall',new T.CylinderGeometry(.15,.16,.02,36),mat4(0,0,.03,1.57),'#b8bec2');b.add('metall',new T.TorusGeometry(.158,.008,8,40),mat4(0,0,.022),'#d0d6da');b.add('gummi',ball(.022,12,10),mat4(0,0,.06),'#1c1c1e');b.fertig(deckel);roggo.halte(deckel,'L',.1);deckel.visible=false}
const faustO=new T.Group();roggo.halte(faustO,'R',.1);
// k Schaden, r Reichweite, w Wucht, v Tempo, a Ausdauer, h Haltungsschaden, l Länge für den Schweif
const WAFFEN={faust:{n:'Fäuste',k:9,r:1.35,w:.42,v:1.35,a:8,h:9,l:.16,f:'#ffd9a0'},holz:{n:'Holzschwert',k:16,r:1.75,w:.62,v:1,a:13,h:14,l:.78,f:'#ffce8a'},pfanne:{n:'Bratpfanne',k:27,r:1.6,w:1,v:.74,a:20,h:30,l:.54,f:'#d8dcff'},hellbird:{n:'Hellbird',k:33,r:2.5,w:.95,v:.68,a:23,h:26,l:.86,f:'#ff9a3a',rund:1}};
const wO={faust:faustO};for(const k of['holz','pfanne','hellbird']){wO[k]=waffenBau(k);roggo.halte(wO[k],'R',k==='hellbird'?.25:.45)}
let waffe='holz';function waehl(k){if(P.akt==='schlag')return;waffe=k;for(const n in wO)wO[n].visible=n===k;$('waffe').textContent=WAFFEN[k].n;if(ac)knRausch('highpass',2600,1800,.7,.25,.05)}
/* Schlagfolge. Anteile im Bewegungsclip: aus = weitester Punkt beim Ausholen, tr = Treffer, nach = Ende des Durchziehens.
   Zeiten in Sekunden: t1 ausholen, t2 zuschlagen, t3 zurück */
const SCHLAG=[{n:'hieb1',von:0,aus:.05,tr:.46,nach:.68,bis:1,t1:.13,t2:.10,t3:.27,m:1},{n:'hieb2',von:0,aus:.03,tr:.30,nach:.68,bis:1,t1:.12,t2:.11,t3:.27,m:1.05},{n:'hieb3',von:.34,aus:.53,tr:.69,nach:.78,bis:1,t1:.21,t2:.10,t3:.40,m:1.55}];
const P={lp:100,au:100,saft:4,akt:'',t:0,iv:0,par:0,kombo:0,kT:0,ziel:null,auP:0,vx:0,vz:0,puffer:'',pT:0,lade:0,rw:0};let gott=false;
const kostet=n=>{if(P.au<=1)return false;if(!gott)P.au=Math.max(0,P.au-n);P.auP=.55;return true};
let haltT=false;const drueck=was=>{if(zustand!=='spiel')return;if(was==='parry'&&P.akt==='aua'&&U.uT.value-(P.trafZ??-9)<.35&&lehre())zeig('Zu spät! Drück, wenn das Auge blitzt');if(!tu(was)){P.puffer=was;P.pT=.32}};
function tu(was){const spaet=P.akt==='schlag'&&P.ph===3&&P.t>.09,rad=P.akt==='schlag'&&P.ph===3||P.akt==='schlag'&&P.ph===1&&P.t<.08,abb=P.akt==='schlag'&&P.ph!==2||P.akt==='saft';
 if(was==='schlag'){if(P.akt&&!spaet&&!(P.akt==='rolle'&&P.t>P.d*.72))return false;return schlag()}
 if(was==='rolle'){if(P.akt&&!rad&&!(P.akt==='rolle'&&P.t>P.d*.8))return false;return rolle()}
 if(was==='parry'){if(P.offen&&P.akt!=='rolle'){parryGut(P.offen.f,P.offen.w);return true}if(P.akt&&!abb)return false;return parry()}
 if(was==='saft'){if(P.akt)return false;return trinken()}return true}
function schlag(){const w=WAFFEN[waffe];if(!kostet(w.a))return true;const nachRolle=P.akt==='rolle',renn=P.renn;P.kombo=nachRolle||renn?2:P.kT>0?(P.kombo+1)%3:0;const s=P.s=SCHLAG[P.kombo];P.akt='schlag';P.ph=1;P.t=0;P.lade=0;P.renner=renn||nachRolle;P.tr=new Set();P.v=w.v*(P.renner?1.25:1);
 const krit=feinde.find(f=>f.an&&f.st==='taumel'&&reich(f)<3.2&&!f.kritisiert);P.krit=krit||null;const z=krit||P.ziel||naechster(5.5);if(z){P.zielS=z;roggo.yaw=roggo.ri=winkel(roggo,z.d);if(touch&&!P.ziel&&z.st!=='tot'&&autoZ)P.ziel=z}else P.zielS=null;
 roggo.spiele(s.n,{d:1,halt:true,fade:s.t1/P.v*.85});if(roggo.ob)roggo.ob.t=s.von;return true}
function rolle(){if(!kostet(18))return true;ende();const r=richtung();P.rw=r?r.w:roggo.yaw+(P.ziel?Math.PI:0);const zur=!r&&P.ziel;roggo.yaw=roggo.ri=zur?P.rw:P.rw;P.akt='rolle';P.t=0;P.d=.56;roggo.spiele('rolle',{d:.66,von:.1,bis:1,fade:.05});P.iv=.38;S.rolle();for(let i=0;i<9;i++)teil(roggo.x+rnd(-.2,.2),.1,roggo.z+rnd(-.2,.2),-Math.sin(P.rw)*rnd(1,3),rnd(.2,1),-Math.cos(P.rw)*rnd(1,3),rnd(.3,.6),'#6a5348',rnd(.2,.4),0);return true}
/* Parry: Kurz vor dem Einschlag blitzt das Auge auf und es klickt, immer JETZT Sekunden vorher.
   Anleitung (Text, Klingeln, leuchtender Knopf, mehr Zeit) nur in den ersten zwei Wellen bis zur dritten Parade und beim Üben */
const JETZT=.32,lehre=()=>feinde.some(f=>f.an&&f.uebung)||wellenAn&&welle<2&&parryN<3,FENSTER=()=>(lehre()?.42:.26)*REG.parry,KULANZ=()=>(lehre()?.09:.04)*REG.parry;
function parry(){if(!kostet(6))return true;ende();const L=feinde.filter(f=>f.an&&f.gold&&reich(f)<6).sort((a,b)=>(a.rest??9)-(b.rest??9)),z=L[0]||P.ziel||naechster(7);if(z)roggo.yaw=roggo.ri=winkel(roggo,z.d);P.akt='parry';P.t=0;P.d=.5;P.par=FENSTER();P.parZ=U.uT.value;roggo.spiele('hieb2',{d:.46,von:0,bis:.34,fade:.04});deckel.visible=true;zisch(900,1800,.12,.09,0,'bandpass',0);return true}
function parryGut(f,w){P.offen=null;S.parry();P.par=0;P.iv=.5;P.au=Math.min(100,P.au+30);f.st='taumel';f.t=f.typ==='rex'?3:2.6;f.halt=f.haltM;f.kritisiert=false;f.gold=0;f.sto={t:0,w:winkel(roggo,f.d),s:1/f.gew,d:.12,z:.1};roggo.yaw=roggo.ri=winkel(roggo,f.d);const x=roggo.x+Math.sin(roggo.yaw)*.55,z=roggo.z+Math.cos(roggo.yaw)*.55;stern(x,.95,z,2.2,'#ffe7a0',.2);funken(x,.95,z,roggo.yaw,1,'',true);ruck(roggo.yaw,.7);frost(.11);lupe=.45;lupeF=.35;ende();const l=lehre();parryN++;if(l)zeig(lehre()?'Parry! Jetzt zuschlagen':'Parry sitzt. Ab jetzt ohne Hilfe')}
let parryN=0;
function trinken(){if(P.saft<=0||P.lp>=100)return true;P.saft--;P.akt='saft';P.t=0;P.d=1;P.getr=false;roggo.spiele('trinken',{d:1.1,fade:.12});S.trink();return true}
function ende(){if(roggo.ob&&roggo.ob.halt){roggo.ob.bis=roggo.ob.von+(roggo.ob.bis-roggo.ob.von)*Math.min(1,roggo.ob.t/roggo.ob.d);roggo.ob.fade=.16;roggo.stopp()}deckel.visible=false;P.akt=''}
function richtung(){let ix=(taste.KeyD||taste.ArrowRight?1:0)-(taste.KeyA||taste.ArrowLeft?1:0)+joy.x,iy=(taste.KeyW||taste.ArrowUp?1:0)-(taste.KeyS||taste.ArrowDown?1:0)-joy.y;const l=Math.hypot(ix,iy);return l<.15?null:{w:cam.yaw+Math.atan2(-ix,iy),l:Math.min(1,l)}}
const reich=f=>f.typ==='rex'?Math.min(...[3.4,1.2,-1.2,-3.4].map(k=>Math.hypot(f.d.x+Math.sin(f.d.yaw)*k-roggo.x,f.d.z+Math.cos(f.d.yaw)*k-roggo.z)))-.9:abst(f.d,roggo)-f.d.r;
function naechster(r,blick){let b=null,w=r;for(const f of feinde){if(!f.an||f.st==='tot')continue;let e=reich(f);if(blick)e+=diff(winkel(roggo,f.d),cam.yaw)*4;if(e<w){w=e;b=f}}return b}
function fokus(){if(!P.ziel){P.ziel=naechster(26,true);return}const L=feinde.filter(f=>f.an&&f.st!=='tot');if(touch&&L.length>1){P.ziel=L[(L.indexOf(P.ziel)+1)%L.length]}else P.ziel=null}
let autoZ=true;

function schlagTrifft(){const w=WAFFEN[waffe],s=P.s,lad=P.lade;let ja=false;const kraft=w.w*(s.m>1.3?1.35:1)*(1+lad*.75)*(P.krit?1.35:1);
 for(const f of feinde){if(!f.an||f.st==='tot'||P.tr.has(f)||P.krit&&f!==P.krit)continue;const e=reich(f);if(e>w.r+(P.krit?1.2:.15)+lad*.3||(f.y||0)>1.9)continue;const wi=diff(winkel(roggo,f.d),roggo.yaw);if(wi>(w.rund?1.7:1.15)&&e>.35)continue;P.tr.add(f);ja=true;wunde(f,{n:w.k*s.m*(1+lad*1.5)*(P.krit?2.8:1),h:w.h*s.m*(1+lad*1.6),kraft,krit:!!P.krit,art:waffe,schwer:lad>.5||s.m>1.3})}
 return ja}
function wunde(f,o){const d=f.d,dir=f.typ==='rex'?winkel(roggo,rexNah(f)):winkel(roggo,d);const q=f.typ==='rex'?rexNah(f):d,b=f.typ==='rex'?0:d.r*.75;const x=q.x-Math.sin(dir)*b,z=q.z-Math.cos(dir)*b,y=(f.y||0)+({kompy:.32,raptor:.95,waechter:1.15,rex:1.5}[f.typ]);
 if(f.typ==='waechter'&&f.st!=='taumel'&&!o.schwer&&diff(winkel(d,roggo),d.yaw)<.9){o.n*=.55;o.kraft*=.8;panzer()}
 f.hp-=f.puppe?0:o.n;f.zeig=4;f.sum=(f.sumT>0?f.sum:0)+o.n;f.sumT=1.6;f.haltT=2.6;f.wach=true;if(f.st!=='taumel')f.halt-=o.h;
 einschlag(f,{kraft:o.kraft,dir,x,y,z,art:o.art,krit:o.krit});
 // Schritt 4: wegstoßen, leicht zurückfedern, dabei stauchen
 const g=f.gew,st=o.kraft/g*REG.stoss;f.sto={t:0,w:dir,s:Math.min(4.2,st*(o.krit?1.4:1)*1.05),d:.13,z:.17};f.stauch=Math.min(.34,.16*o.kraft/Math.sqrt(g))*Math.min(1.3,REG.stoss);f.kipp=(f.kipp||0)+Math.min(.5,.30*o.kraft/g)*(diff(dir,d.yaw)>1.57?-1:1);if(f.typ==='rex')f.wank=.05*o.kraft;
 if(o.krit)f.kritisiert=true;
 if(f.hp<=0)return stirbt(f,dir,o.kraft);
 if(f.typ==='kompy'||f.typ==='raptor'&&o.kraft>1.25&&REG.stoss>.4){f.st='flug';f.t=0;f.vy=3+1.6*o.kraft/Math.max(.6,g);f.dreh=rnd(5,9)*(rnd()<.5?-1:1);f.sto.s*=1.25;f.sto.d=.34;f.sto.z=0;if(f.typ==='kompy')S.kreisch(.35)}
 else if(f.halt<=0&&f.st!=='taumel'){f.st='taumel';f.t=f.typ==='rex'?4:2.7;f.halt=f.haltM;f.kritisiert=false;S.krit();d.bruell=.5;if(lehre())zeig('Aus dem Gleichgewicht! Schlag zu!')}
 else if(f.typ==='raptor'&&f.st!=='taumel'&&(f.st!=='schlag')){f.st='zuck';f.t=.26+.12*o.kraft}
 else if(f.typ==='waechter'&&o.schwer&&f.st==='holt'){f.st='zuck';f.t=.4}
 if(f.typ==='rex'&&f.ph===1&&f.hp<f.hpM*.52){f.ph=2;f.st='wut';f.t=2.2;d.bruell=2;S.bruell(1.2);kick.w=.12;musikArt='boss2'}}
function stirbt(f,dir,kraft){f.st='tot';f.t=0;if(P.ziel===f)P.ziel=null;f.dir=dir;if(f.typ==='rex'){S.bruell(.8);lupe=1.3;lupeF=.3;musikArt='';f.sto=null}else{f.vy=2.4+1.5*kraft/Math.max(.7,f.gew);f.dreh=rnd(4,8)*(rnd()<.5?-1:1);f.sto={t:0,w:dir,s:Math.min(5.5,(1.5+1.6*kraft)/Math.sqrt(f.gew))*Math.max(.35,REG.stoss),d:.5,z:0};S.kreisch(f.typ==='kompy'?.5:.9);if(!feinde.some(q=>q!==f&&q.an&&q.st!=='tot')){lupe=Math.max(lupe,.55);lupeF=.25}}}
const rexNah=f=>{let b=null,w=99;for(const k of[3.4,1.2,-1.2,-3.4]){const p={x:f.d.x+Math.sin(f.d.yaw)*k,z:f.d.z+Math.cos(f.d.yaw)*k},e=abst(p,roggo);if(e<w){w=e;b=p}}const a=winkel(b,roggo);return{x:b.x+Math.sin(a)*Math.min(.9,w*.6),z:b.z+Math.cos(a)*Math.min(.9,w*.6)}};
function aua(n,f,par,dir,faellig){if(P.iv>0||zustand!=='spiel'||P.akt==='tot')return false;const w=dir??winkel(f.d,roggo);
 if(par&&P.par>0){parryGut(f,w);return false}
 if(par&&!faellig){if(!P.offen)P.offen={n,f,w,t:KULANZ()};return true}
 if(par){const v=U.uT.value-(P.parZ??-9);if(v<1&&lehre())zeig('Zu früh! Warte auf das Aufblitzen');P.trafZ=U.uT.value}
 if(!gott)P.lp-=n;ende();P.iv=.7;P.akt='aua';P.t=0;P.d=.4;const k=n/22;P.vx=Math.sin(w)*(5+4*k);P.vz=Math.cos(w)*(5+4*k);roggo.spiele('stolpern',{d:.5,bis:.6,fade:.05});roggo.mim={traurig:.7};roggo.un.blitz=.05;S.aua();knall(.7,'');ruck(w,.9*Math.min(1.4,k));frost(.06);$('rot').style.opacity=.85;if(P.lp<=0)tod();return true}
function tod(){P.lp=0;P.akt='tot';P.t=0;P.ziel=null;zustand='tod';zt=0;S.tod();roggo.spiele('fallen',{d:1.2,halt:true,fade:.08});gross('Schnitt',2.4);lupe=.7;lupeF=.35}

let schritte=0;
function spieler(dt){const f=roggo;P.t+=dt;P.iv-=dt;P.par-=dt;P.kT-=dt;P.auP-=dt;P.pT-=dt;if(P.offen&&(P.offen.t-=dt)<=0){const o=P.offen;P.offen=null;if(o.f.an&&o.f.st!=='tot')aua(o.n,o.f,true,o.w,true)}if(P.ziel&&(!P.ziel.an||P.ziel.st==='tot'))P.ziel=touch&&autoZ?naechster(12):null;
 const r=zustand==='spiel'?richtung():null,frei=!P.akt;P.renn=frei&&r&&(taste.ShiftLeft||taste.ShiftRight||Math.hypot(joy.x,joy.y)>.96&&!(P.ziel&&reich(P.ziel)<5))&&P.au>0;if(P.renn){if(!gott)P.au-=dt*8;P.auP=.3}else if(P.auP<=0)P.au=Math.min(100,P.au+dt*48);
 let v=0;if(frei&&r){v=(P.renn?6.4:4.1)*r.l;f.ri=dreh(f.ri,r.w,dt*13);f.yaw=P.ziel&&!P.renn?dreh(f.yaw,winkel(f,P.ziel.d),dt*13):dreh(f.yaw,f.ri,dt*18)}else f.ri=f.yaw;f.sp+=(v-f.sp)*Math.min(1,dt*13);
 let mx=Math.sin(f.ri)*f.sp,mz=Math.cos(f.ri)*f.sp;const sinnl=P.ziel&&!P.renn&&frei&&r&&diff(f.ri,f.yaw)>1.9;
 if(P.akt==='rolle'){const q=8.8*(1-P.t/P.d*.62);mx=Math.sin(P.rw)*q;mz=Math.cos(P.rw)*q;if(P.t>=P.d)ende()}
 else if(P.akt==='schlag'){const s=P.s,w=WAFFEN[waffe],t1=s.t1/P.v,t2=s.t2/Math.sqrt(P.v),t3=s.t3/P.v;let fr;mx=mz=0;
  if(P.ph===1){const a=clamp(P.t/t1,0,1);fr=lerp(s.von,s.aus,1-(1-a)**2);if(P.zielS&&P.zielS.st!=='tot')f.yaw=dreh(f.yaw,winkel(f,P.zielS.d),dt*10);else if(r)f.yaw=dreh(f.yaw,r.w,dt*7);
   if(P.t>=t1){if(haltT&&!P.renner&&!P.krit&&P.au>0){P.lade=Math.min(1,P.lade+dt/.75);fr=s.aus-.05*P.lade+Math.sin(U.uT.value*60)*.003*P.lade;if(!P.ladeS&&P.lade>.12){P.ladeS=1;if(ac)knTon('sine',70,150,.22,.7)}if(rnd()<dt*40*P.lade){const a=rnd(6.28);teil(f.x+Math.sin(a)*.7,rnd(.2,1.2),f.z+Math.cos(a)*.7,-Math.sin(a)*2,.3,-Math.cos(a)*2,.3,'#ffb050',.07,0)}if(P.lade>=1&&!P.voll){P.voll=1;S.pling();stern(f.x,1.3,f.z,1.1,'#ffd890',.16)}}
    if(!haltT||P.renner||P.krit||P.lade<=0){P.ph=2;P.t=0;P.ladeS=P.voll=0;P.trf=false;const k=w.w*(1+P.lade*.6);zisch(420,2300+600*k,.16+.06*k,.16*k+.06,0,'bandpass',0);const z=P.zielS;P.vor=z&&z.st!=='tot'?clamp(reich(z)-w.r*.55,0,P.renner||P.krit?2.6:1.35):(P.renner?1.2:.45)}}}
  if(P.ph===2){const a=clamp(P.t/t2,0,1);fr=lerp(s.aus,s.nach,a);const q=P.vor/t2;mx=Math.sin(f.yaw)*q;mz=Math.cos(f.yaw)*q;if(!P.trf&&fr>=s.tr){P.trf=true;fr=s.tr;if(schlagTrifft())P.lief=0}if(P.trf)mx=mz=0;if(P.t>=t2&&P.trf){P.ph=3;P.t=0}}
  else if(P.ph===3){const a=clamp(P.t/t3,0,1);fr=lerp(s.nach,s.bis,1-(1-a)**1.6);if(r&&P.t>.16)P.frueh=true;if(P.t>=t3||P.frueh&&P.t>t3*.62){P.frueh=false;P.kT=.45;ende()}}
  if(P.akt==='schlag'&&roggo.ob)roggo.ob.t=(fr??s.von)-dt}
 else if(P.akt==='parry'){mx=mz=0;if(P.t>=P.d)ende()}
 else if(P.akt==='saft'){mx*=.0;mz*=.0;if(!P.getr&&P.t>.52){P.getr=true;P.lp=Math.min(100,P.lp+45);S.heil();for(let i=0;i<16;i++)teil(f.x+rnd(-.3,.3),rnd(.3,1.1),f.z+rnd(-.3,.3),0,rnd(.4,1.2),0,.8,'#ffd36a',.06,-.5)}if(P.t>=P.d)ende()}
 else if(P.akt==='aua'){if(P.t>=P.d){P.akt='';roggo.mim={}}}
 f.x+=(mx+P.vx)*dt;f.z+=(mz+P.vz)*dt;P.vx*=Math.exp(-dt*7);P.vz*=Math.exp(-dt*7);
 for(const e of feinde)if(e.an&&e.st!=='tot'&&(e.y||0)<.8&&P.akt!=='rolle'){const L=e.typ==='rex'?[2.4,.4,-1.4].map(k=>({x:e.d.x+Math.sin(e.d.yaw)*k,z:e.d.z+Math.cos(e.d.yaw)*k,r:.95})):[{x:e.d.x,z:e.d.z,r:e.d.r}];for(const q of L){const dx=f.x-q.x,dz=f.z-q.z,l=Math.hypot(dx,dz)||.01,m=q.r+.26;if(l<m){f.x=q.x+dx/l*m;f.z=q.z+dz/l*m}}}
 collide(f,.3);if(P.pT>0&&P.puffer&&tu(P.puffer)){P.puffer='';P.pT=0}
 schritte-=dt*f.sp;if(schritte<0&&f.sp>.8){schritte=1.15;S.tapp();for(let i=0;i<2;i++)teil(f.x,.05,f.z,rnd(-.4,.4),.3,rnd(-.4,.4),.4,'#5a463c',.16,0)}
 f.blickZ=P.ziel?{x:P.ziel.d.x,y:P.ziel.typ==='rex'?3:P.ziel.typ==='kompy'?.4:1.1,z:P.ziel.d.z}:null;const sp=f.sp;if(sinnl)f.sp=-Math.min(sp,3);f.anim(dt);f.sp=sp;
 const an=P.akt==='schlag'&&P.ph===2||P.akt==='schlag'&&P.ph===3&&P.t<.05;schweifTick(dt,an,wO[waffe],WAFFEN[waffe].l,WAFFEN[waffe].f)}

/* ---------- Gegner ---------- */
const TYP={kompy:{n:'Kompy',hpM:26,haltM:1,gew:.45,m:12},raptor:{n:'Raptor',hpM:105,haltM:52,gew:1},waechter:{n:'Wächter',hpM:330,haltM:115,gew:2.1},rex:{n:'Manfred',hpM:1500,haltM:270,gew:9}};
// h ausholen, s Schlagdauer, v Vorwärtstempo, rad Trefferkreis, vorn Abstand davor, p = parierbar
// tk = so viele Sekunden nach dem Losspringen schlägt es ein
const ANGR={kompy:[{n:'hops',ab:0,bis:2.4,h:.66,s:.34,tk:.12,v:6,y:2.2,rad:.55,vorn:.2,dmg:6,p:1}],
 raptor:[{n:'biss',ab:0,bis:2.9,h:.74,s:.24,tk:.08,v:9,rad:.9,vorn:.75,dmg:15,p:1},{n:'doppel',ab:0,bis:2.6,h:.70,s:.22,tk:.08,v:8,rad:.9,vorn:.75,dmg:12,p:1,nochmal:1},{n:'sprung',ab:3.2,bis:7.5,h:.74,s:.56,tk:.40,v:9.5,y:4.2,rad:1,vorn:.5,dmg:20,p:1}],
 waechter:[{n:'biss',ab:0,bis:3.4,h:.82,s:.26,tk:.08,v:9,rad:1.15,vorn:1.1,dmg:22,p:1,nochmal:2},{n:'spaet',ab:0,bis:3.4,h:1.2,s:.24,tk:.08,v:11,rad:1.15,vorn:1.1,dmg:28,p:1},{n:'schwanz',ab:0,bis:3,h:.7,s:.5,tk:.05,v:0,rad:2.5,vorn:0,dmg:20,kreis:1},{n:'ansturm',ab:4.5,bis:12,h:.8,s:.95,tk:.05,v:12.5,rad:1.05,vorn:.9,dmg:26,p:1}]};
/* ---------- Zeichen: Gold = parieren, Rot = ausweichen ---------- */
const auge=f=>{const b=f.d.b.kopf;if(b){b.getWorldPosition(_v);const k=({kompy:.05,raptor:.16,waechter:.24,rex:.7})[f.typ];return{x:_v.x+Math.sin(f.d.yaw)*k,y:_v.y+k*.35,z:_v.z+Math.cos(f.d.yaw)*k}}return{x:f.d.x,y:1.2,z:f.d.z}};
function warne(f,gold){f.gold=gold?1:0;f.warn=gold?1:2;f.jetzt=false;f.rest=9;if(gold){if(lehre()&&!f.gesagt){f.gesagt=1;zeig(touch?'Wenn das Auge blitzt: Parry':'Wenn das Auge blitzt: Rechtsklick oder C')}}else{if(lehre())zeig('Knurren: nicht parieren, rollen');if(ac){knTon('sawtooth',130,62,.22,.42);knTon('square',65,48,.16,.42)}}}
// rest = Sekunden bis zum Einschlag
function zeichen(f,rest){if(!f.warn)return;f.rest=rest;if(f.gold&&!f.jetzt&&rest<=JETZT){f.jetzt=true;const l=lehre(),b=auge(f),g=({kompy:.4,raptor:.62,waechter:.8,rex:1.7})[f.typ];stern(b.x,b.y,b.z,g*(l?1.3:.6),l?'#ffdf80':'#fff0d0',l?.2:.13);if(ac){if(l)for(const[q,v,d]of[[1975,.36,.36],[2960,.18,.26]])knTon('triangle',q,q,v,d);else{knTon('triangle',2350,2250,.13,.09);knRausch('highpass',5200,4200,.8,.16,.03)}}if(l){$('pk').classList.add('jetzt');pkT=.36}}}
let pkT=0;const ruhigZ=f=>{f.warn=0;f.gold=0;f.jetzt=false};
const feinde=[];function feind(typ,name,gr,o,farbe){const d=new Dino(name,o),t=TYP[typ];d.m.traverse(x=>{if(farbe&&x.isMesh&&x.material.name==='schuppen')x.material.color.set(farbe)});const f={d,typ,...t,an:false,st:'',t:0,y:0};d.fb=document.createElement('div');d.fb.className='fb';d.fb.innerHTML='<b></b><i></i><u></u>';d.fb.hidden=true;$('fbs').append(d.fb);feinde.push(f);return f}
['','#c89a70','#9ab080','#b88a90'].forEach(c=>feind('raptor','raptor',.8,{gr:.8,bein:1.15,lift:.09,r:.45,glut:0x332200},c));for(let i=0;i<5;i++)feind('kompy','kompy',.95,{gr:.95,bein:.42,lift:.09,r:.22},['','#a0c080','#c0a070','#80a0b0','#c08080'][i]);
['#e8c070','#c86050'].forEach(c=>feind('waechter','waechter',1.18,{gr:1.18,bein:1.15,lift:.09,r:.65,glut:0x992200},c));feind('rex','rex',1,{art:'rex',gr:1,bein:3.3,lift:.21,r:1,glut:0x553300});
function rufe(typ,puppe){const f=feinde.find(f=>f.typ===typ&&!f.an);if(!f)return zeig('Davon sind schon alle da');const a=cam.yaw+rnd(-.9,.9),e=typ==='rex'?13:puppe?3.2:rnd(9,12);const o={x:roggo.x+Math.sin(a)*e,z:roggo.z+Math.cos(a)*e};collide(o,2);if(abst(o,roggo)<4&&!puppe){o.x=-roggo.x*.6;o.z=-roggo.z*.6}
 Object.assign(f,{an:true,hp:f.hpM,halt:f.haltM,haltT:0,st:'jagd',t:0,cd:rnd(.8,1.8),y:0,vy:0,puppe:!!puppe,sto:null,kipp:0,stauch:0,blitz:0,zitt:0,zeig:0,sum:0,sumT:0,ph:1,kritisiert:false,wank:0,ro:0,rz:0,seite:rnd()<.5?1:-1,wZ:0,letzt:'',warn:0,gold:0,jetzt:false,glut:0,uebung:puppe==='parry'});Object.assign(f.d,o,{yaw:winkel(o,roggo),yl:winkel(o,roggo),sp:0,duck:0,maul:.1,bruell:puppe?0:.6,y:0});f.d.un.loes.value=0;f.d.k.rotation.set(0,0,0);f.d.g.scale.setScalar(f.d.gr);f.d.g.rotation.set(0,0,0);f.d.g.rotation.order='YXZ';f.d.g.visible=true;
 if(typ==='rex'){f.t=1.6;f.d.bruell=2.2;S.bruell(1.3);kick.w=.14;musikArt='boss';$('boss').hidden=false;gross('Manfred',2.4);P.ziel=f}else if(!puppe)S.kreisch(typ==='kompy'?.3:.7);return f}
function weg(f){f.an=false;ruhigZ(f);f.d.g.visible=false;f.d.fb.hidden=true;if(P.ziel===f)P.ziel=null;if(f.typ==='rex')$('boss').hidden=true}
function lauf(d,zx,zz,v,dt,w){d.yaw=dreh(d.yaw,Math.atan2(zx-d.x,zz-d.z),dt*w);d.sp+=(v-d.sp)*Math.min(1,dt*6);d.x+=Math.sin(d.yaw)*d.sp*dt;d.z+=Math.cos(d.yaw)*d.sp*dt}
function treffP(f,a){const d=f.d,x=d.x+Math.sin(d.yaw)*a.vorn,z=d.z+Math.cos(d.yaw)*a.vorn;return Math.hypot(x-roggo.x,z-roggo.z)<a.rad+.25&&f.y<1.3}
function feindTick(f,dt){if(!f.an)return;const d=f.d,lebt=zustand==='spiel';f.t-=dt;f.zeig-=dt;f.sumT-=dt;f.haltT-=dt;if(f.haltT<0)f.halt=Math.min(f.haltM,f.halt+dt*f.haltM*.25);
 // Rückstoß als feste Kurve: weit hinaus, ein Stück zurück
 if(f.sto){const s=f.sto,k=t=>t<s.d?(1-(1-t/s.d)**3)*(s.z?1.28:1):s.z?1.28-.28*smooth(0,1,(t-s.d)/s.z):1,a=k(s.t);s.t+=dt;const b=k(s.t);d.x+=Math.sin(s.w)*s.s*(b-a);d.z+=Math.cos(s.w)*s.s*(b-a);if(collide(d,d.r)&&s.s>1.6&&!s.wand){s.wand=1;knall(.8,'');ruck(s.w,.4);for(let i=0;i<14;i++)teil(d.x,rnd(.3,1.3),d.z,rnd(-2,2),rnd(0,2),rnd(-2,2),.6,'#6a5348',.4,2)}if(s.t>=s.d+s.z)f.sto=null}
 if(f.typ==='rex'){rexTick(f,dt);return}
 if(f.st==='tot'){f.t+=dt*2;d.sp=0;f.vy-=15*dt;f.y=Math.max(0,f.y+f.vy*dt);const seit=Math.min(1.45,f.t*4.2);f.rz=seit*Math.sign(f.dreh);if(f.y>0)f.ro=Math.sin(f.t*f.dreh)*.35;else{f.ro*=Math.exp(-dt*12);if(!f.auf){f.auf=1;knall(.45,'');for(let i=0;i<10;i++)teil(d.x+rnd(-.4,.4),.1,d.z+rnd(-.4,.4),rnd(-1.6,1.6),rnd(.3,1.2),rnd(-1.6,1.6),.6,'#6a5348',.4,0)}}d.maul=.6;d.duck=.3;const q=smooth(.8,2,f.t);d.un.loes.value=1.02*q;if(q>.02&&rnd()<dt*50)teil(d.x+rnd(-.6,.6),rnd(.1,.8),d.z+rnd(-.6,.6),0,rnd(1,2),0,1,'#ffb36a',.1,-1);f.haengt=f.rz?d.r*.55:0;d.anim(dt);nach(f,dt);if(f.t>2.1){f.auf=0;weg(f)}return}
 if(f.st==='flug'){d.sp=0;f.t+=dt*2;f.vy-=17*dt;f.y+=f.vy*dt;f.ro+=f.dreh*dt*1.4;if(f.y<=0&&f.vy<0){f.y=0;if(f.vy<-3.5){f.vy*=-.32;f.dreh*=.4;knall(.25,'');for(let i=0;i<5;i++)teil(d.x,.1,d.z,rnd(-1,1),rnd(.2,1),rnd(-1,1),.4,'#6a5348',.25,0)}else{f.ro=0;f.vy=0;f.st='pause';f.t=.45}}d.maul=.5;d.anim(dt);return nach(f,dt)}
 f.ro*=Math.exp(-dt*12);f.rz=(f.rz||0)*Math.exp(-dt*12);f.y=Math.max(0,f.y-dt*4);d.maul=.1;const e=abst(d,roggo),X=f.typ,klein=X==='kompy';if(f.st!=='holt'&&f.st!=='schlag')ruhigZ(f);
 if(f.puppe&&f.uebung){f.hp=f.hpM;f.halt=f.haltM}if(f.puppe&&!f.uebung){d.sp=0;if(f.st==='taumel'){d.duck=1;if(f.t<=0)f.st='jagd'}else{d.duck*=Math.exp(-dt*8);d.yaw=dreh(d.yaw,winkel(d,roggo),dt*3)}f.hp=f.hpM}
 else if(f.st==='jagd'){f.cd-=dt;const L=ANGR[X].filter(a=>e>=a.ab&&e<=a.bis),dran=feinde.filter(q=>q!==f&&q.an&&['holt','schlag'].includes(q.st)).length,rad=klein?2.1:X==='raptor'?3.4:3;f.wZ-=dt;if(f.wZ<0){f.wZ=rnd(1.2,2.8);if(rnd()<.4)f.seite*=-1}
  if(!lebt)lauf(d,d.x+Math.sin(d.yaw+.4),d.z+Math.cos(d.yaw+.4),1.2,dt,2);else if(e>rad+1.6)lauf(d,roggo.x,roggo.z,klein?5.4:X==='raptor'?5:4.2,dt,5);else{const a=winkel(roggo,d)+f.seite*.55;d.sp+=(2.1-d.sp)*Math.min(1,dt*5);const zx=roggo.x+Math.sin(a)*rad,zz=roggo.z+Math.cos(a)*rad,l=Math.hypot(zx-d.x,zz-d.z)||1;d.x+=(zx-d.x)/l*d.sp*dt;d.z+=(zz-d.z)/l*d.sp*dt;d.yaw=dreh(d.yaw,winkel(d,roggo),dt*7)}
  if(lebt&&f.cd<=0&&L.length&&dran<(klein?2:1)&&diff(winkel(d,roggo),d.yaw)<.7){let a=L[Math.random()*L.length|0];if(a.n===f.letzt)a=L[Math.random()*L.length|0];f.letzt=a.n;f.a=a;f.st='holt';f.t=f.h=a.h*(lehre()?1.08:rnd(.84,1.18));warne(f,a.p);f.noch=a.nochmal||0;S.kreisch(klein?.15:.35);d.bruell=.3}}
 else if(f.st==='holt'){const a=f.a,q=1-Math.max(0,f.t)/f.h;zeichen(f,Math.max(0,f.t)+Math.max(a.tk,a.v?(e-a.vorn-a.rad-.25)/a.v:0));d.sp*=Math.exp(-dt*9);if(f.t>f.h*.18)d.yaw=dreh(d.yaw,winkel(d,roggo),dt*7);d.duck=a.n==='spaet'?-.5*q:a.y?.9*q:.4*q;d.maul=.55*q;f.glut=q;d.k.rotation.x=-.34*q;d.x-=Math.sin(d.yaw)*.5*dt;d.z-=Math.cos(d.yaw)*.5*dt;if(a.kreis)d.yaw-=dt*1.4;if(f.t<=0){f.st='schlag';f.t=f.h=a.s;f.hit=false;f.vy=a.y||0;S.schwung();if(!klein)zisch(300,1400,.2,.18,0,'bandpass',0)}}
 else if(f.st==='schlag'){const a=f.a,q=1-Math.max(0,f.t)/f.h;d.k.rotation.x=.3;d.maul=q<.6?.8:0;d.duck=a.kreis?.3:.5;if(a.y){f.vy-=a.y*2/a.s*dt;f.y=Math.max(0,f.y+f.vy*dt)}if(a.kreis)d.yaw+=dt*6.283/a.s;const v=a.v*(q<.75?1:.5);d.sp=v;const vorB=abst(d,roggo);zeichen(f,Math.max(a.tk-(f.h-f.t),a.v?(vorB-a.vorn-a.rad-.25)/a.v:0,0));if(vorB>.75||a.v>12){d.x+=Math.sin(d.yaw)*v*dt;d.z+=Math.cos(d.yaw)*v*dt}if(!f.hit&&f.h-f.t>=a.tk&&treffP(f,a)&&lebt){if(P.iv<=0||P.par>0)f.hit=true;aua(a.dmg,f,a.p,a.kreis?winkel(d,roggo):d.yaw)}
  if(f.st==='schlag'&&f.t<=0){if(f.noch-->0&&e<4){f.st='holt';f.t=f.h=X==='waechter'?rnd(.5,.78):rnd(.46,.64);warne(f,a.p)}else{f.st='pause';f.t=X==='waechter'?.85:klein?.5:.75;f.cd=rnd(.5,1.6)}}}
 else if(f.st==='taumel'){d.sp*=Math.exp(-dt*8);d.duck=1.1;d.maul=.5;d.k.rotation.x=.2+Math.sin(U.uT.value*5)*.05;if(rnd()<dt*14)teil(d.x+rnd(-.5,.5),1.9,d.z+rnd(-.5,.5),0,.5,0,.5,'#ffe04a',.12,0);if(f.t<=0){f.st='jagd';f.cd=.6}}
 else{d.sp*=Math.exp(-dt*8);if(f.t<=0){f.st='jagd';f.cd=Math.max(f.cd,.25)}}
 if(f.st!=='holt'&&f.st!=='schlag'){f.glut=0;d.k.rotation.x*=Math.exp(-dt*8);if(f.st!=='taumel')d.duck*=Math.exp(-dt*7)}
 for(const q of feinde)if(q!==f&&q.an&&q.st!=='tot'){const dx=d.x-q.d.x,dz=d.z-q.d.z,l=Math.hypot(dx,dz)||.01,m=d.r+q.d.r+.25;if(l<m){d.x+=dx/l*(m-l)*.5;d.z+=dz/l*(m-l)*.5}}
 collide(d,d.r);d.anim(dt);nach(f,dt)}
// Nach der Körperbewegung: Höhe, Überschlag, Stauchung. Dreht um die Körpermitte
function nach(f,dt){const g=f.d.g,m=f.typ==='kompy'?.25:.62;f.stauch*=Math.exp(-dt*11);f.kipp*=Math.exp(-dt*8);const ro=f.ro+f.kipp;g.rotation.x=ro;g.rotation.z=f.rz||0;const s=f.d.gr,w=f.stauch*Math.cos(Math.min(1.57,(f.stT=(f.stauch>.02?(f.stT||0)+dt:0))*22));g.scale.set(s*(1+w*.55),s*(1-w),s*(1+w*.55));const c=Math.cos(ro)*Math.cos(f.rz||0);g.position.y+=f.y+m*(1-c)*(f.st==='tot'?.42:1)}
// Blitz und Zittern laufen in Echtzeit, auch während das Bild steht
function feindEcht(f,r){if(!f.an)return;f.blitz-=r;const g=f.d.un.glueh.value;if(f.blitz>0)g.setRGB(13,12.4,11.4);else{const q=f.glut||0,t=f.st==='taumel'&&!f.kritisiert?.22+.18*Math.sin(performance.now()*.012):0,w=f.typ==='rex'&&f.ph===2?.10:0;if(f.gold)g.setRGB(.10*q+t+w,.07*q+t*.8+w*.25,.02*q);else g.setRGB(.34*q+t+w,.03*q+t*.8+w*.25,.01)}
 if(stopp>0&&f.zitt>0&&REG.frost>0){const a=(Math.floor(performance.now()/24)%2?1:-1)*.028*Math.min(2,1/Math.sqrt(f.gew)+.4);f.d.g.position.x+=Math.cos(roggo.yaw)*a-(f.za||0)*Math.cos(roggo.yaw);f.d.g.position.z-=Math.sin(roggo.yaw)*(a-(f.za||0));f.za=a}else{f.za=0;if(stopp<=0)f.zitt=0}}

/* ---------- Manfred ---------- */
const ringe=[];function schock(x,z){const o=new T.Mesh(new T.TorusGeometry(1,.07,8,64),new T.MeshBasicMaterial({color:new T.Color(3.4,1.1,.3),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));o.rotation.x=1.57;o.position.set(x,.2,z);scene.add(o);ringe.push({o,r:1,x,z,hit:false})}
function ringTick(dt){for(let i=ringe.length-1;i>=0;i--){const r=ringe[i];r.r+=dt*11;r.o.scale.set(r.r,r.r,1.6);r.o.material.opacity=1-r.r/17;if(!r.hit&&Math.abs(Math.hypot(r.x-roggo.x,r.z-roggo.z)-r.r)<.55){r.hit=true;aua(22,{d:{x:r.x,z:r.z}},false,winkel(r,roggo))}if(r.r>17){scene.remove(r.o);r.o.geometry.dispose();ringe.splice(i,1)}}}
let zweitRing=0;
function rexTick(b,dt){const d=b.d,w2=b.ph===2,e=abst(d,roggo),s=winkel(d,roggo),lebt=zustand==='spiel';const vor=k=>({x:d.x+Math.sin(d.yaw)*k,z:d.z+Math.cos(d.yaw)*k});d.k.rotation.x*=Math.exp(-dt*7);d.maul=.15;b.glut=0;if(b.st!=='holt'&&b.st!=='tut')ruhigZ(b);const p=1-Math.max(0,b.t)/(b.h||1),los=(st,t)=>{b.st=st;b.t=b.h=t*(w2?.82:1);b.hit=false};
 if(b.kipp)d.k.rotation.x+=b.kipp*.25;b.kipp*=Math.exp(-dt*9);b.wank*=Math.exp(-dt*7);
 if(w2&&b.st!=='tot'&&rnd()<dt*26)teil(d.x+rnd(-1.3,1.3),rnd(1.5,4.5),d.z+rnd(-1.3,1.3),0,rnd(1,2.5),0,1.1,rnd()<.5?'#ff7a1f':'#ffc23d',.16,-1);
 if(zweitRing>0&&(zweitRing-=dt)<=0)schock(d.x,d.z);
 if(b.st==='tot'){b.t+=dt*2;d.sp*=.9;d.duck=Math.min(1.5,d.duck+dt*2);const q=smooth(1.2,3.6,b.t);d.un.loes.value=q*1.05;if(rnd()<dt*130)teil(d.x+rnd(-1.5,1.5),rnd(.4,3.6),d.z+rnd(-2.5,2.5),0,rnd(.6,1.8),0,rnd(1,2),'#ffb060',rnd(.05,.12),-.4);if(b.t>3.8){weg(b);return}}
 else if(!lebt)d.sp*=.9;
 else if(b.st==='jagd'){d.yaw=dreh(d.yaw,s,dt*(w2?2.6:2.1));if(e>6)lauf(d,roggo.x,roggo.z,w2?5.8:4.5,dt,w2?2.4:1.9);else d.sp*=.9;if(b.t<=0){const h=diff(s,d.yaw)>1.7,w=[];if(h&&e<7)w.push('schwanz','schwanz','stampf');else if(e<7.5)w.push('biss','biss','biss','stampf','schwanz');else w.push('sturm','sturm',w2?'feuer':'stampf');if(w2)w.push('feuer');let a=w[Math.random()*w.length|0];if(a===b.letzt)a=w[Math.random()*w.length|0];b.letzt=a;b.a=a;b.kette=a==='biss'&&rnd()<(w2?.75:.45)?1:0;if(a==='sturm'){d.bruell=.9;S.bruell(.6)}else if(a==='feuer')S.feuer();else ton('sawtooth',90,60,.6,.2,0,400);los('holt',{biss:.90,schwanz:.75,stampf:.9,sturm:1,feuer:.95}[a]*(a==='biss'?rnd(.88,1.25):1));warne(b,a==='biss')}}
 else if(b.st==='holt'){d.sp*=.85;const g=clamp(p,0,1);b.glut=g;zeichen(b,Math.max(0,b.t)+(b.a==='biss'?.10:0));if(b.a!=='schwanz')d.yaw=dreh(d.yaw,s,dt*(b.a==='sturm'?3:2.4));if(b.a==='biss'){d.duck=-.7*g;d.maul=.8;d.k.rotation.x=-.16*g}else if(b.a==='schwanz')d.yaw-=dt*.9;else if(b.a==='stampf')d.k.rotation.x=-.34*g;else if(b.a==='sturm')d.duck=.5*g;else{d.duck=-.5*g;d.maul=.5}
  if(b.t<=0){if(b.a==='schwanz')zisch(300,1200,.6,.4,0,'bandpass');else S.schwung();los('tut',{biss:.3,schwanz:.72,stampf:.22,sturm:1.25,feuer:1.9}[b.a])}}
 else if(b.st==='tut'){const a=b.a;
  if(a==='biss'){d.duck=1.15;d.maul=p<.5?.7:0;d.x+=Math.sin(d.yaw)*7*dt;d.z+=Math.cos(d.yaw)*7*dt;zeichen(b,Math.max(0,.10-(b.h-b.t)));if(!b.hit&&b.h-b.t>=.10&&abst(vor(4.4),roggo)<2.4){if(P.iv<=0||P.par>0)b.hit=true;aua(30,b,true,d.yaw)}}
  else if(a==='schwanz'){d.yaw+=dt*6.283/b.h;if(!b.hit&&Math.min(abst(vor(-4),roggo),abst(vor(-6),roggo))<2.1&&P.iv<=0){b.hit=true;aua(26,b,false)}for(let i=0;i<2;i++){const m=vor(-5+rnd(-1,1));teil(m.x,.2,m.z,rnd(-1,1),2,rnd(-1,1),.6,'#6b5a50',.35)}}
  else if(a==='stampf'){if(!b.hit){b.hit=true;S.stapf(1.3);if(ac)knall(1.5,'');zisch(300,40,.9,.7);kick.w=.13;kick.vy-=3;schock(d.x,d.z);if(w2)zweitRing=.42;if(e<3.2)aua(28,b,false)}}
  else if(a==='sturm'){d.sp=w2?16:14;d.duck=.6;d.maul=.7;d.yaw=dreh(d.yaw,s,dt*.45);d.x+=Math.sin(d.yaw)*d.sp*dt;d.z+=Math.cos(d.yaw)*d.sp*dt;kick.w=Math.max(kick.w,.03);if(!b.hit&&Math.min(abst(vor(3.4),roggo),e)<1.9&&P.iv<=0){b.hit=true;aua(34,b,false,d.yaw)}if(collide(d,1.4)&&p>.2){b.st='taumel';b.t=3;b.kritisiert=false;S.crash();kick.w=.15;for(let i=0;i<30;i++)teil(d.x+Math.sin(d.yaw)*3,rnd(.5,3),d.z+Math.cos(d.yaw)*3,rnd(-4,4),rnd(0,4),rnd(-4,4),.9,'#8a7468',.6,3)}}
  else{d.duck=.35;d.maul=1;d.yaw=dreh(d.yaw,s,dt*.95);const m=vor(4.7);for(let i=0;i<3;i++){const q=d.yaw+rnd(-.24,.24),v=rnd(9,14);teil(m.x,3.5,m.z,Math.sin(q)*v,rnd(-5,-2.5),Math.cos(q)*v,.75,['#ff5a18','#ffb03a','#ffe27a'][i],rnd(.35,.8),0)}if(rnd()<dt*9)zisch(500,250,.25,.2);if(abst(m,roggo)<9.5&&P.iv<=0&&diff(winkel(m,roggo),d.yaw)<.33)aua(16,b,false,d.yaw)}
  if(b.st==='tut'&&b.t<=0){if(a==='biss'&&b.kette-->0){los('holt',rnd(.62,.9));warne(b,true)}else los('pause',a==='sturm'?1.3:w2?.8:1.15)}}
 else if(b.st==='taumel'){d.sp*=.8;d.duck=1.3;d.maul=.4;if(rnd()<dt*16)teil(d.x+rnd(-1.4,1.4),4.4,d.z+rnd(-1.4,1.4),0,.4,0,.7,'#ffe04a',.2,0);if(b.t<=0){b.st='jagd';b.t=.9}}
 else{d.sp*=.9;if(b.t<=0){b.st='jagd';b.t=w2?rnd(.15,.7):rnd(.4,1.1)}}
 if(!['taumel','tot','tut','holt'].includes(b.st))d.duck*=Math.exp(-dt*5);const q=Math.floor(d.ph/Math.PI);if(q!==d.schritt&&d.sp>1){d.schritt=q;S.stapf(clamp(1.1-e/26,.15,.9));kick.w=Math.max(kick.w,.018)}collide(d,1);d.anim(dt);d.g.rotation.z=Math.sin(U.uT.value*40)*b.wank}

/* ---------- Wellen ---------- */
const WELLEN=[['raptor'],['kompy','kompy','kompy','raptor'],['raptor','raptor','raptor'],['waechter'],['waechter','raptor','kompy','kompy'],['rex']];let welle=0,wellenAn=true,pauseW=0;
function starteWelle(){if(welle===0)parryN=0;wellenAn=true;pauseW=0;WELLEN[welle].forEach(t=>rufe(t));if(WELLEN[welle][0]!=='rex')gross('Welle '+(welle+1)+' von '+WELLEN.length,1.5)}
function wellenTick(dt){if(!wellenAn||zustand!=='spiel')return;if(feinde.some(f=>f.an))return;if(pauseW<=0){pauseW=1.6;P.saft=Math.min(4,P.saft+1);P.lp=Math.min(100,P.lp+35);if(welle===WELLEN.length-1){gross('Manfred besiegt',3);wellenAn=false;musikArt='rauschen';welle=0}else welle++}else if((pauseW-=dt)<=0)starteWelle()}
function raeum(){feinde.forEach(f=>f.an&&weg(f));ringe.forEach(r=>scene.remove(r.o));ringe.length=0;zweitRing=0;musikArt='rauschen'}
function neuAn(){Object.assign(P,{lp:100,au:100,saft:4,akt:'',offen:null,t:0,iv:1,ziel:null,vx:0,vz:0,puffer:'',kombo:0,kT:0});roggo.stopp(0);roggo.mim={};Object.assign(roggo,{x:0,z:8,y:0,yaw:Math.PI,ri:Math.PI,sp:0});cam.yaw=Math.PI;cam.pitch=.2;cam.neu=0;zustand='spiel'}

/* ---------- Eingabe ---------- */
const TUN={rolle:()=>drueck('rolle'),parry:()=>drueck('parry'),saft:()=>drueck('saft'),fokus:()=>{if(zustand==='spiel')fokus()},waffe:()=>{const L=Object.keys(WAFFEN);waehl(L[(L.indexOf(waffe)+1)%L.length])}};
const schlagAn=()=>{haltT=true;drueck('schlag')},schlagAus=()=>haltT=false;
const offen=()=>!$('menu').hidden;
addEventListener('keydown',e=>{if(['BUTTON','INPUT','SELECT'].includes(e.target.tagName)&&['Enter','Space','ArrowLeft','ArrowRight'].includes(e.code))return;taste[e.code]=1;if(e.repeat)return;if(e.code==='Tab'||e.code==='KeyT'){e.preventDefault();return offen()?menuZu():zustand!=='titel'&&menu()}if(offen()){if(e.code==='Escape')menuZu();return}const f={Space:'rolle',KeyC:'parry',KeyR:'saft',KeyF:'fokus',KeyX:'waffe'}[e.code];if(f&&zustand!=='titel'){e.preventDefault();TUN[f]()}if(e.code==='KeyJ')schlagAn();const n=+e.key;if(n>=1&&n<=4&&zustand!=='titel')waehl(Object.keys(WAFFEN)[n-1])});
addEventListener('keyup',e=>{taste[e.code]=0;if(e.code==='KeyJ')schlagAus()});addEventListener('blur',()=>{for(const k in taste)taste[k]=0;schlagAus()});addEventListener('contextmenu',e=>e.preventDefault());
function fang(){if(!touch)try{C.requestPointerLock?.()?.catch?.(()=>{})}catch{}}
addEventListener('mousemove',e=>{if(touch||zustand==='titel'||offen()||document.pointerLockElement!==C&&e.target!==C)return;if(!P.ziel)cam.yaw-=e.movementX*.0026;cam.pitch=clamp(cam.pitch+e.movementY*.002,-.1,.9)});
addEventListener('wheel',()=>{if(zustand==='spiel'&&!offen())TUN.waffe()},{passive:true});
let wisch=null;C.addEventListener('pointerdown',e=>{tonAn();if(zustand==='titel'||offen())return;if(touch){wisch={i:e.pointerId,x:e.clientX,y:e.clientY};return}fang();e.button===2?TUN.parry():e.button===1?TUN.fokus():schlagAn()});addEventListener('pointerup',e=>{if(!touch&&e.button===0)schlagAus()});
C.addEventListener('pointermove',e=>{if(wisch?.i!==e.pointerId)return;if(P.ziel&&Math.abs(e.clientX-wisch.x)>70){P.ziel=null;autoZ=false}if(!P.ziel)cam.yaw-=(e.clientX-wisch.x)*.006;cam.pitch=clamp(cam.pitch+(e.clientY-wisch.y)*.004,-.1,.9);if(!P.ziel)wisch.x=e.clientX;wisch.y=e.clientY});for(const n of['pointerup','pointercancel'])C.addEventListener(n,()=>wisch=null);
document.querySelectorAll('#touch button').forEach(b=>{const t=b.dataset.t;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);b.classList.add('an');if(t==='schlag')schlagAn();else{if(t==='fokus')autoZ=true;TUN[t]()}});for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>{b.classList.remove('an');if(t==='schlag')schlagAus()})});
{const s=$('stick'),k=s.firstElementChild;let id=null;const mv=e=>{const r=s.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/(R*.8),y=(e.clientY-r.top-R)/(R*.8);const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;k.style.transform=`translate(${joy.x*38}px,${joy.y*38}px)`};s.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;s.setPointerCapture(id);mv(e)});s.addEventListener('pointermove',e=>e.pointerId===id&&mv(e));for(const n of['pointerup','pointercancel'])s.addEventListener(n,()=>{id=null;joy.x=joy.y=0;k.style.transform=''})}
C.addEventListener('webglcontextlost',e=>{e.preventDefault();pause=true;try{localStorage.setItem('dinokassette.v6.guete','0');localStorage.setItem('dinokassette.v6.abbruch',Math.min(3,ABBRUCH+1));localStorage.removeItem('dinokassette.v6.laeuft')}catch{}$('menu').firstElementChild.innerHTML='<h2>Kurze Pause</h2><p>Der Grafikkarte war das zu viel. Es geht mit einfacherer Grafik weiter.</p><button id="wied">Weiterspielen</button>';$('menu').hidden=false;$('wied').onclick=()=>location.reload()});

/* ---------- Menü: Gegner rufen und Regler ---------- */
const RN={blitz:['Weißer Blitz','1'],ton:['Knall','2'],funken:['Funken','3'],stoss:['Rückstoß','4'],ruck:['Wackeln','5'],frost:['Standbild','5'],parry:['Parry-Zeit',''],musik:['Musik','']};
const menuBau=()=>{$('menu').firstElementChild.innerHTML=`<div class="kopf"><h2>Werkstatt</h2><button id="zu">Weiterspielen</button></div>
<h3>Gegner rufen</h3><div class="reihe"><button data-r="parry">Parry üben</button><button data-r="puppe">Übungs-Raptor</button><button data-r="kompy">Kompy</button><button data-r="raptor">Raptor</button><button data-r="waechter">Wächter</button><button data-r="rex">Manfred</button><button data-r="weg">Alle weg</button></div>
<div class="reihe"><button data-r="welle">Wellen von vorn</button><label class="hk"><input type="checkbox" id="gott" ${gott?'checked':''}> Unverwundbar</label></div>
<h3>So fühlt sich ein Treffer an</h3>${Object.keys(RN).map(k=>`<label class="reg" for="r_${k}"><span>${RN[k][0]}</span><input type="range" id="r_${k}" min="0" max="2" step=".1" value="${REG[k]}"><output>${Math.round(REG[k]*100)} %</output></label>`).join('')}
<div class="reihe"><button id="kopie">Werte kopieren</button><button id="vorg">Zurücksetzen</button></div><p id="kopiert" role="status"></p>`;
 $('zu').onclick=menuZu;$('gott').onchange=e=>gott=e.target.checked;
 for(const k in RN){const i=$('r_'+k);i.oninput=()=>{REG[k]=+i.value;i.nextElementSibling.textContent=Math.round(REG[k]*100)+' %';if(musAus)musAus.gain.value=.8*REG.musik;try{localStorage.setItem('dinokassette.v6.regler',JSON.stringify(REG))}catch{}}}
 $('vorg').onclick=()=>{Object.assign(REG,REG0);try{localStorage.removeItem('dinokassette.v6.regler')}catch{}if(musAus)musAus.gain.value=.8*REG.musik;menuBau()};
 $('kopie').onclick=async()=>{const t='Regler: '+Object.keys(RN).map(k=>RN[k][0]+' '+Math.round(REG[k]*100)+' %').join(', ');try{await navigator.clipboard.writeText(t);$('kopiert').textContent='Kopiert. Einfach in den Chat einfügen.'}catch{$('kopiert').textContent=t}};
 $('menu').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=b.dataset.r;if(zustand!=='spiel')neuAn();if(r==='weg'){raeum();wellenAn=false}else if(r==='welle'){raeum();welle=0;neuAn();starteWelle()}else{wellenAn=false;if(r==='puppe'||r==='parry'){raeum();const f=rufe('raptor',r==='parry'?'parry':true);if(r==='parry'){f.cd=1.2;gross('Achte auf das Auge',2.4)}}else rufe(r)}menuZu()})};
function menu(){document.exitPointerLock?.();schlagAus();menuBau();$('menu').hidden=false;$('zu').focus()}function menuZu(){$('menu').hidden=true;fang();C.focus()}
$('werk').onclick=menu;

/* ---------- Kamera und Anzeigen ---------- */
function kamera(dt,r){const f=roggo,b=P.ziel&&P.ziel.typ==='rex',D=(b?6.4:P.ziel?3.15:3.0)*(innerWidth<innerHeight?1.18:1);if(P.ziel)cam.yaw=dreh(cam.yaw,winkel(f,P.ziel.d),r*(4+3*diff(cam.yaw,winkel(f,P.ziel.d))));
 let z;if(zustand==='titel'){const a=zt*.05+.4;z=[f.x+Math.sin(a)*2.6,1.15,f.z+Math.cos(a)*2.6,f.x-(innerWidth>innerHeight?.55:0),.95,f.z]}else{const cp=Math.cos(cam.pitch),ve=cam.ve=lerp(cam.ve||0,P.ziel?(b?.12:.30):0,Math.min(1,r*3)),sx=Math.sin(cam.yaw+ve),sz=Math.cos(cam.yaw+ve),se=.42;let d=D;while(d>1.4&&Math.hypot(f.x-sx*cp*d,f.z-sz*cp*d)>24)d-=.15;z=[f.x-sx*cp*d-sz*se,1.22+Math.sin(cam.pitch)*d+(D-d)*.16,f.z-sz*cp*d+sx*se,f.x+sx*(b?2.2:1.1)-sz*se,(b?2.35:1.0)-Math.sin(cam.pitch)*.3,f.z+sz*(b?2.2:1.1)+sx*se]}
 const k=cam.neu<2?1:1-Math.exp(-r*11);cam.neu++;['x','y','z','lx','ly','lz'].forEach((n,i)=>cam[n]+=(z[i]-cam[n])*k);
 const w=kick.w;camera.position.set(cam.x+kick.x+rnd(-w,w),Math.max(.25,cam.y+kick.y+rnd(-w,w)),cam.z+kick.z+rnd(-w,w));camera.lookAt(cam.lx+kick.x*.35,cam.ly+kick.y*.35,cam.lz+kick.z*.35);if(w>.002)camera.rotateZ(rnd(-w,w)*.35);
 blick.zoom=lerp(blick.zoom,(P.renn?.95:1)*(1+P.lade*.05*(P.akt==='schlag'&&P.ph===1?1:0)),Math.min(1,r*7));blick.fok=4;blick.unsch=zustand==='titel'?.25:0}
const pro=(x,y,z)=>{_v.set(x,y,z).project(camera);return _v.z<1?[(_v.x*.5+.5)*innerWidth,(-_v.y*.5+.5)*innerHeight]:null};
let grossT=0,zeigT=0;function gross(t,s=2){$('gross').textContent=t;$('gross').className='an';grossT=s}function zeig(t){$('tipp').textContent=t;$('tipp').hidden=false;zeigT=1.8}
function hud(r){if(pkT>0&&(pkT-=r)<=0)$('pk').classList.remove('jetzt');if(grossT>0&&(grossT-=r)<=0)$('gross').className='';if(zeigT>0&&(zeigT-=r)<=0)$('tipp').hidden=true;$('lp').firstElementChild.style.width=clamp(P.lp,0,100)+'%';$('au').firstElementChild.style.width=clamp(P.au,0,100)+'%';$('saft').textContent=P.saft;$('rot').style.opacity=Math.max(0,($('rot').style.opacity||0)-r*1.7);
 const z=P.ziel;let q=null;if(z)q=z.typ==='rex'?pro(z.d.x,2.7,z.d.z):pro(z.d.x,(z.y||0)+({kompy:.35,raptor:1.05,waechter:1.4}[z.typ]),z.d.z);$('fokus').hidden=!q;if(q)$('fokus').style.transform=`translate(${q[0]}px,${q[1]}px)`;
 for(const f of feinde){const e=f.d.fb;if(f.typ==='rex'){if(f.an){$('boss').querySelector('i').style.width=clamp(f.hp/f.hpM,0,1)*100+'%';$('boss').querySelector('u').style.width=clamp(f.halt/f.haltM,0,1)*100+'%';$('bsum').textContent=f.sumT>0?Math.round(f.sum):''}e.hidden=true;continue}const s=f.an&&f.st!=='tot'&&(f.zeig>0||P.ziel===f)?pro(f.d.x,(f.y||0)+({kompy:.95,raptor:2.05,waechter:2.75}[f.typ]),f.d.z):null;e.hidden=!s;if(s){e.style.transform=`translate(${clamp(s[0],44,innerWidth-44)}px,${Math.max(66,s[1])}px)`;e.children[0].textContent=f.sumT>0?Math.round(f.sum):'';e.children[1].style.width=clamp(f.hp/f.hpM,0,1)*100+'%';e.children[2].style.width=clamp(f.halt/f.haltM,0,1)*100+'%'}}}

/* ---------- Schleife: r = echte Zeit, dt = Spielzeit (steht beim Treffer still) ---------- */
function schritt(r){let dt=r;if(offen())dt=0;else if(stopp>0){stopp-=r;dt=0}else if(lupe>0){lupe-=r;dt=r*lupeF}
 zt+=dt;U.uT.value+=dt;sky.position.copy(camera.position);
 if(zustand==='titel'){roggo.sp=0;roggo.anim(dt)}else{spieler(dt);for(const f of feinde)feindTick(f,dt);ringTick(dt);wellenTick(dt);if(zustand==='tod'&&zt>2.6){raeum();neuAn();starteWelle()}}
 if(!offen()){for(const f of feinde)feindEcht(f,r);ruckTick(r);sterneTick(r);funkenTick(stopp>0?r*.45:dt||r*.45);teilchen(stopp>0?r*.3:dt)}
 {const u=roggo.un;u.blitz=(u.blitz||0)-r;const l=P.akt==='schlag'&&P.ph===1?P.lade:0;u.glueh.value.setRGB(u.blitz>0?5:l*.5,u.blitz>0?4.6:l*.26,u.blitz>0?4.2:l*.05)}
 partikelTick(dt);blasenTick(dt);kamera(dt,r);stimmung(r);musik(r,musikArt);
 leuchte(ARENA.x-10,3,ARENA.z-8,0xff6a28,95,32);leuchte(ARENA.x+11,3,ARENA.z+5,0xff6a28,95,32);{const a=cam.yaw+.7;leuchte(cam.lx-Math.sin(a)*2.6,3.2,cam.lz-Math.cos(a)*2.6,0xffe8d4,62,16)}lichterTick();
 lod-=r;if(lod<0){lod=.3;for(const f of feinde)if(f.an)f.d.stufe(Math.hypot(f.d.x-cam.x,f.d.z-cam.z)>Q.fern*(f.typ==='rex'?1.6:.9)?1:0)}
 const gx=cam.lx-cam.x,gz=cam.lz-cam.z,gl=Math.hypot(gx,gz)||1,sd=U.uSR.value,sx=cam.x+gx/gl*Q.sw*.52,sz=cam.z+gz/gl*Q.sw*.52,q=Q.sw*2/Q.sm;_wv.set(-sd.z,0,sd.x).normalize();const up=_ws.copy(sd).cross(_wv),a=Math.round((sx*_wv.x+sz*_wv.z)/q)*q,b=Math.round((sx*up.x+sz*up.z)/q)*q,bx=_wv.x*a+up.x*b,by=up.y*b,bz=_wv.z*a+up.z*b,c=(sx-bx)*sd.x-by*sd.y+(sz-bz)*sd.z;sun.target.position.set(bx+sd.x*c,by+sd.y*c,bz+sd.z*c);sun.position.copy(sun.target.position).addScaledVector(sd,75);
 hud(r)}
let lod=0;bewDinge=()=>{const L=[[roggo,.8,2.2,0]];for(const f of feinde)if(f.an)L.push([f.d,f.typ==='rex'?6:2,f.typ==='rex'?7:2.6,abst(f.d,cam)]);return L.sort((a,b)=>a[3]-b[3])};
let letzt=0,mess=0,mn=0,warm=0;function schleife(z){requestAnimationFrame(schleife);if(pause||document.hidden){letzt=z;return}const roh=(z-letzt)/1000;letzt=z;if(window.HALT)return;schritt(Math.min(.05,roh||.016));zeichne();if(warm++<40||roh>.4)return;mess+=roh;if(++mn===50){const f=mess/mn;mess=mn=0;if(f>.026){if(feinQ>.62){feinQ*=.86;groesse()}else if(wunschQ==='auto'&&QI>0){feinQ=1;setQ(QI-1);warm=0}}}}
addEventListener('resize',groesse);
function beginn(){tonAn();if(musAus)musAus.gain.value=.8*REG.musik;$('titel').hidden=true;$('hud').hidden=false;$('touch').hidden=!touch;fang();try{if(touch&&!document.fullscreenElement)document.documentElement.requestFullscreen?.()?.catch?.(()=>{})}catch{}neuAn();musikArt='rauschen';welle=0;starteWelle()}
stZ='krater';setQ(QI);VOL.krater[0]=.018;ST.krater.z[2]=8;ST.krater.z[3]=7;ST.krater.z[7]=1.75;ST.krater.z[0]=22;stimmung(1,1);waehl('holz');Object.assign(roggo,{x:0,z:8,yaw:.6});
$('neu').disabled=false;$('neu').textContent='Los geht’s';$('lade').hidden=true;$('neu').onclick=beginn;$('tasten').hidden=touch;$('tastenT').hidden=!touch;
$('guete').value=wunschQ;$('guete').onchange=e=>{try{localStorage.setItem('dinokassette.v6.guete',e.target.value);localStorage.removeItem('dinokassette.v6.abbruch');localStorage.removeItem('dinokassette.v6.laeuft')}catch{}location.reload()};
requestAnimationFrame(schleife);
