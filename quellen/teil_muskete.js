/* ---------- Die Raketen-Muskete von Silvester, Schwefel und Schwarzpulver ---------- */
const fern_=()=>waffe==='zwille'||waffe==='muskete',besteW=()=>[...D.waffen].reverse().find(w=>!['zwille','muskete'].includes(w))||'faust';
Object.assign(WAFFEN,{muskete:{n:'Raketen-Muskete',k:62,r:26,w:1.7,v:1,a:12,h:56,l:.1,f:'#ffb060'}});EKRAFT.muskete=0;SONDER.muskete=['Bumm','trifft auch alles, was daneben steht'];
const PULV={schwefel:2,holz:1},PMAX=24,MU={t:0,fl:[],vis:0,q0:null};
const MU_S={n:'',von:0,aus:.1,tr:.2,nach:.5,bis:1,t1:.42,t2:.05,t3:.55,m:1};
{const g=new T.Group(),b=new Bau();b.add('holz',rohr([[0,-.24,0,.013],[0,.62,0,.010]],8),null,'#c8a878',2);b.add('stoff',cyl(.036,.036,.28,18),mat4(0,.44,.040),'#c03028');for(const y of[.34,.46])b.add('stoff',cyl(.0375,.0375,.03,18),mat4(0,y,.040),'#f0e8d8');b.add('gummi',cyl(.030,.030,.004,16),mat4(0,.582,.040),'#0a0808');for(const y of[.31,.55])b.add('stoff',new T.TorusGeometry(.026,.005,6,16),mat4(0,y,.020,1.57,0,0,1,1.7,1),'#8a6a40');b.fertig(g);wO.muskete=g;roggo.halte(g,'R',.45);g.visible=false;MU.q0=g.quaternion.clone()}
// Klengbert trägt das Holzschwert, bis er es verschenkt
const KSCH=waffenBau('holz');kleng.halte(KSCH,'R',.45);KSCH.visible=false;
const muName=()=>{if(waffe==='muskete')$('waffe').textContent=WAFN('muskete')};
function musBereit(){if(MU.t>0)return false;if(!(D.pulver>0)){if(ac){knTon('square',1500,900,.16,.03);knTon('square',900,600,.12,.03,.06)}MU.t=.35;zeig('Klick. Kein Böller mehr. Brutzel macht welche aus Schwefel und Holz',3.2);return false}return true}
function muSchuss(){const yw=roggo.yaw,vh=V3(Math.sin(yw),0,Math.cos(yw)),p=MU.po?.clone()||V3(roggo.x,boden(roggo.x,roggo.z)+.95,roggo.z).addScaledVector(vh,.5),z=P.krit||P.zielS,h=EPI.h;D.pulver--;MU.t=1.7;sichern();muName();let zi;if(EPI.ph==='hand'&&h?.st==='liegt'&&Math.hypot(h.zx-roggo.x,h.zz-roggo.z)<26)zi=V3(h.zx,boden(h.zx,h.zz)+.8,h.zz);else if(z&&z.an&&z.st!=='tot')zi=zwZiel(z);else zi=p.clone().addScaledVector(vh,22).setY(boden(roggo.x,roggo.z)+.7);
 const v=zi.clone().sub(p).normalize().multiplyScalar(46);MU.fl.push({p:p.clone(),v,t:0,z:P.krit||z,krit:P.krit,n:WAFFEN.muskete.k*(1+P.lade*.6),h:WAFFEN.muskete.h});
 knall(2,'');if(ac){knRausch('lowpass',900,70,.7,.9,.55);knTon('sine',120,38,.8,.35)}MU.vis=.07;stern(p.x,p.y-boden(p.x,p.z),p.z,1.5,'#ffd890',.12);ruck(yw+Math.PI,1.3);kick.w=Math.max(kick.w,.07);P.vx-=vh.x*4.2;P.vz-=vh.z*4.2;const b=p.y-boden(p.x,p.z);
 for(let i=0;i<34;i++)teil(p.x,b,p.z,vh.x*rnd(1,7)+rnd(-1,1),rnd(-.4,1.4),vh.z*rnd(1,7)+rnd(-1,1),rnd(.7,1.8),i%5?'#6a6058':'#8a7a68',rnd(.25,.7),-.3);for(let i=0;i<14;i++)funke(p.x,b,p.z,vh.x*rnd(6,14)+rnd(-3,3),rnd(-1,3),vh.z*rnd(6,14)+rnd(-3,3),rnd(.15,.4),'#ffb040',4,rnd(.02,.04),.2,6);
 // Der Knall weckt die Umgebung und erschreckt Kompys
 if(!innen)for(const f of feinde)if(f.an&&f.st==='ruhe'&&abst(f.d,roggo)<30)wecke(f);for(const f of feinde)if(f.an&&f.typ==='kompy'&&!f.boss&&f.st==='jagd'&&abst(f.d,roggo)<9){f.st='flucht';f.t=rnd(1.2,2.2)}
 if(rnd()<.5)rufAus('R',['Für die Revolution!'],40);else if(D.kap<20&&!innen&&abst(kleng,roggo)<9)rufAus('K',['Nicht neben meinem Ohr!'],60)}
function muBumm(q,f0){const b=boden(q.p.x,q.p.z),y=Math.max(.1,q.p.y-b);if(EPI.ph==='hand'&&EPI.h?.st==='liegt'&&Math.hypot(q.p.x-EPI.h.zx,q.p.z-EPI.h.zz)<2.4)handTreffer(.8);
 for(const f of feinde){if(!f.an||f.st==='tot')continue;const e=(f.typ==='rex'?abst(rexNah(f),q.p)-1:abst(f.d,q.p)-f.d.r);if(f!==f0&&e>1.9)continue;const kr=q.krit&&f===q.z&&f.st==='taumel'&&!f.kritisiert;wunde(f,{n:q.n*(f===f0?1:.5)*(kr?2.4:1),h:q.h*(f===f0?1:.6),kraft:1.7,krit:kr,art:'',schwer:true})}
 const e=abst(q.p,roggo);knall(clamp(1.8-e*.05,.5,1.6),'');if(ac)knRausch('lowpass',500,50,.7,clamp(9/(e+3),.15,.8),.7);stern(q.p.x,y,q.p.z,2.6,'#ffd070',.14);kick.w=Math.max(kick.w,clamp(.10-e*.004,.01,.10));
 for(let i=0;i<30;i++){const a=rnd(6.28);funke(q.p.x,y,q.p.z,Math.cos(a)*rnd(2,8),rnd(1,8),Math.sin(a)*rnd(2,8),rnd(.3,.8),['#ff5a38','#ffd050','#fff0c0'][i%3],3,rnd(.02,.05),.3,12)}for(let i=0;i<16;i++)teil(q.p.x+rnd(-.3,.3),y,q.p.z+rnd(-.3,.3),rnd(-1.4,1.4),rnd(.3,2),rnd(-1.4,1.4),rnd(.7,1.5),'#6a6058',rnd(.4,.9),-.3)}
function muFlug(dt){for(let i=MU.fl.length-1;i>=0;i--){const q=MU.fl[i];let weg=0;for(let n=0;n<4&&!weg;n++){const h=dt/4;q.t+=h;if(q.z?.an&&q.z.st!=='tot'&&q.z.st!=='weich'){const e=zwZiel(q.z).sub(q.p);if(e.dot(q.v)>0)q.v.lerp(e.normalize().multiplyScalar(46),Math.min(1,h*5))}q.p.addScaledVector(q.v,h);const b=boden(q.p.x,q.p.z);
   if(EPI.ph==='hand'&&EPI.h?.st==='liegt'&&Math.hypot(q.p.x-EPI.h.zx,q.p.z-EPI.h.zz)<1.8){muBumm(q);weg=1;break}
   for(const f of feinde){if(!f.an||f.st==='tot'||f.st==='weich')continue;const m=zwZiel(f);if(Math.hypot(m.x-q.p.x,m.z-q.p.z)<(f.typ==='rex'?1.2:f.d.r+.25)&&Math.abs(m.y-q.p.y)<(f.typ==='rex'?2.4:1.1)){muBumm(q,f);weg=1;break}}
   if(!weg&&(q.p.y<b+.05||q.t>.8||q.t>.05&&q.p.y<b+2.4&&!frei(q.p.x,q.p.z,.05))){muBumm(q);weg=1}}
  if(!weg)for(let k=0;k<2;k++)teil(q.p.x,q.p.y-boden(q.p.x,q.p.z),q.p.z,rnd(-.4,.4),rnd(-.2,.5),rnd(-.4,.4),rnd(.25,.5),k?'#ffb050':'#8a8078',rnd(.08,.2),0);if(weg)MU.fl.splice(i,1)}}
function muTick(dt){D.mat.schwefel??=0;D.pulver??=0;MU.t=Math.max(0,MU.t-dt);muFlug(dt);if((MU.vis-=dt)>0&&MU.po)leuchte(MU.po.x,MU.po.y,MU.po.z,0xffb060,60,14);
 KSCH.visible=D.phase>0&&D.kap<2&&!D.waffen.includes('holz')&&kleng.g.visible;
 if(D.phase>0&&zustand==='spiel'&&!P.akt&&!P.reit){if(D.kap>=2&&!D.waffen.includes('holz'))gibWaffe('holz',1);if(D.kap>=9&&!D.waffen.includes('muskete')){D.pulver=Math.max(D.pulver,5);gibWaffe('muskete');nachher(.8,()=>ruf('R','Unsere Muskete! Von der Französischen Revolution!',5))}}
 const g=wO.muskete;if(waffe!=='muskete'||!g.visible||!roggo.g.visible||P.reit||innenKino())return;const sch=P.akt==='schlag',e=MU.e=sch?P.ph===1?Math.max(MU.e||0,smooth(0,.22,P.t)):P.ph===2?1:1-smooth(.28,.5,P.t):Math.max(0,(MU.e||0)-dt*6);
 if(e<=0){g.quaternion.copy(MU.q0);return}const yw=roggo.g.rotation.y,vh=V3(Math.sin(yw),0,Math.cos(yw)),re=V3(-Math.cos(yw),0,Math.sin(yw));roggo.g.updateWorldMatrix(true,true);beuge(roggo,.03,.35,-.1*e);
 const s=roggo.b.upperarm01R.getWorldPosition(V3()),z=P.krit||P.zielS,zi=z&&z.an?zwZiel(z):null,nei=zi?clamp((zi.y-s.y)/Math.max(1.5,reich(z)),-.6,.4):-.02,st=P.ph===3?Math.exp(-P.t*9)*.10:0,ri=vh.clone().setY(nei+st*2.2).normalize(),F=s.clone().addScaledVector(re,-.045).addScaledVector(vh,.215-st).add(V3(0,-.015+nei*.1,0));
 const r0=roggo.b.wristR.getWorldPosition(V3()).lerp(F,e);greif(roggo,'R',r0,re.clone().multiplyScalar(-1).add(V3(0,.2,0)),ri,1,.8,re.clone().add(V3(0,-.8,0)));
 // Lauf zeigt zum Ziel, der Pappzylinder liegt oben
 const X=V3().crossVectors(ri,V3(0,1,0)).normalize(),Z=V3().crossVectors(X,ri).normalize(),q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X,ri,Z)),q1=g.getWorldQuaternion(new T.Quaternion());g.quaternion.copy(MU.q0);g.getWorldQuaternion(q1);weltQ(g,q1.slerp(q,e));g.updateWorldMatrix(true,true);
 if(e>.35)greif(roggo,'L',g.localToWorld(V3(0,.25,0)),re.clone().add(V3(0,.35,0)),ri,.95*e,.7,V3(0,-1,0).addScaledVector(re,-.4));MU.po=g.localToWorld(V3(0,.60,.04))}
zwTick=(f=>dt=>{f(dt);muTick(dt)})(zwTick);
