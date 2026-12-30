// Gesprochene Sätze. Viele kurze Aufnahmen liegen in Paketen, geladen wird nur, was gleich dran ist.
export const kenn=(w,t)=>{let v=5381;for(const c of w+t)v=(Math.imul(v,33)^c.codePointAt(0))>>>0;return v.toString(36)};
let IDX={},nr=0,jetzt=null;const PAK=new Map(),jetztS=()=>performance.now()/1000;
const paket=p=>{let q=PAK.get(p);if(q){PAK.delete(p);PAK.set(p,q);return q}q=fetch(`stimmen/${p}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});q.catch(()=>PAK.delete(p));PAK.set(p,q);if(PAK.size>36)PAK.delete(PAK.keys().next().value);return q};
export const stimme={bis:0,ac:null,ziel:null,leiser:()=>{},
 init(){return fetch('stimmen/index.json').then(r=>r.ok?r.json():{}).then(x=>{IDX=x}).catch(()=>{})},
 lang(w,t){const e=IDX[kenn(w,t)];return e?e[2]/6000:0},
 bald(w,t){const e=IDX[kenn(w,t)];if(e)paket(e[0]).catch(()=>{})},
 stopp(){nr++;this.bis=0;if(jetzt){try{jetzt.stop()}catch{}jetzt=null}this.leiser(false)},
 // Gibt die Länge in Sekunden zurück, 0 heißt: dazu gibt es keine Aufnahme
 sag(w,t,fertig){this.stopp();const e=IDX[kenn(w,t)],ac=this.ac?.();if(!e||!ac)return 0;const ich=++nr,l=e[2]/6000;this.bis=jetztS()+l+.25;
  paket(e[0]).then(b=>ich===nr?ac.decodeAudioData(b.slice(e[1],e[1]+e[2])):null).then(a=>{if(!a||ich!==nr)return;const q=jetzt=ac.createBufferSource(),g=ac.createGain();g.gain.value=1.25;q.buffer=a;q.connect(g).connect(ac.destination);this.bis=jetztS()+a.duration;this.zahl=(this.zahl||0)+1;this.leiser(true);q.onended=()=>{if(ich!==nr)return;jetzt=null;this.bis=0;this.zu=jetztS();this.leiser(false);fertig?.()};q.start()}).catch(()=>{if(ich===nr){this.bis=0;fertig?.()}});return l},
 redet(){return this.bis>jetztS()}};
