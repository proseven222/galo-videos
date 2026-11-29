# Abertura v2 (aprovada pelo João a 29/11/2026, a partir do vídeo 16; config.json: "abertura": 2)
# 1) ponte dos 3 s: quando a voz do gancho acaba, o título sai e entra no mesmo instante uma pergunta em grande
#    (antes havia ~0,5-0,9 s sem voz e sem texto no ecrã, mesmo em cima dos 3 s)
# 2) título do gancho maior (ajustado à largura) e legível no tamanho final desde o frame 0
from PIL import ImageFont

FONT = '/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
LIBASS_K = 0.581        # largura no libass = K x largura Anton (PIL) + espaçamento + contorno (medido a 29/11)
BRIDGE_MIN_VISIBLE = 1.8


def bridge_time(words, counter):
    """instante da ponte: fim da voz da frase 1, entre 2,7 s (3,05 s com contador) e 3,45 s"""
    first = min(w[3] for w in words)
    end = max(w[2] for w in words if w[3] == first)
    low = 3.05 if counter else 2.7
    return round(min(3.45, max(low, end + 0.05)), 2)


def _font(size):
    try:
        return ImageFont.truetype(FONT, size)
    except OSError:
        import subprocess
        path = subprocess.run(['fc-match', '-f', '%{file}', 'Anton'], capture_output=True, text=True).stdout
        return ImageFont.truetype(path, size)


def fit_size(lines, maxw, cap, spacing, outline):
    """maior \\fs (até cap) em que todas as linhas cabem em maxw píxeis"""
    f = _font(100)
    sizes = [(maxw - spacing * len(t) - 2 * outline) / (LIBASS_K * f.getlength(t) / 100) for t in lines if t]
    return int(min([cap] + sizes))
