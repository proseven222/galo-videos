# RUNBOOK — vídeo diário "O Galo Sabe Tudo" (série "Histórias Improváveis")

Objetivo: **1 vídeo por dia, publicado no TikTok às 18:00 (Europe/Lisbon)**, com narração, edição de retenção e descrição, melhorando o gancho com base nos resultados.
Conversa com o utilizador em **PT-PT**. Vídeo, legendas e descrição em **PT-BR**. Nunca perguntar nada: esta tarefa corre sem ninguém. Se algo falhar, registar em `state.json` (`errors`) e terminar com um resumo claro.

## 0. Regras que nunca mudam
- Estilo: mapa antigo, tinta sépia sobre pergaminho; figuras sem rosto; sem texto legível dentro das cenas; logótipo do galo como marca de água (feito pelo `finish.sh`).
- Narração: **já gerada** (ElevenLabs, voz Will `IKpiSijWzlhOL6uX83EH`, modelo `eleven_multilingual_v2`; nunca mudar de voz nem de modelo) em `audio/vNN.mp3`; texto em `scripts/narr_final.json` (chave = número do vídeo). **Não gerar narrações novas** (créditos limitados). Cada narração começa com `[excited]` e acaba com comentário + `Siga para a próxima história improvável!`.
- Factos: gancho, selos e etiquetas só com factos que estão na narração. Nunca inventar números nem datas. Única exceção (do vídeo 31 em diante): o **selo de série** "O QUE A ESCOLA / NÃO TE CONTOU" (vídeos de Portugal) ou "O QUE NINGUÉM / TE CONTOU" (mundo), e "PARTE 1 DE 2" / "PARTE 2 DE 2" no par 35–36, que não são factos mas marca da série (3.1.5).
- Antes de publicar: lembrar na descrição "⚠️ Vídeo feito com IA." e ativar `isAiGenerated`.
- Um vídeo agendado fica sempre **pelo menos ~1 dia à frente**, para o utilizador o poder rever no Buffer e apagar.

## 1. Preparação (sessão nova)
1. Se `/home/claude/galo-videos` já for um clone de `proseven222/galo-videos`, usá-lo (`git pull --rebase origin main`). Senão: `add_repo` com `access: push` (se a ferramenta existir), clonar para essa pasta (clone raso, timeout longo) e `register_repo_root`. Depois do `git pull`, confirmar com `git status -sb` que se está no ramo `main`: a pasta pode vir com HEAD destacado e o `push origin main` é então recusado (correção: se `git merge-base --is-ancestor main HEAD`, `git checkout -B main HEAD`). A falta do `add_repo` não é motivo para parar se o clone e o push funcionarem; se o acesso for recusado, não contornar: avisar logo o João.
2. `bash tools/setup.sh` (copia o kit para `/home/claude/kit`, que é o caminho fixo usado pelos scripts).
3. Ler `state.json` e `learnings.md`, incluindo o **"Caderno de Regras Ativas"** (R1–R5; só muda com o OK do João): aplica-as todas ao vídeo do dia (ver 3.1, 3.3, 3.5 e 4.3) e regista em "Experiências" que regras estás a testar.

## 2. Ler resultados e aprender (se houver posts publicados)
- Buffer: `get_account` (organização), `list_posts` com `status:["sent"]`, `includeMetrics:true`, canal `6b059f178541f09ecb8a802e` (TikTok `ogalosabetudo`). Se as métricas não vierem (falta de permissão), registar isso e seguir.
- O Caderno de Regras Ativas tem no máximo 5 regras; a tarefa diária não acrescenta regras ativas novas (correções técnicas vão para este RUNBOOK, ideias para "Experiências"; a auditoria semanal de domingo só apresenta propostas; o Caderno só muda depois de o João concordar).
- Atualizar a tabela em `learnings.md` (vídeo, estilo de gancho, visualizações, gostos, comentários, partilhas, retenção se existir) e escrever 2–3 linhas de conclusão: que estilo de gancho/overlay funcionou melhor.
- Escolher o estilo de gancho do vídeo de hoje: usar o que está a ganhar, mas **a cada 3 vídeos testar um estilo diferente** (A/B). Estilos em `learnings.md` (o B está retirado desde 07/12, ver 3.1.6).
- Uma vez por semana (segunda-feira): fazer 2–3 `WebSearch` sobre ganchos que estão a funcionar em TikTok de história/curiosidades (PT-BR) e anotar o que adaptar.

**Acordo com o João (26/11/2026): analisar primeiro, mudar depois.** O João envia as métricas de cada vídeo 24 h depois de sair. Analisa-se o que correu bem ou mal e porquê, e só depois se decide **com ele** o que muda e se vale a pena. A tarefa diária aplica o que já está aprovado (incluindo a alternância de estilos de gancho) e regista ideias novas em `learnings.md` como propostas, sem alterar regras, RUNBOOK ou código por iniciativa própria (exceção: corrigir erros que impeçam ou estraguem a produção, avisando no resumo).

## 3. Produzir o vídeo N (N = `state.next_video`)
Pasta de trabalho: `W=/home/claude/work/vNN` (NN com 2 dígitos).
```
mkdir -p $W && cp audio/vNN.mp3 $W/nar.mp3
python3 tools/edit/align.py N audio/vNN.mp3 scripts/narr_final.json $W/align.json   # sincroniza o texto com a voz (sem ASR)
```
Ver o resultado: 8 linhas L1..L8; cada pausa deve cair onde há pontuação. Se o custo for muito alto (>40) ou faltarem linhas, rever.
**Do vídeo 31 em diante, NÃO correr o `align.py` sobre `audio/vNN.mp3`.** As pausas foram encurtadas e ficaram todas iguais, por isso o alinhamento desliza uma ou duas palavras. Usar o alinhamento já feito e verificado:
```
cp scripts/align/vNN.json $W/align.json      # feito com tools/edit/align_tight.py (alinha audio/raw/vNN.mp3 e mapeia para o áudio encurtado)
cp scripts/config_31_40/vNN.json $W/config.json   # base com gancho, selo, ponte, desafio, amanhã, versus (e shake_words no 34/40)
```
Para refazer um alinhamento: `python3 tools/edit/align_tight.py NN audio/raw/vNN.mp3 audio/vNN.mp3 scripts/narr_final.json $W/align.json`.

### 3.1 História visual (8 entradas = 8 linhas da narração, cada uma com 2 planos ou mais)
Escrever `$W/story_draft.json` com `{"seed":N*10+1,"twist":{"word":"..."},"shots":[...]}`; cada entrada corresponde à linha de narração com o mesmo número (entrada 1 = frase-gancho, entrada 8 = pergunta + CTA). Os tempos (`sec`) são calculados por `retime.py`, por isso põe `"sec":1`. A voz nunca é cortada nem acelerada.

**Dois planos por frase (aprovado pelo João a 25/11/2026).** A entrada é o plano A; `"b"` é o 2.º plano (e `"c"`, `"d"` os seguintes, por ordem no tempo, nas frases longas: o `retime.py` cria-os enquanto um bocado passar de 4,5 s). O corte cai numa pausa perto do meio; para o prender a uma palavra: `"b":{"at":{"word":"forno"},...}` (`word`/`nth` contam só dentro dessa frase). Na frase 1 a mudança é aos 1,45 s (junto com o selo). `b` pode ser:
- outro plano completo (`tpl`, `cam`, `p`): detalhe/insert (`closeup`), reação, plano geral, mapa. Preferir isto: mostra cada ideia da frase a acontecer.
- o mesmo cenário reenquadrado: `"b":{"frame":{"s":1.7,"x":0.27,"y":0.55}}` (`s` = aproximação ≥1; `x`,`y` = ponto do ecrã, 0–1, que fica no centro). A animação e a câmara continuam.
- sem `b`: enquadramento automático (o script avisa; confirmar na folha). `"b":false` mantém um só plano (evitar).
Variar o tamanho: geral → grande plano → detalhe → reação. Ao reenquadrar, o assunto não pode ficar atrás da legenda (y≈0,67) nem das etiquetas (y≈0,29), nem cortado na borda.

**Medalhões presos à palavra:** `"pop":[{"n":"hand6","word":"seis","y":0.47,"r":300}]` entra 2 fotogramas antes da palavra (não usar `t0`).

**Reviravolta (obrigatório):** `"twist":{"word":"acabou"}` = a palavra do momento alto (`nth` conta em toda a narração; nunca na frase 1 nem no CTA). A música pára 0,4 s antes, entra uma batida grave e a câmara aproxima; o plano que começa aí deve mostrar a ação (pôr `b`/`c` com `"at"` nessa palavra, se der). Se houver uma etiqueta `p` nesse instante, o `sfx` da R5 mantém-se.
```
python3 tools/edit/retime.py $W/align.json $W/story_draft.json /home/claude/kit/stories/vNN.json
```
Exemplo no formato atual: `tools/examples/v11/story_draft_2planos.json` (os mais antigos só têm um plano por frase). Vocabulário:
- Plano 1 leva `"slam":"<ícone>"` (carimbo gigante do ícone no gancho). **R1:** o plano 1 mostra "a coisa" (objeto/animal/número) logo no início, nunca paisagem vazia; se a história tem um animal (pig, mule, snake, rooster), esse animal é o ícone do `slam` e do `closeup` do plano 1.
- `tpl`: `landscape` (céu/terreno, `actors`, `props`, `banners`, `birds`, `fire`, `rain`, `snow`, `smoke`...), `interior` (`kind`:hall/archive..., `table`, `items`, `actors`, `fore`), `closeup` (`icons`:[{n,x,y,s}], `below` atores), `map` (`land`:[{n:"island",x,y,w,h}], `pins`, `routes`, `waves`, `dots`), `sea`, `tunnel`.
- `cam`: push, pull, panL, panR, tiltUp, tiltDown, orbit, drift. Alternar câmaras e templates entre planos seguidos.
- `tod`: day, dusk, night, gold, grey, storm, dawn, fire. `sky`: castle, city, dunes, forest, huts, jungle, monastery, mountains, port, ruins, tower, village, volcano, plain. `gnd`: sand, mud, stone...
- Atores `type`: woman, man, top, scholar, soldier, knight, king, monk, priest, wizard, pilgrim, sailor, hood. `mode`: idle, march, run, cheer, up, dance, cough, fan, kneel, point, look, shade, wave. Props de ator: spear, scroll, banner...
- Ícones (`slam`, `icons[].n`, `props` `{t:"icon",n:...}`): anchor, bell, book, bread, candle, cannon, castle, clock, coins, crown, gallows, globe, hourglass, key, lantern, moon, mule, pig, plane, question, quill, ring, rooster, scroll, ship, shoe, shovel, snake, sun, sword, tart, throne, tomb, torch, tower, tulip; do v11: forno, fornocheio, peel, paforno, hand6, helmet, lupa; do v12: galoassado, galocanta, galolevanta (animado: levanta-se em ~1 s), travessa, vieira, balanca. Ator extra: `judge` (juiz de gola clara).
- Etiquetas (y≈0,29, até 3,45 s o gancho): em `closeup`, descer o ícone principal (`"y":0.3` a `0.5`) quando houver etiqueta nesse plano; `tiltUp`/`tiltDown` deslocam o assunto para trás da etiqueta (preferir drift/panR/push); etiqueta de uma só linha quando o assunto é grande.
- O corte de um plano tem de ficar ≥0,8 s das pontas da frase (na reviravolta, prender o corte à palavra anterior se a palavra do twist for a última).
- Variar: nunca duas entradas seguidas com o mesmo template+câmara; usar `closeup` com ícone nos momentos-chave; a última entrada é sempre um `closeup` com ícone `question` (ou o tema).
- Pré-visualizar antes de renderizar:
```
cd /home/claude/kit && ./build.sh stories/vNN.json /home/claude/kit/out/vNN.html
rm -f out/sNN_*.jpg && node still.js $PWD/out/vNN.html $PWD/out/sNN all
ffmpeg -y -loglevel error -pattern_type glob -i 'out/sNN_*.jpg' -filter_complex "scale=270:-1,tile=6x5:padding=4:color=white" -frames:v 1 out/sheetNN.jpg   # ver com Read (até 30 planos)
```
(os caminhos para `still.js` têm de ser absolutos). Corrigir ícones/planos estranhos (um ícone que não se reconheça muda-se por outro).

### 3.1.1 Abertura (aprovado pelo João a 26/11/2026, a partir do vídeo 13; verificação obrigatória)
- **0,0–3 s:** a "coisa" da história é o objeto central desde 0,0 s (a própria ação, objeto ou animal; nunca um símbolo indireto, como um relógio para uma dança). No máximo **3 blocos de texto**: título do gancho + legenda + **só um** de selo ou contador. Sem etiquetas nem `versus` antes dos 3,45 s (única exceção, a partir do v16: a **ponte** da abertura v2, ver 3.1.2).
- **3–7 s:** pelo menos **2 mudanças de imagem** (corte, `b`/`c` com `"at"` se for preciso), nunca uma figura parada. Uma etiqueta que **crie curiosidade** com factos da narração entre 3,45 e 7 s; a data pode ir junta, mas não sozinha (importante quando a 2.ª frase começa por uma data: v15, v17, v19, v21, v24, v25).
- Depois do `retime.py`, escrever o `config.json` e **antes do render** correr:
```
python3 tools/edit/check_abertura.py $W/align.json $W/config.json   # tem de dizer ABERTURA OK; se reprovar, corrigir a história ou o config e repetir
```
- Língua: **PT-BR mantém-se** (decisão do João, 26/11: quer chegar a Portugal e ao Brasil). Não propor nem testar PT-PT.

### 3.1.2 Abertura v2 (aplicada a 29/11/2026 a pedido do João; **obrigatória do vídeo 16 em diante**)
Objetivo: mais retenção aos 3 s. Nos vídeos anteriores havia ~0,5–0,9 s sem voz e sem texto no ecrã mesmo em cima dos 3 s.
- `config.json`: `"abertura": 2` e `"bridge": {"text": "QUANTOS HOMENS\nVOLTARAM?"}`.
- **Ponte:** quando a voz do gancho acaba (entre 2,7 e 3,45 s; com contador, a partir de 3,05 s), o título, o selo e o contador saem e entra **no mesmo instante** uma pergunta em grande, com clarão, zoom e batida (automático). Máximo **2 linhas de 18 caracteres**. Só factos da narração; a resposta **não** está no título nem na frase 1 e aparece mais à frente na narração (promessa cumprida). Dura 2,6 s (`"dur"` na `bridge` para mudar); nenhuma outra etiqueta nem `versus` nos 1,8 s a seguir. Não repetir a pergunta final do vídeo. A ponte conta como a etiqueta de curiosidade pedida na 3.1.1.
- **Título maior:** ajusta-se sozinho à largura e é legível no tamanho final desde o frame 0. Cada linha com 24 caracteres no máximo, **ideal até 16** (menos palavras = letra maior).
- **Contador** (se houver): o número final aparece aos 2,45 s e fica até à ponte (automático).
- **Antes dos 7 s nenhum plano `map`** (mapa abstrato): usar `closeup` de um objeto, figuras ou ação.
- A ponte ocupa y≈0,23–0,40: nos planos `closeup` entre os 3 e os 5,6 s, descer o ícone principal (`"y":0.3` a `0.5`).
- Ver os fotogramas aos 0,0, 2,5, 3,1, 3,4, 4,2 e 5,0 s: título sem tapar a "coisa" nem o galo, sem instante sem texto aos 3 s, pergunta legível.
- O `check_abertura.py` verifica isto tudo e reprova um vídeo ≥16 sem `"abertura": 2`. O v15 (teste do corte da data) fica com a abertura antiga.

### 3.1.3 Título sem desfecho (aprovado pelo João a 30/11/2026; **do vídeo 17 em diante**)
- O **título do gancho** e o **selo** nunca respondem à pergunta do gancho nem mostram o desfecho ou a revelação que a narração só entrega mais à frente. Não vale "pergunta + resposta" no ecrã. Exemplo errado (v13): "COROADA JÁ MORTA? / NÃO HÁ FONTES"; certo: ficar só pela pergunta, sem a resposta.
- Continua a nomear a "coisa" em palavras simples (R7) e a usar só factos da narração (um facto de partida, por exemplo um ano ou um local, pode ir no selo desde que não revele o fim). Se a frase 1 da narração já disser o desfecho, o título e o selo não o repetem.
- **Prevalece** sobre "título = 1.ª frase" (estilo A) e sobre "o título e as primeiras palavras dizem o mesmo" (R1/R7) quando isso levasse a revelar o fim. Narração, legendas e descrição não mudam.
- Aplica-se também a `bridge` e `counter` (a ponte já exigia não dar a resposta, ver 3.1.2). Conferir à vista antes do render: o `check_abertura.py` não consegue avaliar isto.
- Não mexe nos vídeos até ao v16. Avaliar pela percentagem aos 0:03, com as métricas das 24 h.

### 3.1.4 Fórmula do v17 (pedido do João a 04/12/2026: «compreende e tenta replicar»; **do vídeo 21 em diante**)
Porquê: o v17 foi o único vídeo, além do v11, que o TikTok voltou a distribuir numa 2.ª vaga, na manhã seguinte e maior do que a 1.ª (1 195 visualizações; os outros pararam nas ~500 ao fim de ~5 h). O que o distinguiu no lote de teste (as primeiras ~500 pessoas, 95 % em Portugal): **tempo médio ≥ 11 s (≥ 19 %)**, **gostos ≥ 4 %** das visualizações e **comentários**. O v14 tinha 0:03 igual (49 %), mas perdia toda a gente depois dos 3 s (7,7 s, 2,7 % de gostos, 0 comentários) e não teve 2.ª vaga. Replicar o que levou a esses três sinais:
1. **Título = pergunta curta sem resposta** (3.1.3) sobre a "coisa", estilo A por omissão. O teste de estilo de 3 em 3 vídeos continua, mas o estilo testado também respeita os pontos 1–4.
2. **Ponte = pergunta concreta com resposta curta** (um lado, um nome, uma terra, quem, quanto) que toque o público português (Portugal, os portugueses, o Brasil) quando a narração o permitir, e cuja resposta a narração entregue antes da pergunta final. Ex.: v17 "DE QUE LADO / FICOU O BRASIL?", v20 "QUE TERRA / PORTUGAL PERDEU?".
3. **Entre 3,5 e 10 s, nada de plano parado**: pelo menos 3 planos diferentes (figuras em ação, objeto do tema, bandeiras ou pessoas) e uma etiqueta que nomeie o tema em palavras simples assim que a voz o diz (v17: "TRATADO DE TORDESILHAS" aos ~6 s). Sem contador com rótulo nos primeiros 3 s, salvo se o número for a própria "coisa".
4. **Fecho que dá vontade de comentar**: se a pergunta final da narração for de sim/não ou de opinião (justo?, herói?, acredita?), pôr as duas opções curtas no ecrã (`versus`, como "JUSTO?" / "INJUSTO?"); se for de conhecimento ("Você sabe qual?") ou aberta, uma etiqueta curta com a pergunta. Sempre antes do "Siga"; CTA, cocorico e flash intactos. A descrição acaba com a mesma pergunta + 👇.
5. **Medir em cada execução** (Buffer, ~10–16 h depois de sair): tempo médio, % de gostos e comentários face ao alvo de 2.ª vaga (≥ 11 s, ≥ 4 %, ≥ 1 comentário) e registar em `learnings.md` se houve 2.ª vaga (visualizações a subir na manhã seguinte).
Não muda: narração, PT-BR, hora 18:00 (a 2.ª vaga veio sozinha às 08h–11h do dia seguinte), hashtags (R4; o #historiadobrasil do v17 não trouxe Brasil: 0,8 %).

### 3.1.5 Formato "Desafio do Galo" (pedido do João a 05/12/2026; **do vídeo 31 em diante**)
Porquê: subir a retenção nos 3 s e até ao fim, os comentários e os seguidores (alvo 10k–100k). Os guiões 31–40 já estão escritos para isto. Tudo o que é preciso por vídeo está em `scripts/rascunho_31_40.json` (campos `gancho`, `ponte`, `selo`, `versus`, `climax`, `loop`, `som`, `desenhos`, `teste`, `desc`, `fontes`). Usar esses valores no `config.json` em vez de os inventar. A narração (8 frases) segue sempre esta estrutura:
1. **L1 provocação verdadeira** (afirmação forte, em "tu", sem insultos e sem factos falsos).
2. **L2 desafio**: "Desafio: …? Comenta antes do fim." No ecrã, no fim da L2, carimbo **DESAFIO** com um anel de tempo no canto que se vai enchendo até à resposta. Som: tique-taque (`clocktick`).
3. **L3–L6 história**.
4. **L7 "A resposta? …"**: corte da música 0,4 s antes (silêncio), depois `riser` + `chime`, o anel completa e a resposta aparece em grande.
5. **L8 fecho**: duas opções (`versus` do JSON), frase de partilha, "Amanhã: …" (cartão **AMANHÃ** com o ícone do vídeo seguinte) e o CTA de sempre, "Siga para a próxima história improvável!".

Regras:
- **Clímax no 1.º frame:** o plano de 0,0 s é a imagem mais forte da história (campo `climax`), não o início cronológico. Continua a valer a 3.1.1–3.1.4: título sem resposta, ponte, nada parado entre 3,5 e 10 s.
- **Loop visual:** o último plano (depois do CTA) repete o enquadramento do 1.º frame, para o recomeço parecer contínuo.
- **Selo de série** desde 1,45 s, em vez do selo de facto (exceção da regra 0).
- **Ordem fixa 31→40**: cada narração anuncia a seguinte ("Amanhã: …"). Não trocar a ordem. Se um vídeo falhar, o seguinte espera.
- **Áudio:** as narrações 31–40 usam a **mesma voz e o mesmo modelo dos vídeos 1–30**: Will (`IKpiSijWzlhOL6uX83EH`), `eleven_multilingual_v2`, texto `v2` do `ptbr_all.json`, com `<break time="0.4s" />`. Exigência do João a 05/12: a voz tem de ser sempre igual. O `eleven_v3` muda o timbre, por isso nunca usar outro modelo nem outra voz. `narr_final.json` continua a servir o `align.py`. As pausas foram encurtadas a 0,4 s com `tools/edit/tight_pauses.py`. Para alinhar, usar `audio/vNN.mp3` tal como está.
- **Testes (comparar com a média dos outros):**
  - v31: 1.º frame com imagem realista gerada por IA, no estilo da marca, e o resto com desenhos (medir 0:01 e 0:03). A imagem tem de estar no repositório em `assets/v31_ia.png` (ou `.jpg`), **na vertical** (9:16). Depois de copiar o `v.mp4` (3.2) e antes do `finish.sh`: `bash tools/edit/frame_ia.sh $W assets/v31_ia.png` (mostra a imagem de 0,0 a 1,45 s, com ligeiro afastamento; título, selo e legendas continuam por cima). **Se o ficheiro não existir, produzir o v31 só com desenhos, não adiar o vídeo e avisar o João que o teste não se fez.** A tarefa diária não gera nem descarrega imagens.
  - v37 e v39: versões curtas (~37 s), para medir a % de quem vê até ao fim. Nestes dois a duração válida na 3.4 é **35–61 s** (os áudios têm 36,3 s e 37,9 s); não alongar nem abrandar a voz.
  - v35/v36: o par Parte 1/Parte 2, para ver se a parte 2 traz seguidores.
  - v34 e v40: **asneira com "piii"** na L1 (pedido do João a 05/12). O áudio já traz o bip: não pôr outro bip por cima. As legendas saem com a palavra mascarada que está em `narr_final.json` ("P@rr@", "merd@"). No ecrã, a palavra mascarada treme, com zoom rápido no instante do bip. Nunca uma asneira dirigida a quem vê. Medir 0:03 e o tempo médio contra o resto do lote. Se ganhar, passa a 1 vídeo em cada 3, só em temas leves.
- **Edição (já implementado no `cap.py`, testado a 05/12 numa amostra do v34):**
  - `"desafio":{"at":{"word":"Desafio:"},"until":{"word":"resposta?"}}`: carimbo DESAFIO e anel de tempo no canto superior esquerdo, vermelho nos últimos 3 s; na resposta, brilha com "!". Põe sozinho o som do carimbo, o tique-taque, o riser e o chime.
  - `"amanha":{"at":{"word":"Amanhã:"},"text":"2 LINHAS"}`: o cartão AMANHÃ entra pela direita e sai no "Siga". `versus_end` = a mesma palavra.
  - `"shake_words":["P@rr@"]`: a palavra mascarada sai a vermelho, com tremor e zoom.
  - **Na história:** `"twist":{"word":"resposta?"}`, para a música parar 0,4 s antes da resposta.
  - Falta preencher no dia: `tags` (3–7, com a resposta como `kind:"p"` na L7), `keywords`, `alert_words`, `sfx`/`loops` do motivo próprio e `music`. Desenhar também os ícones novos de cada vídeo em `tools/kit/icons.js` (os do v34 já existem: `prensa34`, `notaschuva34`, `nota34`, `contrato34`, `bancoalves34`; exemplo de história em `tools/examples/v34_amostra/`).
- **Medir** como na 3.1.4, e também: comentários com resposta ao desafio e seguidores ganhos por vídeo. Registar em `learnings.md`.
- Sugestão ao João (não automatizável): fixar um comentário com a resposta do desafio e responder aos comentários nas primeiras 2–3 h.

### 3.1.6 Sem contador no gancho; estilo B retirado (pedido do João a 07/12/2026: «altera o necessário para aumentar a retenção e visualizações»; **do vídeo 24 em diante**)
Porquê: o estilo B (afirmação + contador) tem 3 vídeos e os 3 piores arranques: 0:03 de 41 % (v09), 34 % (v16) e 34 % (v19), com tempo médio de 13,4 %, 12 % e 10,1 % da duração; os A com título pergunta (v11, v14, v17, v18) ficaram entre 42 % e 55 % aos 0:03. O v19 já tinha o título sem desfecho (3.1.3) e mesmo assim ficou em 34 %: o contador com rótulo conta como 2 blocos de texto (4 no total aos 0:03), e o número tapa a «coisa» (v19: «8000» por cima do play).
- **Nenhum `counter` no gancho.** Só se o número for a própria «coisa» do vídeo (ex.: «400 pessoas dançaram»): nesse caso `"counter_is_thing": true` no `config.json` e **sem rótulo** (`label` vazio). O `check_abertura.py` reprova um vídeo ≥24 com `counter` sem esta marca ou com rótulo.
- **Máximo 3 blocos de texto nos primeiros 3 s**: título + legenda + selo (opcional). O contador conta como um bloco.
- **Estilo B retirado da alternância.** O teste de estilo de 3 em 3 vídeos (RUNBOOK 2) escolhe entre C, D, E e F (A continua por omissão), sempre com título sem desfecho (3.1.3) e a fórmula do v17 (3.1.4). Próximo teste: v25. O formato Desafio (v31–v40, 3.1.5) não usa contador.
- Medir como em 3.1.4. Se os A sem contador não melhorarem o 0:03 médio (hoje 42–55 %), voltar a discutir com o João; a decisão é reversível.

### 3.2 Render (cerca de 4–6 minutos)
```
cd /home/claude/kit && rm -f out/doneNN.txt && ./renderv.sh NN      # gera out/videoNN_silent.mp4
cp out/videoNN_silent.mp4 $W/v.mp4
```
Não imprimir os logs de render com `tail` (usam `\r`); verificar com `ls out/doneNN.txt`.

### 3.3 Configuração de edição `$W/config.json`
```
{"hook":["LINHA 1","LINHA 2 (âmbar)"],          // título do gancho, 2 linhas, MAIÚSCULAS, forte/polémico/criativo; sem resposta nem desfecho (3.1.3)
 "stamp":["SELO L1","SELO L2"],                  // selo âmbar a partir de 1,45 s: facto verificável da narração que não revele o desfecho (3.1.3)
 "abertura":2,                                    // obrigatório do v16 em diante (3.1.2)
 "bridge":{"text":"PERGUNTA\nEM GRANDE"},         // ponte dos 3 s: 2 linhas, 18 caracteres no máximo cada
 "counter":{"to":461,"label":"SOLDADOS · 1859"}, // do v24 em diante PROIBIDO no gancho, salvo se o número for a própria «coisa» (`"counter_is_thing":true`, sem rótulo; ver 3.1.6)
 "tags":[{"at":{"word":"1859","nth":0,"off":-0.05},"text":"LINHA A\nLINHA B","dur":2.4,"kind":"d|t|p"}],
 "keywords":["palavra","outra"],                 // palavras que recebem zoom de impacto
 "sfx":[{"at":31.7,"kind":"cannon","gain":0.6}],
 "music":"dark|mystic|warm|tense|quirky",
 "drums":[{"from":25.0,"to":33.0}],              // opcional: tambor que acelera
 "alert_words":["guerra","cólera"],              // opcional: palavras de perigo/choque, a vermelho nas legendas (2–5 por vídeo)
 "loops":[{"kind":"clocktick","from":6,"to":14,"every":0.5,"accel":0.98,"min":0.25,"gain":0.35}],  // opcional: MOTIVO SONORO próprio do vídeo, repetido num trecho
 "punch_gap":2.0,                                 // máx. segundos entre zooms de impacto. REGRA R2: pôr SEMPRE 2.0 nos vídeos novos (omissão do código é 3.0, só vale para vídeos antigos); 2.5 só se ficar cansativo
 "loop_end":true}                                 // omissão true: flash+tensão no último 0,35 s que desagua no frame 0 (loop)
```
- **R5 (teste de som):** cada etiqueta `kind:"p"` ganha um `sfx` `stab` ou `chime` (gain 0.5–0.7) no mesmo instante (segundo da palavra da etiqueta, impresso pelo `cap.py`) e cada `kind:"t"` ganha um `riser` ~1,2 s antes. Não mexer na música nem nos `loops` do motivo próprio.
- `tags` (3–7): etiquetas de dados/ano/virada ao longo do vídeo. `kind`: `d` dado, `t` teaser (cria tensão antes da revelação), `p` payoff (revelação). O CTA "SIGA PARA A PRÓXIMA HISTÓRIA IMPROVÁVEL" é acrescentado sozinho.
- `at.word`: a palavra como aparece nas legendas (números por extenso viram algarismos: "mil oitocentos e cinquenta e nove" → `1859`, "quatrocentos e sessenta e um" → `461`; pontuação final conta, ex. `morreu.`/`pequena?`). Se a palavra não existir, o script lista as disponíveis.
- **R7:** o título do gancho nomeia a coisa chocante em palavras simples (nunca abstrato/institucional) e o plano 1 mostra essa coisa desde 0,0 s; a maior parte do público decide aos 0:01 (métricas do v04).
- Gancho: tem de ser forte, polémico ou criativo nos primeiros 3 s (ver `learnings.md` para estilos e o que está a funcionar). **R3:** além de A–D há os estilos **E** (origem sombria de objeto comum) e **F** (pergunta prática "Como sobreviviam a…?"), só quando a narração sustenta o facto; entram no A/B a cada 3 vídeos.
- `sfx.kind` possíveis (novos: crow, bubbles, cough, clocktick, heartbeat, pizz, chime): womp, gavel, rumble, bell, bellhi, belllo, thunder, crack, boom, riser, pop, horn, cannon, explosion, splash, door, zap, rain, rustle, step, clack, thump, press, stab, gun, crackle.
- `music`: dark (tensão/guerra), mystic (lenda/mistério), warm (curiosidade leve), tense (pizzicato investigativo, suspense rápido), quirky (absurdo/cómico).
- **Marca do Galo**: o CTA final já inclui um cocorico sintetizado subtil. Não o remover.
- **Sons de mudança de plano** (pedido do João a 05/12, aplicado no `sfx.py` a todos os vídeos produzidos a partir dessa data): nos primeiros 3,5 s ficam como estavam. Depois descem para cerca de metade do volume, com mais 7 % de redução pedida no mesmo dia (`AFTER=0.93`), a soar só a ambiente, e entram menos vezes: os cortes de frase mantêm-se, os sub-cortes ficam 1 em cada 2 e os sopros dos zooms 1 em cada 3. Não voltar a subir.

### 3.5 Motivo próprio de cada vídeo (retenção — OBRIGATÓRIO)
Cada vídeo ganha 1 "assinatura" que o torna diferente do anterior, sempre dentro do visual sépia do kit:
1. **Um objeto/cena nova** na história visual (ex.: relógio e ampulheta para tempo, barra de "cheiro" para o fedor, ponto de interrogação para mistérios). Se o kit não tiver o objeto, desenha-o em SVG simples no mesmo traço (contorno castanho, enchimento sépia, 1 cor de acento âmbar).
2. **Um motivo sonoro** com `loops` (tique-taque, batimento, bolhas, pizzicato…) ou 2–3 `sfx` de momento ligados ao tema.
3. **Um mood de música** que combine com o tema (não repetir o mesmo 3 vezes seguidas).
4. **2–5 `alert_words`** a vermelho (o absurdo/perigo); as datas/números ficam a âmbar (já automático).
5. Ritmo de imagem: planos de ~3 s (2 ou mais por frase, ver 3.1); o `retime.py` imprime a média e o máximo e avisa acima de 5 s (corrigir com `c`/`d` ou outra palavra). Zooms, etiquetas, contadores e SFX continuam por cima.
6. Cadência R2: `punch_gap` 2.0 e um evento novo (zoom, etiqueta, SFX, câmara) a cada ~2 s.
7. Fecho em loop: a pergunta final + CTA terminam com o flash a subir que liga ao frame 0 (`loop_end`). **Regra de marca:** qualquer reforço de loop (o último plano a ecoar o primeiro, ícone ou texto temático) acontece ANTES da palavra "Siga"; o CTA e o cocorico ficam intactos (o cocorico toca ~0,55 s depois do início do CTA, em `sfx.py`) e o flash do `loop_end` (últimos 0,35 s) mantém-se.
Antes de montar, escreve uma linha em `learnings.md` (secção "Experiências"): o que vais testar neste vídeo (gancho, motivo, mood).

### 3.4 Montagem final
```
bash tools/edit/finish.sh NN $W      # legendas + SFX + música + mistura medida (mix.py) + marca de água + loudnorm; cria $W/final.mp4
```
**Som (aprovado a 25/11/2026), tratado pelo `mix.py`:** picos dos efeitos ≤ 0,7× o pico da voz; efeitos abaixo da voz enquanto ela fala (mais no gancho); música ~11 dB abaixo da voz (~8 dB nas pausas); música parada na reviravolta. Os valores ficam em `$W/levels.json`; se aparecer `MISTURA REPROVADA`, o script pára: corrigir (normalmente um `gain` exagerado em `sfx`/`loops`) e repetir; nunca contornar a verificação. Os `gain` do config continuam a valer, mas o `mix.py` limita os excessos.
Verificar (obrigatório): **primeiro extrair fotogramas em 0.0 s e 0.1 s e confirmar que o título do gancho se lê e o frame não está branco/vazio (R6)**; depois extrair fotogramas em 0.3 s, 1.4 s e 1.55 s (tem de haver mudança de plano), 1.9 s, 3.0 s (na abertura v2 também 3.1, 3.4, 4.2 e 5.0 s), na reviravolta (`timing.json`, t+0,6 s), meio e fim (`ffmpeg -ss T -i final.mp4 -frames:v 1 x.png`) e **ver** com Read. Confirmar: gancho legível sem tapar a cara/ícone, legendas no sítio, marca de água no canto superior direito sem sobrepor o gancho, ortografia PT-BR correta, duração 44–61 s (**v37 e v39: 35–61 s**, são os testes curtos da 3.1.5), pico verdadeiro ≤ -1 dBTP, ficheiro < 95 MB. Corrigir e voltar a executar `finish.sh` (é rápido, ~1 min) se algo falhar.

## 4. Publicar e agendar
1. Escolher o nome: `videos/galo_<slug>_vNN.mp4` (slug curto sem acentos). Copiar `$W/final.mp4`.
2. `git add`, commit, `git -c push.negotiate=true push origin main`. URL público: `https://raw.githubusercontent.com/proseven222/galo-videos/main/videos/<ficheiro>`.
3. Descrição PT-BR (partir de `scripts/ptbr_all.json`, item com `id` = N, campo `desc`; adaptar à narração final): linha de gancho com emoji, 1–2 linhas de contexto com factos da narração, pergunta + 👇, `Siga para a próxima história improvável! 🐔`, **3 hashtags** (regra R4, alterada com o OK do João a 29/11: **primeiro 2 específicas do tema**, depois `#historia`; nada de #fyp, #foryou, #viral ou #paravoce; nunca mais de 5, porque o TikTok só aceita 5 e as que sobram ficam de fora), linha em branco e `⚠️ Vídeo feito com IA.`
4. Buffer `create_post`: `channelId` `6b059f178541f09ecb8a802e`, `schedulingType:"automatic"`, `mode:"customScheduled"`, `dueAt` = `state.next_publish_date` + `T18:00:00` com o desvio de Lisboa dessa data (UTC+00:00 no inverno, +01:00 no horário de verão; confirmar com `get_account.currentTime`), o vídeo é carregado primeiro com `upload_asset` (`organizationId`, `url` raw do GitHub; desde 10/12 o `create_post` só aceita o `id`) e vai em `assets:[{video:{id, metadata:{thumbnailOffset:800}}}]` (R8, ajustada a 29/11: capa com a "coisa" em grande e o título do gancho), `metadata.tiktok:{title:"<título curto com emoji>", isAiGenerated:true}`. O `dueAt` tem de estar no futuro; o Buffer só aceita 10 posts agendados em simultâneo.
5. Confirmar `status:"scheduled"` na resposta. Se der "Video could not be read", esperar 1 min e tentar de novo (o raw do GitHub pode demorar a propagar); se falhar 3 vezes, registar o erro.
6. Limpeza: apagar de `videos/` os ficheiros cuja data de publicação já passou (git rm + push).
7. Atualizar `state.json`: `next_video += 1`, `next_publish_date += 1 dia`, adicionar a `published` `{video, date, post_id, hook_style, hook_text}`. Fazer commit e push de `state.json` e `learnings.md`.

## 4b. Atualizar o calendário (dashboard) — SEMPRE depois de agendar
**Pedidos do João (27/11/2026):** o mais importante é o vídeo ficar agendado (sem dias sem vídeo) e o João ser informado disso. O calendário é uma vista visual do que está agendado e para quando: é publicado em conjunto com os agendamentos, mas um problema nele nunca impede nem desfaz o agendamento. Vale para a tarefa diária e para qualquer sessão que crie, altere ou apague um agendamento no Buffer.
O painel do utilizador é um artifact (slug em `state.json` → `dashboard.artifact_slug`; ficheiros `index.html` + `data.js`). Só o `data.js` muda.
**Guiões por agendar (pedido do João a 08/12/2026):** o calendário mostra também todos os guiões que faltam, até ao 40, como "Por agendar", com data prevista (um por dia). O `dashboard_build.py` gera-os sozinho a partir do `posts.json`, `state.json` e `scripts/`: **não os acrescentar à mão ao `posts.json`**. Quando um vídeo é agendado, o item real substitui o previsto.
1. Miniatura: `ffmpeg -y -loglevel error -ss 1.9 -i $W/final.mp4 -frames:v 1 -vf scale=216:-2 -q:v 6 dashboard/thumbs/vNN.jpg`
2. Acrescentar a `dashboard/posts.json` (lista `posts`) um item: `{"id":"vNN","video":N,"date":"AAAA-MM-DD","time":"18:00","status":"scheduled","title":"<tema curto (local, ano)>","tiktokTitle":"<título do post>","hookStyle":"<estilo>","hookText":"<texto do gancho em maiúsculas>","videoUrl":"<URL raw do GitHub>","bufferPostId":"<id>","duration":<s>,"description":"<descrição completa enviada ao TikTok, com quebras de linha \n>"}`.
3. Marcar como publicados os vídeos cuja data já passou: `"status":"published"` (o painel também o faz sozinho pela hora, mas assim fica registado). Se um agendamento falhou, `"status":"error"`.
4. `python3 tools/dashboard_build.py` → gera `/home/claude/dash/data.js` (miniaturas embutidas em base64).
5. Publicar com a ferramenta `Artifact` (URL em `state.json` → `dashboard.url`):
   a. `action:"read"` do URL (sem `path`) e `action:"list"`, `scope:"files"`; confirmar que a página publicada contém o `dashboard/index.html` do repositório e anotar o sha256 do `index.html`. Se a página publicada for diferente, não publicar e avisar o João.
   b. Copiar `/home/claude/dash/data.js` para a pasta scratchpad da sessão (a ferramenta só aceita ficheiros da pasta de trabalho ou da scratchpad).
   c. `action:"publish"` com `url`, `file_path` = `dashboard/index.html` do repositório SEM ALTERAÇÕES (nunca a cópia lida do artifact) e `files:{"data.js":"<caminho da cópia>"}`.
   d. Confirmar com `action:"list"`, `scope:"files"`: o sha256 do `data.js` é o do ficheiro local e o do `index.html` não mudou.
   Se a publicação for recusada pelo sistema de permissões, não contornar: registar em `state.errors` e avisar o João. Só se o painel tiver sido apagado: criar um novo artifact com `dashboard/index.html` e guardar o novo URL/slug em `state.json`.
6. `git add dashboard state.json`, commit e push (junto com o passo 4.7).
Se o painel falhar, não desfazer o agendamento do vídeo: registar em `state.errors` e avisar no resumo (e na notificação) que o calendário ficou por publicar. Na execução seguinte, o `data.js` novo inclui o que ficou em atraso; marcar então o erro como resolvido.

## 5. Fim da série
`scripts/narr_final.json` vai até ao vídeo 40 (31–40 no formato da 3.1.5). Se `next_video` > 40: não produzir nada; escrever em `state.json` `"status":"sem guiões"` e avisar o utilizador no resumo final para combinar novos guiões/narrações.

## 6. Resumo final (em PT-PT, curto)
**Na tarefa diária, enviar sempre uma `PushNotification`** (com `<routine_summary>`): primeiro «Vídeo N agendado para DD/MM às 18:00 (tema)», depois até que dia há vídeos agendados no Buffer (confirmar com `list_posts`, estado `scheduled`) e eventuais dias sem vídeo ou posts com erro, e só no fim o estado do calendário. Se o vídeo não ficar agendado, avisar logo, com o motivo e o que é preciso fazer.
Dizer: vídeo produzido (número e tema), gancho usado e estilo, data/hora agendada, link do post no Buffer, principais conclusões das métricas (se houver) e o que será testado a seguir. Lembrar que o TikTok exige etiqueta de IA (já está ativada no agendamento).

## Anexo — exemplo no formato atual (vídeo 11, teste de 25/11)
`tools/examples/v11/story_draft_2planos.json`: 17 planos, média 2,7 s, medalhões presos à palavra e reviravolta em "acabou". O config é o de `tools/examples/v11/config.json`.

## Anexo — exemplo de configuração (vídeo 10, história ainda com um plano por frase)
`tools/examples/v10/story_draft.json` e `tools/examples/v10/config.json` são o par história+configuração do vídeo 10, usado como modelo. Notas aprendidas: o plano `landscape` com um único `banners` central parece uma bandeira estranha (preferir 2 banners laterais ou nenhum); o contador só funciona bem com número ≥ 100; o loudnorm + limitador deixa a sonoridade em torno de -15 LUFS, que é aceitável.

## Nota — datas
A 24/11 o utilizador confirmou que a partir de 27/11 às 18:00 não tem mais nada agendado: a tarefa diária começa aí (vídeo 11 → 27/11, vídeo 12 → 28/11, e assim por diante, um por dia). Os ficheiros `videos/galo_*_v02..v07.mp4` são vídeos prontos do utilizador, não os voltes a agendar.
