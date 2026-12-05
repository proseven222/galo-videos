import subprocess,re,sys,numpy as np
src,dst,keep=sys.argv[1],sys.argv[2],float(sys.argv[3])
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]
en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
sr=44100
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout
a=np.frombuffer(raw,np.float32)
out=[];cur=0
for s,e in zip(st,en):
    if e-s<=keep: continue
    h=keep/2
    out.append(a[cur:int((s+h)*sr)]); cur=int((e-h)*sr)
out.append(a[cur:]); b=np.concatenate(out)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','128k',dst],input=b.tobytes())
print(len(b)/sr)
