#!/usr/bin/env python3
"""Uso: python3 kit3d/build.py kit3d/cenas/CENA.js PASTA_TRABALHO
Junta three.js + core.js + os elementos pedidos na 1.a linha da cena (// usa: ...) num scene.html."""
import base64, os, sys
K = os.path.dirname(os.path.abspath(__file__))
cena, work = sys.argv[1], sys.argv[2]
os.makedirs(work, exist_ok=True)
three = os.path.join(work, 'node_modules/three/build/three.min.js')
if not os.path.exists(three):
    sys.exit(f'Falta o three.js: cd {work} && npm install three@0.160.0')
r = lambda p: open(p, encoding='utf-8').read()
src = r(cena)
usa = src.splitlines()[0].replace('// usa:', '').split()
FONT = '/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
logo = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(K, '../tools/edit/galo_logo.webp'), 'rb').read()).decode()
font = 'data:font/ttf;base64,' + base64.b64encode(open(FONT, 'rb').read()).decode()
extra = os.path.join(work, 'tempos.js')   # constantes geradas por cena (opcional)
js = (r(extra) if os.path.exists(extra) else '') + r(os.path.join(K, 'core.js')) + ''.join(r(os.path.join(K, 'elementos', e + '.js')) for e in usa) + src
open(os.path.join(work, 'scene.html'), 'w', encoding='utf-8').write(
    '<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:Anton;src:url(' + font + ')}html,body{margin:0;background:#000}canvas{display:block}</style></head><body>'
    '<canvas id="c" width="1080" height="1920"></canvas><script>' + r(three) + '</script><script>window.LOGO="' + logo + '";' + js + '</script></body></html>')
print('OK', os.path.join(work, 'scene.html'))
