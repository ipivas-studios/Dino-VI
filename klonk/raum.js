// Online-Raum ohne Claude: Die Browser verbinden sich direkt miteinander (WebRTC).
// Weg 1 vermittelt PeerJS, der Gastgeber ist die Mitte und reicht alles weiter.
// Weg 2 (funk.js) springt ein, wenn ein Netz Direktverbindungen sperrt oder PeerJS nicht antwortet. Gleicher Raumcode, der Gastgeber hört auf beiden.
// Schnittstelle wie der Claude-Raum: presence(teil), onPeers(f), peers(), leave().
import {funkHost,funkGast} from './funk.js';
const warte=(p,ms,t)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(new Error(t)),ms))]);
class Basis{
 constructor(ich){this.ich=ich;this.P=new Map([[ich,{}]]);this.L=new Set()}
 liste(){return[...this.P].map(([k,v])=>({peer:k,sameTab:k===this.ich,kind:'viewer',presence:v}))}
 peers(){return this.liste()}
 melde(){const l=this.liste();for(const[f]of this.L)f({peers:l})}
 onPeers(f,fehler){const e=[f,fehler];this.L.add(e);setTimeout(()=>f({peers:this.liste()}),10);return()=>this.L.delete(e)}
 async presence(teil){const v={...this.P.get(this.ich),...teil};this.P.set(this.ich,v);this.raus_(this.ich,v)}
 weg(k){if(this.P.delete(k))this.melde()}
}
class PeerRaum extends Basis{
 static async auf(code,rolle){const host=rolle==='host',r=new PeerRaum(host?'host':'');r.host=host;r.C=new Map();
  const peer=async()=>{const{Peer}=await import('./netz/peer.js'),o={debug:0,...(window.__peerServer||{})},name='klonk66-'+code,p=r.p=host?new Peer(name,o):new Peer(o);
   try{const id=await warte(new Promise((ok,x)=>{p.on('open',ok);p.on('error',x)}),9000,'vermittlung');p.on('disconnected',()=>{if(!r.zu)setTimeout(()=>{try{p.reconnect()}catch{}},1500)});
    if(host){p.on('connection',c=>r.neu(c));return}r.name_(id);await warte(new Promise((ok,x)=>{const c=p.connect(name,{reliable:false,serialization:'json'});p.on('error',x);c.on('open',()=>{r.neu(c,1);ok()});c.on('error',x)}),8000,'gastgeber')}catch(e){p.destroy();r.p=null;throw e}};
  if(host){r.funk=await funkHost(code,c=>r.neu(c,1)).catch(()=>null);await Promise.any([peer(),r.funk?r.funk.bereit:Promise.reject(new Error('funk'))]).catch(e=>{r.leave();throw e})}
  else await peer().catch(async()=>{const c=await funkGast(code);r.name_('f'+c.ich);r.neu(c,1);r.weg2=true});
  r.uhr=setInterval(()=>{const t=Date.now();for(const c of[...r.C.values()]){if(c.open)c.send({puls:1});if(t-(c.zuletzt||t)>(c.W?12000:8000))c.zu_()}},1000);return r}
 name_(id){const v=this.P.get(this.ich)||{};this.P.delete(this.ich);this.ich=id;this.P.set(id,v)}
 neu(c,da){const auf=()=>{this.C.set(c.peer,c);if(!this.host)c.send({k:this.ich,v:this.P.get(this.ich)})};da?auf():c.on('open',auf);
  c.zuletzt=Date.now();c.on('data',d=>{c.zuletzt=Date.now();if(!d||typeof d!=='object'||d.puls)return;const k=this.host?c.peer:String(d.k);if(d.weg)return this.weg(k);if(k===this.ich||!d.v||typeof d.v!=='object')return;this.P.set(k,d.v);this.melde()});
  const zu=()=>{if(!this.C.delete(c.peer))return;if(this.host)this.weg(c.peer);else{for(const k of[...this.P.keys()])if(k!==this.ich)this.P.delete(k);this.melde();for(const[,f]of this.L)f?.({code:'getrennt'})}};c.zu_=()=>{zu();try{c.close()}catch{}};c.on('close',zu);c.on('iceStateChanged',s=>{if(s==='failed'||s==='closed')zu()})}
 raus_(k,v){for(const c of this.C.values())if(c.open&&(c.dataChannel?.bufferedAmount||0)<5000)c.send({k,v})}
 // Nur an einen Gast. Staut es sich, wird ausgelassen: die nächste Nachricht enthält alles Nötige
 an(peer,v){const c=this.C.get(peer);if(c?.open&&(c.dataChannel?.bufferedAmount||0)<5000)try{c.send({k:'host',v})}catch{}}
 leave(){this.zu=true;this.funk?.zu();for(const c of[...this.C.values()])if(c.W)c.close();clearInterval(this.uhr);this.L.clear();try{this.p?.destroy()}catch{}}
}
export const eigenerRaum={eigen:1,join:(code,rolle)=>PeerRaum.auf(code,rolle)};
