V='/home/claude/v5/';K='/home/claude/kampf/';Z='/home/claude/welt6/'
rd=lambda p:open(p).read()
def cut(s,a,b):
    i=s.index(a);return s[i:s.index(b,i+len(a))]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
w=rd(V+'welt.js')
kopf=r"""// Welt von Dino VI: das ganze Viertel nach dem Luftbild (1284x1030 Bildpunkte), leicht verkleinert
const M=.42,W=(px,py)=>({x:(px-642)*M,z:(py-515)*M}),BI=window.BILD,MO=window.MODELL,GR=640;
const PX=p=>p.map(q=>W(q[0],q[1]));
/* ---------- Straßen: [Breite, Punkte] ---------- */
const STR=[[8.4,[[-30,372],[100,440],[230,540],[300,582],[390,690],[450,800],[482,960],[482,1060]]],
 [7.4,[[355,495],[430,485],[520,505],[590,552],[650,620],[740,700],[850,780],[1000,840],[1120,885],[1310,905]]],
 [6.4,[[355,495],[342,540],[300,582]]],[7,[[530,725],[650,620],[800,510],[930,390],[1080,260],[1200,160],[1310,66]]],
 [6.4,[[600,215],[622,170],[720,80],[800,22],[850,10],[905,35],[1080,250],[1190,365],[1310,490]]],
 [6.4,[[600,215],[606,280],[660,350],[740,432],[800,510],[850,580],[920,635],[1050,680],[1150,712],[1205,688],[1310,602]]],
 [5.6,[[-30,112],[45,168],[150,158],[260,145],[350,135],[470,155],[560,170],[622,170]]],[5.6,[[180,-30],[110,150],[30,220],[-30,270]]],[5.6,[[528,-30],[470,155],[430,270],[372,400],[355,495]]],
 [5.6,[[760,196],[850,272],[940,370],[1030,450],[1052,492]]],[5,[[920,635],[1022,556]]],[5,[[1000,330],[1085,388]]],[5.6,[[605,-30],[720,80]]],
 [5.6,[[300,582],[210,642],[150,690],[80,690],[-30,800]]],[5.6,[[262,1060],[330,975],[482,990],[620,990],[740,1000],[810,1060]]],[5,[[570,840],[640,900],[690,960],[690,995]]]].map(([b,p])=>({b,p:PX(p)}));
const BAHN=PX([[-60,598],[60,628],[180,655],[300,680],[420,705],[540,737],[700,782],[830,820],[960,858],[1100,897],[1340,965]]);
/* ---------- Orte ---------- */
const O={spiel:W(1100,540),schule:W(285,265),theke:W(150,560),platz:W(207,850),wald:W(480,610),feld:W(1190,40)};
const RASEN=[84,44.5];// halbe Achsen der Laufbahn
const polyWald=PX([[330,615],[372,520],[480,510],[575,570],[600,625],[520,700],[425,690]]),polyFeld=PX([[1000,-20],[1300,-20],[1300,70],[1200,140],[1120,190],[1030,120]]);
const dSeg=(P,x,z)=>{let b=1e9;for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],dx=c.x-a.x,dz=c.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1),d=Math.hypot(x-a.x-dx*t,z-a.z-dz*t);if(d<b)b=d}return b};
const dStr=(x,z)=>{let b=1e9;for(const s of STR){const d=dSeg(s.p,x,z)-s.b/2;if(d<b)b=d}return b};
function inPoly(p,x,z){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)c=!c}return c}
const ell=(o,a,b,x,z)=>Math.hypot((x-o.x)/a,(z-o.z)/b);
"""
h=cut(w,"const aussenG=new T.Group()","/* Stoffe */")
hoehe=r"""
/* ---------- Gelände: 4-m-Raster, dazwischen linear ---------- */
const HN=161,HS=GR/(HN-1),HF=new Float32Array(HN*HN);
{const eben=[[O.spiel,34,26],[O.schule,62,54],[O.theke,20,18],[O.platz,100,60]],roh_=(x,z)=>fbm(x*.011+3,1.5,z*.011+7,3)*3.4+fbm(x*.045,4,z*.045,2)*.35;const mitt=eben.map(([o])=>roh_(o.x,o.z)*.6);
 for(let j=0;j<HN;j++)for(let i=0;i<HN;i++){const x=i*HS-GR/2,z=j*HS-GR/2;let y=roh_(x,z);eben.forEach(([o,a,b],k)=>{y=lerp(mitt[k],y,smooth(1,1.5,ell(o,a,b,x,z)))});
  const d=dSeg(BAHN,x,z),br=smooth(8,15,dSeg(STR[0].p,x,z));y-=6.4*smooth(19,6,d)*br;const r=Math.max((Math.abs(x)-272)/40,(Math.abs(z)-218)/60);if(r>0)y+=smooth(0,1,r)*20+fbm(x*.03,9,z*.03,2)*3*Math.min(1,r*2);HF[j*HN+i]=y}}
let innenHit=null;function boden(x,z){if(x>500)return 0;const a=clamp((x+GR/2)/HS,0,HN-1.001),b=clamp((z+GR/2)/HS,0,HN-1.001),i=a|0,j=b|0,u=a-i,v=b-j,k=j*HN+i;return u+v<=1?HF[k]+(HF[k+1]-HF[k])*u+(HF[k+HN]-HF[k])*v:HF[k+HN+1]+(HF[k+HN]-HF[k+HN+1])*(1-u)+(HF[k+1]-HF[k+HN+1])*(1-v)}
const hoehT=(()=>{const d=new Uint16Array(HN*HN);for(let i=0;i<d.length;i++)d[i]=T.DataUtils.toHalfFloat(HF[i]);const t=new T.DataTexture(d,HN,HN,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})();
/* ---------- Hindernisse im Raster ---------- */
const netz=new Map(),NK=16,schl_=(x,z)=>Math.floor(x/NK)*1000+Math.floor(z/NK);
function hindernis(o,r){for(let x=o.x-r;x<=o.x+r+NK;x+=NK)for(let z=o.z-r;z<=o.z+r+NK;z+=NK){const k=schl_(Math.min(x,o.x+r),Math.min(z,o.z+r));let L=netz.get(k);if(!L)netz.set(k,L=new Set());L.add(o)}}
const circles={push(...L){for(const c of L)hindernis(c,c.r+2)}};
const hausListe=[];const imHaus=(h,x,z,r=0)=>{const dx=x-h.x,dz=z-h.z,c=Math.cos(h.r),s=Math.sin(h.r),u=dx*c-dz*s,v=dx*s+dz*c;if(dinoZ&&h.oval)return(u/(h.w/2+r))**2+(v/(h.d/2+r))**2<1?[u,v]:null;return Math.abs(u)<h.w/2+r&&Math.abs(v)<h.d/2+r?[u,v]:null};
const GX=262,GZ=208;
function collide(o,r=.3){let st=o.x>500&&innenHit?innenHit(o,r):false;const L=netz.get(schl_(o.x,o.z));if(L)for(const c of L){if(c.w){const q=imHaus(c,o.x,o.z,r);if(!q)continue;const[u,v]=q,a=c.w/2+r-Math.abs(u),b=c.d/2+r-Math.abs(v);let nu=u,nv=v;if(dinoZ&&c.oval){const f=1/Math.max(.02,Math.hypot(u/(c.w/2+r),v/(c.d/2+r)));nu=u*f;nv=v*f}else if(a<b)nu=Math.sign(u||1)*(c.w/2+r);else nv=Math.sign(v||1)*(c.d/2+r);const C_=Math.cos(c.r),s=Math.sin(c.r);o.x=c.x+nu*C_+nv*s;o.z=c.z-nu*s+nv*C_;st=true}else{const dx=o.x-c.x,dz=o.z-c.z,d=Math.hypot(dx,dz)||.001,m=c.r+r;if(d<m){o.x=c.x+dx/d*m;o.z=c.z+dz/d*m;st=true}}}
 if(o.x>500)return st;if(Math.abs(o.x)>GX){o.x=Math.sign(o.x)*GX;st=true}if(Math.abs(o.z)>GZ){o.z=Math.sign(o.z)*GZ;st=true}return st}
const frei=(x,z,r=.4)=>{const p={x,z};return!collide(p,r)};
"""
stoffe=cut(w,"const std=(o)=>","const MITTE=`")
stoffe=rep(stoffe,"tapete:std({map:BI.tapete,normalMap:BI.tapete_n,normalScale:nsc(.4),roughnessMap:BI.tapete_r,roughness:1}),","")
wet=cut(w,"// Verwitterung:","const SINKM=")
bau=cut(w,"// Sammelt Einzelteile und backt sie","const EB=").replace("SINKM[z.st]??=sinkbar(STOFF[z.st],z.st)","STOFF[z.st]").replace("if(s)o.customDepthMaterial=tiefeM;","")
bau=rep(bau,"const k=st+(this.o.sektor?Math.floor((Math.atan2(this.m[1],this.m[0])+3.1416)/6.2833*7.999):'');","let k=st;if(this.o.sektor){_v3.fromBufferAttribute(g.attributes.position,0);if(m)_v3.applyMatrix4(m);_v3.applyMatrix4(this.ort);k+='|'+Math.floor(_v3.x/60)+'|'+Math.floor(_v3.z/60)}")
bau="const _v3=new T.Vector3();\n"+bau
reihe=cut(w,"const LAGEN=[","const bodenU=")
bM=cut(w,"const bodenM=flick(","{const g=new T.PlaneGeometry(1000")
bM=rep(bM,"vec2 mu=vec2(P.x/160.+.5,.5-P.y/160.);vec2 in_=step(abs(P),vec2(79.5));","vec2 mu=vec2(P.x/640.+.5,.5-P.y/640.);vec2 in_=step(abs(P),vec2(318.));")
bM=rep(bM,"(nb.rg-.5)*.0075","(nb.rg-.5)*.0020");bM=rep(bM,"(nb.gb-.5)*.0011","(nb.gb-.5)*.0004")
bM=rep(bM,"er=max(er,k*max(as_,pl)*.85);as_*=1.-k;pl*=1.-k;","float br=k*(1.-c1.b);er=max(er,br*max(as_,pl)*(.72+.3*nb.g));as_*=1.-br;pl*=1.-br*.8;")
bM=rep(bM,"c1.b*(1.-k)*","c1.b*(1.-.5*k)*");bM=rep(bM,"step(uR,215.)","step(uR,860.)")
bM=rep(bM,'al*vec3(1.02,.90,.74)*.9,k*.8','al*vec3(.96,.96,.80)*.92,k*.8')
bM=rep(bM,"al*=.80+.42*na.g;","al*=.80+.42*na.g;al=mix(al,vec3(.24,.075,.045)*(.6+.8*nb.r),c1.g*.9);")
boden=r"""
/* ---------- Bodenmasken ---------- */
const MASKE=STUFE===0?1536:STUFE===1?2048:3072,cxS=x=>(x+GR/2)/GR*MASKE;
function flaeche(){const c=document.createElement('canvas');c.width=c.height=MASKE;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,MASKE,MASKE);g.lineCap=g.lineJoin='round';const s=MASKE/GR;
 return{c,g,s,lin(P,w,f,d){g.lineWidth=w*s;g.strokeStyle=f;g.setLineDash((d||[]).map(v=>v*s));g.beginPath();P.forEach((p,i)=>{if(!i)return g.moveTo(cxS(p.x),cxS(p.z));if(i<P.length-1){const n=P[i+1];g.quadraticCurveTo(cxS(p.x),cxS(p.z),cxS((p.x+n.x)/2),cxS((p.z+n.z)/2))}else g.lineTo(cxS(p.x),cxS(p.z))});g.stroke();g.setLineDash([])},poly(P,f){g.beginPath();P.forEach((p,i)=>i?g.lineTo(cxS(p.x),cxS(p.z)):g.moveTo(cxS(p.x),cxS(p.z)));g.closePath();g.fillStyle=f;g.fill()},ell(o,a,b,f,w,dreh=0){g.beginPath();g.ellipse(cxS(o.x),cxS(o.z),a*s,b*s,dreh,0,7);if(w){g.lineWidth=w*s;g.strokeStyle=f;g.stroke()}else{g.fillStyle=f;g.fill()}},kasten(o,w,d,r,f){g.save();g.translate(cxS(o.x),cxS(o.z));g.rotate(-r);g.fillStyle=f;g.fillRect(-w/2*s,-d/2*s,w*s,d*s);g.restore()}}}
const m1=flaeche(),m2=flaeche();
{// m1: r Erde, g Sand, b Asphalt / m2: r Platten, g rote Bahn, b Markierung
 m1.lin(BAHN,9,'#f00');for(const s of STR){m2.lin(s.p,s.b+3,'#f00');}for(const s of STR){m1.lin(s.p,s.b,'#00f');m2.lin(s.p,s.b,'#000')}for(const s of STR.slice(0,2))m2.lin(s.p,.18,'#00f',[2.4,3.8]);
 m1.kasten(O.schule,58,36,0,'#00f');m1.ell(W(345,285),15,11,'#0f0');m1.ell(W(155,290),17,12,'#0f0');m1.ell(W(335,320),12,9,'#0f0');m1.kasten(W(150,590),26,20,.2,'#00f');
 m2.ell(O.platz,RASEN[0]-3,RASEN[1]-3,'#0f0',6.4);const sp=O.platz;for(const[w,d]of[[98,62]]){m2.g.strokeStyle='#00f';m2.g.lineWidth=.35*m2.s;m2.g.strokeRect(cxS(sp.x-w/2),cxS(sp.z-d/2),w*m2.s,d*m2.s)}m2.lin([{x:sp.x,z:sp.z-31},{x:sp.x,z:sp.z+31}],.35,'#00f');m2.ell(sp,9,9,'#00f',.35);for(const e of[-1,1]){m2.g.strokeRect(cxS(sp.x+e*49-(e>0?16:0)),cxS(sp.z-18),16*m2.s,36*m2.s)}
 m1.ell(W(1090,535),13.5,11,'#0f0');m1.ell(W(1138,572),11,8,'#0f0');m1.lin(PX([[1022,556],[1060,545],[1090,535]]),2.4,'#a00');m1.lin(PX([[1052,492],[1070,515],[1090,535],[1138,572]]),2.2,'#a00');
 for(const p of[[[355,495],[420,600],[470,690],[530,725]],[[590,552],[500,600],[420,600]],[[300,582],[250,680],[220,760]],[[1150,712],[1138,620],[1138,572]],[[1190,365],[1160,470],[1130,520]]])m1.lin(PX(p),2.2,'#900')}
const maskTex=c=>{const t=new T.CanvasTexture(c);t.anisotropy=4;return t};
"""
bodenM=r"""
const bodenU={tA:{value:bodenA},tN:{value:bodenN},m1:{value:null},m2:{value:null},arena:{value:0}};
"""+bM+r"""
{const g=new T.PlaneGeometry(GR,GR,HN-1,HN-1);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let j=0;j<HN;j++)for(let i=0;i<HN;i++)p.setY(j*HN+i,HF[j*HN+i]);g.computeVertexNormals();const o=new T.Mesh(g,bodenM);o.receiveShadow=true;aussenG.add(o)}
"""
hb=cut(w,"const fensterT=(()=>","const A40=")
i=hb.index("SINKM.fenster=");j=hb.index("function hausBau(");hb=hb[:i]+hb[j:]
hb=rep(hb," if(flach){"," if(o.offen){for(let i=0;i<5;i++)B.add('holz',rohr([[-w/2+.6+i*(w-1.2)/4,h+.05,-d/2+.1,.09],[-w/2+.6+i*(w-1.2)/4+zr(-.3,.3),h+zr(.4,2.2),zr(-1,1),.08]],6),null,'#3a2e26');for(let i=0;i<14;i++)B.add(i%2?'ziegel':'putz',rbox(zr(.4,1.1),zr(.25,.6),zr(.4,.9),.05),mat4(zr(-w/2,w/2),.15,zr(-d/2,d/2)*1.25,zr(-.3,.3),zr(0,6),zr(-.3,.3)),'#b8aa98')}\n else if(flach){")
haeuser=r"""
/* ---------- Häuser: wenige Bauarten, oft gesetzt ---------- */
const ART=[[10,8,5.2,{dach:'#ffffff',wand:'#efe2c8',tuer:'#5d7466',laden:'#6d7f6a'}],[9,11,3,{dach:'#c8b4a8',wand:'#e4cba2',tuer:'#6b4430',giebel:'holz'}],[12,8.5,3,{dach:'#8a8688',wand:'#d8c4a8',tuer:'#3f5670',wm:'ziegel'}],[8.5,9,5.2,{dach:'#e0b8a0',wand:'#e9ddcc',tuer:'#7a3530',laden:'#7a4a3a'}],[11,8,5.2,{wand:'#cfd0c4',tuer:'#4c4a48',offen:1}],[13,9,3,{dach:'#9a8f8a',wand:'#dfc6b4',tuer:'#5d7466',flach:1}]];
const einMesh=(L)=>L.map(m=>({g:m.geometry,m:m.material}));
const hausArt=ART.map(([w,d,h,o],i)=>{const G=new T.Group(),B=new Bau();hausBau(B,w,d,h,{...o});const nah=einMesh(B.fertig(G));const S=new Bau(),r=Math.min(w,d)*.4,q=w<=d;S.add(o.wm||'putz',box(w,h,d),mat4(0,h/2,0),o.wand);if(!o.offen&&!o.flach){const a=(q?w:d)/2+.5,L=(q?d:w)/2+.45,g=new T.BufferGeometry(),y=h-.15,t=h+r+.05,P=[[-L,y,-a],[L,y,-a],[L,t,0],[-L,t,0],[-L,y,a],[L,y,a]];const v=[];for(const f of[[0,3,2],[0,2,1],[4,5,2],[4,2,3],[0,4,3],[1,2,5]])for(const k of f)v.push(...P[k]);g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(36),2));g.computeVertexNormals();S.add('dach',g,q?mat4(0,0,0,0,Math.PI/2):null,o.dach)}
 for(const[l,ro,of]of[[w,0,d/2],[w,Math.PI,d/2],[d,1.5708,w/2],[d,-1.5708,w/2]])for(let f=0;f*2.7+2.4<h+.2;f++)for(let k=0,n=Math.floor(l/2.6);k<n;k++)S.add('fenster',new T.PlaneGeometry(1.1,1.2),mat4(0,0,0,0,ro).multiply(mat4((k-(n-1)/2)*2.5,f*2.7+1.6,of+.02)),c=>c.setRGB(.4,.4,.4),0);
 return{w,d,h,o,wald:null,nah,fern:einMesh(S.fertig(G))}});
/*HUETTEN*/const DF_=[];
{const tabu=(x,z,r)=>ell(O.spiel,34+r,27+r,x,z)<1||ell(O.schule,54+r,46+r,x,z)<1||ell(O.theke,17+r,17+r,x,z)<1||ell(O.platz,92+r,52+r,x,z)<1||inPoly(polyWald,x,z)||inPoly(polyFeld,x,z)||dSeg(BAHN,x,z)<17+r||Math.abs(x)>GX-9||Math.abs(z)>GZ-9;
 for(const s of STR){let rest=6;for(let i=1;i<s.p.length;i++){const a=s.p[i-1],b=s.p[i],l=Math.hypot(b.x-a.x,b.z-a.z),nx=(b.z-a.z)/l,nz=-(b.x-a.x)/l;for(;rest<l;rest+=8.2){for(const e of[1,-1]){const t=rest/l,k=(hausListe.length*7+i*3)%ART.length,A=hausArt[k],ab=s.b/2+A.d/2+zr(3.6,5.6),x=a.x+(b.x-a.x)*t+nx*ab*e,z=a.z+(b.z-a.z)*t+nz*ab*e,r=Math.atan2(-nx*e,-nz*e),R=Math.max(A.w,A.d)/2;if(tabu(x,z,3)||dStr(x,z)<A.d/2+2.4||hausListe.some(h=>Math.hypot(h.x-x,h.z-z)<R+Math.max(h.w,h.d)/2+2.2))continue;const h={x,z,w:A.w+.1,d:A.d+.1,r,k,hoch:A.h,oval:k!==1};hausListe.push(h);hindernis(h,Math.hypot(A.w,A.d)/2+2)}}rest-=l}}
 for(const h of hausListe){m1.kasten(h,h.w+.6,h.d+.6,h.r,'#600');h.tuer={x:h.x+Math.sin(h.r)*(h.d/2+1),z:h.z+Math.cos(h.r)*(h.d/2+1)};m2.lin([h.tuer,{x:h.x+Math.sin(h.r)*(h.d/2+6),z:h.z+Math.cos(h.r)*(h.d/2+6)}],1.5,'#f00')}}
// Einzelbauten: Schule, Imbiss, Sportplatz, Spielplatz
const EB=new Bau({sektor:1}),EA=new Bau({sektor:1});const setzHaus=(p,w,d,r,h,o,Q=EB)=>{const y=boden(p.x,p.z);Q.ort=mat4(p.x,y-.05,p.z,0,r);Q.m=[p.x,p.z,0];hausBau(Q,w,d,h,o);const q={x:p.x,z:p.z,w:w+.1,d:d+.1,r,hoch:h,fest:1};hausListe.push(q);hindernis(q,Math.hypot(w,d)/2+2);return q};
setzHaus(W(205,215),50,13,.12,6.6,{dach:'#d8a890',wand:'#d9c3a0',tuer:'#4a5a50',wm:'ziegel'});setzHaus(W(336,190),13,27,-.35,6.6,{dach:'#d8a890',wand:'#d9c3a0',tuer:'#4a5a50',wm:'ziegel'});setzHaus(W(396,232),16,14,-.35,3.6,{dach:'#b89080',wand:'#e4d4b4',tuer:'#4a5a50'});setzHaus(W(140,352),30,17,-.25,5.4,{flach:1,dach:'#8f8c86',wand:'#cfcfc6',tuer:'#40505c'});
const THEKE=setzHaus(W(128,540),15,8.5,.62,3.2,{dach:'#c87a5a',wand:'#efdcb0',tuer:'#8a3428',laden:'#8a3428'},EA);const HEIM_=setzHaus(W(180,728),30,9,.06,3.2,{flach:1,dach:'#8f8c86',wand:'#d8d0be',tuer:'#40505c'},EA);
const schilder=[];{const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#7a2015';g.fillRect(0,0,512,96);g.fillStyle='#ffe9b8';g.font='700 50px Georgia,serif';g.textAlign='center';g.fillText('Zur heißen Theke',256,64);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Mesh(new T.PlaneGeometry(6,1.12),new T.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:1.1,roughness:.4}));const h=THEKE,v=h.d/2+.32;s.position.set(h.x+Math.sin(h.r)*v,boden(h.x,h.z)+2.95,h.z+Math.cos(h.r)*v);s.rotation.y=h.r;stadtG.add(s)}
const LICHT=[];// feste Lampen: x,y,z,Farbe,Stärke,Weite
{const h=THEKE,p={x:h.x+Math.sin(h.r)*6.4,z:h.z+Math.cos(h.r)*6.4};LICHT.push([p.x,boden(p.x,p.z)+2.6,p.z,0xffb060,46,18]);for(const e of[-3.4,0,3.4]){const x=h.x+Math.sin(h.r)*8.4+Math.cos(h.r)*e,z=h.z+Math.cos(h.r)*8.4-Math.sin(h.r)*e;if(!e)continue;EA.ort=mat4(x,boden(x,z),z,0,h.r);EA.add('holz',cyl(.55,.55,.06,18),mat4(0,1.02,0),'#a08060');EA.add('metall',cyl(.05,.05,1,8),mat4(0,.5,0),'#5a5a5a');0}}
{// Sportplatz: Tore, Flutlicht, Bande
 const sp=O.platz,y=boden(sp.x,sp.z);for(const e of[-1,1]){EB.ort=mat4(sp.x+e*49,y,sp.z,0,e*1.5708);for(const s of[-3.66,3.66]){EB.add('lack',cyl(.06,.06,2.44,10),mat4(s,1.22,0),'#e8e4d8');EB.add('lack',rohr([[s,2.4,0,.04],[s,0,1.9,.04]],7),null,'#c8c4b8');circles.push({x:sp.x+e*49,z:sp.z+s,r:.2})}EB.add('lack',rohr([[-3.7,2.44,0,.06],[3.7,2.44,0,.06]],10),null,'#e8e4d8');for(let i=0;i<14;i++)EB.add('stoff',rohr([[-3.6+i*.55,2.4,.05,.008],[-3.6+i*.55,.02,1.85,.008]],4),null,'#a8a498');for(let i=0;i<5;i++)EB.add('stoff',rohr([[-3.6,2.4-i*.5,.05+i*.38,.008],[3.6,2.4-i*.5,.05+i*.38,.008]],4),null,'#a8a498')}
 for(const[a,b]of[[-62,-40],[62,-40],[-62,40],[62,40]]){const x=sp.x+a,z=sp.z+b;EB.ort=mat4(x,boden(x,z),z,0,Math.atan2(-a,-b));EB.add('metall',rohr([[0,0,0,.2],[0,15,0,.11]],9),null,'#6a7074');EB.add('metall',rbox(3.2,1.7,.25,.05),mat4(0,15.2,.1,.4),'#3a3e42');for(let i=0;i<8;i++)EB.add('licht',cyl(.27,.27,.05,12),mat4(-1.2+(i%4)*.8,14.85+(i>>2)*.75,.36+(i>>2)*-.3,1.97),_fc.setRGB(2.2,2.1,1.7).getStyle());circles.push({x,z,r:.35})}}
{// Schulhof: Tischtennis, Klettergerüst, Fahnenmast
 for(const[px,py]of[[255,300],[290,318]]){const p=W(px,py);EB.ort=mat4(p.x,boden(p.x,p.z),p.z,0,.3);EB.add('platten',rbox(2.74,.1,1.52,.02),mat4(0,.76,0),'#6a8a80');EB.add('metall',box(.04,.16,1.6),mat4(0,.88,0),'#8a9094');for(const x of[-.9,.9])EB.add('platten',box(.16,.72,1.1),mat4(x,.36,0),'#8a8a84');circles.push({...p,r:1.3})}const p=W(262,238);EB.ort=mat4(p.x,boden(p.x,p.z),p.z);EB.add('metall',rohr([[0,0,0,.09],[0,9,0,.04]],9),null,'#c8ccd0');circles.push({...p,r:.15})}
"""
spiel=r"""
/* ---------- Spielplatz ---------- */
"""+cut(w,"const TURM=W(560,425);","/* Pools */")
spiel=rep(spiel,"const TURM=W(560,425);","const TURM=W(1076,524),PB=EB,PY=boden(O.spiel.x,O.spiel.z);")
spiel=spiel.replace("PB.stelle(TURM.x,TURM.z)","PB.stelle(TURM.x,TURM.z,0,0,PY)").replace("m.position.set(TURM.x,0,TURM.z)","m.position.set(TURM.x,PY,TURM.z)")
spiel=rep(spiel,"const p=W(480,520);PB.stelle(p.x,p.z,.5)","const p=W(1112,508);PB.stelle(p.x,p.z,.5,0,PY)")
spiel=rep(spiel,"schaukel.position.set(p.x,0,p.z)","schaukel.position.set(p.x,PY,p.z)")
spiel=rep(spiel,"[[765,565,'#b8402e','#e8d2a0'],[712,622,'#3f7ea8','#dfe6e8'],[805,652,'#d9a53a','#7a4a24']]","[[1138,560,'#b8402e','#e8d2a0'],[1150,574,'#3f7ea8','#dfe6e8'],[1128,580,'#d9a53a','#7a4a24']]")
spiel=rep(spiel,"PB.stelle(p.x,p.z,zr(0,6))","PB.stelle(p.x,p.z,zr(0,6),0,PY)")
spiel=rep(spiel,"[[665,330,.5],[850,560,-.6]]","[[1060,560,.9],[1118,598,3.3]]")
spiel=rep(spiel,"PB.stelle(p.x,p.z,r);for(let i=0;i<4;i++)PB.add('holz',rbox(1.8","PB.stelle(p.x,p.z,r,0,PY);for(let i=0;i<4;i++)PB.add('holz',rbox(1.8")
spiel+=r"""
{// Bahn: Schwellen und Schienen in der Schlucht
 let l=0;for(let i=1;i<BAHN.length;i++){const a=BAHN[i-1],b=BAHN[i],L=Math.hypot(b.x-a.x,b.z-a.z),r=Math.atan2(b.x-a.x,b.z-a.z);for(let t=0;t<L;t+=1.6){const x=lerp(a.x,b.x,t/L),z=lerp(a.z,b.z,t/L);if(Math.abs(x)>300)continue;EA.ort=mat4(x,boden(x,z)+.02,z,0,r+zr(-.05,.05));if(zuf()<.86)EA.add('holz',box(2.3,.14,.24),null,'#5a4636')}for(let t=0;t<L;t+=8){const x0=lerp(a.x,b.x,t/L),z0=lerp(a.z,b.z,t/L),e=Math.min(L,t+8)/L,x1=lerp(a.x,b.x,e),z1=lerp(a.z,b.z,e);if(Math.abs(x0)>300)continue;for(const s of[-.72,.72]){const nx=Math.cos(r)*s,nz=-Math.sin(r)*s;EA.ort=new T.Matrix4();EA.add('metall',rohr([[x0+nx,boden(x0,z0)+.17,z0+nz,.05],[x1+nx,boden(x1,z1)+.17,z1+nz,.05]],5),null,'#8a5a3c')}}}}
mt1=maskTex(m1.c);mt2=maskTex(m2.c);bodenU.m1.value=mt1;bodenU.m2.value=mt2;EB.fertig();EA.fertig(stadtG);
for(const[h,k,a,b,q]of[[THEKE,0,7.5,4.25,0],[HEIM_,1,4.5,14.6,1]]){const B=new Bau();B.ort=mat4(h.x,boden(h.x,h.z)-.05,h.z,0,h.r+(q?Math.PI/2:0));HUETTE[k](B,a,b);B.fertig(dinoG);h.oval=!q}
"""
spiel="let mt1,mt2;\n"+spiel
pf=cut(w,"// Laub-Karten für Hecken","const BAUMF=")
pf=rep(pf,"const n=[0,0,0],L=[w.nah,w.mittel,w.bild]","const n=[0,0,0],L=[w.nah,w.mittel,w.bild]")
pf=rep(pf,"const R=U.uR.value,mo=R>-5&&R<215;if(!hart&&!mo&&waldT>0&&Math.hypot(cam.x-waldX,cam.z-waldZ)<2)return;","const R=U.uR.value,mo=R>-5&&R<860;_wf.set(0,0,-1).applyQuaternion(camera.quaternion);const dw=_wf.x*waldR.x+_wf.z*waldR.z;if(!hart&&!mo&&waldT>0&&dw>.95&&Math.hypot(cam.x-waldX,cam.z-waldZ)<2)return;waldR.x=_wf.x;waldR.z=_wf.z;{const l=Math.hypot(waldR.x,waldR.z)||1;waldR.x/=l;waldR.z/=l}")
pf=rep(pf,"if(d>wt)continue;","if(d>wt)continue;if(d>26&&((p.x-cam.x)*waldR.x+(p.z-cam.z)*waldR.z)<d*.22)continue;")
pf=rep(pf,"mk(o.mittel,o.max[1],true)","mk(o.mittel,o.max[1],2)")
pf=rep(pf,"I.castShadow=cast;","I.castShadow=!!cast;if(cast===2)beiQ.push(()=>I.castShadow=QI>0);")
pf=rep(pf,"const wald=[];","const wald=[],waldR={x:0,z:1},_wf=new T.Vector3();")
pf=rep(pf,"_wv.set(p.x,p.y||0,p.z)","_wv.set(p.x,p.y??=boden(p.x,p.z)-(p.tief||0),p.z)")
wed=cut(w,"function wedel(","const FARN=[")
farnp=cut(w," const farn=n=>zus("," FARN.forEach(f=>")
palmp=cut(w," const st=rohr([...Array(9)]"," BAUM.forEach(b=>wP.pts")
gras=cut(w,"let gras=null;const grasM","/* ---------- Spielgeräte")
gras=rep(gras,"vec2 mu=vec2(p.x/160.+.5,.5-p.y/160.);vec2 i2=step(abs(p),vec2(79.))","vec2 mu=vec2(p.x/640.+.5,.5-p.y/640.);vec2 i2=step(abs(p),vec2(318.))")
gras=rep(gras,"(nb.rg-.5)*.0075","(nb.rg-.5)*.0020")
gras=rep(gras,"*(1.-smoothstep(.02,.2,a.b)*(1.-k))*(1.-smoothstep(.05,.3,max(c.r,c.g))*(1.-k));","*(1.-smoothstep(.02,.2,max(a.b,c.r))*(1.-k*smoothstep(.44,.60,na.r*.62+nb.b*.38)*.8))*(1.-smoothstep(.05,.3,c.g)*(1.-.35*k));")
gras=rep(gras,"vec3(p.x+t.x,t.y-.01,p.y+t.z)","vec3(p.x+t.x,t.y-.01+texture2D(hT,(p+320.)/640.*(160./161.)+.5/161.).r,p.y+t.z)")
gras=rep(gras,'vF*vec3(1.18,.94,.58)*.95','vF*vec3(1.02,1.0,.66)')
gras=rep(gras,'const float L=46.;','float L=gL;')
gras=rep(gras,"uniform vec2 uC,gM;","uniform vec2 uC,gM;uniform float gL;")
gras=rep(gras,"s.uniforms.gM=grasM.gM;","s.uniforms.gM=grasM.gM;s.uniforms.gL=grasM.gL;")
gras=rep(gras,"grasM.gM={value:new T.Vector2()};","grasM.gM={value:new T.Vector2()};grasM.gL={value:46};")
gras=rep(gras,"function grasBau(){","function grasBau(){grasM.gL.value=QI?46:30;")
gras=rep(gras,"uniform sampler2D m1,m2,uRausch;","uniform sampler2D m1,m2,uRausch,hT;")
gras=rep(gras,"s.uniforms.gM=grasM.gM;","s.uniforms.gM=grasM.gM;s.uniforms.hT={value:hoehT};")
gras=rep(gras,"STOFF.fenster.needsUpdate=true","0")
pflanzen=r"""
const BAUMF=['#fff','#fff','#e8f0c8','#ffd98a','#ffb070','#fff0b0','#ffe0a0'],DFA=['#c8a860','#b89050','#d8b878','#a8a060'];
hausArt.forEach((A,i)=>{const pts=hausListe.filter(h=>h.k===i).map(h=>({x:h.x,z:h.z,r:h.r,s:1,tief:.12,f:['#fff','#f4ead8','#e8e4dc','#f8e8d8'][Math.floor(zuf()*4)]}));A.wald=pflanze({nah:A.nah,mittel:A.fern,max:[QI?14:9,70,0],nf:QI?2.6:3,weit:230});A.wald.pts=pts.map(p=>({...p,b:0}));A.wald.haus=1;const H=huettArt[i];pflanze({nah:H.nah,mittel:H.fern,max:[QI?14:10,70,0],nf:QI?3.2:3.2,weit:230}).pts=pts.map(p=>({...p,b:1,tief:.05}))});
const HAUSRAT=pflanze({nah:hausrat,max:[34,0,0],nf:9,weit:60});HAUSRAT.pts=hausListe.filter((h,i)=>h.tuer&&i%2===0).map((h,i)=>{const e=i%4<2?1:-1,u=e*(h.w*.42),v=h.d/2+1.9;const p={x:h.x+u*Math.cos(h.r)+v*Math.sin(h.r),z:h.z-u*Math.sin(h.r)+v*Math.cos(h.r)};return{...p,r:h.r+zr(-.4,.4),s:1,b:1}}).filter(p=>dStr(p.x,p.z)>1.2);
const wEiche=pflanze({...baumArt('eiche','fern1','.05'),bild:1,max:[12,34,240],breit:1.25}),wEsche=pflanze({...baumArt('esche','fern2','.05'),bild:1,max:[12,34,240],breit:1.2});
const bu=[];MO.busch.scene.updateWorldMatrix(true,true);MO.busch.scene.traverse(o=>{if(o.isMesh)bu.push({g:roh(o),m:o.material.name==='laub'?laubK(o.material.map,{nm:o.material.normalMap,rm:o.material.roughnessMap,w:'.04',key:'b'}):holzStoff(o.material)})});krone(bu);const wB=pflanze({nah:bu,bild:1,breit:1.9,max:[10,0,90],weit:90});
const hg=heckenGeo(),wH=pflanze({nah:[{g:hg,m:laubStoff(laubMap,{nm:laubMt.normalMap,rm:laubMt.roughnessMap,w:'.02',key:'h',f:0xb9c8a0})}],max:[300,0,0],nf:9,weit:80});
"""+wed+"const zus=L=>T.mergeGeometries(L.map(([g,m])=>g.clone().applyMatrix4(m)));\n"+farnp+"\n"+palmp+r"""
{const belegt=(x,z,r)=>dStr(x,z)<r||ell(O.platz,RASEN[0]+6,RASEN[1]+6,x,z)<1||ell(O.schule,46,38,x,z)<1||ell(O.spiel,25,19,x,z)<1||ell(O.theke,15,15,x,z)<1||!frei(x,z,1.6);
 const setzB=(x,z,s,b,o={})=>{const w=zuf()<.55?wEiche:wEsche;w.pts.push({x,z,s,r:zr(0,6.28),sy:zr(.92,1.1),f:BAUMF[Math.floor(zuf()*7)],tief:.15,...(b===undefined?{}:{b}),...o});if(Math.abs(x)<GX&&Math.abs(z)<GZ){const c={x,z,r:s*.045};w.pts.at(-1).c=c;circles.push(c)}};
 for(let i=0;i<2600;i++){const x=zr(-300,300),z=zr(-250,250),aus=Math.abs(x)>GX||Math.abs(z)>GZ,wa=inPoly(polyWald,x,z),ba=dSeg(BAHN,x,z);if(zuf()>(aus?.5:wa?.75:ba<19&&ba>8?.5:inPoly(polyFeld,x,z)?.03:.12)||!aus&&belegt(x,z,2.6)||ba<7)continue;setzB(x,z,zr(6.5,11.5))}
 // Dino-Zeit: Riesenbäume, Palmen, Farne, Felsen
 for(let i=0;i<1500;i++){const x=zr(-290,290),z=zr(-235,235);if(belegt(x,z,1.5)&&zuf()<.93)continue;const q=zuf();if(q<.10){if(!belegt(x,z,3))setzB(x,z,zr(14,22),1,{f:DFA[i%4]})}else if(q<.36)wP.pts.push({x,z,s:zr(6,10.5),r:zr(0,6.28),b:1});else if(q<.44)wR.pts.push({x,z,s:zr(.4,1.5),r:zr(0,6.28),b:1,tief:.15});else wF.pts.push({x,z,s:zr(1,2.1),r:zr(0,6.28),b:1})}
 for(const s of STR)for(let i=1;i<s.p.length;i++){const a=s.p[i-1],b=s.p[i],l=Math.hypot(b.x-a.x,b.z-a.z),nx=(b.z-a.z)/l,nz=-(b.x-a.x)/l;for(let t=1;t<l;t+=3.1)for(const e of[-1,1]){if(zuf()<.55)continue;const k=s.b/2+zr(.8,2.6),x=lerp(a.x,b.x,t/l)+nx*k*e,z=lerp(a.z,b.z,t/l)+nz*k*e;if(dStr(x,z)>.3&&frei(x,z,.5))wF.pts.push({x,z,s:zr(.8,1.7),r:zr(0,6),b:1})}}
 for(let i=0;i<260;i++){const x=zr(-255,255),z=zr(-200,200);if(!belegt(x,z,1.8))wB.pts.push({x,z,s:zr(.9,1.8),r:zr(0,6.28),f:BAUMF[Math.floor(zuf()*4)],tief:.1})}
 // Hecken an Grundstücken und Ranken an Hauswänden
 hausListe.forEach((h,i)=>{const C=Math.cos(h.r),S=Math.sin(h.r),P=(u,v)=>({x:h.x+u*C+v*S,z:h.z-u*S+v*C});if(!h.fest&&i%3)for(const e of[-1,1])for(let u=h.w/2+.9;u<h.w/2+3.2;u+=.75){const p=P(e*u,h.d/2+1.6);if(dStr(p.x,p.z)>1)wH.pts.push({...p,r:h.r,s:1.1,tief:.05,b:0})}
  const y0=boden(h.x,h.z);for(let k=0;k<(h.fest&&h!==THEKE&&h!==HEIM_?16:0);k++){const v=zuf()<.5,e=zuf()<.5?-1:1,u=zr(-.5,.5)*(v?h.w:h.d),p=v?P(u,e*(h.d/2+.05)):P(e*(h.w/2+.05),u),r=v?h.r:h.r+1.57;for(let y=0;y<zr(1,h.hoch);y+=.85)wH.pts.push({...p,y:y0+y-.2,r:r+zr(-.2,.2),s:zr(.9,1.35),b:1})}});
 wH.pts.forEach(p=>p.f=['#fff','#e8e8b8','#d8e8b0'][Math.floor(zuf()*3)])}
"""
vul=cut(w,"/* ---------- Vulkan in der Ferne ---------- */","/* ---------- Arena: der Krater").replace("vulkan.position.set(90,0,-330)","vulkan.position.set(-150,-6,430)")
li=r"""
const LP=[0,1,2,3].map(()=>{const l=new T.PointLight(0xff8a35,0,16,1.7);scene.add(l);return l});let lichtW=[];
const leuchte=(x,y,z,f,i,d=16)=>lichtW.push([x,y,z,f,i,d]);
function lichterTick(){LICHT.map(l=>[l,Math.hypot(l[0]-cam.lx,l[2]-cam.lz)]).filter(a=>a[1]<70).sort((a,b)=>a[1]-b[1]).slice(0,2).forEach(([l])=>lichtW.push(l));LP.forEach((l,i)=>{const w=lichtW[i];if(w){l.position.set(w[0],w[1],w[2]);l.color.set(w[3]);l.intensity=w[4];l.distance=w[5]}else l.intensity=0});lichtW=[]}
"""
gest=cut(w,"const schaukel=new T.Group();","\n{const p=W(480,520)")
aus=kopf+h+hoehe+stoffe+wet+"for(const k in WETTER)flick(STOFF[k],'wetter'+k,s=>wettern(s,k));\n"+bau+"/* ---------- Boden ---------- */\n"+reihe+boden+bodenM+hb+haeuser+spiel+pf+pflanzen+gras+vul+li
assert aus.count('if(k<.02)continue;')==1;assert aus.count('function waldTick(dt,hart){')==1;aus=aus.replace('function waldTick(dt,hart){','function waldTick(dt,hart){if(innen)return;')
aus=aus.replace('if(k<.02)continue;','if(k<.02||p.weg)continue;')
aus=aus.replace('/*HUETTEN*/',rd('/home/claude/teil_huetten.js'),1)
open(Z+'welt.js','w').write(aus)
# übrige Dateien
l=rd(K+'licht.js').replace("himHol('krater')","himHol('stadt')");l=l.replace('gras:5000,msaa:0,ao:1,st:0,nah:12,mittel:30','gras:3000,msaa:0,ao:1,st:0,nah:10,mittel:24').replace('gras:1800,ao:0,nah:8,mittel:20','gras:1300,ao:0,nah:7,mittel:16');assert 'gras:3000' in l;open(Z+'licht.js','w').write(l)
f=rd(K+'figuren.js')
f=rep(f,"this.g.position.set(this.x,this.y,this.z)","this.g.position.set(this.x,this.y+boden(this.x,this.z),this.z)")
f=rep(f,"this.g.position.set(this.x,this.y+this.lift*this.gr,this.z)","this.g.position.set(this.x,this.y+this.lift*this.gr+boden(this.x,this.z),this.z)")
v=rd(V+'figuren.js')
tri=cut(v,"function triBau(){","/* ---------- Kassette").replace("this.g.position.set(this.x,0,this.z)","this.g.position.set(this.x,this.y+boden(this.x,this.z),this.z)")
flu=cut(v,"const flugAn=","const flieger=")
kas=cut(v,"const kassette=new T.Group();","function camBau()")
kas=kas.replace("scene.add(kassette)}","scene.add(kassette)}")
open(Z+'figuren.js','w').write(f+tri+flu+kas)
p=rd(K+'partikel.js')
p=rep(p,"vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;","vec4 m=viewMatrix*vec4(p+vec3(0.,bo,0.),1.);float d=-m.z;")
p=rep(p,"gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`","gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(0.,bo,0.),1.);}`")
p=p.replace("uniform sampler2D sm;uniform mat4 sM;uniform float innen;","uniform sampler2D sm;uniform mat4 sM;uniform float innen,bo;",1)
p=rep(p,"const PA={","const PA={bo:{value:0},")
p=rep(p,"PA.innen.value=i?1:0;","PA.innen.value=i?1:0;PA.bo.value=boden(camera.position.x,camera.position.z);")
open(Z+'partikel.js','w').write(p)
t=rd(K+'teile.js')
t=rep(t,"_c.set(farbe);Object.assign(p,{x,y,z,","_c.set(farbe);const b=boden(x,z);Object.assign(p,{b,x,y:y+b,z,")
t=rep(t,"if(p.y<.03&&p.g>3){p.y=.03;","if(p.y<p.b+.03&&p.g>3){p.y=p.b+.03;")
fl=cut(rd(V+'teile.js'),"// Flammen als weiche","\x00") if False else rd(V+'teile.js')[rd(V+'teile.js').index("// Flammen als weiche"):]
fl=rep(fl,"o.position.set(x,.08,z)","o.position.set(x,boden(x,z)+.08,z)")
open(Z+'teile.js','w').write(t+fl)
r=rd(K+'treffer.js')
r=rep(r,"Object.assign(p,{x,y,z,vx,vy,vz,l,m:l,dick,lang,g});","const b=boden(x,z);Object.assign(p,{b,x,y:y+b,z,vx,vy,vz,l,m:l,dick,lang,g});")
r=rep(r,"if(p.y<.02){p.y=.02;","if(p.y<p.b+.02){p.y=p.b+.02;")
r=rep(r,"s.o.position.set(x,y,z);s.o.scale.setScalar(g)","s.o.position.set(x,y+boden(x,z),z);s.o.scale.setScalar(g)")
r=rep(r,'parry:1,musik:.6}','parry:1,musik:.6,stimme:1,grusel:1,empf:1,umk:0}')
open(Z+'treffer.js','w').write(r)
for n in['klang.js','waffen.js']:open(Z+n,'w').write(rd(K+n))
s=rd(K+'start.js')
a=s.index("const bilder=[");b=s.index("const balken=")
s=s[:a]+"""const bilder=['wiese','erde','sand','asphalt','platten','putz','dach','holz','fels','ziegel'].flatMap(n=>[n,n+'_n',n+'_r']).concat('farn','farn_n','farn_r','palme','palme_n','palme_r','rauschen','himmel_stadt','himmel_nacht','himmel_krater','schuppen_n','schuppen_r','metall_n','metall_r','stoff_n','stoff_r');
const modelle='roggo klengbert mann1 mann3 frau1 rex raptor waechter kompy tri langhals flug eiche esche fern1 fern2 busch'.split(' ');
"""+s[b:]
s=s.replace("'treffer','kampf']","'treffer','spiel']");a=" const schlange=[";assert s.count(a)==1;s=s.replace(a," window.nachladen=async n=>{G[n]??=sparen(n,await mehrmals(()=>modell(n)));return G[n]};\n"+a)
open(Z+'start.js','w').write(s)
