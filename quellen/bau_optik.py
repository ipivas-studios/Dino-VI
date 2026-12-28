# Letzter Bauschritt: Grafik-Durchgang ueber das ganze Spiel (Figuren, Boden, Licht, Gegenstaende)
Z='/home/claude/welt6/'
def ed(f,L):
    s=open(Z+f).read()
    for a,b in L:
        assert s.count(a)>=1,(f,a[:90]);s=s.replace(a,b)
    open(Z+f,'w').write(s)
OPT=r"""
// Einmal je Modell: Hose unter der Jacke schmaler (sticht sonst durch), Kopfhaut unter den Haaren in Haarfarbe
const _oC=new Map();function optik(Mo){if(Mo.opt)return;Mo.opt=1;const S=Mo.scene;S.updateMatrixWorld(true);const L=[];S.traverse(o=>{if(!o.isSkinnedMesh)return;const s=o.skeleton,C=s.bones[0].matrixWorld.clone().multiply(s.boneInverses[0]).multiply(o.bindMatrix);L.push({o,C,I:C.clone().invert(),n:o.material.name,f:/_fern/.test(o.name)||/_fern/.test(o.parent?.name||''),p:o.geometry.attributes.position})});const v=new T.Vector3();
 for(const f of[false,true]){const u=L.find(l=>l.f===f&&l.n==='stoff_unten'),b=L.find(l=>l.f===f&&l.n==='stoff_oben');if(!u||!b)continue;let br=0,ob=-9;for(let i=0;i<u.p.count;i++){v.fromBufferAttribute(u.p,i).applyMatrix4(u.C);ob=Math.max(ob,v.y)}for(let i=0;i<u.p.count;i++){v.fromBufferAttribute(u.p,i).applyMatrix4(u.C);if(v.y>ob-.06)br=Math.max(br,Math.abs(v.x))}let sa=9;for(let i=0;i<b.p.count;i++){v.fromBufferAttribute(b.p,i).applyMatrix4(b.C);if(Math.abs(v.x)<br*.6)sa=Math.min(sa,v.y)}if(sa>ob-.03)continue;let zm=0,n=0;for(let i=0;i<u.p.count;i++){v.fromBufferAttribute(u.p,i).applyMatrix4(u.C);if(v.y>sa){zm+=v.z;n++}}zm/=n||1;for(let i=0;i<u.p.count;i++){v.fromBufferAttribute(u.p,i).applyMatrix4(u.C);const k=smooth(sa+.004,sa+.045,v.y);if(k<=0)continue;v.x*=1-.17*k;v.z=zm+(v.z-zm)*(1-.17*k);v.applyMatrix4(u.I);u.p.setXYZ(i,v.x,v.y,v.z)}u.p.needsUpdate=true}
 const h=L.find(l=>!l.f&&l.n==='haut'&&l.o.geometry.morphAttributes.position),r=L.find(l=>!l.f&&l.n==='haar');if(!h||!r)return;const G=new Set(),Q_=.012,ke=(x,y,z)=>x*4e6+y*2e3+z,q=c=>Math.round(c/Q_);for(let i=0;i<r.p.count;i++){v.fromBufferAttribute(r.p,i).applyMatrix4(r.C);G.add(ke(q(v.x),q(v.y),q(v.z)))}
 let to=-9,zv=-9;for(let i=0;i<h.p.count;i++){v.fromBufferAttribute(h.p,i).applyMatrix4(h.C);if(v.y>to)to=v.y}for(let i=0;i<h.p.count;i++){v.fromBufferAttribute(h.p,i).applyMatrix4(h.C);if(v.y>to-.10)zv=Math.max(zv,v.z)}
 const A=new Float32Array(h.p.count);for(let i=0;i<A.length;i++){v.fromBufferAttribute(h.p,i).applyMatrix4(h.C);const gr=to-lerp(.115,.040,smooth(zv-.105,zv-.022,v.z)),k=smooth(gr-.004,gr+.012,v.y);if(k<=0)continue;const X=q(v.x),Y=q(v.y),K=q(v.z);let da=0;for(let a=-2;a<3&&!da;a++)for(let b=-2;b<3&&!da;b++)for(let c=-2;c<3;c++)if(G.has(ke(X+a,Y+b,K+c))){da=1;break}A[i]=k*da}h.o.geometry.setAttribute('kh',new T.BufferAttribute(A,1));
 Mo.haarF=new T.Color(.07,.035,.018);try{const m=r.o.material.map?.image;if(m){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.drawImage(m,0,0,16,16);const d=g.getImageData(0,0,16,16).data;let R=0,g_=0,b=0,w=0;for(let i=0;i<d.length;i+=4){const a=d[i+3];R+=d[i]*a;g_+=d[i+1]*a;b+=d[i+2]*a;w+=a}if(w)Mo.haarF.setRGB(R/w/255,g_/w/255,b/w/255,T.SRGBColorSpace)}}catch{}Mo.haarF.multiply(r.o.material.color).multiplyScalar(.62)}
"""
s=open(Z+'figuren.js').read()
a="class Mensch{";assert s.count(a)==1
s=s.replace(a,OPT.strip()+"\n"+a)
a="constructor(name,o={}){this.name=name;const Mo=MO[name];";assert s.count(a)==1
s=s.replace(a,a+"try{optik(Mo)}catch(e){console.warn('optik',e)}")
a="glueh:{value:new T.Color(0,0,0)}};const neu=new Map();this.nah=[]";assert s.count(a)==1
s=s.replace(a,"glueh:{value:new T.Color(0,0,0)},haarF:{value:(Mo.haarF||new T.Color(.05,.03,.02)).clone()}};if(o.farben?.haar)this.un.haarF.value.set(o.farben.haar).multiplyScalar(.6);const neu=new Map();this.nah=[]")
# Kopfhaut im Hautschattierer
a="if(art==='haut'){s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>',HAUTL)";assert s.count(a)==1
s=s.replace(a,"if(art==='haut'){s.vertexShader='attribute float kh;varying float vKh;\\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvKh=kh;');s.fragmentShader='varying float vKh;uniform vec3 haarF;\\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\\ndiffuseColor.rgb=mix(diffuseColor.rgb,haarF*(.75+.5*texture2D(uRausch,vLP.xz*vec2(9.,1.5)).r),clamp(vKh,0.,1.));');s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>',HAUTL)")
# Kompys: Schuppen statt Plastik
a="if(n==='schuppen'){m=figStoff(Object.assign(x.material.clone(),{normalMap:BI.schuppen_n,normalScale:nsc(1.25),roughnessMap:BI.schuppen_r,roughness:1})";assert s.count(a)==1
s=s.replace(a,"if(n==='schuppen'){const kl=name==='kompy';m=figStoff(Object.assign(x.material.clone(),{normalMap:BI.schuppen_n,normalScale:nsc(kl?1.9:1.35),roughnessMap:BI.schuppen_r,roughness:kl?1.9:1.2,envMapIntensity:kl?.55:.85})")
open(Z+'figuren.js','w').write(s)
# Pfanne: geschlossener Rand, feine Kratzer statt grober Striche
ed('waffen.js',[
("B.add('metall',new T.CylinderGeometry(.165,.135,.045,36,1,true),mat4(0,.37,0,1.57),'#3a3c40');B.add('metall',new T.CircleGeometry(.136,36),mat4(0,.37,-.02),'#2c2e32');B.add('metall',new T.CircleGeometry(.136,36),mat4(0,.37,-.024,Math.PI),'#4a4c50');B.add('metall',new T.TorusGeometry(.165,.005,8,40),mat4(0,.37,.022),'#5a5c60')",
 "{const pr=[[0,-.024],[.120,-.024],[.136,-.019],[.150,0],[.163,.024],[.167,.027],[.169,.024],[.156,-.003],[.142,-.027],[.122,-.032],[0,-.032]].map(q=>new T.Vector2(...q));B.add('metall',new T.LatheGeometry(pr,44),mat4(0,.37,0,1.5708),(c,x,y,z)=>c.set(Math.hypot(x,z)>.158?'#6a6c70':y>-.028?'#26272a':'#3c3e42'),3.4);for(const e of[-1,1])B.add('metall',ball(.007,8,6),mat4(e*.012,.222,.004),'#8a8c90')}"),
])
ed('waffen.js',[("if(k==='zwille'){B.add('holz',R([[0,-.09,0,.016],[0,.05,0,.016]])","if(k==='zwille'){B.add('holz',R([[0,-.045,0,.015],[0,.05,0,.016]])")])
ed('welt.js',[("normalMap:BI.putz_n,normalScale:nsc(.7)","normalMap:BI.putz_n,normalScale:nsc(.45)")])
# Boden: mehr Wiese, weniger braune Flecken; Huegel am Rand bekommen Waldflecken
ed('welt.js',[
("er=max(er,k*smoothstep(.42,.58,na.g*.5+nb.r*.5));float br=","er=max(er,k*smoothstep(.53,.68,na.g*.5+nb.r*.5));float br="),
("er=max(er,k*smoothstep(.42,.58,na.g*.5+nb.r*.5)*.8);","er=max(er,k*smoothstep(.53,.68,na.g*.5+nb.r*.5)*.8);"),
("al=mix(al,al*vec3(.96,.96,.80)*.92,k*.8);","al=mix(al,al*vec3(.90,1.0,.80)*.96,k*.8);al=mix(al,dot(al,vec3(.3,.5,.2))*vec3(1.05,1.0,.84),w[1]*.42);{float ra=(1.-drin)*k;if(ra>.01){float wa_=smoothstep(.44,.56,nc.g*.45+na.b*.35+nb.g*.2);al=mix(al,vec3(.045,.062,.026)*(.5+1.1*nb.r),ra*wa_*.88);al*=mix(1.,.72+.56*na.r,ra);}}"),
# Huetten am Hang: Sockel reicht bis zum tiefsten Punkt
(".pts=pts.map(p=>({...p,b:1,tief:.05}))});",".pts=pts.map(p=>{let t=0;const y=boden(p.x,p.z);for(let w=0;w<8;w++)t=Math.max(t,y-boden(p.x+Math.sin(w*.785)*A.w*.5,p.z+Math.cos(w*.785)*A.w*.5));return{...p,b:1,tief:.05+Math.min(.9,t*.8)}})});"),
])
ed('welt.js',[("u.push(0,t*.98+.01,.5,t*.98+.01,1,t*.98+.01)","u.push(0,t*.91+.01,.5,t*.91+.01,1,t*.91+.01)")])
# Trockene Blaetter statt schwarzer Punkte, Asche nur im Krater
ed('partikel.js',[("if(art.y>.3)vF=","if(art.y>.6)vF=")])
# Gesichter am Feuer nicht mehr ueberstrahlt
ed('spiel.js',[("0xff8a3a,30+Math.sin(t*11)*4+Math.sin(t*23)*3,15)","0xff8a3a,17+Math.sin(t*11)*2.4+Math.sin(t*23)*1.8,15)")])
print('Optik ok')
