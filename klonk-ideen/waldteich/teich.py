# Waldteich auf Insel 2: eigenes Motiv an der Klippe, 8 Bilder, nur zum Anschauen
import numpy as np, math, random, json, shutil, os
from PIL import Image, ImageDraw
import scipy.ndimage as ni
if not os.path.exists('boden_ohne_teich.png'): shutil.copy('site/boden.png','boden_ohne_teich.png'); shutil.copy('map.json','map_ohne_teich.json')
X0,Y0,BW_,BH_=990,300,144,126; N_=8
hx=lambda h:tuple(int(h[i:i+2],16) for i in(0,2,4)); hs=lambda *a:[hx(h) for h in a]
R=random.Random(11); rg=np.random.default_rng(11)
def no(s):
    a=ni.gaussian_filter(rg.random((BH_,BW_)),s); return (a-a.mean())/a.std()
full=Image.open('boden_ohne_teich.png').convert('RGBA'); base=np.array(full.crop((X0,Y0,X0+BW_,Y0+BH_)))[...,:3].copy()
Y,X=np.mgrid[0:BH_,0:BW_].astype(float); n2,n4,n8=no(2),no(4),no(8)
CX,CY,RX,RY=70,80,43,25 # Mitte in Ausschnittkoordinaten
e=((X-CX)/RX)**2+((Y-CY)/RY)**2+n4*.05+n8*.03; pond=(e<1)&(Y>61+((X-CX)/34)**2*3+n4*.5)
pond=ni.binary_opening(pond,iterations=2); lb,k=ni.label(pond); pond=lb==np.argmax(np.bincount(lb.ravel())[1:])+1
dist=ni.distance_transform_edt(~pond); inn=ni.distance_transform_edt(pond); img=base.astype(float)
# feuchtes, grünes Ufer
GR=hs('2f4a35','41663c','5c8445','7fa24e','a6bd62'); lum=base@np.array((.3,.59,.11)); qi=np.clip(np.digitize(lum+n2*9,(62,92,118,146)),0,4); gr=np.array(GR)[qi]
land=(Y>62)&~pond; m=land&(dist+n4*3.2+n2*1.2<12); img[m]=gr[m]
m=land&(dist<2.2+n2*.5); img[m]=hx('3a3a34')
im=Image.fromarray(img.astype('uint8')); d=ImageDraw.Draw(im)
# gemauerter Rücken bis zum Wasser
back=(Y>49)&(Y<66)&~pond&(np.abs(X-CX)<40)&(dist<14)&(Y<62+((X-CX)/34)**2*3+1.5)
ST=hs('2a2740','3b3752','554f6a','777089','a39cae')
a=np.array(im); a[back]=ST[1]; im=Image.fromarray(a); d=ImageDraw.Draw(im)
def stein(x,y,w,h,hell=0,moos=False):
    d.ellipse((x-w,y-h,x+w,y+h),fill=ST[0]); d.ellipse((x-w+1,y-h,x+w-1,y+h-1),fill=ST[2]); d.ellipse((x-w+1,y-h,x+w-3,y+h-3),fill=ST[3])
    if w>3: d.line((x-w+3,y-h+1,x+w-5,y-h+1),fill=ST[4]); d.point((x-w+2,y-h+2),fill=ST[4])
    if w>5: d.line((x+1,y-1,x+3,y+1),fill=ST[2])
    if moos:
        for i in range(-w+1,w-1): d.line((x+i,y-h-(i%3==0),x+i,y-h+R.choice((0,1,1,2))),fill=R.choice(GR[1:4]))
for j,y in enumerate((53,58)):
    x=CX-40+j*5
    while x<CX+40:
        w=R.randint(8,13)
        yy=y+int(((x+w/2-CX)/34)**2*3)
        if back[min(BH_-1,yy),min(BW_-1,int(x+w/2))] : d.rectangle((x,yy-2,x+w-2,yy+2),fill=ST[2]); d.line((x+1,yy-2,x+w-3,yy-2),fill=ST[3]); d.line((x,yy+2,x+w-2,yy+2),fill=ST[0]); d.point((x,yy-2),fill=ST[1]); d.point((x+w-2,yy-2),fill=ST[1])
        x+=w
# Moos und Ranken an der Wand
def moos(x,y,w,l):
    for i in range(-w,w+1):
        h=int((1-(i/(w+.5))**2)*l*R.uniform(.45,1.1))+1
        for k in range(h): d.point((x+i,y+k),fill=GR[min(4,max(0,3-int(3*k/max(1,l))+(R.random()<.25)-(R.random()<.25)))])
    for i in range(-w,w,2): d.point((x+i,y-1),fill=GR[R.choice((3,4))])
moos(34,31,5,15); moos(47,29,9,21); moos(58,30,4,11); moos(112,29,6,15); moos(29,49,4,8)
for x,l in((40,24),(53,26),(108,20)):
    for k in range(l): d.point((x+int(1.6*math.sin(k*.45+x)),29+k),fill=GR[1 if k%5 else 3]); k%4==2 and d.point((x+int(1.6*math.sin(k*.45+x))+(1 if k%8==2 else -1),29+k),fill=GR[3])
boden=np.array(im)
# Wasserton: hinten dunkel, vorn hell
WT=hs('16303e','1d4452','276068','35807a','57a08a','8cc3a2')
yr=(Y-62)/(CY+RY-62); tiefe=yr*3.3+n4*.34+n8*.42-np.clip(5-inn,0,5)*0
def wasser(fr):
    p=fr/N_*2*math.pi; t=tiefe+.26*np.sin(X/6.5+Y/3.1+p)+.2*np.sin(X/11-Y/4-p); i=np.clip(np.digitize(t,(.55,1.35,2.2,3.0)),0,4)
    w=np.array(WT)[i]; w[(inn<=1.6)&(yr<.35)]=WT[3]; w[(inn<=1.5)&(yr>=.35)]=WT[5]
    w[(inn>1.5)&(inn<2.6)&(yr>.45)]=WT[4]; return w
def halm(d,x,y,h,b,c,c2):
    for k in range(h):
        u=k/h; xx=x+b*u*u; w=1 if u<.6 else 0; d.line((xx-w*.6,y-k,xx+w*.6,y-k),fill=c if u<.7 else c2)
def rohr(d,x,y,h,b):
    for k in range(h): d.point((x+round(b*(k/h)**2),y-k),fill=GR[2])
    xx=x+b; d.rectangle((xx-1,y-h-6,xx+1,y-h),fill=hx('6b3f2c')); d.line((xx-1,y-h-6,xx-1,y-h-1),fill=hx('a06440')); d.line((xx,y-h-9,xx,y-h-7),fill=hx('c9b070'))
def blatt(d,x,y,w,bl=None):
    d.ellipse((x-w,y-w//2+1,x+w,y+w//2+1),fill=WT[0]); d.ellipse((x-w,y-w//2,x+w,y+w//2),fill=GR[2]); d.ellipse((x-w+1,y-w//2,x+w-2,y+w//2-1),fill=GR[3]); d.polygon([(x,y),(x+w,y-2),(x+w,y+1)],fill=WT[2]); d.line((x-w+2,y,x,y),fill=GR[4])
    if bl: d.rectangle((x-3,y-4,x+1,y-1),fill=hx('e88fb0')); d.line((x-2,y-5,x,y-5),fill=hx('ffc4d6')); d.point((x-4,y-3),fill=hx('ffc4d6')); d.point((x+2,y-3),fill=hx('ffc4d6')); d.rectangle((x-2,y-3,x,y-3),fill=hx('fff0c0'))
HO=hs('3b2430','6a4234','96633f','c48d55','e6b878'); LX,LY,UY=77,47,79 # Kante der Rinne, Aufschlag
strang=np.random.default_rng(4).random((32,11)); strang=ni.gaussian_filter(strang,(2.6,.45),mode='wrap'); strang=(strang-strang.mean())/strang.std()
RU=np.random.default_rng(7).random(40)
bilder=[]
for fr in range(N_):
    p=fr/N_; a=boden.copy(); w=wasser(fr); a[pond]=w[pond]
    # Ringe
    for k in range(3):
        u=(p+k)/3; r=5+u*33; q=np.hypot(X-LX,(Y-UY)*2.0); ring=pond&(inn>2)&(np.abs(q-r)<(1.3-.5*u))&(n2+1.4*np.sin(np.arctan2(Y-UY,X-LX)*3+k*2)>-.9+u*1.5); a[ring]=hx('cfeadb') if u<.3 else WT[5] if u<.62 else WT[4]
    im=Image.fromarray(a); d=ImageDraw.Draw(im)
    for k in range(9): # Glitzern
        s=math.sin((p+RU[k])*2*math.pi); x=CX-34+int(RU[k+9]*66); y=72+int(RU[k+18]*26); l=int(s*3.4)
        if l>0 and 0<=x-l and pond[y,x] and inn[y,x]>4: d.line((x-l,y,x+l,y),fill=hx('d8f0dc') if l>2 else WT[5])
    # Seerosen wippen
    wi=lambda o:int(round(.5+.5*math.sin(2*math.pi*(p+o))))
    blatt(d,46,90+wi(0)*0,7,1); blatt(d,57,95,5); blatt(d,37,82,5); blatt(d,98,86,6)
    # Loch in der Wand mit Steinbogen, Holzrinne
    d.ellipse((85,27,102,45),fill=ST[0]); 
    for q in range(8):
        t=math.pi+q/7*math.pi; x,y=93.5+9*math.cos(t),37+10*math.sin(t); d.ellipse((x-3,y-2.5,x+3,y+2.5),fill=ST[1]); d.ellipse((x-2,y-2.5,x+2,y+1.5),fill=ST[3]); d.line((x-1,y-2,x+1,y-2),fill=ST[4])
    d.ellipse((87,31,100,46),fill=hx('14121f'))
    d.line((86,46,92,59),fill=HO[0],width=4); d.line((86,46,91,58),fill=HO[1],width=2) # Stütze
    d.polygon([(95,34),(100,38),(83,51),(83,47)],fill=HO[0]); d.polygon([(95,35),(99,38),(83,50),(82,47)],fill=HO[2]); d.line((95,35,82,46),fill=HO[4]); d.line((98,39,84,50),fill=HO[1]) # vordere Wange
    d.polygon([(90,33),(95,35),(82,46),(73,46),(73,44)],fill=hx('3f7f8e')) # Wasser in der Rinne
    for k in range(5):
        u=((p+k/5)%1)**1.0; x=92-u*16; y=34.5+u*10+(k%3-1)*1.2; d.line((x+2.5,y-1.8,x-1.5,y+1),fill=hx('e6f6f0') if k%2 else hx('a5d6d6'))
    d.polygon([(89,31),(91,33),(73,45),(70,44),(70,41)],fill=HO[2]); d.line((89,31,70,41),fill=HO[4]); d.line((91,34,73,45),fill=HO[1]); d.rectangle((69,41,71,46),fill=HO[3]); d.rectangle((82,46,84,51),fill=HO[3]); d.line((69,46,71,46),fill=HO[0]); d.line((82,51,84,51),fill=HO[0])
    # Fall
    a=np.array(im)
    for c in range(11):
        top=LY-2+(1 if c in(0,10) else 0)
        for y in range(top,UY+1):
            u=(y-top)/(UY-top); x=int(round(LX-5+c-(1-(1-min(1,u*3))**2)*1.6+(c-5)*.09*u*3)); v=strang[int(y-fr*4)%32,c]
            if y<top+3: col=(240,250,246) if v>-.4 else (165,214,214)
            elif v>.75: col=(244,252,248)
            elif v>.05: col=(176,222,220)
            elif v>-.75: col=(96,164,176)
            elif c in(0,1,9,10) or u>.8: continue
            else: col=(58,118,136)
            a[y,x]=col
    im=Image.fromarray(a); d=ImageDraw.Draw(im)
    for k in range(13): # Gischt
        u=(p*(1+k%2)+RU[k+20])%1; x=LX-2+(k-6)*1.15+(k-6)*u*.5; y=UY+1+math.sin(k*2.1)*2-math.sin(u*math.pi)*(2+RU[k]*3.5); s=1 if u<.6 else 0; d.ellipse((x-s,y-s*.6,x+s,y+s*.6),fill=hx('f6fffa') if k%3 else hx('b6dede'))
    d.line((LX-8,UY+3,LX-3,UY+4),fill=hx('e6f6f0')); d.line((LX+1,UY+4,LX+6,UY+3),fill=hx('e6f6f0'))
    # Pflanzen wiegen sich
    sw=lambda o:round(1.2*math.sin(2*math.pi*(p+o)))
    for x,y,h,b in((31,75,13,-4),(33,75,18,-1),(36,74,15,3),(107,76,12,-2),(110,77,17,2),(113,78,12,5)): halm(d,x,y,h,b+sw(x*.07),GR[1] if x%2 else GR[2],GR[3])
    rohr(d,29,80,17,-2+sw(.1)); rohr(d,34,79,22,1+sw(.25)); rohr(d,112,82,20,2+sw(.4))
    # Steine und Gras vorn
    for x,y,w_,h_,mo in((27,86,7,5,1),(33,93,6,4,0),(41,100,8,5,1),(52,104,6,4,0),(64,106,8,5,0),(76,106,5,3,0),(85,103,8,6,1),(96,99,6,4,0),(104,93,8,6,1),(113,86,6,5,0),(70,101,3,2,0),(47,108,3,2,0),(92,107,3,2,0)): stein(x,y,w_,h_,moos=mo)
    for x,y,h,b in((22,91,8,-3),(24,91,11,0),(26,92,7,3),(57,109,7,-3),(59,109,10,0),(61,109,6,3),(99,105,8,-2),(101,105,11,1),(103,105,7,4),(118,91,8,-1),(120,91,10,3)): halm(d,x,y,h,b+(sw(x*.05)//2),GR[2],GR[4])
    for x,y,c in((19,96,'ffe9a8'),(37,108,'e7c2e8'),(40,110,'e7c2e8'),(108,103,'ffe9a8'),(79,112,'f4f0e4'),(82,111,'f4f0e4')): d.rectangle((x-1,y,x+1,y),fill=hx(c)); d.line((x,y-1,x,y+1),fill=hx(c)); d.point((x,y),fill=hx('e0a040')); d.line((x,y+2,x,y+3),fill=GR[1])
    bilder.append(np.array(im))
# nur Veränderungen gegenüber dem Boden
al=np.zeros((BH_,BW_),bool)
for b in bilder: al|=(b!=base).any(-1)
al=ni.binary_fill_holes(al)
sheet=Image.new('RGB',(BW_*4,BH_*2))
for i,b in enumerate(bilder): sheet.paste(Image.fromarray(b),(i%4*BW_,i//4*BH_))
q=np.array(sheet.quantize(128,dither=0).convert('RGB')); aa=np.tile(al,(2,4)); out=np.dstack([q,aa.astype('uint8')*255]); out[~aa]=0
Image.fromarray(out,'RGBA').save('site/teich.png',optimize=True)
g=np.array(full); g[Y0:Y0+BH_,X0:X0+BW_,:3][al]=bilder[0][al]; Image.fromarray(g).save('site/boden.png',optimize=True)
# Karte: Wasser und Ufersteine nicht begehbar, dort wächst und steht nichts
M=json.load(open('map_ohne_teich.json')); cw=M['cw']; zu=ni.binary_dilation(pond,iterations=4)|(back)
for x,y in((27,86),(41,100),(64,106),(85,103),(104,93),(113,86)): zu|=((X-x)/8)**2+((Y-y)/5)**2<1
W_=[list(r) for r in M['walk']]
for j in range(len(W_)):
    for i in range(len(W_[0])):
        y,x=j*cw+cw//2-Y0,i*cw+cw//2-X0
        if 0<=x<BW_ and 0<=y<BH_ and zu[y,x]: W_[j][i]='0'
M['walk']=[''.join(r) for r in W_]; T=24; felder=[]
for gx in range(M['gx']):
    for gy in range(M['gy']):
        x,y=M['ox']+gx*T-X0,M['oy']+gy*T-Y0
        if x+T>0 and y+T>0 and x<BW_ and y<BH_ and zu[max(0,y):y+T,max(0,x):x+T].any(): felder.append([gx,gy])
fs={tuple(f) for f in felder}; M['zellen']=[z for z in M['zellen'] if (z[0],z[1]) not in fs]
M['gras']=[q_ for q_ in M['gras'] if not(0<=q_[0]-X0<BW_ and 0<=q_[1]-Y0<BH_ and al[int(q_[1]-Y0),int(q_[0]-X0)])]
M['teich']={'x':X0,'y':Y0,'w':BW_,'h':BH_,'zu':felder}; json.dump(M,open('map.json','w'),separators=(',',':')); print(felder,pond.sum())
s=Image.fromarray(g).convert('RGB').crop((940,290,1180,440)); s.resize((1440,900),0).save('/tmp/t.png')
