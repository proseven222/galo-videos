# Roteiros 31-40, versão 2 (05/12/2026), a aguardar o OK do João.
# Pedido do João: aplicar os pontos 1 a 6 (provocação no 1.º segundo, Portugal x Brasil/Espanha,
# afirmações fortes mas verdadeiras, fecho de partilha, fecho com dois lados, selo de série),
# tratar o espectador por "tu", criar algo diferente que leve a ficar, comentar e seguir,
# efeitos sonoros de retenção e imagens dinâmicas.
#
# Formato novo, "O DESAFIO DO GALO" (igual nos 10):
#   L1  provocação ou afirmação forte (verdadeira), com tu
#   L2  "Desafio: <pergunta>? ... antes do fim."  -> a ponte no ecrã é a pergunta do desafio
#   L3-L6 história, com o twist
#   L7  "A resposta? ..."  (o desafio só se resolve aqui, ~35-40 s, como no v17)
#   L8  versus com dois lados + "Comenta!" + linha de partilha + "Amanhã: <próximo vídeo>" + CTA fixo
#
# Gera scripts/rascunho_31_40.json. "tts" = texto para a ElevenLabs v3 (com tags de emoção);
# "narr" = o mesmo só com [excited] e [pause] (narr_final.json, legendas, align.py).
import json, re, os

CTA = "[excited] Siga para a próxima história improvável!"
HERE = os.path.dirname(os.path.abspath(__file__))
FONTES = {int(k): v for k, v in json.load(open(os.path.join(HERE, "_fontes_31_40.json"))).items()}

SELO_PT = ["O QUE A ESCOLA", "NÃO TE CONTOU"]
SELO_MUNDO = ["O QUE NINGUÉM", "TE CONTOU"]

# Efeitos comuns a todos (além dos automáticos de cada corte: sopro + batida):
SOM_BASE = ("DESAFIO: tique-taque a acelerar desde a pergunta do desafio até à L3 (clocktick, accel) e de novo, "
            "baixinho, nos 3 s antes de 'A resposta?'; corte da música 0,4 s antes de 'A resposta?' (silêncio) "
            "+ riser + 'ding' (chime) na resposta; stab no twist; batimento cardíaco (heartbeat) por baixo de cada "
            "[whispers]; pop + sopro quando entra o cartão 'AMANHÃ'.")
VIS_BASE = ("DESAFIO: no fim da L2, carimbo 'DESAFIO' com anel de tempo que se vai enchendo no canto até à resposta; "
            "na L7, o anel completa, clarão e a resposta em grande; na L8, cartão 'AMANHÃ' com o ícone do próximo "
            "vídeo a entrar de lado. Cada frase com 2 planos ou mais e cada ícone com movimento (nunca parado mais de 1,5 s).")

# Aplicado a 05/12 com o OK do João ("aplica tudo o que achares necessário"):
# CLIMAX = imagem do 1.º frame (0,0 s): o momento mais forte da história, sem revelar a resposta (3.1.3).
# LOOP = o último plano (por baixo do CTA) repete o enquadramento do 1.º, para a revisão parecer contínua.
CLIMAX = {
 31: "zoom a sair de um olho de caveira para revelar a parede inteira de crânios",
 32: "morcego a voar direto para a câmara, asas a abrir o ecrã, estantes douradas atrás",
 33: "soldado sozinho na selva, espingarda erguida, calendário a rasgar-se atrás dele",
 34: "prensa a cuspir notas para a câmara, notas a cobrir o ecrã",
 35: "coroa a cair em câmara lenta na areia da batalha, nevoeiro a entrar",
 36: "quatro coroas a cair uma a uma em fila, com estrondo",
 37: "onda castanha gigante a erguer-se sobre a rua, a cair para a câmara",
 38: "carimbo a bater em grande sobre um passaporte, clarão",
 39: "cascos do cavalo a travar na ponta da rocha, pedras a cair para o mar",
 40: "frota a sair do Tejo com Lisboa a ficar para trás e a bandeira do Brasil ao fundo",
}
TESTE = {
 31: "TESTE imagem IA: o 1.º frame (clímax) é uma imagem realista gerada por IA, em estilo coerente com a marca; o resto com os desenhos habituais. Comparar 0:01 e 0:03 com a média do v32-v36.",
 37: "TESTE versão curta (~35 s): mesma fórmula, sem frases de contexto. Comparar % vista, conclusão e 2.ª vaga com os longos.",
 39: "TESTE versão curta (~33 s): idem.",
}

R = [
 dict(id=31, tema="Capela dos Ossos de Évora", tipo="Facto PT", selo=SELO_PT,
  lines=[
   "Aposto que tu não aguentavas cinco minutos aqui dentro.",
   "Desafio: quantas pessoas estão nestas paredes? Comenta antes do fim.",
   "É a Capela dos Ossos, em Évora. Ossos e caveiras cobrem as paredes e os pilares.",
   "Foram frades franciscanos, no século dezesseis. [whispers] Os cemitérios já não tinham espaço.",
   "Mas não era para assustar. [serious] Era para pensares na tua própria morte.",
   "Há até dois corpos ressecados em vitrines. Um deles... de uma criança.",
   "A resposta? Cerca de cinco mil. [whispers] E à entrada avisam: nós ossos que aqui estamos... pelos vossos esperamos.",
   "Entravas ou fugias? Marca o amigo que fugia primeiro. Amanhã: a biblioteca dos morcegos. " + CTA],
  gancho=["POR QUE UMA IGREJA", "FEITA DE OSSOS?"], ponte="QUANTAS PESSOAS\nNAS PAREDES?",
  resposta="L7: cerca de cinco mil", twist="esperamos", versus=["ENTRAVAS?", "FUGIAS?"],
  desenhos="parede de caveiras que se vai preenchendo crânio a crânio (zoom lento), frade a empilhar ossos, cemitério a transbordar, vitrine a acender, contador 0 -> 5 000 na resposta, moldura da inscrição a iluminar-se letra a letra (sem letras legíveis)",
  som="sino grave, vento, sussurro na inscrição; música dark",
  desc="💀 Aposto que tu não aguentavas cinco minutos aqui dentro.\n\nNa Capela dos Ossos, em Évora, as paredes estão cobertas com os ossos de cerca de 5 mil pessoas. E à entrada há um aviso para ti.\n\nEntravas ou fugias? 👇 Marca o amigo que fugia primeiro.\n\nSiga para a próxima história improvável! 🐔\n\n#capeladosossos #evora #historia\n\n⚠️ Vídeo feito com IA.",
  extra="Tecto: a Wikipedia descreve ossos nas paredes e nos pilares; o tecto é pintado, por isso não se diz 'do chão ao tecto'."),

 dict(id=32, tema="Biblioteca Joanina: os morcegos que guardam os livros", tipo="Facto PT", selo=SELO_PT,
  lines=[
   "Esta biblioteca está cheia de morcegos. E ninguém os quer expulsar.",
   "Desafio: adivinha porquê. Comenta antes do fim.",
   "É a Biblioteca Joanina, em Coimbra. Século dezoito, mais de sessenta mil livros, ouro por todo o lado.",
   "De dia, não vês nenhum. [whispers] Mas quando a porta fecha, saem de trás das estantes.",
   "E sim, sujam tudo. [laughs] Por isso, à noite, as mesas são cobertas com couro.",
   "Estão lá pelo menos desde o século dezenove.",
   "A resposta? [surprised] Comem os insetos que iam devorar os livros. Guardas noturnos... de graça.",
   "Genial ou nojento? Manda a quem ainda estuda em bibliotecas. Amanhã: o soldado que não sabia que a guerra tinha acabado. " + CTA],
  gancho=["MORCEGOS DENTRO", "DE UMA BIBLIOTECA?"], ponte="POR QUE NINGUÉM\nOS EXPULSA?",
  resposta="L7: comem os insetos", twist="insetos", versus=["GENIAL?", "NOJENTO?"],
  desenhos="porta a fechar com estrondo e luz a apagar, olhos a acender atrás das estantes, revoada de morcegos pelo ecrã, mesa a ser coberta com couro (pano a cair), traça a roer um livro e a ser apanhada a meio, estantes douradas a brilhar",
  som="bater de asas em revoada, chiado curto, porta pesada, relógio à noite; música mystic",
  desc="🦇 Esta biblioteca em Portugal está cheia de morcegos. E ninguém os quer expulsar.\n\nNa Biblioteca Joanina, em Coimbra, eles saem à noite de trás das estantes. Por isso as mesas são cobertas com couro. Sabes porquê?\n\nGenial ou nojento? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#bibliotecajoanina #coimbra #historia\n\n⚠️ Vídeo feito com IA.",
  extra="'Saem de trás das estantes': as fontes dizem que vivem atrás/entre as estantes durante o dia."),

 dict(id=33, tema="Hiroo Onoda: a guerra que não acabou", tipo="Mundo", selo=SELO_MUNDO,
  lines=[
   "Este soldado passou quase trinta anos numa guerra... que já tinha acabado.",
   "Desafio: quem o conseguiu tirar de lá? Comenta antes do fim.",
   "Hiroo Onoda, oficial japonês, foi para uma ilha nas Filipinas com uma ordem: [serious] nunca se render.",
   "A guerra acabou. Atiraram panfletos. Ele achou que era truque do inimigo.",
   "Um a um, os companheiros desapareceram. Ficou sozinho.",
   "Em setenta e quatro, um viajante encontrou-o. [serious] Mas só se rendia com ordem do comandante.",
   "A resposta? O próprio comandante foi lá. [surprised] Já era livreiro! Deu a ordem, e Onoda entregou a espada.",
   "Herói ou teimoso? Marca o amigo mais teimoso. Amanhã: o português que imprimiu dinheiro verdadeiro. " + CTA],
  gancho=["ELE NÃO SABIA", "QUE A GUERRA ACABOU?"], ponte="QUEM O TIROU\nDE LÁ?",
  resposta="L7: o antigo comandante", twist="livreiro", versus=["HERÓI?", "TEIMOSO?"],
  desenhos="soldado a sair do mato com a espingarda, panfletos a chover do céu, calendário a voar página a página de 1945 a 1974 (contador de anos), silhuetas dos companheiros a desaparecer uma a uma, viajante com mochila frente a frente, comandante de fato com livros, espada entregue em câmara lenta",
  som="selva (pássaros, insetos), papel a cair, tique-taque dos anos a acelerar; música tense",
  desc="⏳ Este soldado passou quase 30 anos numa guerra que já tinha acabado.\n\nHiroo Onoda recebeu ordem de nunca se render e ficou escondido na selva de uma ilha das Filipinas. Sabes quem o conseguiu tirar de lá?\n\nHerói ou teimoso? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#hiroonoda #segundaguerra #historia\n\n⚠️ Vídeo feito com IA.",
  extra=""),

 dict(id=34, tema="Alves Reis: o homem que mandou imprimir dinheiro verdadeiro", tipo="Facto PT", selo=SELO_PT,
  lines=[
   "Um português enganou o Banco de Portugal... com notas verdadeiras.",
   "Desafio: como o apanharam? Comenta antes do fim.",
   "Lisboa, mil novecentos e vinte e cinco. Alves Reis falsificou contratos em nome do banco.",
   "Com eles, enganou a gráfica oficial, em Londres, e mandou imprimir duzentas mil notas de quinhentos escudos.",
   "Quase um por cento da riqueza do país.",
   "[laughs] E para as gastar... abriu o próprio banco.",
   "A resposta? [whispers] Havia notas com o mesmo número de série. Foi preso, e o escândalo abalou a Primeira República.",
   "Gênio ou vigarista? Manda ao amigo que tem sempre um plano para ficar rico. Amanhã: o rei que desapareceu numa batalha. " + CTA],
  gancho=["DINHEIRO VERDADEIRO", "IMPRESSO POR UM VIGARISTA?"], ponte="COMO O\nAPANHARAM?",
  resposta="L7: números de série repetidos", twist="mesmo", versus=["GÊNIO?", "VIGARISTA?"],
  desenhos="contrato a ser carimbado com força, prensa a cuspir notas em rajada, pilha de notas a crescer até sair do ecrã, contador 0 -> 200 000, fachada do banco novo a surgir, lupa a deslizar sobre duas notas iguais com X vermelho piscando (sem dígitos legíveis), algemas a fechar",
  som="prensa em loop, chuva de notas, caixa registadora, carimbo, algemas; música quirky",
  desc="💵 Um português enganou o Banco de Portugal com notas verdadeiras.\n\nEm 1925, Alves Reis falsificou contratos e mandou imprimir 200 mil notas de 500 escudos na gráfica oficial, em Londres. Sabes como o apanharam?\n\nGênio ou vigarista? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#alvesreis #bancodeportugal #historia\n\n⚠️ Vídeo feito com IA.",
  extra=""),

 dict(id=35, tema="Dom Sebastião, o rei que não voltou (parte 1)", tipo="Série PT (1/2)", selo=["PARTE 1", "DE 2"],
  lines=[
   "Os portugueses passaram séculos à espera de um rei... que desapareceu numa batalha.",
   "Desafio: quem ficou com o trono? Comenta antes do fim.",
   "Mil quinhentos e setenta e oito. Dom Sebastião, vinte e quatro anos, leva o exército a Marrocos.",
   "Em Alcácer Quibir, uns dezessete mil contra mais de sessenta mil. [serious] Um desastre. E o rei desaparece.",
   "Entregaram um corpo. Ninguém teve a certeza de que era ele.",
   "E nasceu a lenda: [whispers] numa manhã de nevoeiro, ele vai voltar.",
   "A resposta? [surprised] O rei da Espanha. Sessenta anos de domínio espanhol.",
   "Morreu ou fugiu? Marca quem ainda espera por alguém. Amanhã, parte dois: os homens que juraram ser ele. " + CTA],
  gancho=["ONDE ESTÁ", "O REI DE PORTUGAL?"], ponte="QUEM FICOU\nCOM O TRONO?",
  resposta="L7: o rei da Espanha", twist="desaparece.", versus=["MORREU?", "FUGIU?"],
  desenhos="rei jovem a galopar para a câmara, dois exércitos a crescer (barra pequena contra barra enorme), coroa a rolar e a cair na areia, caixão com ponto de interrogação a abanar, trono vazio, bandeira de Portugal a ser trocada pela de Espanha, silhueta a cavalo a surgir do nevoeiro; no fim, cartão 'PARTE 2 AMANHÃ'",
  som="tambores de guerra, espadas, vento no nevoeiro, relincho ao longe; música dark",
  desc="👑 Os portugueses passaram séculos à espera de um rei que desapareceu numa batalha.\n\nEm 1578, Dom Sebastião desapareceu em Alcácer Quibir e nunca se confirmou que o corpo era dele. Sabes quem ficou com o trono?\n\nMorreu ou fugiu? 👇 Parte 2 amanhã.\n\nSiga para a próxima história improvável! 🐔\n\n#domsebastiao #alcacerquibir #historia\n\n⚠️ Vídeo feito com IA.",
  extra="Sebastianismo: crença que durou séculos (Wikipedia), daí 'séculos à espera'."),

 dict(id=36, tema="Os falsos Dom Sebastião (parte 2)", tipo="Série PT (2/2)", selo=["PARTE 2", "DE 2"],
  lines=[
   "Pelo menos quatro homens juraram ser o rei de Portugal. Quase todos acabaram mal.",
   "Parte dois. Desafio: quantos acabaram na forca? Comenta antes do fim.",
   "O primeiro, um homem simples de Alcobaça, foi condenado às galés.",
   "O segundo veio dos Açores. [whispers] A mão dele acabou exposta numa porta de Lisboa.",
   "O terceiro era pasteleiro, em Madrigal, na Espanha.",
   "O quarto apareceu em Veneza.",
   "A resposta? [serious] Três acabaram na forca. O último em mil seiscentos e três. E há quem ainda fale da manhã de nevoeiro.",
   "Acreditavas ou duvidavas? Marca o amigo que acredita em tudo. Amanhã: a onda gigante que não era de água. " + CTA],
  gancho=["ELES DIZIAM", "SER O REI?"], ponte="QUANTOS ACABARAM\nNA FORCA?",
  resposta="L7: três", twist="pasteleiro,", versus=["ACREDITAVAS?", "DUVIDAVAS?"],
  desenhos="quatro silhuetas com coroa lado a lado (cada uma acende quando é a sua vez), galé com remos a bater, porta de Lisboa, pastelaria com coroa em cima de um bolo, gôndola de Veneza a deslizar, contador de forcas 0 -> 3 na resposta, nevoeiro a voltar a encher o ecrã",
  som="martelo de juiz por cada falso rei, remos, sino; música tense",
  desc="👑 Pelo menos quatro homens juraram ser o rei de Portugal. Parte 2.\n\nDepois de Dom Sebastião desaparecer, apareceram falsos reis em Alcobaça, nos Açores, em Madrigal e em Veneza. Um deles era pasteleiro. Adivinhas quantos acabaram na forca?\n\nAcreditavas ou duvidavas? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#domsebastiao #sebastianismo #historia\n\n⚠️ Vídeo feito com IA.",
  extra="Conta: açoriano, Espinosa e o de Veneza enforcados (3); o de Alcobaça foi para as galés."),

 dict(id=37, tema="A onda de melaço de Boston (1919)", tipo="Mundo", selo=SELO_MUNDO,
  lines=[
   "Uma onda gigante atravessou uma cidade... e não era de água.",
   "Desafio: a que velocidade vinha? Comenta antes do fim.",
   "Boston, mil novecentos e dezenove.",
   "Rebenta um tanque com mais de oito milhões de litros de melaço.",
   "[serious] Com o frio, o melaço engrossa. Quem cai, fica preso.",
   "Vinte e uma pessoas morreram.",
   "A resposta? [surprised] Uns cinquenta e seis quilômetros por hora. Mais rápido do que qualquer pessoa a correr.",
   "Escapavas ou ficavas? Amanhã: o português que desobedeceu a Salazar. " + CTA],
  gancho=["UMA ONDA GIGANTE", "DE MELAÇO?"], ponte="A QUE VELOCIDADE\nVINHA?",
  resposta="L7: cerca de 56 km/h", twist="engrossa.", versus=["ESCAPAVAS?", "FICAVAS?"],
  desenhos="tanque a rachar com fissuras a correr, onda castanha a varrer o ecrã da esquerda para a direita, caminhão a voar e a cair na água, pessoa presa até à cintura, velocímetro a subir até 56 km/h ao lado de um corredor que fica para trás, nariz com ondas de cheiro",
  som="rangido metálico a crescer, estrondo, onda, splash; música tense",
  desc="🌊 Uma onda gigante atravessou uma cidade. E não era de água.\n\nEm 1919, em Boston, um tanque com mais de 8 milhões de litros de melaço rebentou. 21 pessoas morreram. Adivinhas a que velocidade vinha a onda?\n\nEscapavas ou ficavas? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#boston #desastre #historia\n\n⚠️ Vídeo feito com IA.",
  extra="'Mais rápido do que qualquer pessoa a correr': o recorde humano de velocidade de ponta ronda os 44 a 45 km/h (Usain Bolt, 2009), abaixo dos 56 km/h."),

 dict(id=38, tema="Aristides de Sousa Mendes, o cônsul que desobedeceu", tipo="Facto PT", selo=SELO_PT,
  lines=[
   "Portugal castigou o homem que salvou milhares de vidas na Segunda Guerra.",
   "Desafio: o que lhe aconteceu? Comenta antes do fim.",
   "Bordéus, junho de mil novecentos e quarenta. Milhares de refugiados fogem de Hitler.",
   "Salazar proibia vistos a judeus e refugiados sem país. [serious] O cônsul Aristides de Sousa Mendes ignora a ordem.",
   "Passa dias a assinar vistos. Milhares. Talvez dezenas de milhares.",
   "Salazar não perdoou.",
   "A resposta? [serious] Afastado, sem salário, morreu pobre em cinquenta e quatro. Só décadas depois virou herói.",
   "Obedecias ou desobedecias? Partilha: isto devia ser contado nas escolas. Amanhã: o cavalo que parou na beira do abismo. " + CTA],
  gancho=["ELE DESOBEDECEU", "A SALAZAR?"], ponte="O QUE LHE\nACONTECEU?",
  resposta="L7: afastado, sem salário, morreu pobre", twist="perdoou.", versus=["OBEDECIAS?", "DESOBEDECIAS?"],
  desenhos="fila de refugiados com malas a encher o ecrã, carimbo de visto a bater cada vez mais depressa, pilha de passaportes a crescer, contador de vistos a subir, carta oficial com selo a rasgar-se ao meio, secretária vazia com luz a apagar, Panteão Nacional a acender no fim",
  som="carimbo a acelerar (motivo próprio), comboio ao longe, papel a rasgar; música mystic",
  desc="✍️ Portugal castigou o homem que salvou milhares de vidas na Segunda Guerra.\n\nEm junho de 1940, em Bordéus, o cônsul Aristides de Sousa Mendes assinou vistos para milhares de refugiados, contra as ordens de Salazar. Sabes o que lhe aconteceu?\n\nObedecias ou desobedecias? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#aristidesdesousamendes #segundaguerra #historia\n\n⚠️ Vídeo feito com IA.",
  extra="'Milhares de vidas': há 3 913 beneficiários documentados (Smithsonian) e estimativas de 10 000 a 30 000 (JVL), por isso 'milhares' é seguro."),

 dict(id=39, tema="A lenda da Nazaré: o cavalo na beira do abismo", tipo="Lenda PT", selo=SELO_PT,
  lines=[
   "Um cavaleiro galopava no nevoeiro... direto para um precipício.",
   "Desafio: o que o salvou? Comenta antes do fim.",
   "Nazaré, mil cento e oitenta e dois, diz a lenda.",
   "Dom Fuas Roupinho persegue um veado no nevoeiro. [whispers] O veado corre para o penhasco.",
   "Mais um passo, e o cavalo caía.",
   "Dom Fuas grita: [shouts] Nossa Senhora, ajuda-me!",
   "A resposta? [surprised] O cavalo parou na pontinha da rocha. A capela ainda lá está.",
   "Milagre ou lenda? Amanhã: a capital de Portugal que foi parar ao Brasil. " + CTA],
  gancho=["UM CAVALO", "NA BEIRA DO ABISMO?"], ponte="O QUE SALVOU\nO CAVALEIRO?",
  resposta="L6-L7: Nossa Senhora / o cavalo parou", twist="parou.", versus=["MILAGRE?", "LENDA?"],
  desenhos="cavaleiro a galopar em direção à câmara, veado a saltar, nevoeiro a subir e a tapar o ecrã, câmara a mostrar a queda para o mar lá em baixo (vertigem), cascos a travar com pedras a cair, cavalo empinado na ponta da rocha, capela a surgir onde estava o nevoeiro",
  som="galope a acelerar até 'parou' (corte seco), pedras a cair, relincho, mar; música mystic",
  desc="🐎 Um cavaleiro galopava no nevoeiro direto para um precipício. E se calhar tu já estiveste nesse sítio.\n\nDiz a lenda que, em 1182, na Nazaré, Dom Fuas Roupinho perseguia um veado quando o nevoeiro subiu do mar. Sabes o que o salvou?\n\nMilagre ou lenda? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#nazare #lenda #historia\n\n⚠️ Vídeo feito com IA.",
  extra="'Se calhar tu já estiveste nesse sítio': o Sítio da Nazaré é um local muito visitado; dito como possibilidade, não como facto."),

 dict(id=40, tema="A corte que fugiu para o Brasil (1807)", tipo="Facto PT/BR", selo=SELO_PT,
  lines=[
   "Durante treze anos, a capital de Portugal foi no Brasil. E a viagem foi tudo menos bonita.",
   "Desafio: qual foi a pior praga a bordo? Comenta antes do fim.",
   "Mil oitocentos e sete. O exército de Napoleão entra em Portugal.",
   "Dom João mete a corte inteira nos navios, com o tesouro. Entre dez e quinze mil pessoas.",
   "Os franceses chegam a Lisboa logo depois. [laughs] A corte já estava no mar.",
   "E o Rio de Janeiro vira a capital do império.",
   "A resposta? [surprised] Piolhos. Tantos, que até princesas rasparam a cabeça.",
   "Brasileiros: obrigado, Napoleão? Portugueses: covarde ou genial? Quero ver quem ganha. Amanhã há outra que a escola não te contou. " + CTA],
  gancho=["A CAPITAL FOI", "PARA O BRASIL?"], ponte="QUAL FOI A PIOR\nPRAGA A BORDO?",
  resposta="L7: piolhos", twist="piolhos.", versus=["COVARDE?", "GENIAL?"],
  desenhos="mapa-relâmpago com a capital a saltar de Lisboa para o Rio, frota a sair do Tejo à pressa, baú do tesouro a ser atirado para bordo, soldados franceses a chegar ao cais vazio (acenam ao nada), piolho gigante em slam com pente, princesa de cabeça raspada (silhueta), Pão de Açúcar ao nascer do sol; no fim, bandeiras de Portugal e do Brasil frente a frente com placar 0 x 0",
  som="ondas, vento nas velas, risada curta em 'no mar', coceira (rustle) nos piolhos; música warm",
  desc="⛵ Durante 13 anos, a capital de Portugal foi no Brasil.\n\nEm 1807, com o exército de Napoleão a entrar em Portugal, Dom João levou a corte inteira para o Rio de Janeiro. E a viagem foi tudo menos bonita.\n\nBrasileiros: obrigado, Napoleão? Portugueses: fuga covarde ou jogada genial? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#familiareal #riodejaneiro #historia\n\n⚠️ Vídeo feito com IA.",
  extra="Piolhos 'a pior praga': as fontes destacam os piolhos como o problema mais lembrado da viagem; o vídeo pergunta e responde sem dizer que foi a única. Teaser genérico porque o v41 ainda não está escrito."),
]

out = []
for r in R:
    tts = "[excited] " + " [pause]\n".join(r["lines"])
    narr = re.sub(r"\[(?!excited\]|pause\])[^\]]*\]\s*", "", tts)
    narr = re.sub(r"[ \t]+", " ", narr)
    clean_lines = [re.sub(r"\[[^\]]*\]\s*", "", l).strip() for l in r["lines"]]
    spoken = " ".join(clean_lines)
    f = FONTES[r["id"]]
    r2 = {k: v for k, v in r.items() if k not in ("lines", "extra")}
    r2.update(climax=CLIMAX[r["id"]], loop="último plano igual ao enquadramento do 1.º frame", teste=TESTE.get(r["id"], ""),
              estilo="A + desafio", som=SOM_BASE + " Específico: " + r["som"],
              desenhos=VIS_BASE + " Específico: " + r["desenhos"],
              fontes=f["fontes"], notas=(f["notas"] + (" " + r["extra"] if r["extra"] else "")).strip(),
              tts=tts, narr=narr, lines=clean_lines, chars_tts=len(tts), chars_falados=len(spoken),
              dur_estimada=round(len(spoken) * 45.9 / 634, 1))  # calibrado no teste v31 com pausas de 0,4 s
    out.append(r2)
json.dump(out, open(os.path.join(HERE, "rascunho_31_40.json"), "w"), ensure_ascii=False, indent=1)
for r in out:
    print(r["id"], r["chars_falados"], r["chars_tts"], r["dur_estimada"], r["tema"], "|", r["ponte"].replace("\n", " / "))
print("total tts", sum(r["chars_tts"] for r in out))
