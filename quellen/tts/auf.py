import json,os,sys,subprocess,time,re,soxr,pyloudnorm as pl,soundfile as sf
from lib import *
from scipy.signal import butter,sosfilt,fftconvolve
from speechmos import dnsmos
L=json.load(open('zeilen.json'));Z='/home/claude/tts/einzeln/';os.makedirs(Z,exist_ok=True)
# Sprecher, Tonlage (Abspielfaktor), Sprechtempo nach dem Umrechnen
BES={'K':(5,.97,.95),'R':(3,1.30,1.0),'Q':(0,1.20,1.06),'U':(4,.95,1.0),'O':(9,.98,.88),'B':(6,.93,.92),'W':(7,.95,.92),'N':(8,1.0,.93),'V':(1,1.0,.86),'H':(9,.91,.90),'M':(4,1.03,1.0),'X':(5,.97,.88),'Y':(0,1.20,.96),'P':(7,.90,1.02),'T':(9,.74,.80),'A':(9,.80,1.0)}
QUEUE_V={'Roggo. Du hast lange gebraucht.','Komm doch rein …'}
def sprech(t):
    for a,b in[('Ruhe!','Ruhe! Ruhe!'),('Rome Total War','Rohm Tohtel Wor'),('Crash Bandicoot','Kräsch Bändikuht'),('Killer Instinct 2000!','Killer Instinkt! Zwei! Tausend!'),('Dr Queues','Doktor Kjuhs'),('Dr Queue','Doktor Kjuh'),('Queue!','Kjuu!'),('Oh, Mann','Oh Mann'),('Baum fällt','Baum, fällt'),('Queue','Kjuh'),('Harry Potter 1 für die PlayStation','Harri Potter eins für die Pläistäischen'),('Champion','Tschämpjen'),('Charlie','Tscharli'),('Big Boss Bakin','Bigg Boss Bakin'),('Aldi Alex','Aldi Alex'),('MEINE','meine'),('MANFRED','Manfred'),('T-Rex','Tie-Rex'),('PLAY','Pläi'),('MANFRED!','Mannfred!'),('ß’s','s'),('Play','Pläi'),('Parry','Perri'),('Stufe 5','Stufe fünf'),('Stufe 4','Stufe vier'),('8 Jahre','acht Jahre'),('Seite 1','Seite eins'),('Seite 2','Seite zwei'),('„',''),('“',''),(' …','...'),('… ','... ')]:t=t.replace(a,b)
    return t
rng=np.random.default_rng(3)
def raum(sr,ms=230,tr=.055):
    n=int(sr*ms/1000);x=rng.standard_normal(n)*np.exp(-np.arange(n)/(sr*tr));s=butter(2,[250,5200],'band',fs=sr,output='sos');x=sosfilt(s,x);x[:int(sr*.004)]=0;return x/np.sqrt((x**2).sum())
RI=raum(44100);HALL=raum(44100,2200,.5)
def trim(x,sr):
    e=np.convolve(x**2,np.ones(441)/441,'same')**.5;i=np.where(e>max(.006,.025*e.max()))[0];return x[max(0,i[0]-int(.05*sr)):i[-1]+int(.14*sr)]
def misch(x,sr,w,t):
    x=trim(x,sr);x=sosfilt(butter(2,75,'high',fs=sr,output='sos'),x);n=int(.012*sr);x[:n]*=np.linspace(0,1,n);x[-n*3:]*=np.linspace(1,0,n*3)
    e=np.sqrt(np.convolve(x**2,np.ones(1323)/1323,'same'))+1e-6;g=np.minimum(1,(.13/e)**.33);x=x*g # sanfte Kompression
    if w=='V':
        a=soxr.resample(x,44100,int(44100*1.03));b=soxr.resample(x,44100,int(44100/.94));m=max(len(a),len(b),len(x))+sr*2;y=np.zeros(m);y[:len(x)]+=x*.8;y[900:900+len(a)]+=a*.35;y[1500:1500+len(b)]+=b*.45;y+=.38*fftconvolve(y,HALL)[:m];r=x[::-1];k=fftconvolve(r,HALL)[:len(r)+sr][::-1]*.16;y[:len(k)]+=k[:m];x=y[:int(len(x)+sr*1.6)];x[-sr:]*=np.linspace(1,0,sr)
    else:x=np.concatenate([x,np.zeros(int(.12*sr))]);x=x+.085*fftconvolve(x,RI)[:len(x)]
    if w=='P':x=sosfilt(butter(1,2600,'low',fs=sr,output='sos'),x);y=np.zeros(len(x)+int(sr*.4));y[:len(x)]=x;x=y+.20*fftconvolve(y,HALL)[:len(y)]
    if w=='T':
        N=len(x)+int(sr*2);y=np.zeros(N)
        for r_,g_,o_ in((1,.9,0),(.5,.55,500),(.94,.45,1600),(1.05,.25,2600)):
            a=soxr.resample(x,44100,int(44100/r_)) if r_!=.5 else sosfilt(butter(2,420,'low',fs=sr,output='sos'),np.interp(np.arange(len(x)),np.arange(len(x)),x)*np.sin(np.arange(len(x))*2*np.pi*46/sr))*1.6
            a=a[:N-o_];y[o_:o_+len(a)]+=g_*a
        y=y+.42*fftconvolve(y,HALL)[:N];r=y[::-1];k=fftconvolve(r,HALL)[:N][::-1]*.10;x=np.tanh((y+k)*1.5)/1.5;x[-sr:]*=np.linspace(1,0,sr)
    if w=='H': # verständlich auch auf kleinen Lautsprechern: weniger Bass, mehr Sprachbereich, wenig Hall
        x=sosfilt(butter(2,190,'high',fs=sr,output='sos'),x);x=x+1.5*sosfilt(butter(2,[1300,4200],'band',fs=sr,output='sos'),x);y=np.zeros(len(x)+int(sr*.6));y[:len(x)]=x;x=y+.07*fftconvolve(y,HALL)[:len(y)]+.14*np.interp(np.arange(len(y))*.97,np.arange(len(y)),y)
        e=np.sqrt(np.convolve(x**2,np.ones(1323)/1323,'same'))+1e-6;x=x*np.minimum(1,(.10/e)**.4)
    if w in'XYA':
        y=np.zeros(len(x)+int(sr*.9));y[:len(x)]=x;x=y+.16*fftconvolve(y,HALL)[:len(y)]+(.22*np.interp(np.arange(len(y))*.985,np.arange(len(y)),y) if w!='H' else .3*np.interp(np.arange(len(y))*.94,np.arange(len(y)),y))
    l=pl.Meter(sr,block_size=min(.4,len(x)/sr*.9)).integrated_loudness(x);x=x*10**(((-13 if w=='H' else -18)-l)/20) if np.isfinite(l) else x;return np.tanh(x*.9)/.9
def nimm(k,takes=3):
    w,t,o=L[k]
    if re.fullmatch(r'[…. ]+',t):return None
    sid,r,v=BES[w]
    if t in QUEUE_V:sid,r=0,1.12
    if o=='ernst':v*=.95
    if o in('oh','ruf'):v*=1.04
    q=sprech(t);B=None
    for n in range(takes):
        x,sr=sag(q,sid,speed=v/r*[1,.96,1.04,.92,1,.88][n%6],steps=[14,18,14,22,16,24][n%6]);y=librosa.resample(x,orig_sr=sr,target_sr=16000);m=dnsmos.run(np.clip(y,-1,1),16000);h=hoer(x,sr);g=max(gut(q,h),gut(t,h));e=len(x)/sr*r/len(t);p=g*2+float(m['ovrl_mos'])*.28+float(m['sig_mos'])*.12
        if e>.16 or e<.035:p-=.5
        if B is None or p>B[0]:B=(p,x,sr,g,float(m['ovrl_mos']),h)
        if B[3]>.93 and B[4]>(3.12 if len(t)>30 else 2.75):break
    _,x,sr,g,mo,h=B
    if r!=1:x=soxr.resample(x,int(44100),int(44100/r),quality='VHQ')
    x=misch(x.astype(float),44100,w,t);sf.write('/tmp/a.wav',x,44100);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/a.wav','-ac','1','-b:a','80k',Z+k+'.mp3'],check=True)
    return g,mo,h
if __name__=='__main__':
    t0=time.time();lim=float(sys.argv[1]);nur=sys.argv[2:] 
    for k in(nur or L):
        if not nur and os.path.exists(Z+k+'.mp3'):continue
        if time.time()-t0>lim:break
        r=nimm(k,6 if nur else 3)
        if r:print(k,L[k][0],round(r[0],2),round(r[1],2),L[k][1][:60],'|',r[2][:60] if r[0]<.85 else '',flush=True)
