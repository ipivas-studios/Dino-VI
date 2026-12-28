import numpy as np,soundfile as sf,subprocess,json,librosa
from scipy.signal import butter,sosfilt,fftconvolve
sr=44100;R=np.random.default_rng(5);L=json.load(open('zeilen.json'));K={(v[0],v[1]):k for k,v in L.items()}
t=lambda d:np.arange(int(d*sr))/sr
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
def hp(x,a):return sosfilt(butter(2,a,'high',fs=sr,output='sos'),x)
def lp(x,a):return sosfilt(butter(2,a,'low',fs=sr,output='sos'),x)
def lade(w,s):
    x,q=librosa.load('einzeln/'+K[(w,s)]+'.mp3',sr=sr);x,_=librosa.effects.trim(x,top_db=32);return x/abs(x).max()
def pit(x,f):return np.interp(np.arange(0,len(x)-1,f),np.arange(len(x)),x)
def leg(y,x,s=0,g=1):
    o=int(s*sr);n=min(len(x),len(y)-o);y[o:o+n]+=g*x[:n]
def hall(d,l=2.2):
    n=int(sr*l);h=R.standard_normal(n)*np.exp(-np.arange(n)/(sr*d));h=bp(h,250,6500);h[:int(.006*sr)]=0;return h/np.sqrt((h**2).sum())
H1=hall(.28);H2=hall(.45)
def raus(n,x,spitze=.97,drive=0):
    if drive:x=np.tanh(x/abs(x).max()*drive)
    e=int(.03*sr);x[-e:]*=np.linspace(1,0,e);x=x/abs(x).max()*spitze;sf.write('/tmp/g.wav',x,sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/g.wav','-ac','1','-b:a','112k',f'/home/claude/ger/{n}.mp3'],check=True)
    F=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/sr);print(n,round(len(x)/sr,2),'s, Anteil ab 350 Hz',round(F[f>350].sum()/F.sum(),2),'RMS dB',round(20*np.log10(np.sqrt((x**2).mean())),1))
def geigen(d,lo,hi,n,fall):
    T=t(d);y=np.zeros(len(T))
    for i in range(n):
        f=np.exp(R.uniform(np.log(lo),np.log(hi)));g=f*(1+fall*T/d)*(1+.012*np.sin(2*np.pi*R.uniform(7,13)*T+R.uniform(0,6)));p=2*np.pi*np.cumsum(g)/sr;y+=(np.sin(p)+.55*np.sin(2*p)+.38*np.sin(3*p)+.2*np.sin(5*p))*R.uniform(.6,1)*(1+.5*np.sin(2*np.pi*R.uniform(22,34)*T))
    return hp(y/n,500)*np.minimum(1,T/.006)*np.exp(-T/(d*.42))
def schlag(d=.7):
    T=t(d);return 1.3*np.sin(2*np.pi*(48*T+34*(1-np.exp(-T*18))/18))*np.exp(-T*6)+bp(R.standard_normal(len(T)),180,3200)*np.exp(-T*26)*2.4+bp(R.standard_normal(len(T)),2500,9000)*np.exp(-T*55)*1.6
def metall(d,n=16):
    T=t(d);return sum(np.sin(2*np.pi*f*T+R.uniform(0,6))*np.exp(-T*R.uniform(3,9))*R.uniform(.3,1) for f in R.uniform(700,5200,n))/n
def schrei(x,fs,d):
    y=np.zeros(int(d*sr))
    for f,g,s in fs:
        z=pit(x,f);z=np.concatenate([z,z[len(z)//3:][::-1]*.8]);z=z[:len(y)];T=np.arange(len(z))/sr;z=z*(1+.55*np.sign(np.sin(2*np.pi*73*T)));leg(y,z,s,g)
    return np.tanh(hp(y,300)*3)
def schreck(n,x,fs,lo,hi,fall):
    d=2.4;y=np.zeros(int(d*sr));leg(y,geigen(1.7,lo,hi,18,fall),0,3.2);leg(y,schrei(x,fs,1.25)*np.exp(-t(1.25)*1.1),.015,.95);leg(y,schlag(),0,.85);leg(y,metall(1.6),0,1.3);w=fftconvolve(y,H2)[:len(y)];raus(n,y+.55*w,.98,2.4)
aah=lade('R','Aah!');ruhe=lade('H','Ruhe!')
schreck('schreck1',aah,[(1.0,1,0),(1.35,.8,.02),(.62,.8,0)],900,3600,-.35)
schreck('schreck2',ruhe,[(.72,1.1,0),(1.25,.9,.01),(1.9,.6,.03)],1100,4200,.4)
schreck('schreck3',aah,[(1.7,1,0),(2.2,.7,.05),(.5,.9,0)],1500,5200,-.6)
def schritt(i):
    d=.75;y=np.zeros(int(d*sr))
    for s,g in((0,1),(.105+.012*i,.5)):
        T=t(.22);leg(y,bp(R.standard_normal(len(T)),1300+90*i,3900)*np.exp(-T*150)*1.5+bp(R.standard_normal(len(T)),260,900+60*i)*np.exp(-T*42)*2.0+np.sin(2*np.pi*(150+9*i)*T)*np.exp(-T*30)*.9+np.sin(2*np.pi*(415+23*i)*T)*np.exp(-T*48)*.7,s,g)
    T=t(.12);leg(y,bp(R.standard_normal(len(T)),1800,5200)*np.sin(np.pi*T/.12)**2*.16,.03);w=fftconvolve(y,H1)[:len(y)];raus(f'schritt{i+1}',y+.45*w,.92,1.6)
for i in range(4):schritt(i)
def schluessel():
    d=1.3;y=np.zeros(int(d*sr))
    for k in range(17):
        s=R.uniform(0,.62)*(.6+.4*R.random());T=t(.4);f0=R.uniform(2300,4700);leg(y,sum(np.sin(2*np.pi*f0*m*T)*np.exp(-T*R.uniform(16,44))*g for m,g in((1,1),(1.48,.6),(2.17,.45),(2.9,.25)))*R.uniform(.2,1),s)
    raus('schluessel',y+.3*fftconvolve(y,H1)[:len(y)],.85)
schluessel()
def atem():
    d=3.4;T=t(d);y=np.zeros(len(T))
    for s,l,a,b,g in((0,1.25,700,3400,.8),(1.5,1.7,420,2100,1)):
        q=t(l);x=bp(R.standard_normal(len(q)),a,b);r=.55+.45*np.sign(np.sin(2*np.pi*(27+4*np.sin(q*3))*q))*(.5+.5*np.sin(np.pi*q/l));leg(y,x*r*np.sin(np.pi*q/l)**1.3,s,g)
    raus('atem',y+.2*fftconvolve(y,H1)[:len(y)],.8,1.5)
atem()
def summen():
    N=[(57,.9),(60,.6),(59,.6),(57,1.1),(52,.8),(53,.6),(56,.6),(57,1.7)];d=sum(n[1] for n in N)+1.2;F=[];A=[]
    for m,l in N:
        q=int(l*sr);F.append(np.full(q,440*2**((m-69)/12)));A.append(np.minimum(1,np.minimum(np.arange(q)/(.09*sr),(q-np.arange(q))/(.12*sr))))
    f=np.concatenate(F);a=np.concatenate(A);k=int(.05*sr);f=np.convolve(np.pad(f,(k//2,k-k//2-1),'edge'),np.ones(k)/k,'valid')[:len(a)];T=np.arange(len(f))/sr;f=f*(1+.011*np.sin(2*np.pi*4.6*T))*.965;p=np.cumsum(f)/sr%1;x=(2*p-1)+.10*R.standard_normal(len(p));y=sum(bp(x,c*.86,c*1.16)*g for c,g in((420,1),(980,.62),(2350,.30)))*a;y=np.concatenate([y,np.zeros(int(1.2*sr))]);raus('summen',y+.7*fftconvolve(y,H2)[:len(y)],.8,1.3)
summen()
def herz():
    y=np.zeros(int(.62*sr))
    for s,g in((0,1),(.23,.72)):
        T=t(.25);leg(y,np.sin(2*np.pi*(62*T))*np.exp(-T*19)+.9*np.sin(2*np.pi*170*T)*np.exp(-T*34)+.8*np.sin(2*np.pi*390*T)*np.exp(-T*52)+bp(R.standard_normal(len(T)),350,1100)*np.exp(-T*70)*.9,s,g)
    raus('herz',y,.9,1.5)
herz()
