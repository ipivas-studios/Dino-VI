# Zwei Stücke aus dem Thema der Hymne: Sommer (leicht, Dur) und Leer (Spieluhr, langsam)
import re
s=open('/home/claude/hymne.py').read()
kopf=s[:s.index('# Aufbau')];inst=s[s.index('def raum('):s.index("R=raum(3.6")]
exec(kopf);exec(inst)
def rendere(ev,PR,VOL,PAN,T,trom,wet_,ziel,lufs,out,raumz=(2.2,.42)):
    R=raum(raumz[0],raumz[1],6500);mix=np.zeros((T,2));send=np.zeros((T,2))
    for sp,E in ev.items():
        s=tsf.Synth(samplerate=SR,gain=-6);i=s.sfload(SFP);s.program_select(0,i,0,PR[sp]);q=[]
        for t,d,n,v in E:
            h=max(0,t+rng.normal(0,.007));q+= [(h,1,n,v),(h+d,0,n,0)]
        q.sort(key=lambda a:(a[0],a[1]));o=np.zeros((T,2),np.float32);p=0
        for t,an,n,v in q:
            m=min(T,int(t*SR))
            if m>p:o[p:m]=np.frombuffer(s.generate(m-p),np.float32).reshape(-1,2);p=m
            s.noteon(0,n,v) if an else s.noteoff(0,n)
        if p<T:o[p:]=np.frombuffer(s.generate(T-p),np.float32).reshape(-1,2)
        x=o.mean(1);x=x/(np.abs(x).max()+1e-9)*VOL[sp]*.5;pa=PAN[sp];y=np.stack([x*np.cos((pa+1)*np.pi/4),x*np.sin((pa+1)*np.pi/4)],1);mix+=y;send+=y*.5
    if trom is not None:mix+=trom;send+=trom*.2
    y=mix+wet_*np.stack([fftconvolve(send[:,c],R[c])[:T] for c in(0,1)],1);y=sosfilt(butter(2,45,'high',fs=SR,output='sos'),y,axis=0)
    e=np.sqrt(np.convolve((y**2).mean(1),np.ones(4410)/4410,'same'))+1e-6;y=y*np.minimum(1,(.16/e)**.35)[:,None];n=int(2.5*SR);y[-n:]*=np.linspace(1,0,n)[:,None]
    import pyloudnorm as pl
    y=np.clip(y*10**((lufs-pl.Meter(SR).integrated_loudness(y))/20),-.97,.97);sf.write('/tmp/s.wav',y,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/s.wav','-b:a','128k','/home/claude/welt6/musik/'+out],check=True);print(out,T/SR,round(np.abs(y).max(),2))
# Dieselbe Melodie, aber in Dur: Terz, Sexte und Septime eine halbe Stufe höher
dur=lambda n:n+(1 if (n-2)%12 in(3,8,10) else 0)
BPM=126;B=60/BPM;HA2=['D','G','A','D','D','G','Em','A'];HC2=['G','A','Bm','F#m','G','A','D','D'];ev={}
def note(sp,t,d,n,v):ev.setdefault(sp,[]).append((t,d,n,int(max(1,min(127,v+rng.normal(0,5))))))
bars=0;form=[('i',HA2[:4],None),('a',HA2,A),('c',HC2,C),('a2',HA2,A),('c2',HC2,C),('e',['D','D'],None)];tr=0
total=sum(len(f[1]) for f in form);T=int((total*4*B+3)*SR);tromm=np.zeros((T,2))
def schlag(t,art,v):
    n=int({'kick':.22,'clap':.16,'shk':.06}[art]*SR);k=np.arange(n)/SR
    if art=='kick':x=np.sin(2*np.pi*np.cumsum(62*(1+1.4*np.exp(-k*40)))/SR)*np.exp(-k*16)
    elif art=='clap':x=sosfilt(butter(2,[900,4200],'band',fs=SR,output='sos'),rng.standard_normal(n))*(np.exp(-k*34)+.6*np.exp(-np.abs(k-.012)*300))
    else:x=sosfilt(butter(2,6000,'high',fs=SR,output='sos'),rng.standard_normal(n))*np.exp(-k*70)
    a=int(t*SR);e=min(T,a+n);tromm[a:e]+=(x[:e-a]*v)[:,None]
for name,H,M in form:
    for i,c in enumerate(H):
        t=bars*4*B;r,iv=ak(c);G=[r+o for o in(40,52)];voll=name in('c','a2','c2')
        gr=[50+(r+q-2)%12 for q in iv]+[62+(r-2)%12]
        if name=='e' and i==1:
            for q in gr:note('git',t,3*B,q,80);note('pad',t,3*B,q+12,60)
            bars+=1;continue
        for k,(p,an) in enumerate([(0,1),(1,.0),(1.5,.8),(2.5,.7),(3,.8),(3.5,.6)]):
            if an:
                for j,q in enumerate(gr):note('git',t+p*B+j*.011*(1 if k%2==0 else .5),.42*B*1.6,q,64+int(22*an))
        ba=26+(r-2)%12+(12 if (r-2)%12<3 else 0);
        for p in(0,1.5,2,3):note('bass',t+p*B,.7*B,ba+(7 if p==3 else 0),84)
        if voll:
            for q in iv:note('pad',t,3.9*B,62+(r+q-2)%12,58)
            for k in range(8):note('mar',t+k*B/2,.3*B,62+(r+iv[[0,1,2,1,0,2,1,2][k]]-2)%12+12,60+(k%4==0)*14)
        if name!='i':
            for k in(0,2):schlag(t+k*B,'kick',.5)
            for k in(1,3):schlag(t+k*B,'clap',.16 if name=='a' else .24)
        for k in range(8):schlag(t+k*B/2,'shk',.05+.04*(k%2))
        if M:
            x=t
            for no,d in M[i]:
                n=dur(nn(no));note('pfeif',x,d*B*.92,n+12,92);note('glock',x,d*B*.8,n+24 if n<74 else n+12,54)
                if name in('a2','c2'):note('vio',x,d*B*.95,n+12,84);note('horn',x,d*B*.9,n,70)
                x+=d*B
        bars+=1
rendere(ev,{'git':25,'bass':32,'pfeif':78,'glock':9,'mar':12,'pad':48,'vio':48,'horn':60},{'git':.75,'bass':.6,'pfeif':.42,'glock':.18,'mar':.34,'pad':.30,'vio':.42,'horn':.4},{'git':-.25,'bass':0,'pfeif':.12,'glock':.4,'mar':.35,'pad':0,'vio':-.35,'horn':.25},T,tromm,.42,None,-15,'sommer.mp3')
# Leer: nur Spieluhr und Klavier, halbes Tempo, Moll
BPM=66;B=60/BPM;ev={};b=0;H=['Dm','Bb','F','C','Dm','Bb','Gm','A','Bb','C','Dm','Dm'];MM=A+[C[0],C[1],[('D5',3),('A4',1)],[('D4',4)]];T=int((len(H)*4*B+4)*SR)
for c,M in zip(H,MM):
    t=b*4*B;r,iv=ak(c);note('kl',t,3.8*B,38+(r-2)%12,44)
    for k,p in enumerate((1,2,3)):note('kl',t+p*B,1.8*B,50+(r+iv[k%3]-2)%12,30)
    if b>3:
        for q in iv:note('str',t,3.9*B,62+(r+q-2)%12,36)
    x=t
    for no,d in M:note('uhr',x,d*B*1.2,nn(no)+12,58);x+=d*B
    b+=1
rendere(ev,{'kl':0,'uhr':10,'str':49},{'kl':.55,'uhr':.6,'str':.22},{'kl':-.12,'uhr':.12,'str':0},T,None,.8,None,-19,'leer.mp3',(4,1.1))
