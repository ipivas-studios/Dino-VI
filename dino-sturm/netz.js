// Koop: Der Gastgeber führt Buch, alle rechnen den Schwarm selbst. Übertragen werden nur
// Heldenpositionen, Befehle mit Zeitstempel und je Welle ein kleiner Schnappschuss.
import {HELD,DT} from './logik.js';
import {eigenerRaum} from './raum.js';
// Auf claude.ai läuft es über den Claude-Raum, überall sonst (GitHub) direkt von Browser zu Browser
export const IN_CLAUDE=!!window.claude?.use;
export const BASIS=IN_CLAUDE?'https://claude.ai/artifact/N4AuExzUdgqZ7DJFUNaoFZ':location.origin+location.pathname;
const ERL=new Set(['baue','auf','weg','start','kraft','schlag','spezial','ziel','konter']),zahl=(x,s=0)=>Number.isFinite(+x)?+x:s;
const rund=x=>typeof x==='number'?Math.round(x*10)/10:x;
export class Netz{
 constructor(S,auf){this.S=S;this.auf=auf;this.rolle='solo';this.held='roggo';this.log=[];this.seq=0;this.meins=[];this.nr=0;this.gesehen=new Map();this.schlagZ=new Map();this.si=0;this.fertig=-1;this.leute=new Map();this.pos=[50,24,0,0,100];this.warte=false}
 async da(){if(this.room!==undefined)return!!this.room;if(!IN_CLAUDE){this.room=eigenerRaum;return true}try{this.room=window.claude?.use?await Promise.race([window.claude.use('room'),new Promise(r=>setTimeout(()=>r(null),20000))]):null}catch{this.room=null}return!!this.room}
 async rein(code,rolle){if(!await this.da())throw new Error('kein Raum');this.code=code;if(this.room.eigen){try{this.R=await this.room.join(code,rolle)}catch(e){if(rolle!=='host')throw e;this.code=code+'n';this.R=await this.room.join(this.code,rolle)}this.rolle=rolle}else{this.rolle=rolle;try{this.R=await this.room.join('koop-'+code)}catch{this.R=this.room}}
  this.ab=this.R.onPeers(c=>this.neu(c.peers),e=>this.auf('weg',e.code));this.sende(true)}
 raus(){this.pl=[];this.zh={};this.platz=false;this.chefZ=0;this.war=false;this.siHat=undefined;this.T=null;this.C=[];this.warte=false;this.pause=false;try{this.ab?.();if(this.R!==this.room)this.R?.leave?.();else this.R?.presence({raum:null})}catch{}this.R=null;this.rolle='solo';this.leute.clear();this.chef=null}
 frei(h){for(const m of this.leute.values())if(m.held===h)return false;return true}
 anzahl(){return 1+this.leute.size}
 nimmPeer(p,q,held){let m=this.leute.get(p.peer);const neu_=!m;if(neu_)this.leute.set(p.peer,m={x:50,z:24,yaw:0});const o=Array.isArray(q.p)?q.p:[];Object.assign(m,{held,zx:Math.max(-64,Math.min(64,zahl(o[0],50))),zz:Math.max(-40,Math.min(40,zahl(o[1],24))),zyaw:zahl(o[2]),an:zahl(o[3]),hp:Math.max(0,Math.min(100,zahl(o[4],100))),host:p.peer===this.chef});if(neu_){m.x=m.zx;m.z=m.zz;this.auf('kommt',m)}return m}
 neu(peers){if(!this.R||this.rolle==='solo')return;const P=new Map();let ich=null;for(const p of peers){if(p.sameTab){ich=p.peer;continue}if(p.kind==='agent')continue;const q=p.presence||{};if(q.raum===this.code&&typeof q.h==='string'&&Object.hasOwn(HELD,q.h))P.set(p.peer,[p,q])}
  const da=new Set();
  if(this.rolle==='host'){ // Der Gastgeber vergibt Plätze und Figuren. Wer schon da ist, behält beides.
   this.pl=(this.pl||[]).filter(k=>P.has(k));for(const[k,[,q]]of P)if(!q.host&&!this.pl.includes(k)&&this.pl.length<3){this.pl.push(k);this.schnappBald=true}
   const weg=new Set([this.held]),alt=this.zh||{};this.zh={};for(const k of this.pl){const w=P.get(k)[1].h;if(alt[k]&&w!==alt[k]&&this.pl.some(j=>j!==k&&alt[j]===w)||weg.has(w)){}else{this.zh[k]=w;weg.add(w)}}for(const k of this.pl)if(!this.zh[k]){const f=alt[k]&&!weg.has(alt[k])?alt[k]:Object.keys(HELD).find(h=>!weg.has(h));this.zh[k]=f;weg.add(f)}
   for(const k of this.pl){da.add(k);const[p,q]=P.get(k);const m=this.nimmPeer(p,q,this.zh[k]);this.befehleVon(k,m,q.q)}
  }else{if(!this.chef)for(const[k,[,q]]of P)if(q.host){this.chef=k;break}const c=this.chef&&P.get(this.chef);if(c&&c[1].host){this.chefZ=performance.now();const q=c[1],zh=q.zh&&typeof q.zh==='object'?q.zh:{},pl=Array.isArray(q.pl)?q.pl.slice(0,3):[];da.add(this.chef);this.nimmPeer(c[0],q,q.h);for(const k of pl)if(k!==ich&&P.has(k)){da.add(k);const h=zh[k];this.nimmPeer(P.get(k)[0],P.get(k)[1],typeof h==='string'&&Object.hasOwn(HELD,h)?h:P.get(k)[1].h)}
    if(ich&&pl.includes(ich)){this.platz=true;const h=zh[ich];if(typeof h==='string'&&Object.hasOwn(HELD,h)&&h!==this.held&&performance.now()-(this.wunschZ||0)>1200){this.held=h;this.auf('held',h)}this.vomChef(this.chef,q)}else if(ich&&pl.length>=3&&!this.platz){this.auf('voll');return}}else for(const k of this.leute.keys())da.add(k)}
  for(const[k,m]of this.leute)if(!da.has(k)){this.leute.delete(k);this.gesehen.delete(k);this.auf('geht',m)}
  this.auf('leute')}
 // Kurze Aussetzer des Gastgebers überstehen, erst nach 6 Sekunden allein weiter
 wache(){if(this.rolle==='gast'&&this.chef&&performance.now()-(this.chefZ||0)>1500){const da=this.R?.peers?.().some(p=>p.peer===this.chef);if(da!==false&&da!==undefined){this.chefZ=performance.now();return}if(performance.now()-this.chefZ>6000)this.auf('hostweg')}}
 befehleVon(k,m,q){if(!Array.isArray(q))return;let g=this.gesehen.get(k);if(g===undefined){g=q.length?zahl(q.at(-1)?.[0])-1:0;this.schnappBald=true}for(const b of q){if(!Array.isArray(b)||!(b[0]>g))continue;g=b[0];const n=b[1],a=Array.isArray(b[2])?b[2].slice(0,7):[];if(!ERL.has(n))continue;if(n==='schlag'||n==='spezial'||n==='konter'){if(a[0]!==m.held)continue;const t=performance.now(),l=this.schlagZ.get(k+n+(a[6]||''))||0;if(t-l<(n==='schlag'?160:n==='konter'?900:5000))continue;this.schlagZ.set(k+n+(a[6]||''),t)}else if(!this.dran)continue;this.gesehen.set(k,g);if(!a.every(x=>typeof x==='string'?x.length<16:Number.isFinite(x)))continue;try{this.tu(n,a)}catch(e){console.warn('Befehl',n,e)}}this.gesehen.set(k,g)}
 // Gastgeber oder allein: sofort ausführen und mitschreiben
 tu(n,a){if(n==='start'){if(this.S.laeuft||this.S.ende)return;this.S.spieler=this.anzahl();this.S.start(Math.random()*1e9|0);this.schnappe('start');return true}a=a.map(rund);const t=this.S.tick,ok=this.S.tu(n,a);if(this.rolle==='host'&&ok!==false&&ok!==null){if(n==='baue'&&ok)a=[a[0],a[1],a[2],ok.id];this.log.push([++this.seq,t,n,a]);this.kappe()}return ok}
 // Platz sparen: zuerst alte Schläge vergessen, Bauten bis zum nächsten Schnappschuss behalten
 kappe(max=Math.max(700,3350-JSON.stringify(this.snap||'').length)){while(this.log.length>1&&JSON.stringify(this.log).length>max){let i=this.log.findIndex(b=>b[2]==='schlag');if(i<0)i=this.log.findIndex(b=>b[2]==='spezial');if(i<0){i=0;this.gekappt=true}this.log.splice(i,1)}}
 befehl(n,...a){if(this.rolle!=='gast')return this.tu(n,a);this.meins.push([++this.nr,n,a.map(rund),performance.now()]);this.sende(true);return true}
 schnappe(grund,zu){if(this.rolle!=='host')return;this.schnappBald=false;this.si++;this.log=[];this.gekappt=false;this.snap=this.S.schnapp();this.grund=[grund,zu||null]}
 vomChef(k,q){if(this.rolle!=='gast')return;const S=this.S,g=Array.isArray(q.g)?q.g:[];this.T={k:zahl(q.k),t:performance.now(),v:g[8]?0:zahl(g[7],1)};
  if(q.si!==this.siHat&&Array.isArray(q.s)){const alt=q.s[5]&&q.k-q.s[7]>150&&!this.war;if(alt){if(!this.warte){this.warte=true;this.auf('warte',zahl(q.s[0]))}return}this.warte=false;this.war=true;this.siHat=q.si;S.ausSchnapp(q.s);this.fertig=-1;for(const b of q.c||[])if(this.fertig<0)this.fertig=b[0]-1;this.auf('schnapp',Array.isArray(q.sg)?q.sg:['neu'])}
  if(this.warte)return;if(q.epi&&q.epi!==this.epi){this.epi=q.epi;this.auf('epilog',q.epi)}else if(!q.epi)this.epi=null;this.C=Array.isArray(q.c)?q.c:[];if(g.length){S.glut=zahl(g[0]);S.pommes=zahl(g[1]);S.gefr=zahl(g[2]);S.kills=zahl(g[3]);S.cd={revolution:zahl(g[9]),ritt:zahl(g[10]),almdudler:zahl(g[11])};if(g[6]&&!S.ende){S.ende=String(g[6]);this.auf('ende',S.ende)}this.tempo=zahl(g[7],1);if(this.pause!==!!g[8]){this.pause=!!g[8];this.auf('pause',this.pause)}}
  this.meins=this.meins.filter(b=>performance.now()-b[3]<3000)}
 // Gast: wie viele Schritte sind jetzt dran?
 schritte(){if(!this.T||this.warte||!this.war)return 0;const z=this.T.k+Math.min(.3,(performance.now()-this.T.t)/1000)*this.T.v/DT-(this.T.v?9*Math.max(1,this.T.v):0);return Math.max(0,Math.min(8,Math.floor(z-this.S.tick)))}
 vorSchritt(){if(this.warte||!this.war)return;for(const b of this.C||[])if(b[0]>this.fertig&&b[1]<=this.S.tick){this.fertig=b[0];const g=this.S.glut;this.S.glut=1e9;const c=this.S.cd;if(b[2]==='kraft'){this.S.cd={revolution:0,ritt:0,almdudler:0}}if(b[2]==='baue'&&b[3]?.[3]>0)this.S.id=b[3][3];if(ERL.has(b[2])&&Array.isArray(b[3]))try{this.S.tu(b[2],b[2]==='auf'?b[3].slice(0,2):b[3])}catch(e){console.warn(e)}this.S.glut=g;this.S.cd=c}}
 sende(jetzt){if(!this.R)return;const t=performance.now();if(!jetzt&&t-(this.zs||0)<80)return;this.zs=t;const S=this.S,p={raum:this.code,h:this.held,p:this.pos.map(x=>Math.round(x*10)/10)};
  if(this.rolle==='host'){if((this.schnappBald||this.gekappt)&&!S.laeuft){this.schnappBald=false;this.schnappe('neu')}Object.assign(p,{host:1,epi:this.epi||null,pl:this.pl||[],zh:this.zh||{},k:S.tick,s:this.snap,si:this.si,sg:this.grund,c:this.log,g:[Math.floor(S.glut),Math.round(S.pommes),Math.round(S.gefr),S.kills,S.welle,S.laeuft?1:0,S.ende||0,this.tempo||1,this.pause?1:0,Math.round(S.cd.revolution),Math.round(S.cd.ritt),Math.round(S.cd.almdudler)]})}else p.q=this.meins.slice(-10).map(b=>b.slice(0,3));
  this.R.presence(p).catch(e=>{if(e?.code==='invalid_argument'&&this.rolle==='host'){this.kappe(400);this.gekappt=true}})}
}
