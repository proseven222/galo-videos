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
| Cenário base (céu, chão, morros, luzes, pirilampos) | `elementos/palco.js` (`palco`) | arranque rápido de qualquer cena exterior | v29 |
| Boneco sem rosto, com poses | `elementos/figura.js` (`figura`) | mulher, homem, noivos, cavadores; `tint` transforma em encantada | v29 |
| Água com ondas | `elementos/agua.js` (`agua`) | rios, lagos, tanques | v29 |
| Chafariz de granito | `elementos/fonte.js` (`fonte`, usa agua) | fonte com arco e bica | v29 |
| Anéis mágicos | `elementos/encanto.js` (`encanto`) | feitiço, maldição; estilhaça-se | v29 |
| Gruta com cristais | `elementos/gruta.js` (`gruta`) | gruta, esconderijo | v29 |
| Ponte de pedra, castelo, anta | `elementos/ponte.js`, `castelo.js`, `anta.js` | património português; a anta desmorona | v29 |
| Arca do tesouro | `elementos/tesouro.js` (`tesouro`) | abre e brilha | v29 |
| Objetos | `elementos/objetos.js` | pente, pão, saleiro, proibido, coração, cadeado, pá, lanterna, nota musical, ponto de interrogação | v29 |
| Mapa da Península Ibérica | `elementos/mapa_iberia.js` (`iberia`) | Portugal e Galiza em destaque | v29 |
| Bandeirinhas e balões | `elementos/saojoao.js` | São João, festas | v29 |
| Pinheiro | `elementos/arvore.js` (`arvore`) | árvore com tronco proporcional à altura | v29 |
| Lago | `elementos/agua.js` (`lago`) | espelho de água redondo | v29 |
| Pó e faíscas | `elementos/poeira.js` (`poeira`) | partículas a subir: desmoronamento, magia | v29 |
| Fogueira | `elementos/fogueira.js` (`fogueira`, usa chamas) | fogueira com lenha | v29 |
| Mesa de pedra | `elementos/mesa.js` (`mesaPedra`) | mesa redonda com toalha | v29 |
| Arco de flores e pétalas | `elementos/casamento.js` (`arcoFlores`, `petalas`) | casamentos, festas | v29 |
| Pelo fio a fio, malhas lisas (SDF), olhos brilhantes, render com desfoque | `elementos/pelo.js` (`malhaSDF`, `fios`, `olhoMat`, `renderPelo`) | base para animais e peluches; contornos a tinta não passam por cima do pelo | v911 |
| Macaco-japonês bebé (e adulto) | `elementos/macaco.js` (`macaco`, usa pelo) | poses sentado, abraço, enrolado, alcançar, quadrúpede; pisca, olha, fica triste | v911 |
| Orangotango de peluche (desenho original) | `elementos/peluche.js` (`peluche`, usa pelo) | focinho e pés de feltro, coração cosido | v911 |
| Recinto de zoo e luzes de estúdio | `elementos/recinto.js` (`recinto`, `luzes`, `tela`) | muro de betão, terra, seixos, folhas secas e palhas à escala do macaco | v911 |
| Adereços de notícia | `elementos/memorial.js` (usa pelo, recinto) | coração 3D, flor, maçã, banana, manta, mão humana, telemóvel, globo com arcos, lupa com protozoário, calendário, interrogação | v911 |
| Pessoas com cara, mãos, cabelo e roupa de inverno | `elementos/pessoas.js` (`pessoa`, usa pelo, memorial) | adultos e crianças; poses baixo, segura, rosto (a limpar lágrimas), foto, mão, reza; cachecol, gorro, óculos, máscara, mochila; respiram e choram. Preferir a `figura.js` quando há grandes planos | v911 |
| Passeio de zoo no outono e memorial | `elementos/zoo.js` (`zoo`, `altar`, `folhagem`, usa pelo, macaco, recinto, memorial, pessoas) | lajes, vedação, árvores, folhas a cair, monte com macacos, placa; mesa com fotografia e fita preta, ramos, fruta, velas | v911 |
| Avioneta bimotor de asa alta | `elementos/avioneta.js` (`avioneta`) | tipo Tecnam P2006T, sem matrícula; hélices; vidros que não parecem cara | v912 |
| Mar: fundo, superfície, lancha, navio-grua, mergulhador, rótulos, flores | `elementos/mar.js` (`fundoMar`, `superficie`, `lancha`, `navioGrua`, `mergulhador`, `rotulo`, `flutuante`) | cenas de mar, buscas, mergulho, resgate, homenagem | v912 |
| Mapa do litoral Porto–Galiza | `elementos/mapa_noroeste.js` (`mapaNoroeste`, usa mar) | relevo com o rio Minho, alfinetes e nomes | v912 |
| Pessoas de cidade com cara, cabelo e roupa; polícia sem insígnias | `elementos/urbano.js` (`urbano`) | pernas e braços com articulações, expressões; bonés, capacete, gorro, cachecol, avental | v915c |
| Adereços de protesto | `elementos/protesto.js` (`tenda`, `cartaz`, `balaoFala`, `aviaoPapel`, `faixaTexto`) | tenda de campismo, cartazes, balões de fala, avião de papel, textura com texto | v915c |
| Praça e loja de Lisboa | `elementos/lisboa.js` (`calcada`, `pacos`, `pelourinho`, `candeeiro`, `grade`, `loja`) | calçada, Paços do Concelho, pelourinho, candeeiros, grades, fachada de loja | v915c |
| Porto à noite | `elementos/porto.js` (`casasPorto`, `ponteArco`, `capaceteObj`, `lupaObj`) | casas coloridas, ponte em arco, capacete, lupa | v915c |

**Cada elemento novo:** um ficheiro em `elementos/` (1.ª linha a explicar a função) e uma linha nesta tabela, no mesmo commit do vídeo.

## Vídeo completo (modelo: v29)
O 3D desenha só as cenas; título, legendas, etiquetas, som, marca de água e verificações vêm de `tools/edit` (como no 2D).
`cenas/v29_prep.py` grava `timing.json` (cortes) e `tempos.js` (lidos pela cena); `cenas/v29_config.json` é o config de edição.
`kit3d/previa.py` faz folhas de imagens com os textos por cima, para rever antes de gerar o vídeo.

## Fazer um vídeo
```
W=/home/claude/work3d; mkdir -p $W; (cd $W && npm install three@0.160.0)
# escrever kit3d/cenas/vNN.js (copiar a estrutura de cenas/v28_abertura.js; 1.ª linha "// usa: ...")
python3 kit3d/build.py kit3d/cenas/vNN.js $W
node kit3d/render.js $W stills 0 30 60 90      # rever antes do vídeo todo
node kit3d/render.js $W video SEGUNDOS         # -> $W/v3d.mp4 (sem som)
```
O som (voz, efeitos, música) continua a vir de `tools/edit/` e as regras do `RUNBOOK.md` (abertura, legendas, verificações, etiqueta de IA) mantêm-se.

Vídeos inteiros em 3D já feitos: v29, 911 e 912 (32 s: cerca de 2,5 min de render com 2 processos `seg` em paralelo).

## Revisão obrigatória (pedido do João, 12/12/2026)

Fazer sempre depois de gerar imagens e outra vez no vídeo pronto, antes de enviar. Correr `python3 kit3d/previa.py CENA PASTA_3D W revisao` (início, meio e fim de cada plano) e ver TODAS as folhas. Depois de corrigir, voltar a correr. Ver pelo menos uma imagem em tamanho real em cada cenário com muitos objetos (nas miniaturas há erros que não se vêem).

- **Tamanhos reais.** Referência: adulto de 1,70 m = 3 unidades (1 unidade ≈ 0,57 m). Porta ≈ 3,5; casas e capela com escala ×1,9–2; castelo ×2,3 e afastado (z -26); ponte ×1,7 (≈ 2 m de altura); anta ×1,65 (≈ 2,5 m); pinheiros 7–11, com tronco proporcional à altura; pão ≈ 40 cm (escala .34); saleiro ≈ 13 cm (.24); moeda raio .075; pente .22.
- **Bonecos.** Braços e mãos não atravessam o próprio corpo nem os outros; ombros ligados; ninguém dentro de paredes, tanques ou pedras; quem está perto de algo que cai afasta-se.
- **Objetos.** Nada a flutuar, cortado pela margem ou meio enterrado; efeitos (anéis, halos) acompanham a figura.
- **Composição.** Etiquetas, legendas e adereços não tapam caras nem o objeto da história; etiqueta não passa para o plano seguinte; árvores e casas não tapam o que interessa.
- **Luz.** Sem brancos queimados (caras, toalhas) nem cores chapadas.
- **No vídeo.** Além do 3.4 do RUNBOOK, ver o movimento: entradas, quedas, transições e o ciclo final.

## Bonecos com cara (pedido do João, 12/12/2026)

Nos vídeos 3D os bonecos têm cara (`elementos/figura.js`): olhos que piscam, sobrancelhas, nariz, boca e bochechas. A expressão segue a pose (cantar, beijo, cavar, segredo) ou é escolhida com `boneco.humor = 'feliz'|'canta'|'triste'|'susto'|'beijo'|'segredo'|'esforco'`, definido ANTES de `pose(...)`; `null` volta ao automático. Escolher a expressão que a narração pede. Halos, anéis e legendas não podem passar por cima da cara. (A regra "figuras sem rosto" do RUNBOOK é do estilo 2D.)

## Gerar o vídeo completo por partes

`node kit3d/render.js PASTA seg INICIO FIM` (fotogramas, 30/s) grava `PASTA/seg_INICIO.mp4`; cerca de 3 fotogramas por segundo, por isso partir em blocos de 300–750 e juntar com `ffmpeg -f concat -safe 0 -i segs.txt -c copy v.mp4`. Para corrigir uma cena, voltar a gerar só o bloco onde ela está e correr outra vez o `finish.sh`.
