from lib import *;import time
from speechmos import dnsmos
print(tts.num_speakers,tts.sample_rate)
T=['Bei euch waren das wahrscheinlich zwei Minuten. Ich wollte nur kurz gucken. Hier waren es dreißig Winter.','Das ist Dr Queues Forscherheft! Er ist echt schlau.','Dreißig Winter lang im Kreis.']
for s in range(tts.num_speakers):
    r=[];t=time.time()
    for q in T:
        x,sr=sag(q,s);h=hoer(x,sr);f=librosa.pyin(librosa.resample(x,orig_sr=sr,target_sr=16000),fmin=60,fmax=450,sr=16000)[0];y=np.clip(librosa.resample(x,orig_sr=sr,target_sr=16000),-1,1);m=dnsmos.run(y,16000);r.append((round(gut(q,h),2),int(np.nanmedian(f)),round(float(np.nanstd(f)),0),round(float(m['ovrl_mos']),2),round(float(m['sig_mos']),2),round(len(x)/sr,1)))
    print(s,r,round(time.time()-t,1));
