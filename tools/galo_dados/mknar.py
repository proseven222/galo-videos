import numpy as np, subprocess, json, re
from scipy.io import wavfile
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','nar_raw.mp3','-ac','1','-ar','44100','raw.wav'],check=True)
sr,x=wavfile.read('raw.wav'); x=x.astype(np.float32)/32768
W=[]
for l in open('words_raw.txt',encoding='utf-8'):
    t,a,b=l.split(); W.append([t,float(a),float(b)])
BLEEP={'caralho.':0.56,'merda.':0.55}   # fracao da palavra que se mantem antes do piii
# bleep sobre o fim
for t,a,b in W:
    if t in BLEEP:
        c=a+(b-a)*BLEEP[t]; i0=int(c*sr); i1=int((b+0.03)*sr)
        n=np.arange(i1-i0); tone=0.16*np.sin(2*np.pi*1000*n/sr)
        env=np.minimum(1,np.minimum(n/200,(len(n)-n)/200)); x[i0:i1]=tone*env
def gapnew(t):
    if t.endswith('...'): return .24
    if re.search(r'[.?!:]$',t): return .15
    return .08
out=[]; pos=0; NW=[]
def cut(a,b):
    return x[int(a*sr):int(b*sr)]
segs=[]
for i,(t,a,b) in enumerate(W):
    prev=W[i-1][2] if i else None
    nxt=W[i+1][1] if i+1<len(W) else None
    s=a-0.04 if i==0 else a-min((a-prev)/2, gapnew(W[i-1][0])/2)
    s=max(0,s)
    e=b+0.20 if nxt is None else b+min((nxt-b)/2, gapnew(t)/2)
    segs.append((s,e))
buf=[]; pos=0.0; fade=int(0.004*sr)
for i,(s,e) in enumerate(segs):
    seg=cut(s,e).copy()
    seg[:fade]*=np.linspace(0,1,fade); seg[-fade:]*=np.linspace(1,0,fade)
    NW.append([W[i][0],round(pos+(W[i][1]-s),3),round(pos+(W[i][2]-s),3)])
    buf.append(seg); pos+=len(seg)/sr
y=np.concatenate(buf)
wavfile.write('nar_cut.wav',sr,(np.clip(y,-1,1)*32767).astype(np.int16))
json.dump(NW,open('words_cut.json','w'),ensure_ascii=False)
print('dur',round(len(y)/sr,2))
