p='/home/claude/welt6/spiel.js';s=open(p).read()
import re
def r(a,c):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]);s=s.replace(a,c)
r("const an=P.akt==='schlag'&&P.ph===2||","const an=P.akt==='wirbel'||P.akt==='schlag'&&P.ph===2||")
r("(P.akt==='puste'?1.6:1)","(P.akt==='puste'?P.kurz?1.25:2:1)")
r("if(!haltT||P.renner||P.krit||P.lade<=0){P.ph=2;","if((!haltT||P.renner||P.krit||P.lade<=0)&&!hbLos()){P.ph=2;")
r("for(const w in REZEPT)if(!D.waffen.includes(w))h+=","for(const w in REZEPT)if(!D.waffen.includes(w)&&(w!=='hellebarde'||D.hrez>1))h+=")
r("zahle(REZEPT[w]);D.waffen.push(w);","zahle(REZEPT[w]);if(w==='hellebarde'){D.stufen[w]=hbStufe();zeig('Schlag halten und loslassen: Drehung',4)}D.waffen.push(w);")
r("krit,art:'',schwer:q.i>1})","krit,art:'',schwer:q.i>1,lehm:q.i})")
r("if(K.s===5&&f&&f.typ==='rex'&&!EPI.fin&&f.hp<=f.halte+1)epiKraft(f)","if(K.s===5&&f&&f.typ==='rex'&&!EPI.fin&&EPI.pz===6&&f.hp<=f.halte+1)epiKraft(f)")
r("[1090,340],[700,130],[960,915],[372,250],[60,420],[1210,420]],0,1)}","[1090,340],[700,130],[960,915],[372,250],[60,420],[1210,420]],0,1);setz([[1130,520],[1000,480],[640,520],[700,640],[620,760],[300,560],[150,660],[200,540],[330,420],[450,250],[480,840],[840,820],[1090,860],[880,560]],0);setz([[205,470],[690,560],[1010,250],[470,130],[760,900]],1)}")
s,n_=re.subn(r"gib\(k,k==='holz'\?\(f\.p\.s>13\?4:2\)","gib(k,k==='holz'?(f.p.s>13?6:4)",s);assert n_==1
n=0
def fl(m):
    global n;n+=1;d={'.32':'.2','.05':'.2','.4':'.4','6':'14','.28':'.05','.35':'.3','.95':'1.0'};k=re.search(r'kompy:([\d.]+)',m[0])[1];return m[0].replace('raptor:','flug:'+d.get(k,'1')+',raptor:',1)
s=re.sub(r"\{kompy:[\d.]+,raptor:[\d.]+[^}]*\}\)?\[(?:f|z)\.typ\]",fl,s);assert n>=7,n
# Laufrichtung: volles Tempo immer vorwaerts, rueckwaerts nur langsam beim Zielen, kein Flattern bei leerer Ausdauer
r("(taste.ShiftLeft||taste.ShiftRight||Math.hypot(joy.x,joy.y)>.96&&!(P.ziel&&reich(P.ziel)<5))&&P.au>0;","rennWill(r)&&!P.leer;P.vor=vorwaerts(r,dt,frei);")
r("f.yaw=P.ziel&&!P.renn?dreh(","f.yaw=P.ziel&&!P.vor?dreh(")
r("const sinnl=P.ziel&&!P.renn&&frei&&r&&diff(f.ri,f.yaw)>1.9;","P.rueck=!!(P.ziel&&!P.vor&&frei&&r)&&diff(f.ri,f.yaw)>(P.rueck?1.6:1.95);if(P.rueck){const m=Math.min(1,2.7/Math.max(.01,Math.hypot(mx,mz)));mx*=m;mz*=m}const sinnl=P.rueck;")
r("function spieler(dt){","const shift_=()=>taste.ShiftLeft||taste.ShiftRight,rennWill=r=>{if(P.au<=0)P.leer=1;else if(P.leer&&(P.au>28||!shift_()&&Math.hypot(joy.x,joy.y)<.9))P.leer=0;const s=Math.hypot(joy.x,joy.y);P.voll_=s>(P.voll_?.88:.95);return shift_()||P.voll_&&!(P.ziel&&reich(P.ziel)<5)};\nfunction vorwaerts(r,dt,frei){P.vT=(P.vT||0)-dt;if(!frei||!r)return P.vor&&P.vT>0;if(!P.ziel)return true;const ab=diff(r.w,winkel(roggo,P.ziel.d)),e=reich(P.ziel),will=P.renn||!!shift_()||ab>(P.vor?1.45:1.75)&&(touch||PAD.an?r.l>.8:e>3.2)||e>(P.vor?11:13);if(will!==!!P.vor&&P.vT<=0){P.vT=.22;return will}return!!P.vor}\nfunction spieler(dt){")
open(p,'w').write(s);print('Hellebarde ok')

import glob
for f in glob.glob('/home/claude/welt6/*.js'):
    t=open(f).read()
    if 'attribute vec3 ort;uniform sampler2D m1' in t:
        for a,c in [("s.uniforms.gL=grasM.gL;","s.uniforms.gL=grasM.gL;s.uniforms.uB=grasM.uB;"),("uniform float gL;uniform vec3 uIch;","uniform float gL;uniform vec2 uB;uniform vec3 uIch;"),("g*=smoothstep(L*.5,L*.38,distance(p,gM));","g*=smoothstep(L*.5,L*.38,distance(p,gM))*smoothstep(1.0,1.35,distance(p,uB));"),("grasM.gL={value:46};","grasM.gL={value:46};grasM.uB={value:new T.Vector2(9999,9999)};")]:
            assert t.count(a)==1,(t.count(a),a);t=t.replace(a,c)
        open(f,'w').write(t);print('Gras ok')
# Bleibt das Startbild unfertig, sagt das Spiel es, statt endlos "Laedt" zu zeigen
f='/home/claude/welt6/start.js';t=open(f).read();a="await window.himmelStart;window.geladen=true;"
assert t.count(a)==1
t=t.replace(a,"await window.himmelStart;if(document.getElementById('neu').disabled){text.textContent='Beim Starten ist etwas schiefgegangen. Dein Spielstand ist noch da. Bitte die Seite neu laden.';document.getElementById('neu').textContent='Geht gerade nicht'}window.geladen=true;")
open(f,'w').write(t);print('Start ok')
