// Klengberts Tipps: Er sieht sich die Lage wirklich an. Der wichtigste zutreffende zuerst.
export function tipp(S,{TURM,ART,held,online}){const w=S.welleVon(S.welle+1),h={};for(const[a,n]of w.z)h[ART[a].k]=n;const n=a=>S.tuerme.filter(t=>t.art===a).length,L=[],T=(p,k,t)=>L.push([p,k,t]),da=a=>S.darf(a),luft=S.tuerme.filter(t=>t.s.wen&2).length,welt=S.K.welt;
 if(held&&held.an===2)T(99,'liegt','Liegen bleiben. Ist nicht schlimm. Gleich stehst du wieder am Stübchen.');
 if(held&&held.hp<35&&held.an!==2)T(97,'leben','Lauf ein Stück weg. Wenn dich keiner beißt, heilt das von allein.');
 {const z={};for(const x of S.tuerme)z[x.art]=(z[x.art]||0)+1;if(Object.values(z).some(x=>x>=4))T(56,'gleiche','Jeder weitere Turm derselben Art kostet mehr. Bau lieber einen groß aus, oder misch die Sorten.')}
 if(!S.laeuft){
  if(!S.tuerme.some(t=>!TURM[t.art].dorf))T(95,'leer','Stell erst einen Zwillenturm oder einen Lehm-Turm an eine Kurve. Rechts anklicken, dann neben den Weg. Danach die Welle starten. Andersrum hab ich probiert.');
  if((h.f||h.v||h.S)&&luft<2)T(94,'luft',da('luft')?'Gleich kommt was von oben. Krähennest bauen, zwischen Himmel und Stübchen. Oder eine Raketenrampe, die trifft auch oben.':'Gleich fliegt was. Die Raketenrampe trifft nach oben, und der Zwillenturm mit „Blick nach oben“ auch.');
  if(h.x||h.T||h.A||h.G||h.R||h.S)T(90,'boss','Heute kommt ein Großer. Heb dir Glut für eine Super-Attacke auf. Und wenn der rote Kreis kommt: im letzten Moment rollen.');
  if(h.s&&!n('rampe')&&!n('blitz'))T(91,'tauch','Schnapper tauchen. Zwille und Fett kommen da nicht hin. Raketenrampe oder Strom schon.');
  if(h.m&&n('zwille')+n('moerser')+n('lehm')<3)T(82,'mammut','Mammuts sind dick. Viele kleine Treffer merken die gar nicht. Lieber wenige, die richtig rummsen: Lehm auf Wucht, Lehm-Turm, Mörser.');
  if((h.g||h.G)&&!n('frost'))T(88,'glut','Glutbuckel lachen über Fett. Slush tut denen dreimal so weh.');
  if(h.e>200&&!n('magnet')&&da('magnet'))T(80,'echo','Echos stehen einmal wieder auf. Bau so, dass sie danach nochmal an allen vorbeimüssen. Der Tonkopf hilft.');
  if(h.d&&!n('lehm'))T(78,'drei','Es kommen Dreihörner. Dickes Fell. Bau einen Lehm-Turm, sonst laufen die durch.');
  if(welt==='eis'&&n('fritte')<1)T(70,'warm','Gleich zieht Sturm auf, dann schießen die Türme langsamer. Eine Fritteuse in der Mitte hält die Nachbarn warm.');
  if(welt==='wasser'&&!n('blitz')&&da('blitz'))T(72,'strom','Wasser und Strom. Normalerweise sag ich da Nein. Heute sag ich: Wackelkontakt.');
  if(n('lehm')&&n('zwille')&&!S.tuerme.some(t=>t.art==='zwille'&&S.lehmPlus(t)>1))T(58,'neben','Stell einen Zwillenturm neben den Lehm-Turm. Mit frischem Lehm trifft der viel härter.');
  if(n('bude')<1&&S.welle>=1&&S.welle<S.letzte-3&&S.glut>=320)T(64,'bude','Bau eine Pommesbude. Kostet heute, zahlt nach jeder Welle. So machen das alle, die am Ende noch stehen.');
  if(S.welle===1&&S.tuerme.some(t=>t.a+t.b===0))T(63,'wege','Klick mal auf einen Turm. Zwei Wege zum Ausbauen, aber nur einer geht bis ganz oben. Such dir vorher aus, welcher.');
  if(S.glut>1100+S.welle*200)T(52,'viel','So viel Glut, und du sitzt drauf. Wird dir da nicht warm?');
  if(S.tuerme.length>9&&!S.tuerme.some(t=>Math.max(t.a,t.b)>2))T(54,'breit','Viele kleine Türme. Ein großer an der richtigen Kurve ist mehr wert als fünf halbe.');
  if(online)T(30,'zuviert','Zu mehreren kommen zähere Dinos. Teilt euch auf: einer vorne, einer am Stübchen.');
 }else{
  if(S.pommes<S.pommesMax*.3)T(94,'pommes','Hinten brennt’s. Lauf selber zum Stübchen und stell dich davor.');
  if(S.n>600&&S.kann('regen'))T(70,'revo','Jetzt stehen sie dicht. Pommesregen, mitten rein. Kostet Glut, aber lohnt sich.');
  if(S.n>400&&S.kann('ritt'))T(66,'ritt','Das Dreihorn scharrt schon mit den Füßen. Lass es rennen.');
  if(S.n>400&&S.kann('almdudler')&&S.tuerme.length>5)T(62,'alm','Almdudler auf. Alle schießen doppelt so schnell. Hat 1998 auch schon funktioniert.');
 }
 const Z=['Kurven sind gut. Da kommen sie langsam an und zweimal vorbei.','Nebel zuerst, Feuer dahinter. Wer gemütlich läuft, brennt länger.','Die Fritteuse gehört direkt an den Weg. Fett fliegt nicht weit.','Mit Mausrad oder zwei Fingern kommst du näher ran. Von weiter weg sieht das alles viel ruhiger aus.','Verkaufen gibt 70 Prozent zurück, auch vom Ausbau. Fehler sind hier günstig.','Abseits vom Weg blinkt manchmal was Türkises. Lauf ruhig mal hin.'];
 if(S.K.band||S.welle%6!==5)L.push([10,'zeit'+(S.welle%6),Z[S.welle%6]]);else L.push([10,'zeit0',Z[0]]);return L.sort((a,b)=>b[0]-a[0])}
