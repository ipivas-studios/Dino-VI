/* ---------- Stimmen: jede Zeile ist eine Aufnahme, gefunden über Sprecher und Text ---------- */
const STIMM=new Map(Object.entries(/*LISTE*/)),zKey=(w,t)=>{let v=5381;for(const c of w+t)v=(Math.imul(v,33)^c.codePointAt(0))>>>0;return v.toString(36)};
const STM={an:null,k:'',ende:0,buf:new Map()};
const PAK=[],paket=i=>PAK[i]??=(async()=>{for(let v=0;;v++)try{const r=await fetch('stimmen/paket'+i+'.mp3');if(!r.ok)throw 0;return await r.arrayBuffer()}catch(e){if(v>1){PAK[i]=null;throw e}await new Promise(r=>setTimeout(r,700))}})();
const stHol=k=>{let b=STM.buf.get(k);if(!b){const[i,o,n]=STIMM.get(k);b=paket(i).then(a=>ac.decodeAudioData(a.slice(o,o+n)));b.catch(()=>STM.buf.delete(k));STM.buf.set(k,b);if(STM.buf.size>26)STM.buf.delete(STM.buf.keys().next().value)}return b};
function stStopp(){const a=STM.an;STM.an=null;satzT=0;if(a?.q)try{a.g.gain.setTargetAtTime(0,ac.currentTime,.025);a.q.stop(ac.currentTime+.12)}catch{}}
// gibt true zurück, wenn es zu der Zeile eine Aufnahme gibt
function stimme(w,t,o={}){stStopp();const k=zKey(w,t);if(!ac||REG.stimme<=0||!STIMM.has(k))return false;const n=STM.an={w,q:null,los:0,dauer:0,wer:WER[w]?.()};stHol(k).then(b=>{if(STM.an!==n)return;const q=ac.createBufferSource(),g=ac.createGain();q.buffer=b;g.gain.value=.85*REG.stimme*(o.laut??1);q.connect(g);if(o.pan!==undefined&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=o.pan;g.connect(p);p.connect(stimmAus);if(innen)p.connect(hall)}else{g.connect(stimmAus);if(innen)g.connect(hall)}q.start();Object.assign(n,{q,g,los:ac.currentTime,dauer:b.duration});satzT=1;q.onended=()=>{if(STM.an===n){n.fertig=1;satzT=0}}}).catch(()=>{if(STM.an===n){n.fertig=1;n.aus=1;satzT=0}});return true}
const stVor=L=>{if(ac&&REG.stimme>0)(async()=>{for(const[w,t]of L){const k=zKey(w,t);if(STIMM.has(k))await stHol(k).catch(()=>{})}})()};
// Zwischenrufe im Spiel: nie doppelt, nie in ein Gespräch hinein
const rufZ={};function ruf(w,t,pause=20,laut){if(!ac||zustand!=='spiel'||STM.an&&!STM.an.fertig)return;const n=U.uT.value;if(n-(rufZ[t]??-1e9)<pause)return;rufZ[t]=n;stimme(w,t,{laut})}
const rufAus=(w,L,pause)=>ruf(w,L[Math.random()*L.length|0],pause);
function stimmTick(dt){const a=STM.an;if(a?.q&&!a.fertig){ohr.getByteTimeDomainData(ohrD);let m=0;for(let i=0;i<512;i+=2)m=Math.max(m,Math.abs(ohrD[i]-128));STM.mund=clamp((m-3)/46,0,1);if(a.wer&&zustand!=='rede')a.wer.redet=STM.mund}else{if(a?.wer&&zustand!=='rede')a.wer.redet=0;STM.mund=0}
 if(zustand==='rede'&&a?.fertig&&!a.aus){a.nach=(a.nach||0)+dt;if(a.nach>.55&&RD.L){a.nach=-99;weiter()}}else if(zustand==='rede'&&!RD.ton&&ac&&REG.stimme>0&&RD.t>2&&RD.L)weiter()}
