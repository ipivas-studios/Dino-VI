import time;from auf import *
t=time.time();x,sr=sag('Dreißig Winter lang im Kreis.',5,steps=14);a=time.time();y=librosa.resample(x,orig_sr=sr,target_sr=16000);dnsmos.run(np.clip(y,-1,1),16000);b=time.time();hoer(x,sr);c=time.time();hoer(x,sr);d=time.time();print(a-t,b-a,c-b,d-c)
