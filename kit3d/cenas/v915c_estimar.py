# uso: python3 kit3d/cenas/v915c_estimar.py PASTA_EDICAO  -> align.json ESTIMADO (sem voz), só para rever imagens e legendas
import json, os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
F = json.load(open(R + '/news/narr.json', encoding='utf-8'))['915C']
words, t = [], 0.05
for i, l in enumerate(F.split('\n')):
    for w in l.split():
        d = (len(re.sub(r'\W', '', w)) + 1.5) * 0.060
        words.append([w, round(t, 3), round(t + d, 3), i]); t += d
        if re.search(r'[.?!:]$', w): t += 0.22
        elif w.endswith(','): t += 0.12
    t += 0.18
os.makedirs(sys.argv[1], exist_ok=True)
json.dump({'words': words, 'dur': round(t + 0.35, 2), 'estimado': True}, open(sys.argv[1] + '/align.json', 'w'), ensure_ascii=False)
print('dur estimada', round(t + 0.35, 2))
