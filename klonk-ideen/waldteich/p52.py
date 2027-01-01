s=open('game51.src.js').read(); pg=open('page51.html').read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
R("[atlas,kerkerIm,heimIm,...bg]=await Promise.all(['atlas.png','kerker.png','heim.png',","[atlas,kerkerIm,heimIm,teichIm,...bg]=await Promise.all(['atlas.png','kerker.png','heim.png','teich.png',")
R("const DG={'-':'00700'","""// Waldteich auf Insel 2: nur zum Anschauen
let teichIm=null,teichG=null;const FROSCH=['.gg...gg.','gwkg.gwkg','ggggggggg','ghhhhhhhg','.gbbbbbg.','dgbbbbbgd','dd.g.g.dd'],FF={g:'#5c9a48',d:'#37683a',h:'#86c05a',w:'#fff6d8',k:'#201a2c',b:'#dfe6a0'};
function teichBild(){const q=MW.teich;if(!q||!teichIm||q.x>camX+W||q.x+q.w<camX||q.y>camY+H||q.y+q.h<camY)return;const t=performance.now()/1000,f=Math.floor(t*9)%8,X=q.x,Y=q.y;g.drawImage(teichIm,f%4*q.w,(f>>2)*q.h,q.w,q.h,X,Y,q.w,q.h);
 const p=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(X+x),Math.round(Y+y),w,h)};
 for(const[o,c,c2]of[[0,'#e8743a','#ffd9a8'],[3.3,'#f0e6d8','#e06a3c']]){g.globalAlpha=.82;for(let i=6;i>=0;i--){const a=t*.42+o-i*.085,x=80+Math.cos(a)*11,y=91.5+Math.sin(a)*3.2+Math.sin(t*5-i*.9)*.25*i*.4;p(x-(i<4?1:0),y,i>0&&i<4?2:1,i>0&&i<4?2:1,i===6?c2:i===2?c2:c)}}g.globalAlpha=1;
 for(let k=0;k<2;k++){const u=(t/17+k*.5)%1,c=['#e8743a','#e8b03a'][k];if(u<.16){const v=u/.16;p(63+Math.sin(v*9)*5,28+v*50,Math.sin(v*14)>0?3:2,2,c)}else{const v=(u-.16)/.84;g.globalAlpha=Math.min(1,(1-v)*6);p(63-v*19,79+Math.sin(v*7)*2,3,1,c);p(64-v*19,80+Math.sin(v*7)*2,2,1,'#9a4a2c');g.globalAlpha=1}}
 const zu=t%4.3<.14||t%11<.14,puff=t%6.5<1.1&&Math.sin(t*16)>0;FROSCH.forEach((r,j)=>{for(let i=0;i<9;i++){let c=r[i];if(c==='.')continue;if(zu&&j===1&&(c==='w'||c==='k'))c='d';p(81+i,91+j,1,1,FF[c])}});if(puff){p(82,95,7,2,FF.b);p(81,95,1,1,FF.b);p(89,95,1,1,FF.b)}}
function teichTon(a,da){const q=MW.teich;if(!q)return;const d=da&&brueckT>=1?Math.hypot(q.x+77-P.x,(q.y+75-P.y)*1.2):999,n=Math.max(0,1-d/190);if(!teichG){if(!n)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),h=ac.createBiquadFilter();teichG=ac.createGain();s.buffer=noiseB;s.loop=true;s.playbackRate.value=.9;b.type='bandpass';b.frequency.value=1150;b.Q.value=.45;h.type='lowpass';h.frequency.value=2600;teichG.gain.value=0;s.connect(b);b.connect(h);h.connect(teichG);teichG.connect(out);s.start(0,Math.random())}
 teichG.gain.setTargetAtTime(a*.045*n*n,ac.currentTime,.3);if(n>.3&&Math.random()<.05){const v=vM;vM=1;tone(rnd(520,980),.07,.016*a*n,{to:rnd(1000,1500),rev:.7});vM=v}}
const DG={'-':'00700'""")
R(" if(brueckT2>0&&!ebene&&M===MW){const b=A.bruecke"," teichBild();\n if(brueckT2>0&&!ebene&&M===MW){const b=A.bruecke")
R("umgebung.mf.frequency.setTargetAtTime(330","teichTon(a,drau);umgebung.mf.frequency.setTargetAtTime(330")
# Nachts ein stiller Schimmer über dem Wasser
R("if(daheim())heimLicht();for(","if(daheim())heimLicht();if(!ebene&&!V&&dk>.1&&MW.teich)lampe(MW.teich.x+72,MW.teich.y+82,58,'#1c4a50',dk*(.9+Math.sin(now*1.1)*.1));for(")
# Alte Spielstände: was am Teichplatz stand, rückt auf das nächste freie Feld
R("function setze(n,x,y,alt){","""function teichPlatz(n,x,y){const T_=MW.teich,w=BAU[n].w||1,zu=(a,b)=>T_.zu.some(q=>q[0]===a&&q[1]===b);if(!T_||!(zu(x,y)||w>1&&zu(x+1,y)))return[x,y];const ok=(a,b)=>!gridW.has(key(a,b))&&MW.zellen.some(q=>q[0]===a&&q[1]===b);let r=null,bd=1e9;for(const[a,b,i]of MW.zellen){const d=Math.hypot(a-x,b-y);if(i===2&&d<bd&&ok(a,b)&&(w<2||ok(a+1,b))){bd=d;r=[a,b]}}return r||[x,y]}
function setze(n,x,y,alt){""")
R("for(const[n,x,y,q,inv,au]of d.geb||[]){if(!BAU[n])continue;setze(n,x,y,true);","for(const o of[...grid.values()])if(!o.geb&&MW.teich.zu.some(q=>q[0]===o.x&&q[1]===o.y))grid.delete(key(o.x,o.y));const _gb=(d.geb||[]).filter(q=>BAU[q[0]]),_am=q=>{const z=teichPlatz(q[0],q[1],q[2]);return z[0]!==q[1]||z[1]!==q[2]};for(let[n,x,y,q,inv,au]of[..._gb.filter(q=>!_am(q)),..._gb.filter(_am)]){[x,y]=teichPlatz(n,x,y);setze(n,x,y,true);")
i=s.index('const flies='); j=s.index(';',i); print(s[i:j+1][:300])
R("// Waldteich auf Insel 2: nur zum Anschauen\n","// Waldteich auf Insel 2: nur zum Anschauen\nfor(let i=0;i<9;i++)flies.push({x:MW.teich.x+20+i*13,y:MW.teich.y+50+(i*29)%52,p:i*2.3+.7});\n")
s=s.replace('Version 51','Version 52'); pg=pg.replace('Version 51','Version 52'); open('game.src.js','w').write(s); open('page.html','w').write(pg)
