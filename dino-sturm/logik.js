// Spielregeln: Weg, Wellen, Türme, Fähigkeiten. Der Schwarm selbst rechnet in Blood (schwarm.wasm).
import {KAP} from './kapitel.js';
export {KAP};
export const GW=128,GH=80,BREITE=3.6,NA=16;
// Gegner: n Name, m Mehrzahl, hp Leben, glut Belohnung, frisst Pommes, xp, t = Radius, Tempo, Masse, Schrittlänge (Flieger: Flügelschläge pro Sekunde)
export const ART=[
 {k:'k',n:'Kompy',m:'Kompys',hp:12,glut:.25,frisst:1,xp:1,t:[.25,3.7,1,.86]},{k:'r',n:'Raptor',m:'Raptoren',hp:46,glut:1.5,frisst:3,xp:3,t:[.8,4.6,2.4,2.6]},
 {k:'d',n:'Dreihorn',m:'Dreihörner',hp:620,glut:14,frisst:20,xp:20,t:[1.35,2.1,16,2.9]},{k:'x',n:'T-Rex',m:'T-Rexe',hp:6400,glut:200,frisst:250,xp:250,boss:1,t:[1.9,1.9,60,7]},
 {k:'f',n:'Flatterer',m:'Flatterer',hp:15,glut:.6,frisst:1,xp:1,t:[.6,4.2,1,2.4]},{k:'v',n:'Kreischer',m:'Kreischer',hp:210,glut:6,frisst:8,xp:9,t:[1.4,3.3,4,1.1]},
 {k:'S',n:'Sturmschwinge',m:'Sturmschwingen',hp:10000,glut:500,frisst:400,xp:500,boss:2,t:[3,1.55,80,.45]},{k:'s',n:'Schnapper',m:'Schnapper',hp:80,glut:2.4,frisst:4,xp:4,t:[.9,3.5,3,2.4]},
 {k:'T',n:'Tilda',m:'Tildas',hp:10500,glut:450,frisst:400,xp:500,boss:2,t:[3,1.55,120,6]},{k:'m',n:'Mammut',m:'Mammuts',hp:1500,glut:30,frisst:30,xp:45,t:[1.8,1.75,40,3.6]},
 {k:'A',n:'Die Alte Frau',m:'Alte Frauen',hp:14000,glut:600,frisst:400,xp:600,boss:2,t:[3,1.5,140,5.6]},{k:'w',n:'Weißfeder',m:'Weißfedern',hp:170,glut:4,frisst:6,xp:8,t:[.95,5.1,3,3.2]},
 {k:'g',n:'Glutbuckel',m:'Glutbuckel',hp:760,glut:15,frisst:14,xp:24,t:[1.25,2.2,14,2.4]},{k:'G',n:'Der Glutkönig',m:'Glutkönige',hp:17000,glut:800,frisst:500,xp:800,boss:2,t:[2.5,1.75,120,8.6]},
 {k:'e',n:'Echo',m:'Echos',hp:90,glut:2.6,frisst:4,xp:5,t:[.8,4.4,2.4,2.6]},{k:'R',n:'Das Rauschen',m:'Rauschen',hp:42000,glut:0,frisst:900,xp:0,boss:2,t:[3.2,1.45,200,11]}];
const BUCH=Object.fromEntries(ART.map((a,i)=>[a.k,i])),FLIEGT=a=>a>=4&&a<=6;
// Was die großen Gegner tun: alle cd Sekunden ein Schlag mit Vorwarnung. wo: um den Boss herum oder auf Türme gezielt
const BOSS={3:{cd:8.5,r:7.5,wo:'b',n:1,taub:2.5,t:'stampf'},6:{cd:8,r:8.5,wo:'b',n:1,taub:4,t:'wind',mit:1},8:{cd:9,r:6.5,wo:'t',n:3,taub:4,t:'welle'},10:{cd:9,r:9.5,wo:'b',n:1,taub:5,t:'frost',mit:1},13:{cd:8,r:5.5,wo:'t',n:4,taub:4,t:'lava',mit:1},15:{cd:7.5,r:7,wo:'t',n:4,taub:5,t:'loesch',mit:1}};
// Ausbau: jeder Turm hat zwei Wege mit je 4 Stufen. Nur einer davon geht über Stufe 2 hinaus.
// Änderungen: d Schaden x, l Ladezeit x, w Reichweite +, r Radius x, sonst direkt benannt.
// wen: 1 Boden, 2 Luft, 4 auch Untergetauchte. ab = Kapitel, ab dem es den Turm gibt.
export const TURM={
 zwille:{name:'Zwillenturm',kurz:'Zwille',ab:0,preis:150,was:'Schießt weit und trifft Gruppen. Neben einem Lehm-Turm noch härter.',b:{wen:1,weit:22,lade:1.5,r:2.8,dmg:22,schuss:1},weg:[
  {n:'Wucht',st:[['Nasser Lehm',140,{d:1.7,r:1.1}],['Dicker Klumpen',330,{d:1.8,r:1.2}],['Steinharter Lehm',950,{d:2.2,r:1.2}],['Raketen-Muskete',2700,{d:1.7,schuss:2,rakete:1,w:5}]]},
  {n:'Tempo',st:[['Straffer Gummi',120,{l:.78,w:2}],['Blick nach oben',270,{l:.8,wen:3}],['Doppelzwille',850,{schuss:1}],['Dauerfeuer',2300,{l:.5}]]}]},
 rampe:{name:'Raketenrampe',kurz:'Rampe',ab:0,preis:130,was:'Leere Raketen von Silvester. Zischen flach durch alle in einer Reihe, auch in der Luft und unter Wasser.',b:{wen:7,weit:17,lade:1.25,dmg:14,breit:2.2,schub:4},weg:[
  {n:'Ladung',st:[['Mehr Pulver',150,{d:1.7,breit:1.2}],['Dicke Rakete',350,{d:1.6,breit:1.2}],['Doppelrakete',980,{d:2.1}],['Die vom Großmarkt',2800,{d:2.3,breit:1.35}]]},
  {n:'Schiene',st:[['Lange Schiene',120,{w:4}],['Schnelle Lunte',310,{l:.7}],['Rückstoß',900,{schub:4}],['Dauerqualm',2300,{l:.7,schub:1.5,lahm:1.4}]]}]},
 lehm:{name:'Lehm-Turm',kurz:'Lehm',ab:0,preis:200,was:'Rollt einen Klumpen ein Stück den Weg zurück. Gut gegen Große, an vielen Kleinen zerbricht er. Erst Aldi Alex, dann Champion Charlie, dann Big Boss Bakin.',b:{wen:5,weit:13,lade:4.6,r:.8,dmg:62,lauf:13,halt:16,v:9,plus:1.35,n:'Aldi Alex'},weg:[
  {n:'Klumpen',ab:[0,3],st:[['Champion Charlie',520,{fest:{r:1.15,dmg:210,lauf:18,halt:32,v:9.5,plus:1.8,lade:5.6,weit:15,n:'Champion Charlie'}}],['Big Boss Bakin',3600,{fest:{r:1.8,dmg:460,lauf:28,halt:75,v:10,plus:2.6,lade:11,weit:18,n:'Big Boss Bakin'}}]]},
  {n:'Förderband',st:[['Öl',220,{l:.8}],['Zweites Band',480,{l:.75}]]}]},
 fritte:{name:'Fritteuse',ab:1,preis:180,was:'Heißes Fett. Kurze Reichweite, aber alles brennt. Hält im Schnee die Nachbarn warm.',b:{wen:1,weit:10.5,lade:.1,dmg:1.9,brennt:1.2,kegel:.84},weg:[
  {n:'Hitze',st:[['Heißeres Fett',170,{d:1.7}],['Kochendes Fett',390,{d:1.7,brennt:1}],['Blaue Flamme',1050,{d:2.1,brennt:2}],['Drachenpfanne',2900,{d:2.1,brennt:2}]]},
  {n:'Spritzer',st:[['Lange Kelle',130,{w:2}],['Breiter Schwall',310,{w:1.5,kegel:-.08}],['Fettfontäne',850,{w:2,kegel:-.14}],['Einmal rundum',2500,{w:1.5,kegel:-1.8}]]}]},
 nebel:{name:'Nebelkessel',kurz:'Nebel',ab:2,preis:110,was:'Dicke Luft. Alle im Nebel werden ganz gemütlich.',b:{wen:1,weit:9,lade:.4,dmg:.7,sek:.8},weg:[
  {n:'Kratzt im Hals',st:[['Nasses Holz',110,{d:2.6}],['Alte Socken',290,{d:2.2}],['Klengberts Mischung',820,{d:2.3}],['Frag nicht',2100,{d:2.2}]]},
  {n:'Dicke Luft',st:[['Größerer Kessel',100,{w:2}],['Blasebalg',250,{w:2}],['Hängt in den Klamotten',720,{sek:2.6}],['Man sieht nichts',1900,{w:5,sek:1.6}]]}]},
 blitz:{name:'Wackelkontakt',kurz:'Strom',ab:2,preis:210,was:'Autobatterie mit zwei Kabeln. Der Funke springt weiter. Im Wasser springt er viel weiter.',b:{wen:7,weit:15,lade:1.35,dmg:30,sprung:5,weite:5},weg:[
  {n:'Spannung',st:[['Volle Batterie',190,{d:1.7}],['Lkw-Batterie',420,{d:1.7}],['Trafohäuschen',1150,{d:2}],['Oberleitung',3100,{d:2.2,sprung:4}]]},
  {n:'Kabelsalat',st:[['Mehr Kabel',160,{sprung:3}],['Blankes Kupfer',340,{l:.72}],['Verteilerdose',950,{sprung:8,w:3}],['Kurzschluss',2700,{l:.5,frost:.35}]]}]},
 trupp:{name:'Opas Musketen',kurz:'Trupp',ab:3,preis:240,was:'5 Mann, 5 Musketen von der Französischen Revolution (die an Silvester). Schießen in Salven, auch nach oben.',b:{wen:3,weit:20,lade:2.9,r:1.3,dmg:17,schuss:5},weg:[
  {n:'Pulver',st:[['Mehr Pulver',220,{d:1.6}],['Doppelte Ladung',500,{d:1.6,r:1.2}],['Silvester-Salve',1450,{d:1.7,r:1.6,rakete:1}],['Große Finale-Batterie',3800,{d:2,r:1.2}]]},
  {n:'Drill',st:[['Exerzieren',190,{l:.8}],['Zielfernrohr',360,{w:5}],['Im Gleichschritt',1050,{l:.65}],['Zweite Reihe',3300,{schuss:5}]]}]},
 luft:{name:'Krähennest',kurz:'Rakete',ab:4,preis:190,was:'Silvesterraketen auf einem Mast. Holt alles vom Himmel, trifft aber nichts am Boden.',b:{wen:2,weit:27,lade:.62,r:2.6,dmg:34,schuss:1},weg:[
  {n:'Knall',st:[['Kanonenschlag',160,{d:1.7}],['Goldregen',380,{d:1.6,r:1.5}],['Verbundfeuerwerk',1000,{d:1.8,r:1.3}],['Mitternacht',2700,{d:2.6,r:1.4}]]},
  {n:'Zünder',st:[['Lange Lunte',130,{w:5}],['Zwei auf einmal',360,{schuss:1}],['Batterie',900,{l:.6}],['Himmel zu',2500,{schuss:3,w:8}]]}]},
 frost:{name:'Slush-Kanone',kurz:'Slush',ab:6,preis:200,was:'Himbeer-Slush. Friert ein und tut Glutdinos dreimal so weh. Mammuts ist das egal.',b:{wen:1,weit:13,lade:1.7,r:3.4,dmg:16,frost:1.1},weg:[
  {n:'Kälte',st:[['Mehr Eis',160,{frost:.5}],['Hirnfrost',370,{d:2,frost:.4}],['Minus zwanzig',980,{frost:1.2,d:1.8}],['Eiszeit',2700,{r:1.7,d:2.4,frost:.8}]]},
  {n:'Becher',st:[['XL-Becher',140,{r:1.3}],['Zwei Strohhalme',330,{l:.7}],['Gegen den Wind',860,{wen:3,w:5}],['Slush-Maschine',2400,{l:.5}]]}]},
 moerser:{name:'Kartoffelmörser',kurz:'Mörser',ab:8,preis:380,was:'Riesige Reichweite, riesiger Knall, lange Pause. Nicht für das, was direkt davor steht.',b:{wen:1,weit:42,nah:9,lade:5.2,r:5.2,dmg:170,schuss:1},weg:[
  {n:'Kaliber',st:[['Festkochend',290,{d:1.6}],['Mehligkochend',620,{r:1.35,d:1.3}],['Glühende Knolle',1500,{d:1.8,brand:1}],['Die Dicke Erna',4200,{d:2.4,r:1.35}]]},
  {n:'Ladung',st:[['Kurze Lunte',240,{l:.78}],['Kartoffelkiste',560,{l:.74}],['Doppelrohr',1500,{schuss:1}],['Ernteeinsatz',3900,{schuss:3}]]}]},
 magnet:{name:'Tonkopf',kurz:'Magnet',ab:10,preis:420,was:'Zieht alles den Weg zurück. Sogar die Großen, ein bisschen.',b:{wen:5,weit:10,lade:2.6,dmg:20,zug:9},weg:[
  {n:'Feld',st:[['Mehr Wicklungen',300,{zug:4}],['Eisenkern',640,{zug:5,d:2}],['Dauermagnet',1500,{l:.7}],['Alles auf Anfang',4000,{zug:14,d:2}]]},
  {n:'Reichweite',st:[['Breiter Spalt',240,{w:2.5}],['Zweiter Kopf',560,{l:.78}],['Übersprechen',1400,{w:4,lahm:1.5}],['Löschsicherung',3600,{w:5,d:3}]]}]},
 bude:{name:'Pommesbude',kurz:'Bude',ab:0,preis:320,dorf:1,was:'Verdient nach jeder Welle 80 Glut. Lohnt sich früh.',b:{wen:0,weit:3,geld:80},weg:[{n:'Umsatz',st:[['Mit Käse',360,{geld:95}],['Chickenburger',880,{geld:210}]]}]}};
// Die oberen beiden Stufen: teuer, und nur noch ein Schritt statt eines Sprungs. Sonst gewinnt ein einziger voller Turm allein.
for(const k in TURM)if(k!=='bude'&&k!=='lehm')for(const W of TURM[k].weg)for(const i of[2,3]){const u=W.st[i],x=u[2],f=i===3?.45:.55;u[1]=Math.round(u[1]*(i===3?1.7:1.35)/10)*10;if(x.d)x.d=1+(x.d-1)*f;if(x.l)x.l=1-(1-x.l)*(i===3?.55:.7);if(x.schuss>1)x.schuss=Math.ceil(x.schuss/2);if(x.sprung>4)x.sprung=4}
{let i=1;for(const k in TURM)TURM[k].taste='1234567890ßb'[i++-1]}
// Werkbank: Sterne aus der Kampagne kaufen dauerhafte Verbesserungen, je 3 Stufen
export const WERK={kasse:{name:'Sparschwein',was:'12 % mehr Start-Glut'},topf:{name:'Großer Topf',was:'100 Pommes mehr'}};
for(const k in TURM)if(k!=='bude')WERK[k]={name:TURM[k].name,was:'12 % mehr Schaden, 4 % billiger',turm:1};
export const werkPreis=n=>n+1;
// Super-Attacken kommen mit der Reise dazu (Kapitel, ab dem es sie gibt)
export const KRAFT_AB={zwei:2,drei:5};
export const AURA=11;
export const ZIEL=[['Erster',0],['Stärkster',1],['Letzter',2],['Nächster',3]];
const STUFE=[0];for(let i=1;i<10;i++)STUFE.push(Math.round(45*(1.75**i-1)/.75));
export const levelVon=xp=>{let l=0;while(l<9&&xp>=STUFE[l+1])l++;return l};
export const xpBis=l=>l>=9?null:[STUFE[l],STUFE[l+1]];
// Fertige Werte eines Turms aus Grundwerten, beiden Wegen, Level und Werkbank
export function werte(art,a,b,lv=0,mei=0){const T=TURM[art],s={...T.b};[a,b].forEach((n,w)=>{for(let i=0;i<n;i++){const u=T.weg[w].st[i][2];if(u.fest){const l=s.lade/T.b.lade;Object.assign(s,u.fest);s.lade*=l}if(u.d)s.dmg*=u.d;if(u.l)s.lade*=u.l;if(u.w)s.weit+=u.w;if(u.r)s.r*=u.r;if(u.breit)s.breit*=u.breit;if(u.schub)s.schub*=u.schub;for(const k of['schuss','brennt','kegel','geld','sek','sprung','frost','zug'])if(u[k])s[k]=(s[k]||0)+u[k];for(const k of['rakete','lahm','wen','brand'])if(u[k])s[k]=u[k]}});s.weit*=.8;if(s.dmg)s.dmg*=(1+.04*lv)*(1+.12*mei);s.weit+=lv>=3?1:0;s.weit+=lv>=6?1:0;return s}
export const HELD={
 roggo:{name:'Roggo',weit:15,takt:.7,tempo:9.2,was:'Türme in seiner Nähe schießen 25 % schneller.',f:[['Dicker Klumpen',18,'Ein riesiger Klumpen auf eine Stelle.'],['Klumpenhagel',26,'Eine Reihe Klumpen nach vorn.'],['Alles auf einmal',75,'36 Klumpen auf den ganzen Schwarm.']]},
 queue:{name:'Dr Queue',weit:14,takt:.85,tempo:8.6,was:'Türme in seiner Nähe machen 25 % mehr Schaden.',f:[['Französische Revolution',20,'26 Raketen auf eine Stelle.'],['Lauffeuer',28,'Raketen in alle Richtungen, wirft die Dinos zurück.'],['Silvester',80,'60 Raketen auf den ganzen Schwarm.']]},
 brutzel:{name:'Brutzel',weit:3.6,takt:.5,tempo:8.4,was:'Türme in seiner Nähe schießen 20 % weiter.',f:[['Drachenpfanne',18,'Ein Feuerring.'],['Extraportion',30,'40 Pommes zurück und volles Leben.'],['Fettbrand',80,'Alles in weitem Umkreis brennt.']]},
 klengbert:{name:'Klengbert',weit:5.5,takt:.6,tempo:8,was:'Dinos in seiner Nähe werden langsam.',f:[['Dicke Wolke',18,'7 Sekunden Nebel.'],['Weiß ich schon',30,'6 Sekunden schießen alle Türme doppelt so schnell.'],['Kenn ich alles',85,'Der ganze Schwarm wird langsam und verletzlich.']]}};
export const DT=1/30;
const GROSS={bude:2.5,trupp:2.3,moerser:2.3},gross=a=>GROSS[a]||1.95;
export const FAEHIG={regen:{name:'Pommes-Regen',taste:'Q',cd:38,glut:120,was:'Glühend heiße Pommes auf eine Stelle.',ziel:1},ritt:{name:'Dreihorn-Ritt',taste:'G',cd:70,glut:160,was:'Das Dreihorn rennt den halben Weg zurück. Nach gut 200 Kompys ist es müde.'},almdudler:{name:'Almdudler',taste:'E',cd:55,glut:140,was:'10 Sekunden schießen alle doppelt so schnell.'}};
// Super-Attacken kosten Glut, in späteren Kapiteln mehr
export const HKOST=[50,90,280];
export const leseWelle=t=>{const[l,d]=t.split('@');return{dauer:+d,z:l.trim().split(/\s+/).map(x=>[BUCH[x[0]],+x.slice(1)])}};
/* ---- Weg als Kurve ---- */
const kr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3);
// Weg und Haus gehören zum gerade geladenen Kapitel
export let WEG=null;export const HAUS={x:59,z:24,dreh:0};
const wegAus=PKT=>{const P=[],n=PKT.length;for(let i=0;i<n-1;i++){const g=k=>PKT[Math.max(0,Math.min(n-1,k))];for(let j=0;j<40;j++){const t=j/40;P.push([kr(g(i-1)[0],g(i)[0],g(i+1)[0],g(i+2)[0],t),kr(g(i-1)[1],g(i)[1],g(i+1)[1],g(i+2)[1],t)])}}P.push(PKT[n-1]);const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,L,lang:L.at(-1)}};
export const setzeWeg=k=>{const P=KAP[k].weg;WEG=wegAus(P);const a=P.at(-2),b=P.at(-1),l=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;HAUS.x=b[0]+dx*7;HAUS.z=b[1]+dz*7;HAUS.dx=dx;HAUS.dz=dz;HAUS.dreh=Math.atan2(-dx,-dz);
 // Spielfeld: so groß wie der Weg ohne Zulauf, dazu ein Rand für Türme
 const Q=[...P.slice(1),[HAUS.x,HAUS.z]],xs=Q.map(p=>p[0]),zs=Q.map(p=>p[1]),x0=Math.min(...xs)-3,x1=Math.max(...xs)+5,z0=Math.min(...zs)-7,z1=Math.max(...zs)+7;Object.assign(FELD,{x:(x0+x1)/2,z:(z0+z1)/2,hx:(x1-x0)/2,hz:(z1-z0)/2})};export const FELD={x:0,z:0,hx:36,hz:22};setzeWeg(0);
export const wegBei=s=>{const{P,L}=WEG;let i=1;while(i<L.length-1&&L[i]<s)i++;const k=Math.max(0,Math.min(1,(s-L[i-1])/(L[i]-L[i-1]))),a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return{x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}};
export const naheWeg=(x,z)=>{const{P,L}=WEG;let b=1e9,r;for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],ex=c[0]-a[0],ez=c[1]-a[1],q=ex*ex+ez*ez,t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/q)),dx=x-a[0]-ex*t,dz=z-a[1]-ez*t,d=dx*dx+dz*dz;if(d<b){b=d;const l=Math.sqrt(q);r={d:Math.sqrt(d),fx:ex/l,fz:ez/l,seite:(dx*-ez+dz*ex)>0?1:-1,rest:WEG.lang-L[i-1]-l*t}}}return r};
const MAX=20000,F=16;
export class Spiel{
 constructor(wasm,o={}){const e=this.w=wasm;e.__wasm_call_ctors?.();const A=n=>{const p=e.blood_alloc(n,16)>>>0;if(!p)throw new Error('Speicher');return p};this.pe=A(MAX*F*4);this.pf=A(GW*GH*16);this.pk=A(GW*GH*4);this.pn=A(MAX*4);this.pv=A(NA*8);this.pt=A(NA*16);this.pb=A(64*12);this.pa=A(MAX*4*8*NA);this.pz=A(NA*4);this.fx=o.fx||(()=>{});this.grenze=o.grenze||15000;this.werk={};this.kap=-1;this.karte(0);this.neu()}
 sicht(){const b=this.w.memory.buffer;if(this.buf===b)return;this.buf=b;this.E=new Float32Array(b,this.pe,MAX*F);this.F=new Float32Array(b,this.pf,GW*GH*4);this.V=new Float32Array(b,this.pv,NA*2);this.T=new Float32Array(b,this.pt,NA*4);this.B=new Float32Array(b,this.pb,192);this.A=new Float32Array(b,this.pa,MAX*8*NA);this.Z=new Uint32Array(b,this.pz,NA)}
 // Kapitel laden: Weg, Fluss und Eigenheiten der Gegner
 karte(k){k=Math.max(0,Math.min(KAP.length-1,k|0));this.kap=k;this.K=KAP[k];this.wellen=this.K.wellen.map(leseWelle);setzeWeg(k);this.sicht();for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const n=naheWeg(i-GW/2+.5,j-GH/2+.5);this.F.set([n.fx,n.fz,n.d*n.seite,n.rest],(j*GW+i)*4)}const w=this.K.welt;ART.forEach((a,i)=>this.T.set([a.t[0],a.t[1]*(w==='eis'&&!FLIEGT(i)?1.08:w==='klippe'&&FLIEGT(i)?1.12:1),a.t[2],a.t[3]],i*4))}
 get letzte(){return this.wellen.length}
 welleVon(w){const L=this.wellen;if(w<=L.length)return L[w-1];const k=1+(w-L.length)*.2,b=L.at(-1);return{dauer:64,z:b.z.map(([a,n])=>[a,Math.round(ART[a].boss?n+(w-L.length)*.5:n*k)])}}
 // So viel Glut gibt es höchstens für die Dinos einer Welle
 budget(w){return(270+85*Math.min(11,this.kap))*(1+.5*(w-1))}
 // Zähigkeit je Welle: die ersten beiden zum Reinkommen, ab der dritten wird es ernst
 zaeh(w=this.welle||1){const z=this.K.zaeh;return w<=z.length?z[Math.max(0,w-1)]:z.at(-1)*1.16**(w-z.length)}
 r(){let t=this.saat+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
 mei(k){return Math.max(0,Math.min(3,this.werk[k]|0))}
 neu(){this.saat=1;this.tick=0;this.wolken=[];this.fern=false;this.spieler=1;this.n=0;this.t=0;this.welle=0;this.laeuft=false;this.pommes=this.pommesMax=500+100*this.mei('topf');this.glut=Math.round(this.K.glut*(1+.12*this.mei('kasse')));this.tuerme=[];this.flug=[];this.klumpen=[];this.spaeter=[];this.male=[];this.kills=0;this.killArt=new Array(NA).fill(0);this.gefr=0;this.boss=null;this.phase=0;this.sturm=0;this.sturmCd=16;this.cd={regen:0,ritt:0,almdudler:0};this.dudler=0;this.schwach=0;this.ritt=null;this.offen=null;this.ende=null;this.id=1;this.helden={};this.frieden=false;this.V.fill(0)}
 speicher(){const v=this.laeuft;return{v:3,kap:this.kap,welle:v?this.welle-1:this.welle,glut:v?this.vorGlut:this.glut,pommes:v?this.vorPommes:this.pommes,gefr:v?this.vorGefr:this.gefr,kills:this.kills,tuerme:(v?this.vorTuerme:this.tuerme).map(t=>({art:t.art,x:t.x,z:t.z,a:t.a,b:t.b,xp:t.xp,ziel:t.ziel,kills:t.kills,wert:t.wert}))}}
 laden(s){this.neu();this.welle=s.welle;this.glut=s.glut;this.pommes=s.pommes;this.gefr=s.gefr||0;this.kills=s.kills||0;for(const t of s.tuerme)if(Object.hasOwn(TURM,t.art))this.tuerme.push(this.turm(t.art,t.x,t.z,t.wert,t))}
 turm(art,x,z,wert,o={}){const n=naheWeg(x,z),t={id:this.id++,art,x,z,a:o.a||0,b:o.b||0,xp:o.xp||0,ziel:o.ziel||0,kills:o.kills||0,wert:wert??TURM[art].preis,cd:(this.id*.37)%.5,yaw:Math.atan2(-n.fx,-n.fz),zeit:9,neu:0,taub:0};this.rechne(t);return t}
 rechne(t){t.lv=levelVon(t.xp);t.s=werte(t.art,t.a,t.b,t.lv,this.mei(t.art));t.st=t.art==='lehm'||TURM[t.art].dorf?t.a:Math.min(3,Math.max(t.a,t.b));const w=this.K.welt;if(w==='wasser'){if(t.art==='blitz'){t.s.dmg*=1.3;t.s.sprung+=3;t.s.weite+=2}if(t.art==='fritte'){t.s.dmg*=.7;t.s.brennt*=.4}}}
 // Erfahrung: was der Turm selbst erledigt hat. V zählt Besiegte je Art.
 lohn(t,f){if(!t)return f();const V=this.V,v=this.v0||(this.v0=new Float32Array(NA));for(let i=0;i<NA;i++)v[i]=V[i];const x=f();let k=0,p=0;for(let i=0;i<NA;i++){const d=V[i]-v[i];if(d>0){k+=d;p+=d*ART[i].xp}}if(k){t.kills+=k;t.xp+=p;if(t.lv<9&&levelVon(t.xp)>t.lv){this.rechne(t);this.fx('level',t)}}return x}
 geld(){let n=0;for(const t of this.tuerme)if(t.s.geld)n+=t.s.geld;return n}
 darf(art){return TURM[art].ab<=(this.K.frei?11:this.kap)}
 // Jeder weitere Turm derselben Art kostet ein Viertel mehr, ab dem neunten Turm werden alle teurer: Ausbauen lohnt sich, Zustellen nicht
 zahl(art){let n=0;for(const t of this.tuerme)if(t.art===art)n++;return n}
 preis(art){return Math.round(TURM[art].preis*(1-.04*this.mei(art))*(1+(art==='bude'?.6:.25)*this.zahl(art))*(1+.05*Math.max(0,this.tuerme.length-8))/5)*5}
 // Nächste Stufe auf Weg w: {n, preis, zu} oder null, wenn der Weg fertig ist
 naechste(t,w){const W=TURM[t.art].weg[w];if(!W)return null;const i=w?t.b:t.a,u=W.st[i];if(!u)return null;const an=w?t.a:t.b;let zu='';if(i>=2&&an>2)zu='Anderer Weg gewählt';else if(W.ab?.[i]>this.kap)zu='ab Kapitel '+(W.ab[i]+1);return{n:u[0],preis:Math.round(u[1]*(1-.04*this.mei(t.art))/5)*5,zu}}
 lehmPlus(t){let p=1;for(const q of this.tuerme)if(q.art==='lehm'&&Math.hypot(q.x-t.x,q.z-t.z)<q.s.weit)p=Math.max(p,q.s.plus);return p}
 platz(x,z,art='zwille'){const g=gross(art);if(Math.abs(x-FELD.x)>FELD.hx||Math.abs(z-FELD.z)>FELD.hz)return false;const n=naheWeg(x,z);if(n.d<BREITE+.2+g||this.K.welt==='klippe'&&n.d>13)return false;if(Math.hypot(x-HAUS.x,z-HAUS.z)<8.5)return false;return!this.tuerme.some(t=>Math.hypot(t.x-x,t.z-z)<g+gross(t.art))}
 baue(art,x,z){if(!Object.hasOwn(TURM,art)||!this.darf(art)||!Number.isFinite(x+z)||this.tuerme.length>=110)return null;x=Math.round(x*10)/10;z=Math.round(z*10)/10;const p=this.preis(art);if(this.glut<p||!this.platz(x,z,art))return null;this.glut-=p;const t=this.turm(art,x,z,p);this.tuerme.push(t);this.fx('gebaut',t);return t}
 aufwerten(t,w=0){const u=this.naechste(t,w);if(!u||u.zu||this.glut<u.preis)return false;this.glut-=u.preis;t.wert+=u.preis;if(w)t.b++;else t.a++;this.rechne(t);this.fx('besser',t);return true}
 verkaufe(t){this.glut+=Math.round(t.wert*.7);this.tuerme.splice(this.tuerme.indexOf(t),1);this.fx('weg',t)}
 tu(n,a){switch(n){case'baue':return this.baue(a[0],a[1],a[2]);case'auf':{const t=this.tuerme.find(t=>t.id===a[0]),w=a[1]?1:0;return t&&(a[2]===undefined||(w?t.b:t.a)===a[2])&&this.aufwerten(t,w)}case'ziel':{const t=this.tuerme.find(t=>t.id===a[0]);if(t)t.ziel=(a[1]|0)&3;return!!t}case'weg':{const t=this.tuerme.find(t=>t.id===a[0]);return t&&this.verkaufe(t)}case'start':return this.start(a[0]);case'kraft':return this.faehig(a[0],a[1],a[2]);case'steh':return this.steh(...a);case'spezial':return this.spezial(...a);case'konter':return this.konter(...a)}}
 K_(x,z,r,dmg,w,wen=1){return this.w.td_knall(this.pe,MAX*F,this.n,x,z,r,dmg*(this.schwach>0?1.35:1),w,wen,this.pt,NA*4,this.pv,NA*2)}
 N_(x,z,r,sek,dmg,frost=0,wen=1){return this.w.td_nebel(this.pe,MAX*F,this.n,x,z,r,sek,dmg,frost,wen,this.pt,NA*4,this.pv,NA*2)}
 W_(x,z,dx,dz,l,b,dmg,schub,wen=7){return this.w.td_welle(this.pe,MAX*F,this.n,x,z,dx,dz,l,b,dmg,schub,wen,this.pf,GW*GH*4,this.pt,NA*4,this.pv,NA*2)}
 F_(x,z,dx,dz,l,k,dmg,br,wen=1){return this.w.td_flamme(this.pe,MAX*F,this.n,x,z,dx,dz,l,k,dmg,br,wen,this.pt,NA*4,this.pv,NA*2)}
 Z_(x,z,r,art=0,wen=1){return this.w.td_ziel(this.pe,MAX*F,this.n,x,z,r,art,wen)>>>0}
 beisst(x,z){return this.w.td_beisst(this.pe,MAX*F,this.n,this.pt,NA*4,x,z)}
 kraftVon(pw){return this.zaeh()**.8*1.25}
 // Figuren greifen nicht selbst an. Sie stehen irgendwo, und die Türme drumherum haben etwas davon.
 steh(h,x,z){if(Object.hasOwn(HELD,h)&&Math.abs(x)<90&&Math.abs(z)<60)this.helden[h]={x,z}}
 // Im richtigen Moment weggerollt: Der Boss stolpert, und alle Türme treffen 4 Sekunden härter
 konter(h,x,z,pw){const b=this.boss;if(!b||!(Math.hypot(b.x-x,b.z-z)<26))return;this.N_(b.x,b.z,2,3.5,0,3.5,7);this.schwach=Math.max(this.schwach,4);b.cd=Math.max(b.cd,7);this.fx('konter',b.x,b.z,x,z)}
 spezial(h,x,z,tx,tz,pw,nr=1){if(!Object.hasOwn(HELD,h)||!(Math.hypot(tx-x,tz-z)<60))return;nr=Math.max(1,Math.min(3,nr|0));const k=this.kraftVon(pw),D=Math.hypot(tx-x,tz-z)||1,dx=(tx-x)/D,dz=(tz-z)/D,t={x,z,yaw:Math.atan2(dx,dz),st:0,held:h},R=(q,X,Z,r,d)=>this.spaeter.push({t:q,x:X,z:Z,r,dmg:d*k,w:10,wen:3,art:'rakete'});
  const g=this.kost(nr-1);if(this.glut<g)return false;this.glut-=g;
  if(nr===1){if(h==='roggo')this.flug.push({x0:x,z0:z,x1:tx,z1:tz,t:0,T:.45+D*.024,r:4.6,dmg:420*k,st:7,lp:1,h:5+D*.12,boden:1,wen:3});else if(h==='queue')for(let i=0;i<26;i++){const a=this.r()*7,r=Math.sqrt(this.r())*7;R(.2+i*.07,tx+Math.cos(a)*r,tz+Math.sin(a)*r,2.8,62)}else if(h==='brutzel'){this.F_(x,z,0,1,9,-1.1,45*k,4,3);this.fx('feuerring',t,9)}else this.wolken.push({x,z,t:7,cd:0})}
  else if(nr===2){if(h==='roggo')for(let i=0;i<9;i++)this.flug.push({x0:x,z0:z,x1:x+dx*(2.5+i*2),z1:z+dz*(2.5+i*2),t:-i*.06,T:.4+i*.03,r:2.7,dmg:85*k,st:2,lp:1,h:3,boden:1,wen:3});else if(h==='queue'){for(let q=0;q<2;q++)for(let i=0;i<12;i++){const a=i*.5236+q*.26,r=4.5+q*4.5;this.flug.push({x0:x,z0:z,x1:x+Math.sin(a)*r,z1:z+Math.cos(a)*r,y1:.4,t:-q*.18,T:.3+q*.1,r:3,dmg:45*k,st:5,lp:1,h:.4,boden:1,wen:3})}for(let i=0;i<8;i++){const a=i*.7854;this.W_(x,z,Math.sin(a),Math.cos(a),11,5,6*k,26)}}else if(h==='brutzel'){this.pommes=Math.min(this.pommesMax,this.pommes+40);this.fx('portion',t)}else{this.dudler=Math.max(this.dudler,6);this.fx('weiss',t)}}
  else{if(h==='roggo')for(let i=0;i<36;i++){let X=tx,Z=tz;if(this.n){const o=(this.r()*this.n|0)*F;if(this.E[o+11]<=0){X=this.E[o];Z=this.E[o+1]}}this.flug.push({x0:x,z0:z,x1:X,z1:Z,t:-i*.05,T:.5+Math.hypot(X-x,Z-z)*.018,r:3.3,dmg:120*k,st:2,lp:1,h:6,boden:1,wen:3})}else if(h==='queue'){for(let i=0;i<60;i++){let X=tx,Z=tz;if(this.n){const o=(this.r()*this.n|0)*F;if(this.E[o+11]<=0){X=this.E[o];Z=this.E[o+1]}}R(.2+i*.055,X,Z,3,85)}}else if(h==='brutzel'){this.F_(x,z,0,1,22,-1.1,90*k,8,3);this.fx('feuerring',t,22)}else{this.N_(x,z,200,7,30*k,0,7);this.schwach=9;this.fx('kenn',t)}}this.fx('held',t)}
 start(saat){if(this.laeuft||this.ende)return;this.saat=(saat??Math.random()*1e9)|0;this.n=0;this.flug=[];this.klumpen=[];this.spaeter=[];this.wolken=[];this.male=[];this.boss=null;this.phase=0;this.helden={};this.beute=0;{const w=this.welleVon(this.welle+1);let g=0;for(const[a,n]of w.z)g+=n*ART[a].glut;this.lohnF=Math.min(1,this.budget(this.welle+1)/Math.max(1,g))}this.tuerme.forEach((t,i)=>{t.cd=(i*.37)%.5;t.zeit=9;t.taub=0});this.vorGlut=this.glut;this.vorPommes=this.pommes;this.vorGefr=this.gefr;this.vorTuerme=this.tuerme.map(t=>({...t}));this.sturm=0;this.sturmCd=14;this.welle++;this.laeuft=true;const w=this.welleVon(this.welle);this.offen={z:w.z.map(([a,n])=>[a,n|0,0]),dauer:w.dauer,t:0};this.fx('welle',this.welle,w)}
 brut(a,x,z){if(this.n>=this.grenze&&!ART[a].boss||this.n>=MAX-50)return false;const o=this.n*F,s=1+this.r()*13,p=wegBei(s),q=(this.r()*2-1)*(BREITE-1)*(ART[a].boss?.2:1);this.E.fill(0,o,o+F);this.E[o]=x??p.x-p.dz*q;this.E[o+1]=z??p.z+p.dx*q;this.E[o+2]=FLIEGT(a)?5:0;this.E[o+3]=p.dx*2;this.E[o+4]=p.dz*2;const hp=ART[a].hp*this.zaeh()*(1+.3*(this.spieler-1))*(this.hpf||1);this.E[o+5]=this.E[o+6]=hp;this.E[o+7]=a;this.E[o+8]=this.r();this.E[o+12]=Math.atan2(p.dx,p.dz);this.E[o+13]=ART[a].boss===2?.5:this.r();this.n++;return true}
 kost(f){const g=typeof f==='number'?HKOST[f]:FAEHIG[f].glut;return Math.round(g*(1+.14*Math.min(11,this.kap))/5)*5}
 kann(f){return Object.hasOwn(FAEHIG,f)&&this.cd[f]<=0&&this.laeuft&&this.glut>=this.kost(f)}
 faehig(f,x,z){if(!this.kann(f)||f==='regen'&&!(Math.abs(x)<80&&Math.abs(z)<60))return false;this.cd[f]=FAEHIG[f].cd;this.glut-=this.kost(f);const k=this.zaeh();if(f==='regen'){for(let i=0;i<44;i++){const a=this.r()*7,r=Math.sqrt(this.r())*9;this.spaeter.push({t:.5+i*.07,x:x+Math.cos(a)*r,z:z+Math.sin(a)*r,r:3.2,dmg:85*k,w:9,wen:3,art:'rakete'})}}else if(f==='ritt')this.ritt={s:WEG.lang-2,bis:WEG.lang*.5,kraft:220,dmg:75*k};else this.dudler=10;this.fx(f,x,z);return true}
 knall(x,z,r,dmg,w,art,von,wen=1){this.lohn(von,()=>this.K_(x,z,r,dmg,w,wen));this.fx('knall',x,z,r,art)}
 // Bosse: Leben verfolgen, Schläge ankündigen, im Finale Phasen auslösen
 bossTick(dt){let i=-1;for(let k=0;k<this.n;k++){const o=k*F,a=this.E[o+7];if(this.E[o+11]<=0&&BOSS[a]&&(i<0||ART[a].hp>ART[this.E[i*F+7]].hp))i=k}if(i<0){this.boss=null;return}const o=i*F,a=this.E[o+7],D=BOSS[a];let b=this.boss;if(!b||b.art!==a){b=this.boss={art:a,cd:5};this.fx('boss',a)}b.x=this.E[o];b.z=this.E[o+1];b.hp=this.E[o+6];b.max=Math.max(b.max||0,this.E[o+6],this.E[o+5]);b.cd-=dt*(this.phase>2?.6:1);
  if(b.cd<=0){b.cd=D.cd;const v=ART[a].t[1]*1.2,yaw=this.E[o+12],L=[];if(D.wo==='b')L.push([b.x+Math.sin(yaw)*v,b.z+Math.cos(yaw)*v]);else{const T_=this.tuerme.filter(t=>!t.taub);for(let k=0;k<D.n&&T_.length;k++){const t=T_.splice(this.r()*T_.length|0,1)[0];L.push([t.x,t.z])}if(!L.length||a===15)L.push([b.x,b.z])}for(const[x,z]of L)this.male.push({x,z,r:D.r,t:0,T:1.35,taub:D.taub,art:D.t});this.fx('ausholen',a,b.x,b.z);if(a===15)for(let k=0;k<12;k++)this.brut(14,b.x+(this.r()-.5)*5,b.z+(this.r()-.5)*5)}
  if(a===15){const k=b.hp/b.max,p=k<.25?3:k<.5?2:k<.75?1:0;if(p>this.phase){this.phase=p;this.fx('phase',p);for(const t of this.tuerme)t.taub=Math.max(t.taub,p===3?0:3);if(p===3){for(const t of this.tuerme)t.taub=0;this.dudler=600;for(const c in this.cd)this.cd[c]=0;this.ritt={s:WEG.lang-2,dmg:500*this.zaeh()}}}}}
 // Epilog: alle rennen, keiner beißt, keiner schießt
 friede(dt){this.flug=[];this.spaeter=[];this.male=[];this.sicht();this.t+=dt;this.tick++;for(let i=0;i<4;i++){const q=this.r();if(this.n<2600)this.brut(q<.62?0:q<.86?1:q<.93?2:q<.96?11:q<.985?4:q<.995?9:3)}this.n=this.w.td_schritt(this.pe,MAX*F,this.n,this.pf,GW*GH*4,this.pk,GW*GH,this.pn,MAX,this.pt,NA*4,this.pv,NA*2,dt,BREITE,HAUS.x,HAUS.z)>>>0;this.V.fill(0)}
 schritt(dt){if(this.frieden)return this.friede(dt);this.sicht();this.t+=dt;this.tick++;const e=this.w,L=MAX*F,E=this.E,welt=this.K.welt;
  for(const k in this.cd)this.cd[k]=Math.max(0,this.cd[k]-dt);this.dudler=Math.max(0,this.dudler-dt);this.schwach=Math.max(0,this.schwach-dt);
  const O=this.offen;if(O){O.t+=dt;const p=Math.min(1,O.t/O.dauer);let rest=0;for(const q of O.z){const a=q[0],A=ART[a],ab=A.boss?.45:A.hp>500?.2:0,soll=A.boss?(p>ab?Math.ceil(q[1]*Math.min(1,(p-ab)/.35+.01)):0):Math.floor(q[1]*Math.max(0,(p-ab)/(1-ab)));let m=0;while(q[2]<soll&&m++<90&&this.brut(a))q[2]++;rest+=q[1]-q[2]}O.rest=rest;if(rest<=0)this.offen=null}
  if(this.laeuft){this.bossTick(dt);
   if(welt==='eis'){this.sturmCd-=dt;if(this.sturmCd<=0){this.sturmCd=34;this.sturm=8;this.fx('sturm')}this.sturm=Math.max(0,this.sturm-dt)}
   if(welt==='lava'){this.sturmCd-=dt;if(this.sturmCd<=0&&this.tuerme.length){this.sturmCd=13;const t=this.tuerme[this.r()*this.tuerme.length|0];this.male.push({x:t.x,z:t.z,r:4,t:0,T:1.6,taub:3,art:'lava'})}}}
  for(let i=this.male.length-1;i>=0;i--){const m=this.male[i];m.t+=dt;if(m.t>=m.T){this.male.splice(i,1);for(const t of this.tuerme)if(Math.hypot(t.x-m.x,t.z-m.z)<m.r+1)t.taub=Math.max(t.taub,m.taub);this.fx('einschlag',m)}}
  const A=this.helden;if(A.klengbert&&this.laeuft&&this.tick%12===0)this.N_(A.klengbert.x,A.klengbert.z,8,.7,0,0,3);const nah=(t,h)=>A[h]&&Math.hypot(A[h].x-t.x,A[h].z-t.z)<AURA;
  for(const t of this.tuerme){t.neu+=dt;t.zeit+=dt;if(t.taub>0){t.taub=Math.max(0,t.taub-dt);t.an=false;continue}t.cd-=dt*(this.dudler>0?2:1)*(nah(t,'roggo')?1.25:1)*(this.sturm>0&&t.art!=='fritte'&&!this.tuerme.some(q=>q.art==='fritte'&&Math.hypot(q.x-t.x,q.z-t.z)<10)?.55:1);if(t.cd>0||!this.n)continue;const k=t.art,qd=nah(t,'queue'),bw=nah(t,'brutzel'),s=qd||bw?{...t.s,dmg:t.s.dmg*(qd?1.25:1),weit:t.s.weit*(bw?1.2:1)}:t.s;
   if(k==='bude'){t.cd=9;continue}
   if(k==='nebel'){t.cd=s.lade;if(this.lohn(t,()=>this.N_(t.x,t.z,s.weit,s.sek,s.dmg,0,s.wen))){t.zeit=0;this.fx('nebel',t,s)}continue}
   if(k==='magnet'){if(this.Z_(t.x,t.z,s.weit,0,s.wen)===0xffffffff){t.cd=.2;continue}t.cd=s.lade;t.zeit=0;this.lohn(t,()=>e.td_zug(this.pe,L,this.n,t.x,t.z,s.weit,s.zug,s.dmg,this.pf,GW*GH*4,this.pt,NA*4,this.pv,NA*2));if(s.lahm)this.N_(t.x,t.z,s.weit,s.lahm,0,0,1);this.fx('zug',t,s);continue}
   if(k==='lehm'){const w=t.weg??=naheWeg(t.x,t.z),p=wegBei(WEG.lang-w.rest),i=this.Z_(p.x,p.z,s.weit+(t.a>1?22:6),0,s.wen);if(i===0xffffffff||w.d>12){t.cd=.3;continue}t.cd=s.lade;t.zeit=0;const S0=WEG.lang-w.rest;this.klumpen.push({s:S0,s0:S0,x0:t.x,z0:t.z,ein:0,von:t,st:t.a,r:s.r,dmg:s.dmg,ende:Math.max(4,S0-s.lauf),halt:s.halt,v:s.v,q:(this.r()*2-1)*(BREITE-s.r)*.8,dreh:0});this.fx('rollt',t,s);continue}
   let i=this.Z_(t.x,t.z,s.weit,t.ziel,s.wen);if(s.nah&&i!==0xffffffff&&Math.hypot(E[i*F]-t.x,E[i*F+1]-t.z)<s.nah){i=0xffffffff;for(let q=0;q<14;q++){const j=this.r()*this.n|0,o=j*F,d=Math.hypot(E[o]-t.x,E[o+1]-t.z);if(E[o+11]<=0&&d>s.nah&&d<s.weit&&!FLIEGT(E[o+7])){i=j;break}}}if(i===0xffffffff){t.cd=.12;t.an=false;continue}
   const o=i*F,vx=E[o+3],vz=E[o+4],x=E[o],z=E[o+1],D=Math.hypot(x-t.x,z-t.z)||1,dx=(x-t.x)/D,dz=(z-t.z)/D;t.cd=s.lade;t.zeit=0;t.yaw=Math.atan2(dx,dz);
   if(k==='trupp'){for(let k=0;k<s.schuss;k++){let X=x,Z=z;for(let q=0;q<10;q++){const o=(this.r()*this.n|0)*F;if(E[o+11]<=0&&E[o+2]>-.5&&Math.hypot(E[o]-t.x,E[o+1]-t.z)<s.weit){X=E[o];Z=E[o+1];break}}this.spaeter.push({t:.08+(k%5)*.07+(k>4?.5:0),x:X,z:Z,r:s.r,dmg:s.dmg,w:5,wen:3,art:s.rakete?'rakete':'kugel',von:t,k:k%5})}this.fx('salve',t,s)}
   else if(k==='zwille'){for(let k=0;k<s.schuss;k++){const T=.35+D*.026,q=k?2.6:0,lp=k?0:this.lehmPlus(t);t.lp=lp||t.lp;this.flug.push({von:t,x0:t.x,z0:t.z,x1:x+vx*T*.8+(this.r()-.5)*q*2,z1:z+vz*T*.8+(this.r()-.5)*q*2,y1:E[o+2],t:-k*.13,T,r:s.r*(t.lp>1?1.12:1),dmg:s.dmg*t.lp,st:s.rakete?3:Math.min(2,t.st),lp:t.lp,h:2.5+D*.16,wen:s.wen})}this.fx('zwille',t,s)}
   else if(k==='moerser'){for(let k=0;k<s.schuss;k++){const T=1+D*.02,q=k?6:1.5;this.flug.push({von:t,x0:t.x,z0:t.z,x1:x+vx*T*.9+(this.r()-.5)*q,z1:z+vz*T*.9+(this.r()-.5)*q,t:-k*.22,T,r:s.r,dmg:s.dmg,st:4,lp:1,h:9+D*.22,wen:1,brand:s.brand})}this.fx('moerser',t,s)}
   else if(k==='luft'){for(let k=0;k<s.schuss;k++){let X=x,Z=z,Y=E[o+2],ax=vx,az=vz;if(k)for(let q=0;q<16;q++){const o=(this.r()*this.n|0)*F;if(E[o+11]<=0&&FLIEGT(E[o+7])&&Math.hypot(E[o]-t.x,E[o+1]-t.z)<s.weit){X=E[o];Z=E[o+1];Y=E[o+2];ax=E[o+3];az=E[o+4];break}}const T=.22+Math.hypot(X-t.x,Z-t.z)*.019;this.flug.push({von:t,x0:t.x,z0:t.z,x1:X+ax*T,z1:Z+az*T,y1:Y,t:-k*.07,T,r:s.r,dmg:s.dmg,st:5,lp:1,h:.6,wen:2})}this.fx('luft',t,s)}
   else if(k==='frost'){const T=.3+D*.025;this.flug.push({von:t,x0:t.x,z0:t.z,x1:x+vx*T*.8,z1:z+vz*T*.8,y1:E[o+2],t:0,T,r:s.r,dmg:s.dmg,st:6,lp:1,h:2+D*.14,wen:s.wen,frost:s.frost});this.fx('zwille',t,s)}
   else if(k==='blitz'){const n=this.lohn(t,()=>e.td_blitz(this.pe,L,this.n,i,Math.min(40,s.sprung),s.weite,s.dmg*(this.schwach>0?1.35:1),this.pt,NA*4,this.pv,NA*2,this.pb,192)>>>0);if(s.frost)this.N_(x,z,4,0,0,s.frost,1);this.fx('blitz',t,this.B,n)}
   else if(k==='rampe'){this.lohn(t,()=>this.W_(t.x,t.z,dx,dz,s.weit+2,s.breit,s.dmg,s.schub,s.wen));if(s.lahm)this.N_(x,z,6,s.lahm,0);this.fx('rampe',t,s)}
   else{this.lohn(t,()=>this.F_(t.x,t.z,dx,dz,s.weit,s.kegel,s.dmg,s.brennt,s.wen));t.an=true;this.fx('flamme',t,s)}}
  for(let i=this.flug.length-1;i>=0;i--){const f=this.flug[i];f.t+=dt;if(f.t>=f.T){this.flug.splice(i,1);if(f.frost){this.lohn(f.von,()=>this.N_(f.x1,f.z1,f.r,.6,f.dmg,f.frost,f.wen));this.fx('slush',f)}else if(f.st===5){this.lohn(f.von,()=>this.K_(f.x1,f.z1,f.r,f.dmg,4,f.wen||2));this.fx('luftknall',f)}else{this.knall(f.x1,f.z1,f.r,f.dmg,f.st===4?11:5+f.st*1.6,f.st>2?'rakete':'lehm'+f.st,f.von,f.wen||1);if(f.brand)this.F_(f.x1,f.z1,0,1,f.r,-1.1,4,3)}}}
  for(let i=this.spaeter.length-1;i>=0;i--){const f=this.spaeter[i];f.t-=dt;if(f.t<=0){this.spaeter.splice(i,1);if(f.von)this.fx('schuss',f);this.knall(f.x,f.z,f.r,f.dmg,f.w,f.art,f.von,f.wen)}}
  for(let i=this.klumpen.length-1;i>=0;i--){const k=this.klumpen[i];k.ein=Math.min(1,k.ein+dt*2.2);if(k.ein>=1)k.s-=k.v*dt;const p=wegBei(k.s),tx=p.x-p.dz*k.q,tz=p.z+p.dx*k.q,f=k.ein;k.x=k.x0+(tx-k.x0)*f;k.z=k.z0+(tz-k.z0)*f;k.dx=-p.dx;k.dz=-p.dz;k.dreh+=k.v*dt/k.r;if(f>=1){const V=this.V;let a=0;for(let q=0;q<NA;q++)a-=V[q]*Math.sqrt(ART[q].xp);this.lohn(k.von,()=>this.K_(k.x,k.z,k.r+.25,k.dmg*dt*7,5+k.r,5));for(let q=0;q<NA;q++)a+=V[q]*Math.sqrt(ART[q].xp);k.halt-=a}if(k.s<=k.ende||k.halt<=0){this.klumpen.splice(i,1);this.knall(k.x,k.z,k.r*1.3,k.dmg*.35,5,'lehm',k.von)}}
  for(let i=this.wolken.length-1;i>=0;i--){const c=this.wolken[i];c.t-=dt;c.cd-=dt;if(c.cd<=0){c.cd=.4;this.N_(c.x,c.z,12,.9,9*this.zaeh(),0,3);this.fx('nebel',{x:c.x,z:c.z},{weit:12})}if(c.t<=0)this.wolken.splice(i,1)}
  if(this.ritt){const r=this.ritt;r.s-=24*dt;const p=wegBei(r.s);r.x=p.x;r.z=p.z;r.dx=-p.dx;r.dz=-p.dz;if(r.kraft){ // Rennt die halbe Strecke und wird bei jedem Dino müder, Große kosten mehr
    const V=this.V,v=Array.from(V);this.K_(p.x,p.z,3.4,r.dmg*dt*6,7,5);for(let a=0;a<NA;a++)r.kraft-=(V[a]-v[a])*Math.min(40,ART[a].hp/12);if(r.kraft<=0)r.s=0}else this.K_(p.x,p.z,5.2,r.dmg*dt*6,9,5);if(r.s<(r.bis||4)){this.ritt=null;this.fx('rittEnde')}}
  this.n=e.td_schritt(this.pe,L,this.n,this.pf,GW*GH*4,this.pk,GW*GH,this.pn,MAX,this.pt,NA*4,this.pv,NA*2,dt,BREITE,HAUS.x,HAUS.z)>>>0;
  const V=this.V;let g=0;for(let a=0;a<NA;a++){if(V[a]){g+=V[a]*ART[a].glut;this.kills+=V[a];this.killArt[a]+=V[a];if(ART[a].hp>500)this.fx('gross',a,V[a])}if(V[NA+a]){const f=V[NA+a]*ART[a].frisst;if(!this.ende)this.pommes-=f;this.gefr+=f;this.fx('frisst',a,V[NA+a],f)}}V.fill(0);g*=this.lohnF??1;this.glut+=g;this.beute=(this.beute||0)+g;
  if(this.fern)return;
  if(this.pommes<=0&&!this.ende){this.pommes=0;this.ende='verloren';this.laeuft=false;this.fx('ende','verloren')}
  if(this.laeuft&&!this.offen&&!this.lebt()){this.laeuft=false;this.boss=null;this.sturm=0;this.male=[];const b=80+this.welle*24+this.kap*12,bu=this.geld();this.glut+=b+bu;this.fx('geschafft',this.welle,b,{buden:bu,beute:Math.round(this.beute||0)});if(this.welle===this.letzte)this.fx('ende','gewonnen')}}
 // Drei Sterne, wenn fast nichts gefressen wurde
 sterne(){const f=this.gefr/this.pommesMax;return f<=.1?3:f<=.5?2:1}
 schnapp(){const K=Object.keys(TURM);return[this.welle,Math.round(this.glut),Math.round(this.pommes),this.kap,this.kills,this.laeuft?1:0,this.saat,this.tick,this.id,this.grenze+this.spieler/10,this.tuerme.map(t=>K.indexOf(t.art)+','+t.id+','+t.x.toFixed(1)+','+t.z.toFixed(1)+','+(t.a*10+t.b)+','+Math.round(t.wert)+','+Math.round(t.xp)+','+t.ziel).join(';'),Object.keys(WERK).map(k=>this.mei(k)).join(''),Math.round(this.gefr)]}
 ausSchnapp(a){const K=Object.keys(TURM);a=a.map((x,i)=>i===10?String(x).slice(0,3500):i===11?String(x).slice(0,40):Number.isFinite(x)?x:0);if(a[3]!==this.kap)this.karte(a[3]);this.werk={};Object.keys(WERK).forEach((k,i)=>this.werk[k]=+String(a[11])[i]||0);this.neu();[this.welle,this.glut,this.pommes]=a;this.kills=a[4];this.gefr=a[12]||0;this.welle=Math.max(0,Math.min(999,this.welle|0));this.saat=a[6]|0;this.tick=a[7];this.grenze=Math.max(500,Math.min(15000,Math.floor(a[9])));this.spieler=Math.max(1,Math.round((a[9]%1)*10));for(const q of a[10].split(';')){if(!q)continue;const[k,id,x,z,ab,w,xp,ziel]=q.split(',').map(Number);if(!K[k]||!Number.isFinite(x+z+id+ab+xp))continue;const W=TURM[K[k]].weg,t=this.turm(K[k],x,z,w,{a:Math.max(0,Math.min(ab/10|0,W[0].st.length)),b:Math.max(0,Math.min(ab%10|0,W[1]?.st.length||0)),xp:Math.max(0,xp),ziel:(ziel|0)&3});t.id=id;this.tuerme.push(t)}this.id=a[8];this.fern=true;if(a[5]){this.welle--;this.start(a[6]);this.tick=a[7]}}
 lebt(){for(let i=0;i<this.n;i++)if(this.E[i*F+11]<=0)return true;return false}
 packen(vor=0){this.sicht();this.w.td_packen(this.pe,MAX*F,this.n,this.pa,MAX*8*NA,MAX,this.pz,NA,this.pt,NA*4,vor)}
}
export const PLATZ=MAX;
