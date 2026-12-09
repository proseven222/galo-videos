import numpy as np, json, subprocess
from scipy.io import wavfile
from scipy.signal import butter, lfilter
sr=44100
w=json.load(open('words.json'))
S=lambda i:w[i][1]; E=lambda i:w[i][2]
rate,v=wavfile.read('nar.wav'); v=v.astype(np.float32)/32768
if v.ndim>1: v=v.mean(1)
N=len(v)+int(.3*sr); out=np.zeros(N,np.float32); out[:len(v)]+=v
rng=np.random.default_rng(3)
def add(sig,t,g=1.0):
    i=int(t*sr); j=min(N,i+len(sig)); 
    if i<N: out[i:j]+=sig[:j-i]*g*0.6
def hp(x,fc): b,a=butter(2,fc/(sr/2),'high'); return lfilter(b,a,x)
def lp(x,fc): b,a=butter(2,fc/(sr/2),'low'); return lfilter(b,a,x)
def thud(dur=.5):
    t=np.arange(int(dur*sr))/sr; f=70*np.exp(-t*6)+38
    s=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*7)
    n=lp(rng.standard_normal(len(t)),900)*np.exp(-t*40)*.5
    return (s+n).astype(np.float32)
def click(dur=.03):
    t=np.arange(int(dur*sr))/sr; return (hp(rng.standard_normal(len(t)),2500)*np.exp(-t*160)).astype(np.float32)
def whoosh(dur=.28):
    t=np.arange(int(dur*sr))/sr; n=rng.standard_normal(len(t)); 
    env=np.sin(np.pi*t/dur)**2; x=hp(lp(n,5000),500)*env; return x.astype(np.float32)
def pop(dur=.12):
    t=np.arange(int(dur*sr))/sr; return (np.sin(2*np.pi*(520+900*np.exp(-t*30))*t)*np.exp(-t*30)).astype(np.float32)
def stamp(): return thud(.35)*1.0
# golpes
for i,g in [(12,.5),(22,.9),(39,1.1),(66,.9),(73,.8),(79,.9)]: add(thud(),S(i)-.02,g*.55)
add(thud(),E(90)-.02,.5)
# cortes de cena
cuts=[S(13),S(18),S(25),S(31),S(38),S(42),S(48),S(54),S(61),S(67),S(72),S(74),S(80),S(88)+.0,S(91),S(101)]
for c in cuts: add(whoosh(),c-.1,.22)
# contadores
def ticks(a,b,step=.05,g=.18):
    t=a
    while t<b: add(click(),t,g); t+=step
ticks(S(18)-.05,E(21)-.05); ticks(S(28)-.05,E(30)); ticks(S(35)-.1,E(37)-.05,.06); ticks(S(54)-.05,E(60)-.05); ticks(S(80)+.2,E(87)-.1,.06)
# pops icones e cruzes
for i in (43,44,45,47): add(pop(),S(i)-.05,.3); add(thud(.25),S(i)+.3,.25)
# pop no gancho
add(thud(),0.0,.5)
# base: drone
t=np.arange(N)/sr
dr=(np.sin(2*np.pi*55*t)*.5+np.sin(2*np.pi*82.4*t)*.3+np.sin(2*np.pi*110*t+np.sin(t*.7))*.2)*(0.7+0.3*np.sin(2*np.pi*.25*t))
dr=lp(dr,300)*np.minimum(1,t/1.5)*np.minimum(1,(t[-1]-t)/1.0)
pulse=(np.sin(2*np.pi*2*t)>.98).astype(np.float32)  # nada audivel
out+=dr.astype(np.float32)*0.07
m=np.max(np.abs(out)); print('peak',m)
out=out/max(1,m/.95)
wavfile.write('mix.wav',sr,(np.clip(out,-1,1)*32767).astype(np.int16))
print('dur',N/sr)
