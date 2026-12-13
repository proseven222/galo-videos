# leva os tempos das palavras da ElevenLabs para o áudio com as pausas encurtadas (mesmos cortes do tight_pauses.py)
import re, subprocess, json
W = '/home/claude/work/v915'
log = subprocess.run(['ffmpeg','-hide_banner','-i',W+'/nar_orig.mp3','-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
keep=0.3; cortes=[(s+keep/2, e-keep/2) for s,e in zip(st,en) if e-s>keep]
def m(t): return round(t - sum(min(max(t-a,0), b-a) for a,b in cortes), 3)
EL = """Polícia 0 0.592|arranca 0.627 0.975|tendas 1.068 1.498|em 1.556 1.602|Lisboa. 1.649 2.368|Fez 2.81 3.053|bem 3.135 3.425|ou 3.495 3.564|abusou? 3.634 4.365|Pela 5.062 5.317|casa, 5.364 5.968|protestam 6.118 6.687|há 6.734 6.78|dois 6.838 7.07|meses 7.152 7.5|contra 7.57 7.895|a 7.918 7.941|lei 7.988 8.104|das 8.15 8.301|rendas. 8.371 9.009|Um 9.334 9.474|dirigente 9.532 10.101|do 10.136 10.194|comércio 10.24 10.774|fala 10.844 11.064|em 11.088 11.134|quebras 11.192 11.587|até 11.668 11.865|trinta 11.958 12.307|por 12.353 12.492|cento. 12.539 13.131|A 13.827 13.897|um 14.048 14.106|de 14.153 14.211|novembro, 14.269 15.151|a 15.36 15.418|Provedoria 15.488 16.138|viu 16.196 16.324|bastonadas 16.37 17.055|em 17.125 17.183|quem 17.241 17.38|se 17.438 17.496|afastava. 17.52 18.379|Nessa 18.983 19.308|noite, 19.366 20.132|a 20.341 20.399|PSP 20.48 21.061|contou 21.664 22.071|treze 22.164 22.605|polícias 22.663 23.162|feridos 23.209 23.603|no 23.65 23.731|Porto. 23.789 24.404|E 25.008 25.136|o 25.217 25.24|país? 25.287 26.065|Sete 26.343 26.726|em 26.75 26.808|dez 26.877 27.121|davam 27.179 27.435|razão 27.481 27.864|ao 27.899 27.945|protesto. 27.992 28.816|Ficam 29.513 29.989|ou 30.117 30.186|saem? 30.279 30.848|Comente 31.545 32.206|e 32.357 32.508|envie 32.555 32.938|a 32.984 33.007|quem 33.065 33.193|discorda. 33.24 33.948|Siga 34.192 34.575|para 34.633 34.807|a 34.83 34.853|próxima 34.923 35.353|história 35.376 35.771|improvável! 35.84 37.199"""
F = json.load(open('/home/claude/galo-videos/news/narr.json',encoding='utf-8'))['915C'].split('\n')
lid = [i for i,l in enumerate(F) for _ in l.split()]
ws = [x.split(' ') for x in EL.split('|')]
assert len(ws) == len(lid) == sum(len(l.split()) for l in F)
assert [w[0] for w in ws] == [w for l in F for w in l.split()]
words = [[w, m(float(a)), m(float(b)), i] for (w,a,b),i in zip(ws,lid)]
dur = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',W+'/nar.mp3'],capture_output=True,text=True).stdout)
json.dump({'lines':F,'words':words,'dur':dur}, open(W+'/align.json','w'), ensure_ascii=False)
print('dur', dur, 'últimas', words[-3:])
