// Os planos da 920 (uma imagem por momento). cena(nome, E) -> {vista, blur, svg}
const CENAS = {
  '1_gancho': (E3, t = 9) => {
    const cl = v => Math.max(0, Math.min(1, v)), io = v => { v = cl(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }, mola = v => { v = cl(v); return v === 0 ? 0 : 1 + 2.7 * Math.pow(v - 1, 3) + 1.7 * Math.pow(v - 1, 2); };
    const T = .42, z = io(t / T), k = .52 + .48 * z + Math.max(0, t - T) * .03, bate = t >= T && t < T + .3 ? (1 - (t - T) / .3) : 0;
    const sx = Math.sin(t * 95) * 24 * bate, sy = Math.cos(t * 77) * 18 * bate, ty = 1000 - 60 * z;
    const mundo = (dentro) => `<g transform="translate(${540 + sx} ${ty + sy}) scale(${k}) translate(-540 -940)">${dentro}</g>`;
    const treme = Math.sin(t * 38) * 7;
    const atras = `<g style="filter:blur(${(4.5 * z).toFixed(1)}px)">` + fila(-190, .5, -520, 250, 10, 1, .2) + fila(150, .6, -430, 290, 8, 4, .12) + fila(560, .72, -300, 340, 6, 2, .05) + '</g>';
    const lado = fila(1130, .8, -500, 415, 6, 3, 0, 420);
    const frente = fila(1500 + 640 * z, .9, -520, 430, 6, 5, .1) + fila(1920 + 760 * z, 1.05, -700, 470, 7, 2, .16) + fila(2420 + 760 * z, 1.15, -520, 500, 6, 4, .24);
    const foco = `<radialGradient id="foco" cx="540" cy="${ty + 60}" r="${380 + 900 * z}" gradientUnits="userSpaceOnUse"><stop offset=".42" stop-color="#020617" stop-opacity="0"/><stop offset="1" stop-color="#020617" stop-opacity="${.3 * (1 - z) + .12}"/></radialGradient><rect width="1080" height="1920" fill="url(#foco)"/>` +
      (z < 1 ? `<path d="M470 0 L610 0 L${760} ${ty + 330} L320 ${ty + 330}Z" fill="#fff6c8" opacity="${.2 * (1 - z)}"/>` : '');
    const piii = t >= T ? `<g transform="translate(540 ${1120}) scale(${mola((t - T) / .18)}) rotate(-6)"><rect x="-135" y="-36" width="270" height="72" rx="10" fill="#08080a" stroke="#fff" stroke-width="7"/>${txt('PIIII', 0, 23, 62, '#fff', { sw: 0, ls: 10 })}</g>` : '';
    const balao = t >= T ? `<g transform="translate(815 615) scale(${mola((t - T) / .24) * (1 + .04 * Math.sin(t * 22))}) translate(-815 -615)">${explosao(815, 615, 168, '#@!%?!', 92, 9)}</g>` : '';
    return { vista: 'bancada', blur: 1.5 + 3.5 * z, zoom3d: 1.02 + .1 * z, svg:
      mundo(atras + lado + boneco(540 + treme, 940 + Math.abs(treme), 1.22, { pele: 'clara', forma: 'redonda', kit: 'porto', humor: 'raiva', cabelo: 'curto', pintura: true, bracos: 'punhos' }) + frente) +
      foco + piii + balao + (t >= T && t < T + .12 ? `<rect width="1080" height="1920" fill="#fff" opacity="${.26 * (1 - (t - T) / .12)}"/>` : '') +
      txt('PORTO GANHOU', 540, 318, 136) + txt('E CHORA?', 540, 470, 150, AMB) +
      (t >= .75 ? legenda(['O', 'PORTO', 'GANHOU'], t < 1 ? 0 : t < 1.35 ? 1 : 2) : '') }; },
  '2_ponte': () => ({ vista: 'bancada', blur: 8, svg:
    boneco(540, 1080, 1.0, { pele: 'clara', forma: 'redonda', kit: 'porto', humor: 'raiva', cabelo: 'curto', pintura: true, bracos: 'punhos' }) +
    cartao(185, 820, -18, 1.2) + cartao(895, 820, 18, 1.2) +
    txt('E AO', 540, 450, 170) + txt('INTERVALO?', 540, 640, 190, AMB) + legenda(['AINDA', 'CHORA', 'DO'], 1) }),
  '3_pontos': (E3, t = 9) => {
    const cl = v => Math.max(0, Math.min(1, v)), sai = v => 1 - Math.pow(1 - cl(v), 3), mola = v => { v = cl(v); return v === 0 ? 0 : 1 + 2.7 * Math.pow(v - 1, 3) + 1.7 * Math.pow(v - 1, 2); };
    const pop = (x, y, k, inner) => k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${inner}</g>`;
    const carta = (x, cor, kit, nome, dx) => `<g transform="translate(${dx} 0)"><rect x="${x - 215}" y="668" width="430" height="518" rx="40" fill="${cor}" stroke="#fff" stroke-width="10"/><rect x="${x - 185}" y="698" width="60" height="458" rx="30" fill="#fff" opacity=".12"/>` + camisola(x, 712, .54, kit) + txt(nome, x, 990, 92) + '</g>';
    const entra = sai(t / .35), n40 = Math.round(40 * sai((t - .25) / .6)), subiu = t >= 1.35, n = subiu ? Math.min(37, 35 + Math.floor((t - 1.35) / .15)) : 34, salto = Math.sin(cl((t - 1.75) / .5) * Math.PI) * 60, tres = t >= 2.2;
    const flash = t >= 1.65 && t < 2.0 ? `<circle cx="780" cy="1095" r="${80 + (t - 1.65) * 900}" fill="none" stroke="${AMB}" stroke-width="${22 * (1 - (t - 1.65) / .35)}"/>` : '';
    return { vista: 'alto', blur: 8, svg: pop(540, 400, mola(t / .3), txt('SE O BENFICA', 540, 330, 124) + txt('GANHAR HOJE…', 540, 478, 124, AMB)) +
      G(300 - (1 - entra) * 600, 592, .41, cabeca({ pele: 'clara', forma: 'redonda', cabelo: 'curto', humor: subiu ? 'choro' : 'raiva', pintura: true })) +
      G(780 + (1 - entra) * 600, 592 - salto * .5, .41, cabeca({ pele: 'bronze', forma: 'longa', cabelo: 'risca', cor: '#15100c', humor: subiu ? 'alegre' : 'raiva' })) +
      carta(300, '#1553c4', 'porto', 'PORTO', -(1 - entra) * 600) + (t > .25 ? txt(String(n40), 300 - (1 - entra) * 600, 1150, 180) : '') +
      carta(780, '#c8202d', 'benfica', 'BENFICA', (1 - entra) * 600) +
      (subiu ? txt('34', 662, 1140, 110, '#ffb9be') + L('M610 1100 L715 1096', 12, '#fff') + txt('➜', 772, 1125, 72) + flash + pop(895, 1095, mola((t - 1.35) / .35), txt(String(n), 895, 1155, 170, AMB)) : txt('34', 780 + (1 - entra) * 600, 1150, 180)) +
      (t > .9 ? pop(540, 1280, mola((t - .9) / .3), placa(tres ? 'DIFERENÇA: 3' : 'DIFERENÇA: 6', 540, 1300, 78, tres ? '#c8202d' : '#0b1030', '#fff')) : '') +
      (t > .15 ? legenda(['SÓ A', 'TRÊS', 'PONTOS'], t < 1.35 ? 0 : t < 2.2 ? 1 : 2) : '') }; },
  '4_queixa': () => ({ vista: 'lado', blur: 6, svg:
    boneco(540, 1000, 1.0, { pele: 'bronze', forma: 'angular', kit: 'blazer', humor: 'raiva', cabelo: 'topete', barba: 'curta', iris: '#7d9170', sobr: '#241811' }) +
    nuvem(315, 955, .85) + nuvem(225, 865, 1.1) + nuvem(765, 955, .85) + nuvem(858, 865, 1.1) +
    G(215, 565, 1.05, P('M-60 -55 L140 -140 L140 140 L-60 55Z', '#1553c4') + P('M-130 -55 H-60 V55 H-130 Q-160 0 -130 -55Z', '#fff') + E(140, 0, 34, 140, '#fff', SK()) + P('M-105 55 L-75 150 L-30 140 L-55 55Z', '#0d3a8a'), -6) +
    explosao(700, 545, 215, 'DESASTROSA!', 90, -7) +
    placa('O PORTO, SOBRE O ÁRBITRO', 540, 310, 66, '#1553c4') + legenda(['FARIOLI', 'SAIU', 'FURIOSO'], 2) }),
  '5_agua': (E3) => { const jato = (p, dx, w) => { const [x, y] = E3.projetar(...p), d = `M${x} ${y} q${dx * .55} -90 ${dx} 250`; return L(d, w + 14, INK) + L(d, w, '#35aef0') + L(d, w * .35, '#d8f4ff', 'stroke-dasharray="40 22"') + nuvem(x, y, .5) + [0, 1, 2, 3, 4, 5].map(i => gota(x + dx * (.45 + i * .14) + ((i % 3) - 1) * 46, y - 40 + i * 58, .7 + (i % 3) * .22, -dx / 9)).join(''); };
    return { vista: 'baliza', blur: 0, svg:
      jato([-2.8, 2.1, -14], -170, 44) + jato([2.6, 1.8, -14], 180, 40) + jato([.4, 2.7, -14], 120, 28) +
      `<path d="M0 1215 q90 -55 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 V1920 H0Z" fill="#2f9fe0" opacity=".66" stroke="${INK}" stroke-width="8"/>` +
      `<clipPath id="agua"><rect x="0" y="0" width="1080" height="1290"/></clipPath><g clip-path="url(#agua)">` + boneco(540, 1090, .52, { pele: 'media', forma: 'quadrada', kit: 'guarda', humor: 'choro', cabelo: 'risca', cor: '#1c120c', bracos: 'ar' }) + '</g>' +
      `<path d="M0 1270 q90 45 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 V1920 H0Z" fill="#35aef0" opacity=".72" stroke="#d8f4ff" stroke-width="8"/>` +
      [1360, 1490, 1630, 1770].map((y, i) => L(`M${-60 + i * 45} ${y} q90 34 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0`, 9, '#d8f4ff', 'opacity=".4"')).join('') +
      bola(185, 1235, 72) + bola(375, 1300, 62) + bola(720, 1285, 66) + bola(915, 1225, 70) +
      txt('4', 540, 530, 380, AMB) + txt('GOLOS SOFRIDOS', 540, 670, 112) + txt('EM 2 JORNADAS', 540, 770, 80) +
      legenda(['A', 'DEFESA', 'METE ÁGUA'], 2) }; },
  '6_samu': () => ({ vista: 'bancada', blur: 6, svg:
    `<rect x="90" y="215" width="900" height="240" rx="30" fill="#0b1030" stroke="#fff" stroke-width="8"/>` + txt('PORTO', 250, 372, 82, '#fff', { sw: 0 }) + txt('3-2', 540, 390, 150, AMB, { sw: 0 }) + txt('ESTRELA', 828, 372, 76, '#fff', { sw: 0 }) +
    boneco(540, 890, 1.0, { pele: 'escura', forma: 'longa', kit: 'porto', humor: 'alegre', cabelo: 'curls', sobr: '#17100c', labio: '#4f241c', bracos: 'ar', nome: 'SAMU' }) +
    explosao(860, 580, 112, '85&#8217;', 108, 8) +
    [[120, 620, AMB, 20], [215, 540, '#4cc3ff', -30], [940, 830, '#fff', 40], [85, 900, '#fff', 10], [990, 1010, AMB, -15], [150, 1090, '#4cc3ff', 55]].map(([x, y, c, a]) => `<rect x="${x}" y="${y}" width="22" height="46" fill="${c}" stroke="${INK}" stroke-width="4" transform="rotate(${a} ${x} ${y})"/>`).join('') +
    legenda(['SAÍDO', 'DO', 'BANCO'], 0) }),
  '7_vermelhos': () => { const vice = (x, gr, tag, o) => boneco(x, 1175, .42, Object.assign({ kit: 'fato', humor: 'choro' }, o)) + `<path d="M${x - 15} 1288 h30 l12 66 -27 32 -27 -32Z" fill="${gr}" stroke="${INK}" stroke-width="5"/>` + placa(tag, x + (x < 540 ? 30 : -55), 1560, 42);
    return { vista: 'centro', blur: 6, svg: txt('AO INTERVALO', 540, 330, 130) +
      boneco(540, 760, .8, { pele: 'media', forma: 'quadrada', kit: 'arbitro', humor: 'raiva', cabelo: 'careca', barba: 'bigode', cor: '#20150e' }) +
      braco(345, 1020, 195, 960, 225, 690, 'arbitro', 'media') + braco(735, 1020, 885, 960, 855, 690, 'arbitro', 'media') +
      cartao(225, 570, -12, 1.35) + cartao(855, 570, 12, 1.35) + punho(225, 678, 'media', -8, 1.1) + punho(855, 678, 'media', 8, 1.1) +
      vice(235, '#1553c4', 'VICE DO PORTO', { pele: 'clara', forma: 'oval', cabelo: 'risca', oculos: true }) + vice(845, '#d3222e', 'VICE DO ESTRELA', { pele: 'media', forma: 'redonda', cabelo: 'grisalho', barba: 'bigode', cor: '#a7a9b2' }) +
      legenda(['RUA', 'PARA UM', 'VICE'], 0, 1390) }; },
  '8_pergunta': () => { const lagrima = sx => { const d = `M${540 + sx * 62} 832 C${540 + sx * 130} 880 ${540 + sx * 110} 960 ${540 + sx * 185} 1040`; return L(d, 36, INK) + L(d, 24, '#7fd0ff') + gota(540 + sx * 215, 1090, 1.25, -sx * 25) + gota(540 + sx * 265, 960, .9, -sx * 50); };
    return { vista: 'bancada', blur: 8, svg:
    boneco(540, 860, 1.0, { pele: 'clara', forma: 'redonda', kit: 'porto', humor: 'choro', cabelo: 'curto', pintura: true }) + lagrima(-1) + lagrima(1) +
    G(540, 1255, 1, `<clipPath id="bz"><ellipse cx="0" cy="0" rx="330" ry="198"/></clipPath><ellipse cx="0" cy="0" rx="330" ry="198" fill="#f7f9ff"/><g clip-path="url(#bz)">${[-5, -3, -1, 1, 3, 5].map(i => `<path d="M${i * 62 - 31} -250 q${i * 16} 250 0 500 h62 q${i * 16} -250 0 -500Z" fill="#1553c4"/>`).join('')}<path d="M90 -250 C360 -60 300 180 60 260 L360 260 L360 -250Z" fill="#000" opacity=".2"/></g><ellipse cx="0" cy="0" rx="330" ry="198" fill="none" ${SK(9)}/>` + E(-6, 115, 17, 23, '#8a5538', SK(5))) +
    punho(225, 1300, 'clara', 62, 1.5) + punho(855, 1300, 'clara', -62, 1.5) +
    txt('CHORAR DE', 540, 330, 132) + txt('BARRIGA CHEIA?', 540, 478, 138, AMB) +
    `<rect x="150" y="1440" width="370" height="130" rx="65" fill="#1553c4" stroke="#fff" stroke-width="8"/>` + txt('TEM RAZÃO', 335, 1532, 70, '#fff', { sw: 0 }) +
    `<rect x="560" y="1440" width="370" height="130" rx="65" fill="#d5202c" stroke="#fff" stroke-width="8"/>` + txt('CHORA', 745, 1532, 74, '#fff', { sw: 0 }) +
    txt('MANDE A UM PORTISTA ➜', 540, 610, 74, '#fff') }; }
};
