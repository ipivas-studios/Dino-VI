import numpy as np,tinysoundfont as tsf,soundfile as sf,subprocess
from scipy.signal import fftconvolve,butter,sosfilt
SR=44100;BPM=104;B=60/BPM;rng=np.random.default_rng(5);SFP='/usr/share/sounds/sf2/TimGM6mb.sf2'
N={'C':0,'Db':1,'C#':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'Ab':8,'G#':8,'A':9,'Bb':10,'B':11}
def nn(s):return N[s[:-1]]+12*(int(s[-1])+1)
A=[[('D4',1.5),('E4',.5),('F4',1),('A4',1)],[('Bb4',2),('A4',1),('F4',1)],[('C5',3),('A4',.5),('Bb4',.5)],[('G4',2),('E4',1),('C4',1)],[('D4',1.5),('E4',.5),('F4',1),('A4',1)],[('D5',2),('C5',1),('Bb4',1)],[('Bb4',1.5),('A4',.5),('G4',1),('Bb4',1)],[('A4',3),('C#5',1)]]
C=[[('D5',2),('F5',2)],[('E5',2),('C5',1),('E5',1)],[('F5',2),('E5',1),('D5',1)],[('A5',3),('G5',1)],[('F5',1.5),('D5',.5),('F5',1),('Bb5',1)],[('G5',2),('E5',1),('G5',1)],[('A5',4)],[('F#5',2),('D5',2)]]
HA=['Dm','Bb','F','C','Dm','Bb','Gm','A'];HC=['Bb','C','Dm','F','Bb','C','D','D']
def ak(c):
    m=c.endswith('m');r=N[c.rstrip('m')];return r,[0,3 if m else 4,7]
# Aufbau: 8 Takte Anlauf, A, C, A einen Ton höher mit Chor, C höher
form=[('i',HA,None,0),('a',HA,A,0),('c',HC,C,0),('a2',HA,A,2),('c2',HC,C,2)]
bars=40;L=int((bars*4*B)*SR);T=L+SR*5
ev={}
def note(sp,t,d,n,v):ev.setdefault(sp,[]).append((t,d,n,int(max(1,min(127,v+rng.normal(0,3))))))
bar=0
for name,H,M,tr in form:
    big=name in('c','a2','c2');fin=name=='c2'
    for i,c in enumerate(H):
        t=bar*4*B;r,iv=ak(c);r=(r+tr)%12;dyn={'i':50+i*5,'a':78,'c':92,'a2':98,'c2':110}[name]
        # Streicher-Ostinato in Achteln und Sechzehnteln
        pat=[0,2,1,2,0,2,1,2] if not big else [0,1,2,1,0,1,2,1,0,1,2,1,0,1,2,1]
        st=4*B/len(pat)
        for k,p in enumerate(pat):
            b=36+(r-0)%12;b=b if b<44 else b-12
            note('ost',t+k*st,st*.8,b+12+iv[p],dyn+(12 if k%4==0 else -6));
            if big:note('ost2',t+k*st,st*.7,b+24+iv[p],dyn-10+(10 if k%4==0 else 0))
        b=24+r;b=b+12 if b<28 else b
        note('bass',t,4*B*.97,b+0,dyn+8);note('bass',t,4*B*.97,b+12,dyn)
        for q in iv:
            n=48+(r+q)%12
            note('pad',t,4*B*.99,n+0,dyn-14);note('pad',t,4*B*.99,n+12,dyn-20)
            if big:note('chor',t,4*B*.99,n+12,dyn+4);note('chor2',t,4*B*.99,n+12+(12 if (r+q)%12<5 else 0),dyn-4)
            if name!='i':note('pos',t,4*B*(.95 if big else .5),n-(0 if n<55 else 12)+0,dyn-6)
        if M:
            x=t
            for no,d in M[i]:
                n=nn(no)+tr;D_=d*B*.96
                note('horn',x,D_,n-(12 if name in('a','a2') and False else 0),dyn+10)
                if big:note('horn',x,D_,n-12,dyn+6);note('trp',x,D_,n,dyn-2)
                if name in('a2','c2'):note('vio',x,D_,n+12,dyn);note('chor',x,D_,n,dyn+6)
                if name=='c':note('vio',x,D_,n+(12 if n<78 else 0),dyn-8)
                if fin:note('glock',x,D_,min(100,n+12),dyn-30)
                x+=d*B
        if fin and i in(0,2,4,6):note('roeh',t,B*3,62+tr,95)
        bar+=1
PR={'ost':48,'ost2':48,'bass':43,'pad':48,'chor':52,'chor2':53,'pos':57,'horn':60,'trp':56,'vio':48,'glock':9,'roeh':14}
VOL={'ost':.75,'ost2':.5,'bass':.55,'pad':.5,'chor':.62,'chor2':.35,'pos':.5,'horn':1.05,'trp':.62,'vio':.62,'glock':.16,'roeh':.4}
PAN={'ost':-.35,'ost2':.35,'bass':.2,'pad':0,'chor':-.15,'chor2':.3,'pos':.3,'horn':-.25,'trp':.22,'vio':-.4,'glock':.4,'roeh':0}
def raum(s,tr,lp):
    n=int(SR*s);o=[]
    for _ in(0,1):
        x=rng.standard_normal(n)*np.exp(-np.arange(n)/(SR*tr));x=sosfilt(butter(2,[140,lp],'band',fs=SR,output='sos'),x);x[:int(.018*SR)]*=.1;o.append(x/np.sqrt((x**2).sum()))
    return o
R=raum(3.6,.85,5200);mix=np.zeros((T,2));send=np.zeros((T,2))
for sp,E in ev.items():
    # zwei leicht verstimmte Durchgänge, damit es nach mehreren Spielern klingt
    for de,off in((0,0),(7,.013)):
        s=tsf.Synth(samplerate=SR,gain=-6);i=s.sfload(SFP);s.program_select(0,i,0,PR[sp])
        try:s.pitchbend(0,8192+int(de/200*8192))
        except Exception:pass
        q=[]
        for t,d,n,v in E:
            h=max(0,t+off+rng.normal(0,.006));q.append((h,1,n,v));q.append((h+d,0,n,0))
        q.sort(key=lambda a:(a[0],a[1]));out=np.zeros((T,2),np.float32);p=0
        for t,an,n,v in q:
            m=min(T,int(t*SR))
            if m>p:out[p:m]=np.frombuffer(s.generate(m-p),np.float32).reshape(-1,2);p=m
            s.noteon(0,n,v) if an else s.noteoff(0,n)
        if p<T:out[p:]=np.frombuffer(s.generate(T-p),np.float32).reshape(-1,2)
        x=out.mean(1);pk=np.abs(x).max()+1e-9;x=x/pk*VOL[sp]*.5;pa=PAN[sp]*(1 if de==0 else .5);l,r=np.cos((pa+1)*np.pi/4),np.sin((pa+1)*np.pi/4);y=np.stack([x*l,x*r],1);mix+=y;send+=y*(.55 if sp in('chor','chor2','horn','vio','roeh','glock') else .3)
# Trommeln selbst gebaut: große Pauke, Taiko, Becken, Braam
def pauke(f,l,v,n_=.3):
    n=int(l*SR);t=np.arange(n)/SR;f_=f*(1+1.1*np.exp(-t*34));x=np.sin(2*np.pi*np.cumsum(f_)/SR)*np.exp(-t*4.2/l*1.6)+.35*np.sin(2*np.pi*np.cumsum(f_*1.58)/SR)*np.exp(-t*11);k=sosfilt(butter(2,[180,3800],'band',fs=SR,output='sos'),rng.standard_normal(n))*np.exp(-t*42)*n_;return np.tanh((x*.8+k*1.5)*1.5)*v*.62
def leg(t,x,pa=0,se=.4):
    a=int(t*SR);e=min(T,a+len(x));
    if a>=T:return
    l,r=np.cos((pa+1)*np.pi/4),np.sin((pa+1)*np.pi/4);y=np.stack([x[:e-a]*l,x[:e-a]*r],1);mix[a:e]+=y;send[a:e]+=y*se
def becken(l,v,auf=0):
    n=int(l*SR);t=np.arange(n)/SR;x=sosfilt(butter(2,3200,'high',fs=SR,output='sos'),rng.standard_normal(n));h=(t/l)**2.4 if auf else np.exp(-t*3.2/l*1.4);return x*h*v
for b in range(bars):
    t=b*4*B;te=0 if b<8 else 1 if b<16 else 2 if b<32 else 3
    if te==0:
        for k,v in((0,.5),(3,.26),(3.5,.3)) if b>=2 else ((0,.5),):leg(t+k*B,pauke(48,1.6,v+b*.03))
        if b>=4:
            for k in range(8):leg(t+k*B/2,pauke(88,.5,.09+.02*b*(k%2)),(-1)**k*.4)
    else:
        P=[(0,1),(1.5,.55),(2,.8),(3,.5),(3.5,.7)] if te==1 else [(0,1),(.75,.5),(1.5,.7),(2,.95),(2.75,.5),(3,.6),(3.5,.8)]
        for k,v in P:leg(t+k*B,pauke(46,1.5,v*(.55+.07*te)),0);leg(t+k*B+.012,pauke(72,.7,v*.3),.35)
        if te>=2:
            for k in range(16):leg(t+k*B/4,pauke(118+8*(k%3),.28,.10+.07*(k%4==0)+.04*(te==3),.9),(-1)**k*.55,.3)
    if b in(8,16,20,24,32,36):leg(t,becken(3.4,.30+.05*te),.2,.5);leg(t,pauke(33,3,.8),0,.6)
    if b in(7,15,23,31):
        leg(t+2*B,becken(2*B,.30,1),0,.3)
        for k in range(8):leg(t+2*B+k*B/4,pauke(80+6*k,.5,.18+.05*k),(-1)**k*.5)
wet=np.stack([fftconvolve(send[:,c],R[c])[:T] for c in(0,1)],1);y=mix+wet*.62
y=sosfilt(butter(2,34,'high',fs=SR,output='sos'),y,axis=0);y=y-.35*sosfilt(butter(1,120,'low',fs=SR,output='sos'),y,axis=0)+.9*sosfilt(butter(1,[1100,6500],'band',fs=SR,output='sos'),y,axis=0)
# Schleife: Ausklang wird vorne wieder dazugemischt
z=y[:L].copy();z[:T-L]+=y[L:T]*.9
e=np.sqrt(np.convolve((z**2).mean(1),np.ones(4410)/4410,'same'))+1e-6;g=np.minimum(1,(.20/e)**.42);z=z*g[:,None]*2.1;z=np.tanh(z*1.15)/1.05
import pyloudnorm as pl
z=z*10**((-13-pl.Meter(SR).integrated_loudness(z))/20);z=np.clip(z,-.98,.98)
sf.write('/tmp/h.wav',z,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/h.wav','-b:a','128k','/home/claude/welt6/musik/hymne.mp3'],check=True);print(L/SR,np.abs(z).max())
for a in range(0,L-9,int(8*4*B*SR)):
    s=z[a:a+int(8*4*B*SR)];S=np.abs(np.fft.rfft(s.mean(1)));f=np.fft.rfftfreq(len(s),1/SR);print(round(20*np.log10(np.sqrt((s**2).mean())),1),[round(float((S[(f>=lo)&(f<hi)]**2).sum()/(S**2).sum()),3) for lo,hi in((20,120),(120,500),(500,2000),(2000,6000),(6000,16000))])
