# uso: python3 align_tight.py N RAW.mp3 TIGHT.mp3 NARR.json OUT_align.json [KEEP=0.4]
# Alinhamento para narrações com pausas encurtadas (tight_pauses.py), do vídeo 31 em diante.
# O align.py precisa das pausas naturais para distinguir fim de frase de vírgula; no áudio encurtado
# todas as pausas ficam iguais (0,4 s) e o alinhamento desliza. Por isso: alinha-se o áudio BRUTO
# (audio/raw/vNN.mp3) e depois mapeiam-se os tempos para o áudio encurtado, repetindo os mesmos
# cortes que o tight_pauses.py fez (mesma deteção de silêncio, mesmo KEEP).
import json, os, re, subprocess, sys
N, RAW, TIGHT, NARR, OUT = sys.argv[1:6]
KEEP = float(sys.argv[6]) if len(sys.argv) > 6 else 0.4
HERE = os.path.dirname(os.path.abspath(__file__))
tmp = OUT + '.raw.json'
r = subprocess.run([sys.executable, os.path.join(HERE, 'align.py'), N, RAW, NARR, tmp], capture_output=True, text=True)
print(r.stdout.strip().split('\n')[0] if r.stdout else r.stderr[-800:])
if r.returncode: sys.exit(r.returncode)
A = json.load(open(tmp)); os.remove(tmp)
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', RAW, '-af', 'silencedetect=noise=-38dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
cuts = [(s + KEEP / 2, e - KEEP / 2) for s, e in zip(st, en) if e - s > KEEP]   # trechos retirados (igual a tight_pauses.py)
def m(t):
    off = 0.0
    for a, b in cuts:
        if t >= b: off += b - a
        elif t > a: return round(a - off, 3)
        else: break
    return round(t - off, 3)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', TIGHT], capture_output=True, text=True).stdout)
A['words'] = [[w[0], m(w[1]), m(w[2]), w[3]] for w in A['words']]
A['end'] = m(A['end']) if isinstance(A.get('end'), (int, float)) else A.get('end')
A['silences'] = [[m(s), m(e), round(m(e) - m(s), 3)] for s, e, *_ in A.get('silences', [])]
A['dur'] = round(dur, 3)
json.dump(A, open(OUT, 'w'), ensure_ascii=False)
# verificação: cada frase começa depois de uma pausa real no áudio encurtado
L = {}
for w in A['words']: L.setdefault(w[3], [w[1], w[2]]); L[w[3]][1] = w[2]
for k in sorted(L): print(f"L{k+1}: {L[k][0]:6.2f}-{L[k][1]:6.2f}")
print('dur', A['dur'], '| ultima palavra', A['words'][-1][2])
