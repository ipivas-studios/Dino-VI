import json,os
L=json.load(open('/home/claude/tts/zeilen.json'));E='/home/claude/tts/einzeln/';Z='/home/claude/welt6/stimmen/'
ruf=[k for k,v in L.items() if v[2]=='ruf'];rest=[k for k,v in L.items() if v[2]!='ruf'];P=[ruf];lim=1.3e6;cur=[];s=0
for k in rest:
    if not os.path.exists(E+k+'.mp3'):continue
    n=os.path.getsize(E+k+'.mp3')
    if s+n>lim:P.append(cur);cur=[];s=0
    cur.append(k);s+=n
P.append(cur);I={}
for i,p in enumerate(P):
    b=b''
    for k in p:
        d=open(E+k+'.mp3','rb').read();I[k]=[i,len(b),len(d)];b+=d
    open(Z+f'paket{i}.mp3','wb').write(b)
json.dump(I,open('/home/claude/tts/index.json','w'),separators=(',',':'));print(len(I),[len(p) for p in P])
