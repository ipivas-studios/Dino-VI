import json,os,glob,hashlib
L=json.load(open('/home/claude/tts/zeilen.json'));E='/home/claude/tts/einzeln/';Z='/home/claude/welt6/stimmen/'
ruf=[k for k,v in L.items() if v[2]=='ruf'];rest=[k for k,v in L.items() if v[2]!='ruf'];P=[ruf];lim=1.3e6;cur=[];s=0
for k in rest:
    if not os.path.exists(E+k+'.mp3'):continue
    n=os.path.getsize(E+k+'.mp3')
    if s+n>lim:P.append(cur);cur=[];s=0
    cur.append(k);s+=n
P.append(cur);I={};N=[]
for f in glob.glob(Z+'paket*.mp3'):os.remove(f)
for i,p in enumerate(P):
    b=b''
    for k in p:
        d=open(E+k+'.mp3','rb').read();I[k]=[i,len(b),len(d)];b+=d
    N.append(f'{i}-{hashlib.sha1(b).hexdigest()[:8]}');open(Z+f'paket{N[-1]}.mp3','wb').write(b)
json.dump(N,open('/home/claude/tts/namen.json','w'))
json.dump(I,open('/home/claude/tts/index.json','w'),separators=(',',':'));print(len(I),[len(p) for p in P])
