# uso: python3 kit3d/cenas/v915c_fx.py PASTA_EDICAO  (correr depois do cap.py)
# Só para o 915 C: legendas e etiquetas maiores, FICAM a verde e SAEM a vermelho, e chapas de contexto (data e fonte).
import json, os, re, sys
from PIL import ImageFont
W = sys.argv[1]; s = open(W + '/caps.ass', encoding='utf-8').read(); A = json.load(open(W + '/align.json', encoding='utf-8'))
s = re.sub(r'(Style: Cap,Anton,)104', r'\g<1>146', s); s = re.sub(r'(Style: Tag,Anton,)84', r'\g<1>108', s)
F = ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf', 100)
def linha(l):
    if not l.startswith('Dialogue:'): return l
    p = l.split(',', 9)
    if p[3] == 'Cap' and p[0].endswith(' 1'):      # legendas: nunca mais largas do que 960 px
        p[9] = re.sub(r'\bSETE\b', '7', p[9])
        txt = re.sub(r'\{[^}]*\}', '', p[9]).replace(' ', ' ')
        fs = min(146, int((960 - 2 * len(txt) - 24) / (0.581 * F.getlength(txt) / 100)))
        p[9] = p[9].replace('\\fs128', '\\fs%d' % int(fs * 1.2)).replace('\\fs104', '\\fs%d' % fs).replace('{\\an5', '{\\fs%d\\an5' % fs, 1)
    if p[3] == 'Tag' and re.search(r'\} (FICAM|SAEM) $', p[9]):
        cor = '&HC0701A&' if ' FICAM ' in p[9] else '&HA83A78&'
        p[9] = p[9].replace('{\\an5', '{\\fs190\\1c&HFFFFFF&\\3c%s\\4c%s\\an5' % (cor, cor), 1)
    return ','.join(p)
s = '\n'.join(linha(l) for l in s.split('\n'))
ini = {}
for w in A['words']: ini.setdefault(w[3], w[1])
T = lambda t: f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
def chapa(a, b, texto, cor='&H1E1EC0&'):
    w = F.getlength(texto) * .62 * .6; fs = min(62, int(62 * 740 / w)); x = max(360, int(min(w, 740) / 2) + 60)
    return f"Dialogue: 8,{T(a)},{T(b)},Tag,,0,0,0,,{{\\fs{fs}\\1c&HFFFFFF&\\3c{cor}\\4c{cor}\\an5\\move(-420,235,{x},235,0,220)\\fad(0,120)}} {texto} "
L = {i: ini[i] - 0.32 for i in ini if i}
bast = [w[1] for w in A['words'] if w[0].lower().startswith('bastonadas')][0] - .07
extra = [chapa(L[2] + .1, L[3] - .06, 'VICE-PRESIDENTE DA UACS', '&H3A2A20&'),
         chapa(L[3] + .1, bast - .04, '1 DE NOVEMBRO'),
         chapa(bast, L[4] - .06, 'PSP: RESPONDEU A TINTAS E PETARDOS', '&H6E2A14&'),
         chapa(L[4] + .1, L[5] - .06, '1 DE NOVEMBRO'),
         chapa(L[5] + .1, L[6] - .06, 'SONDAGEM AXIMAGE/DN · NOV.', '&H3A2A20&')]
DUR = A['dur'] - 0.02
s = '\n'.join(l.replace('\\pos(540,560)', '\\pos(540,440)') if 'SIGA PARA A PRÓXIMA' in l else l for l in s.split('\n'))
extra.append(f"Dialogue: 8,{T(L[7] + .45)},{T(DUR - .12)},Tag,,0,0,0,,{{\\fs86\\an5\\pos(540,665)\\1c&HFFFFFF&\\3c&H6E2A14&\\4c&H6E2A14&\\fscx60\\fscy60\\t(0,140,\\fscx108\\fscy108)\\t(140,240,\\fscx100\\fscy100)}} FICAM OU SAEM? COMENTE ")
open(W + '/caps.ass', 'w', encoding='utf-8').write(s.rstrip('\n') + '\n' + '\n'.join(extra) + '\n')
print('fx OK')
