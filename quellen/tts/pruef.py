import json,glob,os,librosa,numpy as np
from speechmos import dnsmos
L=json.load(open('zeilen.json'));Z='../welt6/stimmen/';A={};tot=0
for k,(w,t,o) in L.items():
    p=Z+k+'.mp3'
    if not os.path.exists(p):print('fehlt',w,t);continue
    x,sr=librosa.load(p,sr=16000);tot+=len(x)/sr;A.setdefault(w,[]).append((len(x)/sr/len(t),np.abs(x).max(),x))
for w,a in A.items():
    x=np.concatenate([q[2] for q in a[:6]]);f=librosa.pyin(x,fmin=60,fmax=600,sr=16000)[0];print(w,len(a),'F0',int(np.nanmedian(f)),'streu',int(np.nanstd(f)),'mos',round(float(dnsmos.run(np.clip(x,-1,1),16000)['ovrl_mos']),2),'max',round(max(q[1] for q in a),2),'s/Zeichen',round(np.median([q[0] for q in a]),3))
print(round(tot/60,1),'min',sum(os.path.getsize(f) for f in glob.glob(Z+'*'))/1e6,'MB')
