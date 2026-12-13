# uso: python3 kit3d/cenas/v915c_prep.py PASTA_EDICAO PASTA_3D  -> timing.json, tempos.js, config.json e story_915c.json
# PASTA_EDICAO tem align.json (da voz real; para rever imagens antes da voz, correr primeiro v915c_estimar.py)
import json, os, sys, shutil
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools', 'edit'))
from ptnum import merge, norm
HERE = os.path.dirname(os.path.abspath(__file__))
W, P = sys.argv[1], sys.argv[2]
A = json.load(open(W + '/align.json', encoding='utf-8'))
# o ptnum converte "cento" em 100 ("30 por 100"): junta "por cento" numa só palavra antes das legendas
L = A['words']
for i in range(len(L) - 2, -1, -1):
    if norm(L[i][0]) == 'por' and norm(L[i + 1][0]) == 'cento': L[i:i + 2] = [[L[i][0] + '\u00a0' + L[i + 1][0], L[i][1], L[i + 1][2], L[i][3]]]
json.dump(A, open(W + '/align.json', 'w', encoding='utf-8'), ensure_ascii=False)
words = merge([tuple(x) for x in L])
starts = {}
for w in words: starts.setdefault(w[3], w[1])
linhas = [round(starts[k] - 0.32, 3) for k in sorted(starts) if k >= 1]   # igual ao cap.py
def at(linha, palavra): return round([w[1] for w in words if w[3] == linha - 1 and norm(w[0]) == palavra][0] - 0.07, 3)
sub = [1.45, at(1,'fez'), at(2,'contra'), at(3,'fala'), at(4,'provedoria'), at(4,'bastonadas'), at(5,'13'), at(6,'sete'), at(7,'comente'), at(8,'história')]
DUR = round(A['dur'] - 0.02, 2)
cortes = sorted([0] + linhas + sub)
assert len(cortes) == 18, cortes
tw = at(4, 'bastonadas')
json.dump({'subcuts': sorted(sub), 'twist': {'t': tw, 'end': linhas[3], 'cut_at_end': True},
           'early_tpl': [[t, 'closeup'] for t in cortes if t < 7.0]}, open(W + '/timing.json', 'w'))
os.makedirs(P, exist_ok=True)
open(P + '/tempos.js', 'w').write('const CORTES=%s, DUR=%s;' % (json.dumps(cortes), DUR))
cfg = json.load(open(os.path.join(HERE, 'v915c_config.json'), encoding='utf-8'))
# efeitos de momento, presos às palavras
def fx(t, kind, gain=.5, pan=0.0): return {'at': round(t, 3), 'kind': kind, 'gain': gain, 'pan': pan}
c = cortes
cfg['sfx'] = [fx(c[3] + .10, 'pop', .5, -.4), fx(c[3] + .30, 'pop', .5, .4), fx(c[3] + .50, 'pop', .5), fx(c[4] + .25, 'clack', .5), fx(c[4] + .60, 'clack', .45),
              fx(at(3, 'quebras'), 'thump', .7), fx(c[7] + .42, 'clack', .6), fx(c[8] + .1, 'rustle', .5), fx(tw, 'heartbeat', .7),
              fx(at(6, 'sete'), 'chime', .5), fx(c[14] + .15, 'pop', .5, -.5), fx(c[14] + .55, 'pop', .5, .5),
              fx(c[15] + .62, 'pop', .6, -.5), fx(c[15] + .93, 'pop', .6, .5), fx(c[15] + 1.24, 'pop', .5, -.2), fx(at(7, 'envie'), 'rustle', .7)]
json.dump(cfg, open(W + '/config.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
nomes = '1A 1B 1C 2A 2B 3A 3B 4A 4B 4C 5A 5B 6A 6B 7A 7B 8A 8B'.split()
shots = [{'id': n, 'line': int(n[0]), 't': a, 'sec': round(b - a, 3)} for n, a, b in zip(nomes, cortes, cortes[1:] + [DUR])]
json.dump({'engine': 'kit3d', 'cena': 'v915c', 'dur': DUR, 'shots': shots}, open(W + '/story_915c.json', 'w'), indent=1)
print(len(cortes), 'planos; DUR', DUR, '; máximo', max(s['sec'] for s in shots), 's; mínimo', min(s['sec'] for s in shots), 's'); print(cortes)
