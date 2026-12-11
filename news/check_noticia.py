#!/usr/bin/env python3
"""Verificacoes so para os videos de noticias (nao altera tools/).

uso:
  python3 news/check_noticia.py guiao ID news/narr.json        (ANTES de gerar a voz)
  python3 news/check_noticia.py ritmo STORY.json config.json   (depois do retime.py, antes do render)

STORY.json e o ficheiro que o retime.py escreve (kit/stories/vID.json).
Sai com codigo 1 se alguma regra falhar.
"""
import json
import re
import sys

MIN_CHARS, MAX_CHARS = 360, 430
MAX_PALAVRAS_FRASE1 = 10
MAX_PALAVRAS_FRASE = 15
MAX_PLANO_S = 4.0
FECHO = "Siga para a próxima história improvável!"
SAUDACOES = r"^\W*(olá|ola|oi|bom dia|boa tarde|boa noite|boas|pessoal|malta|hoje vamos|sabiam)\b"


def palavras(texto):
    return [p for p in texto.split() if re.search(r"\w", p)]


def guiao(vid, caminho):
    linhas = json.load(open(caminho, encoding="utf-8"))[vid].strip().split("\n")
    erros = []
    if len(linhas) != 8:
        erros.append(f"{len(linhas)} frases (têm de ser 8)")
    total = sum(len(l) for l in linhas)
    if not MIN_CHARS <= total <= MAX_CHARS:
        erros.append(f"{total} caracteres (têm de ser {MIN_CHARS} a {MAX_CHARS})")
    if re.search(SAUDACOES, linhas[0], re.I):
        erros.append("a frase 1 começa com saudação ou introdução")
    if len(palavras(linhas[0])) > MAX_PALAVRAS_FRASE1:
        erros.append(f"frase 1 com {len(palavras(linhas[0]))} palavras (máx. {MAX_PALAVRAS_FRASE1})")
    for i, l in enumerate(linhas[1:], 2):
        if len(palavras(l)) > MAX_PALAVRAS_FRASE:
            erros.append(f"frase {i} com {len(palavras(l))} palavras (máx. {MAX_PALAVRAS_FRASE})")
    if linhas[-1].strip() != FECHO:
        erros.append(f"a última frase tem de ser exatamente: {FECHO}")
    print(f"guião {vid}: {len(linhas)} frases, {total} caracteres")
    return erros


def ritmo(story, config):
    planos = json.load(open(story, encoding="utf-8"))["shots"]
    cfg = json.load(open(config, encoding="utf-8"))
    erros = []
    for p in planos:
        if p["sec"] > MAX_PLANO_S + 0.001:
            erros.append(f"frase {p['line']}: plano de {p['sec']:.2f} s (máx. {MAX_PLANO_S} s); acrescentar \"b\"/\"c\" presos a uma palavra")
    titulo = palavras(" ".join(cfg.get("hook", [])))
    if not 3 <= len(titulo) <= 5:
        erros.append(f"título do gancho com {len(titulo)} palavras (3 a 5)")
    if float(cfg.get("punch_gap", 3.0)) > 2.0:
        erros.append('falta "punch_gap": 2.0 no config.json')
    if cfg.get("loop_end", True) is not True:
        erros.append('"loop_end" tem de ficar ligado')
    print(f"ritmo: {len(planos)} planos, o mais longo com {max(p['sec'] for p in planos):.2f} s; título com {len(titulo)} palavras")
    return erros


if __name__ == "__main__":
    modo = sys.argv[1] if len(sys.argv) > 1 else ""
    if modo not in ("guiao", "ritmo") or len(sys.argv) != 4:
        raise SystemExit(__doc__)
    falhas = guiao(sys.argv[2], sys.argv[3]) if modo == "guiao" else ritmo(sys.argv[2], sys.argv[3])
    if falhas:
        print("REPROVADO:")
        for f in falhas:
            print(" -", f)
        sys.exit(1)
    print("OK")
