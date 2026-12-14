# python3 audio.py NARRACAO.mp3 PASTA  → PASTA/voz.wav (pausas curtas, volumes por frase, 1,08x, censura) + PASTA/palavras.json
import json, sys, subprocess, os, numpy as np, scipy.io.wavfile as wf
D = os.path.dirname(os.path.abspath(__file__)); SR = 48000; VEL = 1.08
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
words = json.load(open(D + '/palavras_brutas.json', encoding='utf-8'))
# ganho por trecho (dB): gritos mais altos, sussurro audível mas claramente mais baixo
g = np.zeros(len(x))
for a, b, db in [(0, 3.72, 1.5), (3.72, 7.55, 1.5), (7.55, 10.24, 1.0), (10.24, 12.33, 0), (12.33, 16.68, 1.6), (16.68, 17.55, 1.0), (17.55, 18.42, 1.8), (18.42, 21.08, .6),
                 (21.08, 22.32, 8.5), (22.32, 25.07, 1.8), (25.07, 27.07, 2.2), (27.07, 29, 1.6)]:
    g[int(a * SR):int(b * SR)] = db
k = np.hanning(int(.05 * SR)); g = np.convolve(g, k / k.sum(), 'same'); x = x * 10 ** (g / 20)
# pausas: (início, fim, quanto fica)
cortes = []
for a, b, fica in [(.82, 1.18, .13), (3.51, 3.71, .11), (5.06, 5.21, .11), (7.37, 7.66, .12), (9.98, 10.22, .11), (11.89, 12.30, .13), (13.69, 13.88, .11), (16.36, 16.65, .13),
                   (18.13, 18.33, .11), (20.76, 21.09, .16), (21.92, 22.26, .27), (24.76, 25.08, .12), (26.78, 27.03, .12)]:
    tira = (b - a) - fica
    if tira > .005: cortes.append((a + fica / 2, a + fica / 2 + tira))
f = int(.008 * SR); partes = []; ini = 0
for a, b in cortes + [(28.22, len(x) / SR)]:
    s = x[int(ini * SR):int(a * SR)].copy(); r = np.linspace(0, 1, f); s[:f] *= r; s[-f:] *= r[::-1]; partes.append(s); ini = b
y = np.concatenate(partes)
def novo(t):
    return (t - sum(min(t, b) - a for a, b in cortes if t > a)) / VEL
y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={VEL},highpass=f=70,acompressor=threshold=-18dB:ratio=2.2:attack=8:release=120', '-f', 'f32le', '-'],
                                 input=y.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).astype(float)
W = [[w, round(novo(a), 3), round(novo(b), 3)] for w, a, b in words]
json.dump(W, open(out + '/palavras.json', 'w'), ensure_ascii=False)
np.save(out + '/voz.npy', y)
print('dur %.2f s, pico %.1f dB' % (len(y) / SR, 20 * np.log10(np.abs(y).max())))
for w, a, b in W: print(f'{a:6.2f} {b:6.2f} {w}')
