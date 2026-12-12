# Kit 3D do Galo

Vídeos em 3D colorido (three.js). Decisão do João a 12/12/2026: passar a fazer os vídeos em 3D, **uma conversa nova por vídeo**, e guardar aqui **cada elemento novo desenhado** para o reutilizar.

## Antes de desenhar
Ler o catálogo abaixo. Se o elemento já existe, usar; se quase serve, acrescentar um parâmetro sem estragar as cenas antigas.

## Catálogo
| Elemento | Ficheiro | O que é | Usado em |
|---|---|---|---|
| Céu em gradiente, estrelas, halos | `core.js` (`sky`, `stars`, `glow`) | fundo de qualquer cena | v28 |
| Contornos a tinta, câmara, legendas | `core.js` (`render3d`, `look`, `caption`, `txt`) | base de todas as cenas | v28 |
| Lua | `elementos/lua.js` (`moon`) | lua cheia com crateras e halo | v28 |
| Chamas e brasas | `elementos/chamas.js` (`fire`) | fogo animado; serve para tochas, incêndios, fogueiras | v28 |
| Mula sem cabeça | `elementos/mula.js` (`mule`, usa chamas) | galope em 4 patas; base para outros quadrúpedes | v28 |
| Casas, capela, palmeira | `elementos/vila.js` (`house`, `chapel`, `palm`) | vila colorida à noite | v28 |
| Mapa do Brasil | `elementos/mapa_brasil.js` (`brasil`) | mapa em relevo com mar e anéis | v28 |

**Cada elemento novo:** um ficheiro em `elementos/` (1.ª linha a explicar a função) e uma linha nesta tabela, no mesmo commit do vídeo.

## Fazer um vídeo
```
W=/home/claude/work3d; mkdir -p $W; (cd $W && npm install three@0.160.0)
# escrever kit3d/cenas/vNN.js (copiar a estrutura de cenas/v28_abertura.js; 1.ª linha "// usa: ...")
python3 kit3d/build.py kit3d/cenas/vNN.js $W
node kit3d/render.js $W stills 0 30 60 90      # rever antes do vídeo todo
node kit3d/render.js $W video SEGUNDOS         # -> $W/v3d.mp4 (sem som)
```
O som (voz, efeitos, música) continua a vir de `tools/edit/` e as regras do `RUNBOOK.md` (abertura, legendas, verificações, etiqueta de IA) mantêm-se.

Estado: o teste validou só os primeiros 5 s. Um vídeo inteiro em 3D ainda não foi feito nem medido.
