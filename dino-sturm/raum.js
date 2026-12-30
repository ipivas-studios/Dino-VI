// Online-Raum ohne Claude: Die Browser verbinden sich direkt miteinander (WebRTC).
// Weg 1 vermittelt PeerJS, der Gastgeber ist die Mitte und reicht alles weiter.
// Weg 2 (Raumcode endet auf „n“) vermittelt Trystero über Nostr, falls PeerJS gerade nicht erreichbar ist.
// Schnittstelle wie der Claude-Raum: presence(teil), onPeers(f), peers(), leave().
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
 static async auf(code,rolle){const{Peer}=await import('./netz/peer.js'),o={debug:0,...(window.__peerServer||{})},name='dinosturm-'+code,p=rolle==='host'?new Peer(name,o):new Peer(o);
  const id=await warte(new Promise((ok,x)=>{p.on('open',ok);p.on('error',x)}),9000,'vermittlung').catch(e=>{p.destroy();throw e});const r=new PeerRaum(id);r.p=p;r.host=rolle==='host';r.C=new Map();
  r.uhr=setInterval(()=>{const t=Date.now();for(const c of[...r.C.values()]){if(c.open)c.send({puls:1});if(t-(c.zuletzt||t)>8000)c.zu_()}},1000);
  p.on('disconnected',()=>{if(!r.zu)setTimeout(()=>{try{p.reconnect()}catch{}},1500)});
  if(r.host)p.on('connection',c=>r.neu(c));else await warte(new Promise((ok,x)=>{const c=p.connect(name,{reliable:true,serialization:'json'});p.on('error',x);c.on('open',()=>{r.neu(c,1);ok()});c.on('error',x)}),15000,'gastgeber').catch(e=>{p.destroy();throw e});
  return r}
 neu(c,da){const auf=()=>{this.C.set(c.peer,c);if(this.host)for(const[k,v]of this.P)c.send({k,v});else c.send({k:this.ich,v:this.P.get(this.ich)})};da?auf():c.on('open',auf);
  c.zuletzt=Date.now();c.on('data',d=>{c.zuletzt=Date.now();if(!d||typeof d!=='object'||d.puls)return;const k=this.host?c.peer:String(d.k);if(d.weg)return this.weg(k);if(k===this.ich||!d.v||typeof d.v!=='object')return;this.P.set(k,d.v);if(this.host)for(const[j,q]of this.C)if(j!==c.peer&&q.open)q.send({k,v:d.v});this.melde()});
  const zu=()=>{if(!this.C.delete(c.peer))return;if(this.host){for(const q of this.C.values())if(q.open)q.send({k:c.peer,weg:1});this.weg(c.peer)}else{for(const k of[...this.P.keys()])if(k!==this.ich)this.P.delete(k);this.melde();for(const[,f]of this.L)f?.({code:'getrennt'})}};c.zu_=()=>{zu();try{c.close()}catch{}};c.on('close',zu);c.on('iceStateChanged',s=>{if(s==='failed'||s==='closed')zu()})}
 raus_(k,v){for(const c of this.C.values())if(c.open&&(c.dataChannel?.bufferedAmount||0)<60000)c.send({k,v})}
 leave(){this.zu=true;clearInterval(this.uhr);this.L.clear();try{this.p.destroy()}catch{}}
}
class NostrRaum extends Basis{
 static async auf(code){const{joinRoom,selfId}=await import('./netz/trystero.js'),r=new NostrRaum(selfId);r.r=joinRoom({appId:'dino-sturm-brutzel'},code);const[s,g]=r.r.makeAction('da');r.s=s;g((v,k)=>{if(v&&typeof v==='object'){r.P.set(k,v);r.melde()}});r.r.onPeerJoin(k=>s(r.P.get(selfId),k));r.r.onPeerLeave(k=>r.weg(k));return r}
 raus_(k,v){this.s(v).catch?.(()=>{})}
 leave(){this.L.clear();this.r.leave()}
}
export const eigenerRaum={eigen:1,async join(code,rolle){return code.endsWith('n')?NostrRaum.auf(code):PeerRaum.auf(code,rolle)}};
