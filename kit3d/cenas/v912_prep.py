# uso: python3 kit3d/cenas/v912_prep.py PASTA_EDICAO PASTA_3D  -> timing.json, tempos.js, config.json e story_912.json da notícia 912
import json, os, sys, shutil
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools', 'edit'))
from ptnum import merge, norm
W, P = sys.argv[1], sys.argv[2]
A = json.load(open(W + '/align.json', encoding='utf-8'))
words = merge([tuple(x) for x in A['words']])
starts = {}
for w in words: starts.setdefault(w[3], w[1])
linhas = [round(starts[k] - 0.32, 3) for k in sorted(starts) if k >= 1]   # igual ao cap.py
def at(linha, palavra): return round([w[1] for w in words if w[3] == linha - 1 and norm(w[0]) == palavra][0] - 0.07, 3)
sub = [1.45, at(2,'foram'), at(2,'confirma'), at(3,'no'), at(3,'ao'), at(4,'num'), at(5,'buscas'), at(6,'mergulhadores'), at(6,'70'), at(7,'causa'), at(8,'famílias')]
DUR = round(A['dur'] - 0.02, 2)
cortes = sorted([0] + linhas + sub)
assert len(cortes) == 19, cortes
tw = at(6, 'mergulhadores')
json.dump({'subcuts': sorted(sub), 'twist': {'t': tw, 'end': at(6, '70'), 'cut_at_end': True},
           'early_tpl': [[t, 'closeup'] for t in cortes if t < 7.0]}, open(W + '/timing.json', 'w'))
os.makedirs(P, exist_ok=True)
open(P + '/tempos.js', 'w').write('const CORTES=%s, DUR=%s;' % (json.dumps(cortes), DUR))
shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'v912_config.json'), W + '/config.json')
nomes = '1A 1B 2A 2B 2C 3A 3B 3C 4A 4B 5A 5B 6A 6B 6C 7A 7B 8A 8B'.split()
shots = [{'id': n, 'line': int(n[0]), 't': a, 'sec': round(b - a, 3)} for n, a, b in zip(nomes, cortes, cortes[1:] + [DUR])]
json.dump({'engine': 'kit3d', 'cena': 'v912', 'dur': DUR, 'shots': shots}, open(W + '/story_912.json', 'w'), indent=1)
print(len(cortes), 'planos; DUR', DUR, '; máximo', max(s['sec'] for s in shots), 's'); print(cortes)
