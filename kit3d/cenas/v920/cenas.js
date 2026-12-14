// Os planos da 920 (uma imagem por momento). cena(nome, E) -> {vista, blur, svg}
const CENAS = {
  '1_gancho': () => ({ vista: 'bancada', blur: 5, svg:
    boneco(540, 940, 1.22, { pele: 'clara', kit: 'porto', humor: 'raiva', cabelo: 'curto', pintura: true, bracos: 'punhos' }) +
    `<g transform="rotate(-6 540 1120)"><rect x="405" y="1085" width="270" height="72" rx="10" fill="#08080a" stroke="#fff" stroke-width="7"/>${txt('PIIII', 540, 1144, 62, '#fff', { sw: 0, ls: 10 })}</g>` +
    explosao(815, 615, 168, '#@!%?!', 92, 9) +
    txt('PORTO GANHOU', 540, 318, 136) + txt('E CHORA?', 540, 470, 150, AMB) +
    legenda(['O', 'PORTO', 'GANHOU'], 1) }),
  '2_ponte': () => ({ vista: 'bancada', blur: 8, svg:
    boneco(540, 1080, 1.0, { pele: 'clara', kit: 'porto', humor: 'raiva', cabelo: 'curto', pintura: true, bracos: 'punhos' }) +
    cartao(185, 820, -18, 1.2) + cartao(895, 820, 18, 1.2) +
    txt('E AO', 540, 450, 170) + txt('INTERVALO?', 540, 640, 190, AMB) + legenda(['AINDA', 'CHORA', 'DO'], 1) }),
  '3_pontos': () => { const carta = (x, c, kit, nome) => `<rect x="${x - 215}" y="640" width="430" height="540" rx="40" fill="${c}" stroke="#fff" stroke-width="10"/><rect x="${x - 185}" y="670" width="60" height="480" rx="30" fill="#fff" opacity=".12"/>` + camisola(x, 690, .58, kit) + txt(nome, x, 990, 92);
    return { vista: 'alto', blur: 8, svg: txt('SE O BENFICA', 540, 330, 124) + txt('GANHAR HOJE…', 540, 478, 124, AMB) +
      carta(300, '#1553c4', 'porto', 'PORTO') + txt('40', 300, 1150, 180) +
      carta(780, '#c8202d', 'benfica', 'BENFICA') + txt('34', 668, 1140, 120, '#ffd0d3') + txt('➜', 772, 1125, 72) + txt('37', 892, 1150, 160, AMB) +
      placa('DIFERENÇA: 6 ➜ 3', 540, 1300, 78) + legenda(['SÓ A', 'TRÊS', 'PONTOS'], 1) }; },
  '4_queixa': () => ({ vista: 'lado', blur: 6, svg:
    boneco(540, 1000, 1.0, { pele: 'clara', kit: 'fato', humor: 'raiva', cabelo: 'grisalho' }) +
    nuvem(315, 955, .85) + nuvem(225, 865, 1.1) + nuvem(765, 955, .85) + nuvem(858, 865, 1.1) +
    G(215, 565, 1.05, P('M-60 -55 L140 -140 L140 140 L-60 55Z', '#1553c4') + P('M-130 -55 H-60 V55 H-130 Q-160 0 -130 -55Z', '#fff') + E(140, 0, 34, 140, '#fff', SK()) + P('M-105 55 L-75 150 L-30 140 L-55 55Z', '#0d3a8a'), -6) +
    explosao(700, 545, 215, 'DESASTROSA!', 90, -7) +
    placa('O PORTO, SOBRE O ÁRBITRO', 540, 310, 66, '#1553c4') + legenda(['FARIOLI', 'SAIU', 'FURIOSO'], 2) }),
  '5_agua': (E3) => { const jato = (p, dx, w) => { const [x, y] = E3.projetar(...p), d = `M${x} ${y} q${dx * .55} -90 ${dx} 250`; return L(d, w + 14, INK) + L(d, w, '#35aef0') + L(d, w * .35, '#d8f4ff', 'stroke-dasharray="40 22"') + nuvem(x, y, .5) + [0, 1, 2, 3, 4, 5].map(i => gota(x + dx * (.45 + i * .14) + ((i % 3) - 1) * 46, y - 40 + i * 58, .7 + (i % 3) * .22, -dx / 9)).join(''); };
    return { vista: 'baliza', blur: 0, svg:
      jato([-2.8, 2.1, -14], -170, 44) + jato([2.6, 1.8, -14], 180, 40) + jato([.4, 2.7, -14], 120, 28) +
      `<path d="M0 1215 q90 -55 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 V1920 H0Z" fill="#2f9fe0" opacity=".66" stroke="${INK}" stroke-width="8"/>` +
      boneco(540, 1090, .52, { pele: 'media', kit: 'guarda', humor: 'choro', cabelo: 'curto', cor: '#1c120c', bracos: 'ar' }) +
      `<path d="M0 1270 q90 45 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 V1920 H0Z" fill="#35aef0" opacity=".72" stroke="#d8f4ff" stroke-width="8"/>` +
      [1360, 1490, 1630, 1770].map((y, i) => L(`M${-60 + i * 45} ${y} q90 34 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0`, 9, '#d8f4ff', 'opacity=".4"')).join('') +
      bola(185, 1235, 72) + bola(375, 1300, 62) + bola(720, 1285, 66) + bola(915, 1225, 70) +
      txt('4', 540, 530, 380, AMB) + txt('GOLOS SOFRIDOS', 540, 670, 112) + txt('EM 2 JORNADAS', 540, 770, 80) +
      legenda(['A', 'DEFESA', 'METE ÁGUA'], 2) }; },
  '6_samu': () => ({ vista: 'bancada', blur: 6, svg:
    `<rect x="90" y="215" width="900" height="240" rx="30" fill="#0b1030" stroke="#fff" stroke-width="8"/>` + txt('PORTO', 250, 372, 82, '#fff', { sw: 0 }) + txt('3-2', 540, 390, 150, AMB, { sw: 0 }) + txt('ESTRELA', 828, 372, 76, '#fff', { sw: 0 }) +
    boneco(540, 880, 1.0, { pele: 'escura', kit: 'porto', humor: 'alegre', cabelo: 'curls', bracos: 'ar', nome: 'SAMU' }) +
    explosao(860, 580, 112, '85&#8217;', 108, 8) +
    [[120, 620, AMB, 20], [215, 540, '#4cc3ff', -30], [940, 830, '#fff', 40], [85, 900, '#fff', 10], [990, 1010, AMB, -15], [150, 1090, '#4cc3ff', 55]].map(([x, y, c, a]) => `<rect x="${x}" y="${y}" width="22" height="46" fill="${c}" stroke="${INK}" stroke-width="4" transform="rotate(${a} ${x} ${y})"/>`).join('') +
    legenda(['SAÍDO', 'DO', 'BANCO'], 0) }),
  '7_vermelhos': () => { const vice = (x, gr, cor, tag) => boneco(x, 1175, .4, { pele: 'media', kit: 'fato', humor: 'choro', cabelo: 'curto', cor }) + `<path d="M${x - 14} 1282 h28 l12 66 -26 30 -26 -30Z" fill="${gr}" stroke="${INK}" stroke-width="5"/>` + placa(tag, x, 1555, 50);
    return { vista: 'centro', blur: 6, svg: txt('AO INTERVALO', 540, 330, 130) +
      boneco(540, 760, .8, { pele: 'media', kit: 'arbitro', humor: 'raiva', cabelo: 'curto', cor: '#1a100a' }) +
      braco(345, 1020, 195, 960, 225, 690, 'arbitro', 'media') + braco(735, 1020, 885, 960, 855, 690, 'arbitro', 'media') +
      cartao(225, 570, -12, 1.35) + cartao(855, 570, 12, 1.35) + punho(225, 678, 'media', -8, 1.1) + punho(855, 678, 'media', 8, 1.1) +
      vice(235, '#1553c4', '#4a3222', 'VICE DO PORTO') + vice(845, '#d3222e', '#77797f', 'VICE DO ESTRELA') +
      legenda(['RUA', 'PARA UM', 'VICE'], 0, 1390) }; },
  '8_pergunta': () => { const lagrima = sx => { const d = `M${540 + sx * 62} 832 C${540 + sx * 130} 880 ${540 + sx * 110} 960 ${540 + sx * 185} 1040`; return L(d, 36, INK) + L(d, 24, '#7fd0ff') + gota(540 + sx * 215, 1090, 1.25, -sx * 25) + gota(540 + sx * 265, 960, .9, -sx * 50); };
    return { vista: 'bancada', blur: 8, svg:
    boneco(540, 860, 1.0, { pele: 'clara', kit: 'porto', humor: 'choro', cabelo: 'curto', pintura: true }) + lagrima(-1) + lagrima(1) +
    G(540, 1295, 1, `<clipPath id="bz"><ellipse cx="0" cy="0" rx="330" ry="198"/></clipPath><ellipse cx="0" cy="0" rx="330" ry="198" fill="#f7f9ff"/><g clip-path="url(#bz)">${[-5, -3, -1, 1, 3, 5].map(i => `<path d="M${i * 62 - 31} -250 q${i * 16} 250 0 500 h62 q${i * 16} -250 0 -500Z" fill="#1553c4"/>`).join('')}<path d="M90 -250 C360 -60 300 180 60 260 L360 260 L360 -250Z" fill="#000" opacity=".2"/></g><ellipse cx="0" cy="0" rx="330" ry="198" fill="none" ${SK(9)}/>` + E(-6, 115, 17, 23, '#8a5538', SK(5))) +
    punho(225, 1340, 'clara', 62, 1.5) + punho(855, 1340, 'clara', -62, 1.5) +
    txt('CHORAR DE', 540, 330, 132) + txt('BARRIGA CHEIA?', 540, 478, 138, AMB) +
    `<rect x="150" y="1505" width="370" height="140" rx="70" fill="#1553c4" stroke="#fff" stroke-width="8"/>` + txt('TEM RAZÃO', 335, 1602, 70, '#fff', { sw: 0 }) +
    `<rect x="560" y="1505" width="370" height="140" rx="70" fill="#d5202c" stroke="#fff" stroke-width="8"/>` + txt('CHORA', 745, 1602, 74, '#fff', { sw: 0 }) +
    txt('MANDE A UM PORTISTA ➜', 540, 610, 74, '#fff') }; }
};
