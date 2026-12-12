# uso: python3 kit3d/cenas/v29_prep.py PASTA  -> corrige align.json (1 palavra mal alinhada) e grava timing.json e tempos.js do v29
import json, sys, os
W = sys.argv[1]; A = json.load(open(W + '/align.json', encoding='utf-8')); w = A['words']
i = next(k for k, x in enumerate(w) if x[0] == 'Na' and x[3] == 4)
j = next(k for k, x in enumerate(w) if x[0].startswith('grutas') and x[3] == 3)
def spread(ws, a, b):
    wl = [len(x[0].strip('.,')) + 1.5 for x in ws]; t = a
    for x, l in zip(ws, wl):
        d = (b - a) * l / sum(wl); x[1] = round(t, 3); x[2] = round(t + d, 3); t += d
spread(w[j:i], 19.11, 21.20)
spread(w[i:i + 5], 21.40, 22.48)
json.dump(A, open(W + '/align.json', 'w'), ensure_ascii=False)
# planos: inicios de frase (automaticos no cap.py) + cortes dentro da frase
linhas = [3.75, 10.70, 16.54, 21.08, 29.25, 38.89, 43.87]
sub = [1.45, 6.00, 7.18, 8.52, 13.55, 15.00, 17.80, 18.38, 19.05, 19.52, 20.45, 23.90, 26.30,
       32.15, 33.45, 34.45, 36.35, 40.55, 42.00, 46.70, 49.80, 52.25]
DUR = round(A['dur'] - 0.02, 2)
cortes = sorted([0] + linhas + sub)
tpl = {0: 'closeup', 1.45: 'closeup', 3.75: 'closeup', 6.00: 'landscape'}
json.dump({'subcuts': sub, 'twist': {'t': 36.35, 'end': 38.89, 'cut_at_end': True},
           'early_tpl': [[t, tpl.get(t, 'closeup')] for t in cortes if t < 7.0]}, open(W + '/timing.json', 'w'))
open(W + '/tempos.js', 'w').write('const CORTES=%s, DUR=%s;' % (json.dumps(cortes), DUR))
print(len(cortes), 'planos; DUR', DUR, '; maximo', round(max(b - a for a, b in zip(cortes, cortes[1:] + [DUR])), 2), 's')
