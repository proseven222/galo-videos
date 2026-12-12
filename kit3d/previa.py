#!/usr/bin/env python3
"""Uso: python3 kit3d/previa.py kit3d/cenas/CENA.js PASTA_3D PASTA_EDICAO t1 t2 ...
Fotogramas 3D com título, legendas, etiquetas e marca de água (precisa de caps.ass na PASTA_EDICAO, feito pelo cap.py).
Grava folha1.jpg, folha2.jpg... (10 por folha) na PASTA_EDICAO."""
import subprocess,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cena,D,W=[os.path.abspath(p) for p in sys.argv[1:4]]
T=[float(x) for x in sys.argv[4:]]; F=[str(int(round(t*30))) for t in T]
subprocess.run(['python3',R+'/kit3d/build.py',cena,D],check=True)
subprocess.run(['node',R+'/kit3d/render.js',D,'stills',*F],check=True)
for t,f in zip(T,F):
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'{D}/st_{f}.jpg','-i',R+'/tools/edit/galo_logo.webp','-filter_complex',
      f'[0]setpts={t}/TB,ass=caps.ass[b];[1]scale=170:-1,format=rgba,colorchannelmixer=aa=0.55[w];[b][w]overlay=W-w-44:150','-frames:v','1','-q:v','3',f'{W}/p_{f}.jpg'],cwd=W,check=True)
def folha(nome,fs,col):
    n=len(fs); ins=sum([['-i',f'{W}/p_{f}.jpg'] for f in fs],[])
    fc=''.join(f'[{i}]scale=360:-1[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))
    lay='|'.join(f'{(i%col)*366}_{(i//col)*646}' for i in range(n))
    subprocess.run(['ffmpeg','-y','-v','error',*ins,'-filter_complex',fc+f'xstack=inputs={n}:layout={lay}:fill=white','-frames:v','1','-q:v','3',f'{W}/{nome}.jpg'],check=True)
for k in range(0,len(F),10): folha(f'folha{k//10+1}',F[k:k+10],5)
