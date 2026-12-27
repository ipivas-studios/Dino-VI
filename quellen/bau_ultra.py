# Letzter Bauschritt: Grafikstufe 3 "Ultra" fuer den PC. Stufe 0 (Handy) bleibt wie sie ist.
import os,shutil,re
Z='/home/claude/welt6/'
def ed(f,L):
    s=open(Z+f).read()
    for a,b in L:
        assert s.count(a)>=1,(f,a[:80]);s=s.replace(a,b)
    open(Z+f,'w').write(s)
os.makedirs(Z+'bilder/hd',exist_ok=True)
HD=[f for f in os.listdir('roh/b') if re.match('(wiese|erde|sand|asphalt|platten|putz|dach|holz|fels|ziegel)',f)]
for f in HD:shutil.copy('roh/b/'+f,Z+'bilder/hd/'+f)
ed('start.js',[
("let ab=+(LS.g('abbruch')||0);if(LS.g('laeuft')){ab=Math.min(3,ab+1);LS.s('abbruch',ab)}window.ABBRUCH=ab;",
 "let ab=+(LS.g('abbruch')||0);if(LS.g('laeuft')){ab=Math.min(3,ab+1);LS.s('abbruch',ab)}\nconst mobil=matchMedia('(pointer:coarse)').matches||(navigator.deviceMemory||8)<=4;\n// Am PC kostet ein einzelner Abbruch nur eine Stufe und ist nach zwei ruhigen Minuten vergessen\nconst mild=!mobil&&ab===1;if(mild)ab=0;if(!mobil)setTimeout(()=>LS.s('abbruch',null),120000);window.ABBRUCH=ab;"),
("const wq=LS.g('guete')||'auto',mobil=matchMedia('(pointer:coarse)').matches||(navigator.deviceMemory||8)<=4;",
 """const wq=LS.g('guete')||'auto';
// Welche Grafikkarte steckt im PC? Eigene Karte: Ultra, eingebaute Grafik: Mittel, unbekannt: Hoch
const karte=()=>{try{const g=document.createElement('canvas').getContext('webgl2'),e=g.getExtension('WEBGL_debug_renderer_info'),n=String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)).toLowerCase();g.getExtension('WEBGL_lose_context')?.loseContext();window.KARTE=n;
 if(/swiftshader|llvmpipe|basic render|software/.test(n))return 0;if(/geforce (mx|gt )|geforce [67]\\d\\d\\b/.test(n))return 1;if(/geforce|rtx|gtx|quadro|radeon(\\(tm\\))? (rx|pro)|apple m\\d|arc\\W+(\\(tm\\) )?[ab]\\d/.test(n))return 3;if(/intel|uhd|iris|radeon(\\(tm\\))? graphics|vega \\d+ |mali|adreno/.test(n))return 1;return 2}catch{return 1}};"""),
("(mobil?0:1):+wq;","(mobil?0:Math.max(0,karte()-(mild?1:0))):+wq;"),
("if(ST_===0)return","if(ST_===3)return art==='c'?2048:1024;if(ST_===0)return"),
("(haupt||n==='bild'?1024:512):512}","(haupt||n==='bild'?1024:512):n==='bild'?1024:512}"),
("tl.loadAsync('bilder/'+n","tl.loadAsync('bilder/'+(ST_>1&&/^(wiese|erde|sand|asphalt|platten|putz|dach|holz|fels|ziegel)/.test(n)?'hd/':'')+n"),
("t.anisotropy=ST_?8:4","t.anisotropy=ST_>2?16:ST_?8:4"),
])
ed('licht.js',[
("leute:11,sicht:110}];","leute:11,sicht:110},{mp:8.3,sm:4096,sw:42,gras:92000,sp:1,spd:1.25,vo:2,ns:48,be:20,msaa:4,ao:4,st:1,nah:34,mittel:100,fern:46,leute:20,sicht:160}];"),
("[14,28]][i]","[14,28],[16,32]][i]"),
("{SCHNITTE:3,SCHRITTE:5}][","{SCHNITTE:3,SCHRITTE:5},{SCHNITTE:5,SCHRITTE:7}]["),
("Q.vo===3?12:26","Q.ns||(Q.vo===3?12:26)"),
("Math.ceil(w/(Q.sp+1)),Math.ceil(h/(Q.sp+1))","Math.ceil(w/(Q.spd||Q.sp+1)),Math.ceil(h/(Q.spd||Q.sp+1))"),
("p=Math.min(devicePixelRatio||1,1.75,","p=Math.min(QI>2?Math.min(2.5,Math.max(1,devicePixelRatio||1)*1.3):QI>1&&!grob?Math.min(2,devicePixelRatio||1):Math.min(devicePixelRatio||1,1.75),"),
("spK.far=Q.sp===1?110:60","spK.far=QI>2?180:Q.sp===1?110:60"),
("uniform float hatAo,","uniform float scharf,hatAo,"),
(" if(hatAo>.5){float z=lin(q),s=0.,w=0.;"," if(scharf>0.){vec3 n=texture2D(t,q+vec2(0.,px.y)).rgb,s=texture2D(t,q-vec2(0.,px.y)).rgb,o=texture2D(t,q+vec2(px.x,0.)).rgb,w=texture2D(t,q-vec2(px.x,0.)).rgb;vec3 lo=min(c,min(min(n,s),min(o,w))),ho=max(c,max(max(n,s),max(o,w)));c=clamp(c+(c-(n+s+o+w)*.25)*scharf*smoothstep(3.,1.,ho/(lo+.08)*.35),lo*.92,ho*1.06);}\n if(hatAo>.5){float z=lin(q),s=0.,w=0.;"),
])
s=open(Z+'licht.js').read()
i=s.index("endM=pass(");m=re.search(r"\bhatAo:\{value:[^}]*\}",s[i:]);assert m
s=s[:i+m.start()]+"scharf:{value:0},"+s[i+m.start():]
a="sun.shadow.camera.updateProjectionMatrix();groesse();";assert s.count(a)==1
s=s.replace(a,"sun.shadow.camera.updateProjectionMatrix();endM.uniforms.scharf.value=i>2?.55:0;groesse();")
open(Z+'licht.js','w').write(s)
ed('licht.js',[("E.unsch.value=blick.unsch;","E.unsch.value=blick.unsch*(QI>2&&!(typeof KI!=='undefined'&&KI.L)?.45:1);")])
ed('partikel.js',[("[4200,420,22]][QI]","[4200,420,22],[7000,700,30]][QI]")])
ed('welt.js',[
("STUFE===1?2048:3072","STUFE===1?2048:STUFE===2?3072:4096"),
("function pflanze(o){","function pflanze(o){if(STUFE>2)o.max=o.max.map((v,i)=>v*[2.6,2.2,1.5][i]|0);"),
("QI?46:30","QI>2?66:QI?46:30"),
("STUFE===0?256:512","STUFE===0?256:STUFE>2?1024:512"),
])
ed('spiel.js',[("QI?60:42","QI>2?110:QI?60:42"),("QI?14:3.5","QI>2?32:QI?14:3.5"),("QI?55:36","QI>2?100:QI?55:36"),("QI?9:4)","QI>2?24:QI?9:4)"),("QI?75:50","QI>2?130:QI?75:50"),("[0,7,14][QI]","[0,7,14,16][QI]"),("STUFE?1024:512,STUFE?1024:512","STUFE>2?2048:STUFE?1024:512,STUFE>2?2048:STUFE?1024:512"),
("QI?13:6)","QI>2?26:QI?13:6)"),
("mess+=roh;if(++mn===50){const f=mess/mn;mess=mn=0;if(f>.026){","mess+=roh;if(roh>.0215)lang_++;if(++mn===50){const f=mess/mn,za=!grob&&QI>1&&lang_>32;mess=mn=lang_=0;if(f>.026||za){"),
("let letzt=0,mess=0,","let lang_=0,letzt=0,mess=0,"),
("$('guete').value=wunschQ;","$('guete').value=wunschQ;$('guete').options[0].textContent='Automatisch ('+['Niedrig','Mittel','Hoch','Ultra'][QI]+')';"),
])
ed('index.html',[('<option value="2">Hoch</option>','<option value="2">Hoch</option><option value="3">Ultra (PC)</option>')])
print('Ultra ok')
