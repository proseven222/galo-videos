# Rascunho dos roteiros 31-40 (05/12/2026), a aguardar a revisão do João.
# Gera scripts/rascunho_31_40.json. "tts" = texto para a ElevenLabs v3 (com marcas de emoção);
# "narr" = mesmo texto só com [excited] e [pause] (é o que entra em narr_final.json, legendas e align.py).
import json, re

CTA = "[excited] Siga para a próxima história improvável!"

R = [
 dict(id=31, tema="Capela dos Ossos de Évora", tipo="Facto PT",
  lines=[
   "Por que alguém decoraria uma igreja inteira com ossos humanos?",
   "Em Évora existe a Capela dos Ossos. Paredes e pilares cobertos de caveiras.",
   "São cerca de cinco mil pessoas. [whispers] Os cemitérios da cidade estavam ficando sem espaço.",
   "Quem teve a ideia foram frades franciscanos, no século dezesseis.",
   "Mas o objetivo não era assustar. [serious] Era fazer cada visitante pensar na própria morte.",
   "Lá dentro há até dois corpos ressecados, um deles de uma criança, em vitrines de vidro.",
   "E na entrada, uma frase espera por você: [whispers] Nós ossos que aqui estamos... pelos vossos esperamos.",
   "Você teria coragem de entrar? Comente! " + CTA],
  gancho=["POR QUE UMA IGREJA", "FEITA DE OSSOS?"], estilo="A", ponte="DE ONDE VIERAM\nOS OSSOS?",
  resposta="L3 (cemitérios sem espaço)", twist="esperamos", versus=["SIM?", "NÃO?"],
  desenhos="parede de caveiras, frade franciscano, cemitério cheio, vitrine com corpo, inscrição (sem letras legíveis: só a moldura)",
  som="sino grave, vento, sussurro no fim; música dark",
  desc="💀 Uma capela inteira coberta de ossos humanos.\n\nNa Capela dos Ossos, em Évora, são cerca de 5 mil esqueletos. Frades franciscanos queriam que cada visitante pensasse na própria morte.\n\nVocê teria coragem de entrar? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#capeladosossos #evora #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Capela_dos_Ossos", "https://aleteia.org/2019/10/31/you-too-will-die-this-portuguese-chapel-is-decorated-with-5000-human-bones-as-a-helpful-reminder/"],
  notas="5 000 é estimativa (Wikipedia: 'an estimated 5,000'). Os corpos estão em vitrines (não pendurados). Século XVI segundo a Aleteia; a Wikipedia não dá data."),

 dict(id=32, tema="Biblioteca Joanina: os morcegos que guardam os livros", tipo="Facto PT",
  lines=[
   "Por que uma biblioteca deixaria morcegos morarem lá dentro?",
   "Em Coimbra fica a Biblioteca Joanina, construída no século dezoito.",
   "São mais de sessenta mil livros antigos.",
   "Todas as noites, quando a porta fecha, [whispers] uma colônia de pequenos morcegos sai para caçar.",
   "Eles comem os insetos que destruiriam os livros. Guardas noturnos... de graça.",
   "Mas há um problema. [laughs] Eles sujam tudo. Por isso as mesas são cobertas com couro à noite e limpas de manhã.",
   "Ninguém sabe quando chegaram. Mas estão lá pelo menos desde o século dezenove.",
   "Você estudaria numa biblioteca cheia de morcegos? Comente! " + CTA],
  gancho=["MORCEGOS DENTRO", "DE UMA BIBLIOTECA?"], estilo="A", ponte="POR QUE NINGUÉM\nOS EXPULSA?",
  resposta="L5 (comem os insetos)", twist="problema", versus=["SIM?", "NÃO?"],
  desenhos="estantes douradas, morcego a voar, inseto a roer um livro, mesa coberta com couro, porta da biblioteca a fechar à noite",
  som="bater de asas, chiado curto, relógio à noite; música mystic",
  desc="🦇 Uma biblioteca em Portugal é protegida por morcegos.\n\nNa Biblioteca Joanina, em Coimbra, uma colônia de morcegos come à noite os insetos que estragariam os livros. Por isso as mesas são cobertas com couro.\n\nVocê estudaria lá? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#bibliotecajoanina #coimbra #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Biblioteca_Joanina", "https://www.smithsonianmag.com/travel/these-portuguese-libraries-are-infested-batsand-they-it-way-180969276/", "https://mymodernmet.com/biblioteca-joanina-bats-pest-control/"],
  notas="Construção 1717-1728. Número de livros varia entre fontes (>60 000 a >70 000 volumes): 'mais de sessenta mil' é compatível com todas. 'Pelo menos desde o século XIX' segundo a Smithsonian."),

 dict(id=33, tema="Hiroo Onoda: a guerra que não acabou", tipo="Mundo",
  lines=[
   "Este soldado lutou numa guerra que já tinha acabado... durante quase trinta anos.",
   "Hiroo Onoda, oficial japonês. Em mil novecentos e quarenta e quatro, foi mandado para uma ilha nas Filipinas.",
   "A ordem era clara: [serious] nunca se render.",
   "A guerra acabou. Jogaram panfletos avisando. Ele achou que era mentira do inimigo.",
   "Os companheiros foram morrendo ou se rendendo. No fim, ficou sozinho.",
   "Em mil novecentos e setenta e quatro, um jovem viajante o encontrou. [serious] Mas ele só se renderia se o comandante mandasse.",
   "E o comandante foi buscá-lo. [surprised] Já era livreiro! Deu a ordem, e Onoda entregou a espada.",
   "Lealdade ou teimosia? Comente! " + CTA],
  gancho=["ELE NÃO SABIA", "QUE A GUERRA ACABOU?"], estilo="A", ponte="QUEM CONSEGUIU\nTIRÁ-LO DE LÁ?",
  resposta="L7 (o antigo comandante)", twist="livreiro", versus=["LEALDADE?", "TEIMOSIA?"],
  desenhos="soldado na selva, panfleto a cair do céu, calendário a correr de 1945 a 1974, viajante com mochila, livreiro, espada entregue",
  som="selva (pássaros), tique-taque dos anos a passar; música tense",
  desc="⏳ Ele lutou numa guerra que já tinha acabado.\n\nHiroo Onoda recebeu ordem de nunca se render. Ficou quase 30 anos na selva de uma ilha das Filipinas e só parou quando o antigo comandante foi lá dar a ordem.\n\nLealdade ou teimosia? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#hiroonoda #segundaguerra #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Hiroo_Onoda", "https://www.historyhit.com/hiroo-onoda-the-japanese-soldier-who-refused-to-surrender/", "https://news.usni.org/2014/01/17/japanese-soldier-surrendered-29-years-world-war-ii-dies-91"],
  notas="'Quase trinta anos' (Wikipedia: quase 29; Nippon: quase 30). Ilha de Lubang. Encontrado por Norio Suzuki (20/02/1974); Taniguchi deu a ordem a 9/03/1974. Não se fala das mortes atribuídas a ele (alegação, números incertos)."),

 dict(id=34, tema="Alves Reis: o homem que mandou imprimir dinheiro verdadeiro", tipo="Facto PT",
  lines=[
   "Como é que um homem mandou imprimir dinheiro de verdade... sem ser do banco?",
   "Lisboa, mil novecentos e vinte e cinco. Alves Reis falsificou contratos em nome do Banco de Portugal.",
   "Com eles, enganou a gráfica que imprimia as notas, em Londres. E pediu notas de quinhentos escudos.",
   "Duzentas mil notas, iguais às verdadeiras. Quase um por cento da riqueza do país.",
   "Para gastar o dinheiro, ele abriu o próprio banco.",
   "Mas alguém reparou num detalhe. [whispers] Havia notas com o mesmo número de série.",
   "Foi preso. E o escândalo abalou a Primeira República, que caiu meses depois.",
   "Gênio ou vigarista? Comente! " + CTA],
  gancho=["DINHEIRO VERDADEIRO", "IMPRESSO POR UM VIGARISTA?"], estilo="A", ponte="COMO ELE FOI\nDESCOBERTO?",
  resposta="L6 (números de série repetidos)", twist="mesmo", versus=["GÊNIO?", "VIGARISTA?"],
  desenhos="contrato com selo, prensa de notas, pilha de notas a crescer, banco novo, duas notas lado a lado com lupa (números sem dígitos legíveis)",
  som="prensa a bater em loop, moedas, carimbo; música quirky",
  desc="💵 Ele mandou imprimir dinheiro de verdade sem ser do banco.\n\nEm 1925, Alves Reis falsificou contratos do Banco de Portugal e fez a gráfica oficial, em Londres, imprimir 200 mil notas de 500 escudos. Foi descoberto por números de série repetidos.\n\nGênio ou vigarista? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#alvesreis #bancodeportugal #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Alves_dos_Reis", "https://www.portugalresident.com/alves-reis-and-the-banknote-crisis-of-1925/", "https://amusingplanet.com/2023/08/the-portuguese-bank-note-scandal-of-1925.html"],
  notas="Gráfica Waterlow & Sons. 0,88 % a 1 % do PIB conforme o trecho da Wikipedia ('quase um por cento'). A pena difere entre fontes (20 anos vs 8 a 15): não se diz o número. Golpe de 28/05/1926; as fontes dizem que o escândalo teve 'forte efeito': 'abalou' sem dizer que foi a causa."),

 dict(id=35, tema="Dom Sebastião, o rei que não voltou (parte 1)", tipo="Série PT (1/2)",
  lines=[
   "O rei de Portugal foi para a guerra... e nunca mais voltou.",
   "Dom Sebastião tinha vinte e quatro anos. Em mil quinhentos e setenta e oito, levou o exército até Marrocos.",
   "Em Alcácer Quibir, cerca de dezessete mil homens enfrentaram mais de sessenta mil.",
   "Foi um desastre. [serious] E o rei desapareceu.",
   "Meses depois, entregaram um corpo. Ninguém teve certeza de que era ele.",
   "Sem herdeiro, o rei da Espanha assumiu Portugal... por sessenta anos.",
   "E o povo começou a acreditar: [whispers] um dia, numa manhã de nevoeiro, Dom Sebastião vai voltar.",
   "Logo apareceram homens dizendo: eu sou o rei. Ele morreu na batalha? Comente! " + CTA],
  gancho=["ONDE ESTÁ", "O REI DE PORTUGAL?"], estilo="A", ponte="QUEM FICOU\nCOM O TRONO?",
  resposta="L6 (o rei da Espanha)", twist="desapareceu.", versus=["MORREU?", "FUGIU?"],
  desenhos="rei jovem a cavalo, dois exércitos (pequeno vs enorme), coroa caída na areia, caixão com interrogação, trono vazio, nevoeiro com silhueta a cavalo",
  som="tambores de guerra, vento no nevoeiro; música dark. No fim, etiqueta 'PARTE 2 AMANHÃ'",
  desc="👑 O rei de Portugal foi para a guerra e nunca mais voltou.\n\nEm 1578, Dom Sebastião desapareceu na batalha de Alcácer Quibir. Sem herdeiro, Portugal ficou 60 anos com o rei da Espanha. E nasceu a lenda da manhã de nevoeiro.\n\nVocê acha que ele morreu na batalha? 👇 Parte 2 amanhã.\n\nSiga para a próxima história improvável! 🐔\n\n#domsebastiao #alcacerquibir #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Sebastian_of_Portugal", "https://en.wikipedia.org/wiki/Sebastianism", "https://www.rtp.pt/noticias/cultura/investigadores-querem-acabar-com-mito-sobre-a-morte-de-d-sebastiao_n160698"],
  notas="4/08/1578, 24 anos. ~17 000 contra mais de 60 000 (Wikipedia). Corpo entregue em Ceuta a 10/12/1578 (RTP), identificação nunca confirmada (Wikipedia). União Ibérica 1580-1640."),

 dict(id=36, tema="Os falsos Dom Sebastião (parte 2)", tipo="Série PT (2/2)",
  lines=[
   "Vários homens juraram ser o rei de Portugal... e quase todos acabaram muito mal.",
   "Parte dois. Depois que Dom Sebastião sumiu, começaram a surgir reis falsos.",
   "O primeiro era um homem simples de Alcobaça. Foi mandado remar nas galés.",
   "O segundo veio dos Açores. Foi enforcado em Lisboa. [whispers] A mão dele ficou exposta numa porta.",
   "O terceiro era um pasteleiro, em Madrigal, na Espanha. Gabriel de Espinosa. Também acabou na forca.",
   "E outro apareceu em Veneza, na Itália. [surprised] Foi enforcado em mil seiscentos e três.",
   "Mesmo assim, até hoje há quem fale da manhã de nevoeiro.",
   "Se ele voltasse hoje, você acreditaria? Comente! " + CTA],
  gancho=["ELES DIZIAM", "SER O REI?"], estilo="A (série)", ponte="O QUE ACONTECEU\nCOM ELES?",
  resposta="L3-L6 (galés e forca)", twist="pasteleiro,", versus=["SIM?", "NÃO?"],
  desenhos="quatro silhuetas com coroa (uma a uma riscadas), galé com remos, forca, pastelaria, gôndola de Veneza, nevoeiro",
  som="martelo de juiz por cada falso rei, sino; música tense. Abrir com etiqueta 'PARTE 2'",
  desc="👑 Eles juraram ser o rei de Portugal. Parte 2.\n\nDepois do desaparecimento de Dom Sebastião, vários homens disseram ser ele: um de Alcobaça, outro dos Açores, um pasteleiro de Madrigal e outro em Veneza. Quase todos acabaram mal.\n\nSe ele voltasse hoje, você acreditaria? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#domsebastiao #sebastianismo #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Sebastian_of_Portugal", "https://en.wikipedia.org/wiki/Sebastianism", "https://ncultura.pt/acoriano-que-se-fez-passar-por-d-sebastiao-viveu-rei"],
  notas="Alcobaça (1584) condenado às galés; açoriano (Mateus Álvares, 1585) enforcado em Lisboa, mão exposta (NCultura); Gabriel de Espinosa enforcado (Wikipedia; 1595); pretendente de Veneza enforcado em 1603 (Wikipedia, sem nome). Não se usa 'Rei de Penamacor' nem o nome Catizone (não confirmados nas fontes lidas)."),

 dict(id=37, tema="A onda de melaço de Boston (1919)", tipo="Mundo",
  lines=[
   "Uma onda gigante atravessou uma cidade... e não era de água.",
   "Boston, Estados Unidos, janeiro de mil novecentos e dezenove. Um tanque enorme de melaço se rompeu.",
   "Eram mais de oito milhões de litros.",
   "Uma onda marrom, com uns sete metros de altura, correu pelas ruas a cerca de cinquenta e seis quilômetros por hora.",
   "Casas foram esmagadas. [surprised] Um caminhão foi parar no porto.",
   "E o pior: [serious] com o frio, o melaço engrossou. Quem caía ficava preso.",
   "Vinte e uma pessoas morreram. E dizem que, por décadas, o bairro ainda cheirava a melaço nos dias quentes.",
   "Você já conhecia esse desastre? Comente! " + CTA],
  gancho=["UMA ONDA GIGANTE", "DE MELAÇO?"], estilo="A", ponte="A QUE VELOCIDADE\nVINHA A ONDA?",
  resposta="L4 (56 km/h)", twist="engrossou.", versus=["JÁ SABIA?", "NÃO SABIA?"],
  desenhos="tanque a rachar, onda castanha a engolir a rua, caminhão no ar, cavalo e carroça presos, nariz/cheiro (ondas de cheiro)",
  som="rangido metálico, estrondo, onda; música tense",
  desc="🌊 Uma onda gigante atravessou Boston. E não era de água.\n\nEm 1919, um tanque com mais de 8 milhões de litros de melaço se rompeu. A onda correu a cerca de 56 km/h e 21 pessoas morreram.\n\nVocê já conhecia esse desastre? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#boston #desastre #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Great_Molasses_Flood", "https://britannica.com/topic/Great-Molasses-Flood", "https://www.nbcnews.com/news/us-news/great-boston-molasses-flood-1919-killed-21-after-2-million-n958326"],
  notas="15/01/1919. Altura da onda varia nas fontes (4,5 a 12 m); 7,6 m (25 pés) na Wikipedia e NBC: 'uns sete metros'. 56 km/h e 21 mortos em todas. Cheiro: 'décadas' (Wikipedia), 'anos' (Britannica): 'dizem que'."),

 dict(id=38, tema="Aristides de Sousa Mendes, o cônsul que desobedeceu", tipo="Facto PT",
  lines=[
   "Um diplomata português desobedeceu ao próprio governo... e perdeu tudo.",
   "Bordéus, junho de mil novecentos e quarenta. Milhares de refugiados fugiam de Hitler.",
   "Salazar tinha proibido vistos para judeus e refugiados sem país.",
   "O cônsul Aristides de Sousa Mendes ignorou a ordem. [serious] Passou dias assinando vistos sem parar.",
   "Quantos? Milhares. Algumas estimativas falam em dezenas de milhares.",
   "O castigo veio rápido. Foi afastado da carreira e ficou sem salário.",
   "Morreu pobre em mil novecentos e cinquenta e quatro. Só décadas depois Portugal o chamou de herói.",
   "Você teria desobedecido? Comente! " + CTA],
  gancho=["ELE DESOBEDECEU", "A SALAZAR?"], estilo="A", ponte="QUANTAS PESSOAS\nELE SALVOU?",
  resposta="L5 (milhares)", twist="castigo", versus=["SIM?", "NÃO?"],
  desenhos="fila de refugiados com malas, carimbo de visto a bater em loop, secretária com pilha de passaportes, carta oficial com selo, Panteão Nacional",
  som="carimbo a acelerar (motivo próprio), comboio ao longe; música mystic",
  desc="✍️ Ele desobedeceu ao próprio governo e perdeu tudo.\n\nEm junho de 1940, em Bordéus, o cônsul Aristides de Sousa Mendes assinou vistos para milhares de refugiados, contra as ordens de Salazar. Morreu pobre em 1954.\n\nVocê teria desobedecido? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#aristidesdesousamendes #segundaguerra #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://www.yadvashem.org/yv/en/exhibitions/righteous/mendes.asp", "https://www.smithsonianmag.com/history/the-righteous-defiance-of-aristides-de-sousa-mendes-180978831/", "https://jewishvirtuallibrary.org/mendes-aristides-de-sousa-x00b0"],
  notas="Circular 14 (11/1939): judeus expulsos e apátridas. Estimativas entre 10 000 e 30 000 (JVL), com 3 913 beneficiários documentados (Smithsonian): 'milhares, algumas estimativas falam em dezenas de milhares'. Justo entre as Nações 1966; reabilitado 1988; cenotáfio no Panteão 2021."),

 dict(id=39, tema="A lenda da Nazaré: o cavalo na beira do abismo", tipo="Lenda PT",
  lines=[
   "Um cavaleiro galopava no nevoeiro... direto para um precipício.",
   "Diz a lenda que foi em mil cento e oitenta e dois, na Nazaré. Dom Fuas Roupinho estava caçando.",
   "Ele perseguia um veado. De repente, um nevoeiro denso subiu do mar.",
   "O veado correu para o alto de um penhasco. [whispers] E o cavalo foi atrás.",
   "Na beira do abismo, Dom Fuas gritou: [shouts] Nossa Senhora, me ajude!",
   "E o cavalo parou. Bem na pontinha da rocha.",
   "Em agradecimento, ele mandou construir ali uma capela, a Capela da Memória. Ainda está lá, no Sítio da Nazaré.",
   "Milagre ou lenda? Comente! " + CTA],
  gancho=["UM CAVALO", "NA BEIRA DO ABISMO?"], estilo="A", ponte="O QUE SALVOU\nO CAVALEIRO?",
  resposta="L5-L6 (Nossa Senhora / o cavalo parou)", twist="parou.", versus=["MILAGRE?", "LENDA?"],
  desenhos="cavaleiro a galope, veado a fugir, nevoeiro a subir do mar, falésia com mar em baixo, cavalo empinado na ponta da rocha, capela pequena",
  som="galope a acelerar até 'parou', relincho, mar; música mystic",
  desc="🐎 Um cavaleiro galopava no nevoeiro direto para um precipício.\n\nDiz a lenda que, em 1182, na Nazaré, Dom Fuas Roupinho perseguia um veado quando o nevoeiro subiu do mar. Na beira do abismo, chamou por Nossa Senhora.\n\nMilagre ou lenda? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#nazare #lenda #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://en.wikipedia.org/wiki/Legend_of_Nazar%C3%A9"],
  notas="Lenda datada de 14/09/1182; Fuas Roupinho era alcaide de Porto de Mós; o veado 'correu para o alto de um penhasco' (Bico do Milagre). A pegada na rocha não foi confirmada: não se usa. Capela da Memória/Ermida da Memória no Sítio."),

 dict(id=40, tema="A corte que fugiu para o Brasil (1807)", tipo="Facto PT/BR",
  lines=[
   "Portugal mudou a sua capital... para o outro lado do oceano.",
   "Novembro de mil oitocentos e sete. O exército de Napoleão estava entrando em Portugal.",
   "O príncipe regente, Dom João, decidiu levar a corte inteira para o Brasil.",
   "Entre dez e quinze mil pessoas embarcaram às pressas, com o tesouro, escoltadas por navios ingleses.",
   "Os franceses chegaram a Lisboa logo depois. [laughs] A corte já estava no mar.",
   "Na viagem, os piolhos foram tantos que as mulheres, até princesas, tiveram de raspar a cabeça.",
   "E o Rio de Janeiro virou a capital do império português por treze anos.",
   "Fuga covarde ou jogada genial? Comente! " + CTA],
  gancho=["A CAPITAL FOI", "PARA O BRASIL?"], estilo="A", ponte="QUAL CIDADE\nVIROU CAPITAL?",
  resposta="L7 (Rio de Janeiro)", twist="piolhos", versus=["COVARDE?", "GENIAL?"],
  desenhos="frota a sair do Tejo, soldados franceses a chegar ao cais vazio, baú do tesouro, pente e piolhos, princesa de cabeça raspada (silhueta), Pão de Açúcar",
  som="ondas, vento nas velas, risada curta em 'no mar'; música warm",
  desc="⛵ Portugal mudou a capital para o outro lado do oceano.\n\nEm 1807, com o exército de Napoleão a entrar em Portugal, Dom João levou a corte inteira para o Brasil. O Rio de Janeiro foi a capital do império português por 13 anos.\n\nFuga covarde ou jogada genial? 👇\n\nSiga para a próxima história improvável! 🐔\n\n#familiareal #riodejaneiro #historia\n\n⚠️ Vídeo feito com IA.",
  fontes=["https://wikiwand.com/EN/Transfer_of_the_Portuguese_Court_to_Brazil", "https://www.brasilparalelo.com.br/artigos/vinda-da-familia-real-para-o-brasil", "https://artsandculture.google.com/story/5AXRumB0octrLg", "https://www.todamateria.com.br/a-vinda-da-familia-real-para-o-brasil/"],
  notas="Partida 29/11/1807 (embarque a 27). Número de pessoas varia (quase 10 000 a 15 700): 'entre dez e quinze mil'. Invasão de Lisboa a 1/12 (Wikiwand): 'logo depois'. Piolhos e cabeças raspadas: Google Arts & Culture. Rio capital 1808-1821 (13 anos)."),
]

out = []
for r in R:
    tts = " [pause]\n".join(r["lines"])
    tts = "[excited] " + tts
    narr = re.sub(r"\[(?!excited\]|pause\])[^\]]*\]\s*", "", tts)
    narr = re.sub(r"[ \t]+", " ", narr)
    clean_lines = [re.sub(r"\[[^\]]*\]\s*", "", l).strip() for l in r["lines"]]
    spoken = " ".join(clean_lines)
    r2 = {k: v for k, v in r.items() if k != "lines"}
    r2.update(tts=tts, narr=narr, lines=clean_lines, chars_tts=len(tts), chars_falados=len(spoken),
              dur_estimada=round(len(spoken) / 14.5, 1))
    out.append(r2)
json.dump(out, open(__file__.replace(".py", ".json"), "w"), ensure_ascii=False, indent=1)
for r in out:
    print(r["id"], r["chars_falados"], r["chars_tts"], r["dur_estimada"], r["tema"])
print("total tts", sum(r["chars_tts"] for r in out))
