// Ersatzweg für Netze, die Direktverbindungen sperren: Nachrichten laufen über öffentliche Vermittler (WebSocket).
// Zuerst MQTT, und wo auch dessen Ports gesperrt sind, Nostr über den normalen Webport 443 (flüchtige Nachrichten).
// Thema und Schlüssel werden aus dem Raumcode berechnet, der Inhalt ist verschlüsselt. Übertragen wird nur Spielstand.
export const ORTE=window.__funk||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt','nostr|wss://relay.primal.net','nostr|wss://relay.damus.io','nostr|wss://nos.lol'],TE=new TextEncoder(),TD=new TextDecoder();
const text=s=>{const b=TE.encode(s);return[b.length>>8,b.length&255,...b]};
const paket=(art,...teile)=>{let n=0;for(const t of teile)n+=t.length;const k=[art];let r=n;do{let b=r%128;r=r/128|0;if(r)b|=128;k.push(b)}while(r);const o=new Uint8Array(k.length+n);o.set(k);let i=k.length;for(const t of teile){o.set(t,i);i+=t.length}return o};
const schluessel=async code=>{const h=new Uint8Array(await crypto.subtle.digest('SHA-256',TE.encode('dino-sturm-brutzel:'+code)));return{thema:'dsb/'+[...h.slice(16,28)].map(x=>x.toString(16).padStart(2,'0')).join(''),key:await crypto.subtle.importKey('raw',h.slice(0,16),'AES-GCM',false,['encrypt','decrypt'])}};
const zufall=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');
// Eine Leitung zu einem Vermittler
const hex=b=>[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
async function nostr(url,horch,rein){const{schnorr}=await import('./netz/schnorr.js'),sk=crypto.getRandomValues(new Uint8Array(32)),pk=hex(schnorr.getPublicKey(sk)),ART=25081;return new Promise((ok,nein)=>{const ws=new WebSocket(url),L={takt:260,get auf(){return ws.readyState===1},voll:()=>ws.bufferedAmount>60000,zu(){ws.onclose=null;ws.close()},weg:null,
 async senden(t,b){if(ws.readyState!==1)return;let c='';for(const x of b)c+=String.fromCharCode(x);const z=Date.now()/1000|0,tags=[['t',t]],content=btoa(c),id=new Uint8Array(await crypto.subtle.digest('SHA-256',TE.encode(JSON.stringify([0,pk,z,ART,tags,content]))));if(ws.readyState===1)ws.send(JSON.stringify(['EVENT',{id:hex(id),pubkey:pk,created_at:z,kind:ART,tags,content,sig:hex(schnorr.sign(id,sk))}]))}},uhr=setTimeout(()=>{ws.close();nein(new Error('zeit'))},9000);
 ws.onopen=()=>ws.send(JSON.stringify(['REQ','a',{kinds:[ART],'#t':[horch],limit:0}]));ws.onclose=()=>{clearTimeout(uhr);nein(new Error('zu'));L.weg?.()};
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(m[0]==='EOSE'){clearTimeout(uhr);ok(L)}else if(m[0]==='CLOSED')ws.close();else if(m[0]==='OK'&&!m[2])L.abgelehnt=String(m[3]);else if(m[0]==='EVENT'&&typeof m[2]?.content==='string'){try{rein(Uint8Array.from(atob(m[2].content),x=>x.charCodeAt(0)))}catch{}}}})}
export function leitung(url,horch,rein){if(url.startsWith('nostr|'))return nostr(url.slice(6),horch,rein);return new Promise((ok,nein)=>{let ws;try{ws=new WebSocket(url,'mqtt')}catch(e){return nein(e)}ws.binaryType='arraybuffer';let rest=new Uint8Array(0),puls;
 const L={get auf(){return ws.readyState===1},voll:()=>ws.bufferedAmount>80000,senden:(t,b)=>{if(ws.readyState===1)ws.send(paket(0x30,text(t),b))},zu(){clearInterval(puls);ws.onclose=null;ws.close()},weg:null},uhr=setTimeout(()=>{ws.close();nein(new Error('zeit'))},7000);
 ws.onopen=()=>ws.send(paket(0x10,text('MQTT'),[4,2,0,50],text('dsb'+zufall())));ws.onclose=()=>{clearTimeout(uhr);clearInterval(puls);nein(new Error('zu'));L.weg?.()};
 ws.onmessage=e=>{const n=new Uint8Array(e.data),a=new Uint8Array(rest.length+n.length);a.set(rest);a.set(n,rest.length);rest=a;
  for(;;){if(rest.length<2)return;let l=0,m=1,i=1,b;do{if(i>=rest.length)return;b=rest[i++];l+=(b&127)*m;m*=128}while(b&128);if(rest.length<i+l)return;const art=rest[0]>>4,q=rest.slice(i,i+l);rest=rest.slice(i+l);
   if(art===2){if(q[1])return ws.close();ws.send(paket(0x82,[0,1],text(horch),[0]));puls=setInterval(()=>ws.readyState===1&&ws.send(paket(0xC0)),20000)}else if(art===9){clearTimeout(uhr);q[2]===128?ws.close():ok(L)}else if(art===3){const t=(q[0]<<8)+q[1];rein(q.slice(2+t))}}}})}
// Sieht aus wie eine PeerJS-Verbindung. Es zählt immer nur der neueste Stand, höchstens sieben Mal je Sekunde.
class Draht{constructor(peer,raus,voll,takt=140){this.peer=peer;this.open=true;this.W=new Map();this.h={};this.uhr=setInterval(()=>{if(!this.W.size||voll())return;const a=[...this.W.values()];this.W.clear();raus(a)},takt)}
 send(d){if(this.open)this.W.set(d.puls?'puls':d.k,d)}
 on(n,f){(this.h[n]??=[]).push(f);return this}
 ruf(n,x){for(const f of this.h[n]||[])f(x)}
 close(){if(!this.open)return;this.open=false;clearInterval(this.uhr);this.ruf('close')}}
const kurve=async code=>{const{thema,key}=await schluessel(code);return{thema,zu:async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,TE.encode(JSON.stringify(o)))),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return r},auf:async b=>JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))))}};
// Gastgeber: hört auf allen Vermittlern zu und meldet jeden neuen Gast
export async function funkHost(code,neu){const K=await kurve(code),L=[],D=new Map();let zu=false;
 const v=ORTE.map(url=>{const eigen={};L.push(eigen);return hostLeitung(url,eigen)});
 function hostLeitung(url,eigen){return leitung(url,K.thema+'/h',async b=>{let m;try{m=await K.auf(b)}catch{return}if(!/^[0-9a-f]{16}$/.test(m?.v)||!Array.isArray(m.a))return;let d=D.get(m.v);if(m.tschuess){d?.close();return}
   if(!d){if(D.size>12)return;d=new Draht('f'+m.v,async a=>eigen.l?.senden(K.thema+'/'+m.v,await K.zu(a)),()=>!eigen.l?.auf||eigen.l.voll(),eigen.l?.takt);d.le=eigen;D.set(m.v,d);d.on('close',()=>D.delete(m.v));neu(d)}
   if(d.le===eigen)for(const x of m.a)d.ruf('data',x)}).then(l=>{if(zu)return l.zu();eigen.l=l;l.weg=()=>nochmal(url,eigen,2500)},e=>{nochmal(url,eigen,15000);throw e})}
 function nochmal(url,eigen,ms){if(!zu)setTimeout(()=>{if(!zu)hostLeitung(url,eigen).catch(()=>{})},ms)}
 return{bereit:Promise.any(v),zu(){zu=true;for(const d of[...D.values()])d.close();for(const e of L)e.l?.zu()}}}
// Gast: klopft bei allen Vermittlern an und nimmt den, über den der Gastgeber zuerst antwortet
export async function funkGast(code){const K=await kurve(code),v=zufall(),alle=[];let d=null;
 return new Promise((ok,nein)=>{const uhr=setTimeout(()=>{if(!d){for(const l of alle)l.zu();nein(new Error('gastgeber'))}},20000);
  for(const url of ORTE){let l;new Promise(r=>setTimeout(r,url.startsWith('nostr|')&&!ORTE[0].startsWith('nostr|')?2500:0)).then(()=>d?Promise.reject():leitung(url,K.thema+'/'+v,async b=>{let a;try{a=await K.auf(b)}catch{return}if(!Array.isArray(a))return;if(!d){clearTimeout(uhr);d=new Draht('host',async x=>l.senden(K.thema+'/h',await K.zu({v,a:x})),()=>!l.auf||l.voll(),l.takt);d.le=l;d.url=url;d.ich=v;for(const j of alle)if(j!==l)j.zu();l.weg=()=>d.close();d.on('close',async()=>{l.senden(K.thema+'/h',await K.zu({v,a:[],tschuess:1}));setTimeout(()=>l.zu(),300)});ok(d);setTimeout(()=>{for(const x of a)d.ruf('data',x)},0)}else if(d.le===l)for(const x of a)d.ruf('data',x)})).then(async q=>{l=q;alle.push(q);if(d&&d.le!==q)return q.zu();for(let i=0;i<6&&!d;i++){q.senden(K.thema+'/h',await K.zu({v,a:[]}));await new Promise(r=>setTimeout(r,2000))}},()=>{})}})}
