# python3 som.py PASTA  → PASTA/mistura.wav : voz (voz.npy) + público + efeitos sintetizados (nada de terceiros)
import json, sys, numpy as np, scipy.io.wavfile as wf
from scipy.signal import butter, sosfilt
SR = 48000; D = sys.argv[1]; DUR = 24.85; N = int(DUR * SR)
W = json.load(open(D + '/palavras.json', encoding='utf-8')); T = lambda i: W[i][1]
rng = np.random.default_rng(920)
voz = np.load(D + '/voz.npy'); voz = np.pad(voz, (0, max(0, N - len(voz))))[:N]
voz *= .70 / np.percentile(np.abs(voz), 99.9)
V = np.abs(voz).max()

t_ = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)
ruido = lambda d: rng.standard_normal(int(d * SR))
def norm(x): return x / (np.abs(x).max() + 1e-9)
def grave(d=.6, f0=110, f1=38):          # pancada grave
    t = t_(d); f = f1 + (f0 - f1) * np.exp(-t * 14); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + .35 * lp(ruido(d), 900) * np.exp(-t * 30))
def vento(d=.3, sobe=True):              # whoosh
    t = t_(d); x = ruido(d); k = t / d if sobe else 1 - t / d; y = bp(x, 300, 1500) * (1 - k) + bp(x, 1200, 6000) * k; return norm(y * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.6)
def apito(d=.45):
    t = t_(d); x = np.sin(2 * np.pi * (2850 + 140 * np.sin(2 * np.pi * 34 * t)) * t) + .25 * np.sin(2 * np.pi * 5700 * t) + .2 * bp(ruido(d), 2500, 3400)
    return norm(x * np.minimum(1, t * 90) * np.minimum(1, (d - t) * 30))
def pop(f=520, d=.12):
    t = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(f * (1 + 1.4 * t / d)) / SR) * np.exp(-t * 32) * np.minimum(1, t * 900))
def ding(f=1320, d=.6):
    t = t_(d); return norm((np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .25 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 7) * np.minimum(1, t * 600))
def tique():
    t = t_(.04); return norm((np.sin(2 * np.pi * 2100 * t) + .5 * hp(ruido(.04), 3000)) * np.exp(-t * 130))
def splash(d=.7):
    t = t_(d); x = bp(ruido(d), 500, 7000) * np.exp(-t * 6) * np.minimum(1, t * 60); g = lp(ruido(d), 40); return norm(x * (1 + 2 * np.abs(g) / (np.abs(g).max() + 1e-9)))
def multidao(d, a=.05, r=.4, lo=250, hi=2600):   # público: ruído com muitas "vozes"
    t = t_(d); x = bp(ruido(d), lo, hi) * .6
    for _ in range(26):
        f = rng.uniform(170, 620); x += .09 * np.sin(2 * np.pi * (f * t + rng.uniform(5, 30) * np.sin(2 * np.pi * rng.uniform(.3, 2) * t + rng.uniform(0, 6)))) * (.6 + .4 * np.sin(2 * np.pi * rng.uniform(.4, 3) * t + rng.uniform(0, 6)))
    return norm(x * np.minimum(1, t / a) * np.minimum(1, (d - t) / r))
def trovao(d=.9):
    t = t_(d); return norm(lp(ruido(d), 220) * np.exp(-t * 4) * np.minimum(1, t * 200) + .5 * grave(d, 90, 30))
def subida(d=1.0):
    t = t_(d); return norm((np.sin(2 * np.pi * np.cumsum(200 + 700 * (t / d) ** 2) / SR) * .4 + hp(ruido(d), 1800) * .6) * (t / d) ** 2 * np.minimum(1, (d - t) * 60))
def chora(d=.5):
    t = t_(d); f = 330 - 120 * t / d + 14 * np.sin(2 * np.pi * 7 * t); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)); return norm(lp(x, 1400) * np.minimum(1, t * 40) * np.minimum(1, (d - t) * 9))

fx = np.zeros(N)
def p(t, x, v):                          # v = pico relativo ao pico da voz
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[:N - i]; fx[i:i + len(x)] += x * v * V

p(0, vento(.36), .50); p(.34, grave(.7), .66); p(.34, multidao(.8, .02, .5, 400, 3200), .30)
for t in [1.02, 2.05, 6.58, 8.90, 10.64, 14.30, 16.80, 21.62, 23.36]: p(t - .13, vento(.26), .34)
p(T(3), pop(700), .45); p(2.05, chora(.45), .20); p(T(9) - .03, apito(.34), .34)
p(3.22, grave(.45), .55); p(3.22, vento(.3, False), .35); p(3.34, apito(.18), .25)
p(4.55, pop(430), .42)
for i in range(3): p(T(16) - .32 + i * .14, pop(560 + i * 130), .42)
p(T(16) - .04, ding(1047), .42); p(T(16) - .04, grave(.4), .48)
p(6.62, pop(300, .2), .40); p(T(21) - .03, grave(.6, 150, 45), .62); p(T(21) - .03, multidao(.9, .03, .5, 200, 1500), .30)
p(T(26) - .03, trovao(), .62)
for t in [10.68, 10.97, 11.22]: p(t, splash(.55), .26)
p(T(31) - .03, splash(.8), .46)
p(T(32) - .03, grave(.7, 160, 40), .68)
for t in [11.94, 12.42, 12.90, 13.38]: p(t, vento(.3), .25); p(t + .34, grave(.3, 180, 70), .34); p(t + .34, splash(.45), .20)
p(14.34, subida(.92), .34)
for t in [14.34, 14.56, 14.80, 15.02]: p(t, grave(.16, 80, 45), .46)
p(15.26, grave(.8), .70); p(15.30, multidao(2.6, .08, 1.0, 350, 3600), .40); p(T(40), ding(1568), .28)
p(T(45) - .05, ding(1319), .36); p(T(45) - .05, pop(800), .36)
p(18.17, vento(.35, False), .30); p(18.2, grave(.9, 60, 35), .30)
for t in [18.25, 18.58, 18.9]: p(t, grave(.14, 75, 45), .34)
p(T(51) - .24, apito(.26), .40); p(T(51) - .04, grave(.8), .50); p(T(51) + .36, multidao(1.2, .12, .7, 150, 1100), .28)
p(T(54) - .1, pop(380), .46); p(T(56) - .08, pop(470), .46)
p(T(62) - .03, pop(220, .25), .50); p(T(63) + .05, chora(.55), .24)
p(T(65) - .1, pop(620), .40); p(T(67) - .05, pop(820), .40); p(T(67), ding(1760, .5), .26); p(T(67) + .1, vento(.3), .25)
p(24.46, vento(.40, False), .48)

# público de fundo + palmas de estádio (ritmo), baixos; descem enquanto se fala
fundo = multidao(DUR, .02, .06, 180, 2200) * .17 * V
passo = 60 / 126
for k in range(int(DUR / passo) + 1):
    t = k * passo; i = int(t * SR)
    if 18.1 < t < 19.3 or 14.25 < t < 15.25: continue          # silêncio nos momentos de suspense
    x = grave(.18, 120, 55) * .20 * V if k % 2 == 0 else norm(bp(ruido(.09), 900, 3800) * np.exp(-t_(.09) * 55)) * .18 * V
    fundo[i:i + len(x)] += x[:N - i]
env = lp(np.abs(voz), 6); env = np.clip(env / (np.percentile(env, 90) + 1e-9), 0, 1)
fundo *= 1 - .45 * env; fx *= 1 - .22 * env
fundo *= .95                                             # som de estádio 5% mais baixo (pedido do João)
sus = np.ones(N); a, b = int(18.15 * SR), int(19.28 * SR); sus[a:b] = .45; k = np.hanning(int(.08 * SR)); sus = np.convolve(sus, k / k.sum(), 'same'); fundo *= sus; fx *= sus
a, b = int(18.15 * SR), int(19.12 * SR); g = np.ones(N); g[a:b] = 1.45; voz = voz * np.convolve(g, k / k.sum(), 'same')   # sussurro percetível
# censura: apito de 1 kHz sobre "raio"
a, b = int((T(1) + .03) * SR), int((W[1][2] - .03) * SR); r = int(.006 * SR); m = np.ones(N); m[a:b] = 0; m = np.convolve(m, np.ones(r) / r, 'same')
voz = voz * m + (1 - m) * .34 * np.sin(2 * np.pi * 1000 * np.arange(N) / SR)
fx *= .75
L = .62 * V; fx = np.where(np.abs(fx) > .8 * L, np.sign(fx) * (.8 * L + .2 * L * np.tanh((np.abs(fx) - .8 * L) / (.2 * L))), fx)   # efeitos nunca acima de 0,62x o pico da voz
mix = voz + fx + fundo
mix[-int(.03 * SR):] *= np.linspace(1, 0, int(.03 * SR))
def rms(x): a = x[np.abs(voz) > .03]; return 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-12)
for n, a, b in [('que raio', 0, .9), ('frase 2', 3.3, 6.5), ('desastrosa', 7.3, 8.8), ('quatro', 11.9, 14.2), ('Samu', 15.25, 16.8), ('sussurro', 18.2, 19.0), ('RUA', 19.3, 20.0), ('fecho', 23.4, 24.4)]:
    i, j = int(a * SR), int(b * SR); q = np.abs(voz[i:j]) > .03; e = lambda x: 20 * np.log10(np.sqrt(np.mean(x[i:j][q] ** 2)) + 1e-12)
    print(f'  {n:11s} voz {e(voz):6.1f}  voz acima de efeitos+fundo: {e(voz) - e(fx + fundo):5.1f} dB')
print('durante a fala: voz %.1f dB, efeitos %.1f dB, fundo %.1f dB | pico efeitos/voz %.2f' % (rms(voz), rms(fx), rms(fundo), np.abs(fx).max() / V))
wf.write(D + '/mistura.wav', SR, (mix / max(1, np.abs(mix).max() / .98)).astype(np.float32))
