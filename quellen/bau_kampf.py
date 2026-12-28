# Kampf: Draufhauen ermuedet, Gegner denken mit. Laeuft nach bau_spiel.py
Z='/home/claude/welt6/spiel.js';s=open(Z).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
# --- Puste
r("let waffe='holz';","""let waffe='faust';
/* Puste: drei Schläge sind frisch, danach wird jeder ohne Pause schwächer und langsamer */
const muede=()=>clamp(((P.hast||0)-2.35)/1.9,0,1);let hastN=0;
// Leer gehauen: Roggo keucht, kann nichts tun und steckt mehr ein
function pusteWeg(){ende();P.akt='puste';P.t=0;P.d=1.7;P.puffer='';P.pT=0;P.hast=3;roggo.spiele('stolpern',{d:1.85,bis:.55,fade:.12});roggo.mim={staunen:.5,traurig:.5};if(ac){knRausch('bandpass',700,300,1.2,.30,.45);nachher(.55,()=>knRausch('bandpass',650,280,1.2,.26,.45))}hastSag();return true}
function hastSag(){hastN++;if(hastN===1||hastN===4)zeig('Aus der Puste! Drei Schläge, dann kurz warten',3.4);else rufAus('K',['Nicht nur draufhauen. Rollen, warten, dann zuschlagen.'],75)}
""")
r("function schlag(){const w=WAFFEN[waffe];if(!kostet(w.a))return true;","function schlag(){const w=WAFFEN[waffe];if(waffe==='muskete'&&!musBereit())return true;const mu0=muede(),eng=feinde.some(f=>f.an&&f.st!=='tot'&&f.st!=='ruhe'&&reich(f)<13)||EPI.ph==='hand',kn=feinde.some(f=>f.an&&f.st==='taumel'&&!f.kritisiert&&reich(f)<3.2),pr=w.a+(eng&&!kn?Math.max(w.a,fern_()?0:23)*(w.rund?[0,.5,1.25,2.2]:[0,.35,.9,1.8])[Math.min(3,Math.floor((P.hast||0)+.15))]:0);let mu_=eng?mu0:0;if(eng&&!kn&&P.au<pr*.85)return pusteWeg();P.au=Math.max(P.au,2);if(!kostet(pr))return true;P.hast=Math.min(6.5,(P.hast||0)+(fern_()?.55:1));P.hT=.30;P.sId=(P.sId||0)+1;")
r("const zw=waffe==='zwille',s=P.s=zw?ZW_S:SCHLAG[P.kombo];","const zw=fern_(),s=P.s=zw?(waffe==='muskete'?MU_S:ZW_S):SCHLAG[P.kombo];")
r("*(wirkt('almdudler')?1.25:1);\n const krit=","*(wirkt('almdudler')?1.25:1);\n const krit=")
r("P.krit=krit||null;","P.krit=krit||null;if(krit)mu_=0;P.mu=mu_;P.v*=1-.45*mu_;if(mu_>.45&&feinde.some(f=>f.an&&f.st==='jagd'&&reich(f)<5))hastSag();")
r("const spaet=P.akt==='schlag'&&P.ph===3&&P.t>.09,","const spaet=P.akt==='schlag'&&P.ph===3&&P.t>(P.kombo===2?.32:.13)+.16*(P.mu||0),")
r("P.kT-=dt;P.auP-=dt;","P.kT-=dt;P.auP-=dt;if(P.akt!=='schlag'&&(P.hT=(P.hT||0)-dt)<0)P.hast=Math.max(0,(P.hast||0)-dt*2.6);")
r("P.auP=.55;return true","P.auP=.85;return true")
r("const kostet=n=>{if(P.au<=1)return false;if(!gott)P.au=","const kostet=n=>{if(P.au<=1)return false;P.au=")
r("else if(P.akt==='aua'){if(P.t>=P.d){","else if(P.akt==='puste'){mx=mz=0;P.auP=Math.min(P.auP,.2);if(P.t>=P.d){P.akt='';P.hast=1.5;roggo.mim={}}}\n else if(P.akt==='aua'){if(P.t>=P.d){")
r("n*=haerte(f);if(f.lvl)zuStark(f);","n*=haerte(f)*(P.akt==='puste'?1.6:1);if(f.lvl)zuStark(f);")
r("P.offen=null;S.parry();P.par=0;","P.offen=null;S.parry();P.par=0;P.hast=0;")
r("const kraft=w.w*(s.m>1.3?1.35:1)*(1+lad*.75)*(P.krit?1.35:1);","const fr_=1-.78*(P.mu||0)*(1-lad),kraft=w.w*(s.m>1.3?1.35:1)*(1+lad*.75)*(P.krit?1.35:1)*(1-.5*(P.mu||0));if(lad>.6)P.hast=Math.max(0,P.hast-1.5);")
r("if(!f.an||f.st==='tot'||P.tr.has(f)||P.krit&&f!==P.krit)continue;","if(!f.an||f.st==='tot'||f.st==='weich'&&f.t>.06||P.tr.has(f)||P.krit&&f!==P.krit)continue;")
r("wunde(f,{n:w.k*s.m*(1+lad*1.5)*(P.krit?2.8:1),h:w.h*s.m*(1+lad*1.6),kraft,","wunde(f,{n:w.k*s.m*(1+lad*1.5)*(P.krit?2.8:1)*fr_,h:w.h*s.m*(1+lad*1.6)*fr_,kraft,matt:(P.mu||0)>.2&&lad<.5,")
# --- Rennen ohne Gegner kostet nichts und wird etwas schneller
r("if(P.renn){if(!gott)P.au-=dt*8;P.auP=.3}","P.ruhe=!innen&&!K.kampf&&!EPI.ph&&!feinde.some(f=>f.an&&f.st!=='tot'&&f.st!=='ruhe');P.weit=P.renn&&P.ruhe?Math.min(1,(P.weit||0)+dt*.45):0;if(P.renn&&!P.ruhe){if(!gott)P.au-=dt*8;P.auP=.3}")
r("v=(P.renn?6.4:4.1)","v=(P.renn?6.4+1.9*(P.weit||0):4.1)")
r("const drueck=was=>{if(zustand!=='spiel')return;","const drueck=was=>{if(zustand!=='spiel')return;if(P.reit)return rittTaste(was);")
r("f.typ==='raptor'&&o.kraft>1.25&&REG.stoss>.4)","f.typ==='raptor'&&o.kraft>1.25&&(P.lade>.45||o.krit||f.wesen==='jung'||P.reit||!o.art)&&REG.stoss>.4)")
r("if(!tu(was)){P.puffer=was;P.pT=.32}};","if(!tu(was)){if(was==='schlag'&&P.akt==='schlag'&&P.puffer==='schlag'&&U.uT.value-(P.hZ||0)>.13&&feinde.some(f=>f.an&&f.st!=='tot'&&f.st!=='ruhe'&&reich(f)<9)){P.hZ=U.uT.value;P.hast=Math.min(6.5,(P.hast||0)+.22)}P.puffer=was;P.pT=.32}};")
# --- Fernwaffen
r("if(waffe==='zwille')P.vor=0","if(fern_())P.vor=0")
r("if(waffe==='zwille')zwSchuss();","if(waffe==='muskete')muSchuss();else if(waffe==='zwille')zwSchuss();")
r("roggo.ob&&waffe!=='zwille')roggo.ob.t","roggo.ob&&!fern_())roggo.ob.t")
r("an&&waffe!=='zwille',wO[waffe]","an&&!fern_(),wO[waffe]")
r("(lehmStufe()?' ×'+D.lm[lehmStufe()]:''):","(lehmStufe()?' ×'+D.lm[lehmStufe()]:''):k==='muskete'?'Muskete: '+(D.pulver||0)+' Böller':")
# --- Gegner
r("function weg(f){f.an=false;","""/* Wesen: jeder Gegner hat seine Art zu kämpfen. weich = Ausweichen, spam = Ausweichen, wenn man nur draufhaut, h = Ausholzeit, ruh = Pause danach, zuck = so oft lässt er sich unterbrechen */
const WESEN={jung:{n:'Jungtier',halt:1.2,hp:.72,dm:.72,gr:.84,weich:0,spam:.30,h:1.22,ruh:1.5,zuck:2,v:.88,beute:.7,feig:1,nur:['biss','hops'],f:[1.5,1.32,.92]},normal:{halt:2,hp:1.1,dm:1,gr:1,weich:.16,spam:.70,h:1,ruh:1,zuck:1,v:1,beute:1,flanke:1,gier:1,zick:1},
 leit:{n:'Leittier',halt:2.7,hp:1.5,dm:1.15,gr:1.15,weich:.38,spam:.60,h:.92,ruh:.72,zuck:1,v:1.1,beute:2,flanke:1,gier:1,zick:1,finte:.28,f:[1.25,.42,.30]},kompy:{hp:1,dm:1,gr:1,weich:.08,spam:.55,h:1,ruh:1,zuck:9,v:1,beute:1,feig:1,zick:1},frech:{n:'Frechdachs',hp:1.7,dm:1.25,gr:1.28,weich:.42,spam:.45,h:.86,ruh:.6,zuck:9,v:1.12,beute:2,gier:1,zick:1,finte:.2},
 schwer:{hp:1,dm:1,gr:1,weich:0,spam:0,h:1,ruh:1,zuck:9,v:1,beute:1,gier:1,dreh:1},boss:{hp:1,dm:1,gr:1,weich:.16,spam:.60,h:1,ruh:.92,zuck:1,v:1.05,beute:1,gier:1,zick:1,finte:.12,dreh:1}},wes=f=>f.boss?WESEN.boss:WESEN[f.wesen]||WESEN.normal;
function wesenAn(f,c){f.grB??=f.d.gr;const i=feinde.filter(q=>q.an&&q!==f&&q.camp===c).length,z=hash3(c.i+3,i+1,f.typ.length),l=f.lvl||1;let w=f.typ;if(f.typ==='rex')w='normal';else if(f.typ==='waechter')w='schwer';else if(f.typ==='kompy')w=l>1&&!c.story&&i===(c.i*7&1)&&z>.35?'frech':'kompy';else{const da=feinde.some(q=>q.an&&q!==f&&q.camp===c&&q.wesen==='leit'),[a,b]=l<2?[.55,0]:l<3?[.32,.24]:[.18,.42];w=c.story&&D.kap<5?(i?'normal':'jung'):z<a||amZiel(c)&&i%2?'jung':!da&&z>1-b&&!amZiel(c)?'leit':'normal'}
 f.wesen=w;const W_=WESEN[w];f.hpM*=W_.hp;f.dm*=W_.dm;f.ha0??=f.haltM;f.haltM=f.ha0*(W_.halt||1);f.d.gr=f.grB*W_.gr;Object.assign(f,{wCd:0,sId_:P.sId||0,zuN:0,zuZ:0,finte:0,floh:0,konter:0});f.d.m.traverse(x=>{const m=x.material;if(x.isMesh&&m.name==='feder'){m.w0??=m.color.clone();m.color.copy(m.w0);if(W_.f){m.color.r*=W_.f[0];m.color.g*=W_.f[1];m.color.b*=W_.f[2]}}});if(w==='leit'&&!wesenAn.g){wesenAn.g=1}}
const wName=f=>{const n=!f.boss&&wes(f).n,s=f.lvl>D.lvl?'Stufe '+f.lvl:'';return n?s?n+', '+s:n:s};
// Sprung zur Seite oder nach hinten. Währenddessen geht der Hieb ins Leere
function weiche(f,seit,konter){const d=f.d,a=winkel(roggo,d)+(seit??(rnd()<.55?0:(rnd()<.5?1:-1)*1.35));f.st='weich';f.t=f.h=.36;f.wx=Math.sin(a);f.wz_=Math.cos(a);f.wCd=rnd(1.3,2.4);f.konter=konter?1:0;f.y=.01;ruhigZ(f);zisch(500,1500,.16,.12,0,'bandpass',0);for(let i=0;i<7;i++)teil(d.x+rnd(-.2,.2),.1,d.z+rnd(-.2,.2),-f.wx*rnd(.5,2),rnd(.3,1),-f.wz_*rnd(.5,2),rnd(.3,.6),'#6a5348',rnd(.2,.4),0)}
function klug(f,dt,e,lebt){const R=wes(f),d=f.d;f.wCd-=dt;
 if(f.st==='weich'){const q=1-Math.max(0,f.t)/f.h,v=(f.typ==='kompy'?6.5:9.5)*(1-q*.6);d.x+=f.wx*v*dt;d.z+=f.wz_*v*dt;d.sp=2;f.y=Math.sin(Math.min(1,q)*3.14)*.42;d.duck=.35;d.yaw=dreh(d.yaw,winkel(d,roggo),dt*9);if(f.t<=0){f.y=0;f.st='jagd';f.cd=f.konter?rnd(.04,.22):Math.max(f.cd,.35)}return true}
 if(f.st==='flucht'){const a=winkel(roggo,d)+Math.sin(U.uT.value*3+f.seite)*.5;lauf(d,d.x+Math.sin(a)*5,d.z+Math.cos(a)*5,f.typ==='kompy'?5.2:4.6,dt,7);if(f.t<=0||e>17||!lebt||abst(d,f.heim)>40){f.st='jagd';f.cd=rnd(.5,1.2)}return true}
 if(!lebt||f.extra)return false;
 if(f.st==='holt'&&f.finte&&f.t<f.h*.55&&!f.jetzt){f.finte=0;weiche(f,(rnd()<.5?1:-1)*1.2,1);return true}
 if(f.st!=='jagd')return false;
 // Er sieht den Schlag kommen
 if(P.akt==='schlag'&&P.ph===1&&P.t>.03&&f.sId_!==P.sId){f.sId_=P.sId;const w=WAFFEN[waffe],na=fern_()?diff(winkel(roggo,d),roggo.yaw)<.2&&e>3:e<w.r+d.r+.9&&diff(winkel(roggo,d),roggo.yaw)<1;if(na&&f.wCd<=0&&!P.krit&&rnd()<R.weich+R.spam*clamp(((P.hast||0)-1.4)/1.6,0,1)){weiche(f,fern_()?(rnd()<.5?1:-1)*1.5:undefined,R.gier&&(P.hast||0)>2);return true}}
 // Unachtsamkeit wird bestraft
 if(P.akt==='puste'&&e<9&&f.typ!=='rex')f.cd=Math.min(f.cd,.05);if(R.gier&&(P.akt==='saft'&&e<8||P.akt==='schlag'&&P.ph===3&&(P.mu||0)>.4&&e<4.5))f.cd=Math.min(f.cd,.06);
 if(R.feig&&!f.boss&&!f.floh&&f.hp<f.hpM*.38&&rnd()<dt*4){f.floh=1;f.st='flucht';f.t=rnd(1.8,2.8);S.kreisch(.3);return true}
 // Wer hinter einem Schweren steht, bekommt den Schwanz
 if(R.dreh&&f.typ==='waechter'&&f.cd<=0&&e<3.1&&diff(winkel(d,roggo),d.yaw)>1.5){const a=ANGR.waechter[2];f.a=a;f.letzt=a.n;f.st='holt';f.t=f.h=a.h;warne(f,a.p);f.noch=0;d.bruell=.3;S.kreisch(.4);return true}
 return false}
// Wer nicht dran ist, schleicht in Roggos Rücken
const platzW=f=>{if(wes(f).flanke&&feinde.some(q=>q!==f&&q.an&&q.camp===f.camp&&q.st!=='tot'&&abst(q.d,roggo)<9)&&!(f.cd<.3)){const a=winkel(roggo,f.d),zi=roggo.yaw+Math.PI+f.seite*.55,k=Math.atan2(Math.sin(zi-a),Math.cos(zi-a));return clamp(k,-.8,.8)}return f.seite*.55},anlauf=(f,e)=>{const R=wes(f),fe=fern_(),k=R.zick&&(fe||e>7)?Math.sin(U.uT.value*(fe?3:1.8)+(f.d.ph0??f.d.ph??0)*3)*Math.min(fe?4:2.2,e*.32):0,a=winkel(f.d,roggo);return{x:roggo.x+Math.cos(a)*k,z:roggo.z-Math.sin(a)*k,v:R.v*(fe&&R.zick?1.18:1)}},
 rudel=f=>(f.lvl||1)>2&&feinde.some(q=>q.an&&q.camp===f.camp&&q.wesen==='leit'&&q.st!=='tot')?1:0;
// Nach ein paar Treffern in Folge lässt er sich nicht mehr unterbrechen und schlägt zurück
function zuckt(f,o){const t=U.uT.value;if(t-(f.zuZ||0)>2.4||o.schwer&&!o.matt&&P.lade>.5)f.zuN=0;f.zuZ=t;f.zuN=(f.zuN||0)+1;if(!o.matt&&f.zuN<=wes(f).zuck)return true;if(f.st!=='holt'){f.st='jagd';f.cd=0;f.zuN=0;if(f.wCd<=0&&rnd()<.5&&!f.extra)weiche(f,undefined,1)}return false}
function weg(f){f.an=false;""")
r("function stell(f,c,x,z){feindArt(f,c);","function stell(f,c,x,z){feindArt(f,c);wesenAn(f,c);")
r(" else if(f.st==='ruhe'){if(!f.wz"," else if(klug(f,dt,e,lebt)){}\n else if(f.st==='ruhe'){if(!f.wz")
r(".filter(a=>e>=a.ab&&e<=a.bis),dran=",".filter(a=>e>=a.ab&&e<=a.bis&&(f.boss||!wes(f).nur||wes(f).nur.includes(a.n))),dran=")
r("if(e>rad+1.6)lauf(d,roggo.x,roggo.z,klein?5.4:X==='raptor'?5:4.2,dt,5);else{const a=winkel(roggo,d)+f.seite*.55;d.sp+=(2.1-d.sp)","if(e>rad+1.6){const q=anlauf(f,e);lauf(d,q.x,q.z,(klein?5.4:X==='raptor'?5:4.2)*q.v,dt,5)}else{const a=winkel(roggo,d)+platzW(f);d.sp+=((wes(f).flanke?2.9:2.1)-d.sp)")
r("dran<(klein?2:1)&&","dran<(klein?2:1)+rudel(f)&&")
r("*(lehre()?1.08:rnd(.84,1.18));warne(f,a.p);f.noch=a.nochmal||0;","*(lehre()?1.08:rnd(.84,1.18))*wes(f).h;warne(f,a.p);f.noch=a.nochmal||0;f.finte=rnd()<(wes(f).finte||0)&&a.n!=='sprung'&&f.wCd<=0?1:0;")
r("f.t=X==='waechter'?.85:klein?.5:.75;f.cd=rnd(.5,1.6)}","f.t=(X==='waechter'?.85:klein?.5:.75)*wes(f).ruh;f.cd=rnd(.5,1.6)*wes(f).ruh}")
r("else if(f.typ==='raptor'&&f.st!=='taumel'&&(f.st!=='schlag')){","else if(f.typ==='raptor'&&f.st!=='taumel'&&f.st!=='schlag'&&zuckt(f,o)){")
r("if(w2)w.push('feuer');let a=","if(w2)w.push('feuer');if((P.hast||0)>3.4&&e<7.5)w.push('stampf','schwanz','stampf');let a=")
r("[f.typ]*(1+.35*(l-1))));","[f.typ]*(1+.35*(l-1))*wes(f).beute));if(f.wesen==='leit')gib('zahn',1);")
r("Math.round(f.sum):f.lvl>D.lvl?'Stufe '+f.lvl:''","Math.round(f.sum):wName(f)")
# Trupps direkt am Ziel der Geschichte sind höchstens so stark wie Roggo und haben kein Leittier
r("f.lvl=campLvl(c)+(D.plus||0);","f.lvl=campLvl(c)+(D.plus||0);if(amZiel(c)&&!(D.plus>0))f.lvl=Math.min(f.lvl,D.lvl);")
r("function feindArt(f,c){","const amZiel=c=>c.i>=0&&!c.story&&!HOF(c)&&zielP&&abst(c,zielP)<48;\nfunction feindArt(f,c){")
# --- Schwefel
r("g.scale.setScalar(mi?1:zr(.85,1.15))","g.scale.setScalar(sw?zr(1.55,1.85):mi?1:zr(.85,1.15))")
r("B.fertig(g);wO.zahn=g;","B.fertig(g);wO.zahn=g;")
r("V=[bau(0),bau(1)];","V=[bau(0),bau(1),(()=>{const G=new T.Group(),B=new Bau();for(let i=0;i<4;i++)B.add('fels',stein(zr(.26,.42),i*5+90,2,.4),mat4(Math.cos(i*1.6)*.32,.10,Math.sin(i*1.6)*.32,0,i),'#6a6050');B.fertig(G);const m=new T.MeshStandardMaterial({color:'#f0d020',emissive:'#8a6a00',emissiveIntensity:.8,roughness:.34}),L=[];for(let i=0;i<26;i++){const h=zr(.14,.40),g=new T.ConeGeometry(zr(.035,.08),h,5);g.translate(0,h*.42,0);g.rotateZ(-Math.cos(i*2.4)*zr(.2,.9));g.rotateX(Math.sin(i*2.4)*zr(.2,.9));g.translate(Math.cos(i*2.4)*.075*Math.sqrt(i),.36-.009*i,Math.sin(i*2.4)*.075*Math.sqrt(i));L.push(g.toNonIndexed())}const g=T.mergeGeometries(L);g.computeVertexNormals();const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;G.add(o);return G})()];")
r("const setz=(L,mi)=>L.forEach(([x,y])=>{const p=platzFrei(W(x,y)),g=V[mi].clone();","const setz=(L,mi,sw)=>L.forEach(([x,y])=>{const p=platzFrei(W(x,y)),g=V[sw?2:mi].clone();")
r("const o={x:p.x,z:p.z,r:.62,g,mi,i:ERZ.length,hp:3,wack:0};","const o={x:p.x,z:p.z,r:sw?.8:.62,g,mi,sw,i:ERZ.length,hp:sw?2:3,wack:0};")
r("[300,690],[70,60]],1)}","[300,690],[70,60]],1);setz([[1000,596],[760,520],[545,585],[322,612],[128,668],[92,622],[205,690],[430,770],[820,790],[1180,650],[1090,340],[700,130],[960,915],[372,250],[60,420],[1210,420]],0,1)}")
r("e.hp=weg_?0:3;","e.hp=weg_?0:e.sw?2:3;")
r("e.mi?'#9adcff':'#a8644a',","e.mi?'#9adcff':e.sw?'#f4dc40':'#a8644a',")
r("else{gib('eisen',rnd()<.5?4:3);S.ding()}","else if(e.sw){gib('schwefel',rnd()<.5?4:3);S.ding();if(!(D.schwf)){D.schwf=1;ruf('R','Iih, das stinkt ja nach Ei!',5);nachher(1.8,()=>zeig('Schwefel. Brutzel macht daraus Schwarzpulver',4))}}else{gib('eisen',rnd()<.5?4:3);S.ding()}")
r("e.g.rotation.z=Math.sin(U.uT.value*50)*.07*e.wack;","e.g.rotation.z=Math.sin(U.uT.value*50)*.07*e.wack;if(e.sw&&d<30&&rnd()<dt*5)teil(e.x+rnd(-.3,.3),rnd(.3,.6),e.z+rnd(-.3,.3),rnd(-.1,.1),rnd(.2,.5),rnd(-.1,.1),rnd(1.2,2.2),'#8a7a28',rnd(.12,.3),-.05);")
r("const MAT={eisen:'Eisenerz',","const MAT={schwefel:'Schwefel',eisen:'Eisenerz',")
r("{mithril:'#a8e4ff',edel:","{schwefel:'#f4e060',mithril:'#a8e4ff',edel:")
r("vorrat(['holz','edel','mahagoni','eisen','mithril','zahn'])}</p>`;","vorrat(['holz','edel','mahagoni','eisen','mithril','zahn','schwefel'])}</p>`;if(D.waffen.includes('muskete')){const v=(D.pulver||0)>=PMAX;h+=`<div class=\"zeile neu\"><div><b>Schwarzpulver</b><span>${v?'Mehr als '+PMAX+' Böller passen nicht in die Tasche':'6 Böller für die Muskete. Kostet '+preis(PULV)}. Du hast ${D.pulver||0}</span><span class=\"so\">Schwefel sind die gelben Kristalle, die qualmen</span></div><button data-p=\"1\" ${!v&&kann(PULV)?'':'disabled'}>Mischen</button></div>`}")
r("q('[data-s]',b=>{const w=","q('[data-p]',()=>{zahle(PULV);D.pulver=Math.min(PMAX,(D.pulver||0)+6);S.ding();toast('+6 Böller','#ffb060');muName();sichern();brutzelAuf();$('zu').focus()});q('[data-s]',b=>{const w=")
r("waehl('holz')","waehl(besteW())",s.count("waehl('holz')"))
r("$('au').firstElementChild.style.width=","$('au').classList.toggle('matt',muede()>.3);$('au').firstElementChild.style.width=")
open(Z,'w').write(s)
Y='/home/claude/welt6/index.html';h=open(Y).read();a='.fb{position:absolute;';assert a in h
h=h.replace(a,'#au.matt i{background:#e07a30!important}.fb b{white-space:nowrap}'+a,1);open(Y,'w').write(h)
print('Kampf ok')
