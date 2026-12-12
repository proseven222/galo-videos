# uso: python3 kit3d/cenas/v911_prep.py PASTA_EDICAO PASTA_3D  -> timing.json, tempos.js, config.json e story_911.json da notícia 911
import json, os, sys, shutil
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools', 'edit'))
from ptnum import merge
W, P = sys.argv[1], sys.argv[2]
A = json.load(open(W + '/align.json', encoding='utf-8'))
starts = {}
for w in merge([tuple(x) for x in A['words']]): starts.setdefault(w[3], w[1])
linhas = [round(starts[k] - 0.32, 3) for k in sorted(starts) if k >= 1]   # igual ao cap.py
sub = [1.30, 2.10, 6.25, 9.50, 13.35, 17.55, 22.10, 27.70, 31.50]          # cortes dentro da frase
DUR = round(A['dur'] - 0.02, 2)
cortes = sorted([0] + linhas + sub)
assert len(cortes) == 17, cortes
json.dump({'subcuts': sub, 'twist': {'t': 20.82, 'end': 22.10, 'cut_at_end': True},
           'early_tpl': [[t, 'closeup'] for t in cortes if t < 7.0]}, open(W + '/timing.json', 'w'))
os.makedirs(P, exist_ok=True)
open(P + '/tempos.js', 'w').write('const CORTES=%s, DUR=%s;' % (json.dumps(cortes), DUR))
shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'v911_config.json'), W + '/config.json')
nomes = '1A 1B 1C 2A 2B 3A 3B 4A 4B 5A 5B 6A 6B 7A 7B 8A 8B'.split()
shots = [{'id': n, 'line': int(n[0]), 't': a, 'sec': round(b - a, 3)} for n, a, b in zip(nomes, cortes, cortes[1:] + [DUR])]
json.dump({'engine': 'kit3d', 'cena': 'v911', 'dur': DUR, 'shots': shots}, open(W + '/story_911.json', 'w'), indent=1)
print(len(cortes), 'planos; DUR', DUR, '; máximo', max(s['sec'] for s in shots), 's')
print(cortes)
