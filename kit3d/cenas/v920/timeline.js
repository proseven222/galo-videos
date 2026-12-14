// Vídeo 920 animado: cada fotograma é função só do tempo t (s). Planos e legendas presos às palavras da narração.
const cl = v => Math.max(0, Math.min(1, v));
const sai = v => 1 - Math.pow(1 - cl(v), 3);
const io = v => { v = cl(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const mola = v => { v = cl(v); return v === 0 ? 0 : 1 + 2.7 * Math.pow(v - 1, 3) + 1.7 * Math.pow(v - 1, 2); };
const pop = (x, y, k, inner) => k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${inner}</g>`;
const em = (t, te, d = .22) => mola((t - te) / d);           // entra com mola no instante te
const T = i => W[i][1];                                      // início da palavra i
const escuro = o => `<rect x="-200" y="-200" width="1480" height="2320" fill="#020617" opacity="${o}"/>`;
const confete = (t, t0, n = 46) => { if (t < t0) return ''; const R = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77); let r = '';
  for (let i = 0; i < n; i++) { const x = R() * 1080, v = 380 + R() * 520, y = -80 - R() * 500 + (t - t0) * v, a = R() * 360 + (t - t0) * (R() * 500 - 250), c = [AMB, '#4cc3ff', '#fff', '#1d63d8'][i % 4];
    if (y > -60 && y < 1960) r += `<rect x="${x}" y="${y}" width="20" height="42" fill="${c}" stroke="${INK}" stroke-width="4" transform="rotate(${a} ${x + 10} ${y + 21})"/>`; }
  return r; };
const lagrimas = (t, cx, cy, s = 1) => [-1, 1].map(l => [0, 1, 2, 3].map(i => { const p = ((t * 1.7 + i * .25 + (l > 0 ? .12 : 0)) % 1);
  return gota(cx + l * (78 + 190 * p) * s, cy + (-30 - 130 * p + 330 * p * p) * s, (1.15 - .3 * p) * s, -l * (20 + 40 * p)); }).join('')).join('');
const tituloGancho = () => txt('PORTO GANHOU', 540, 318, 136) + txt('E CHORA?', 540, 470, 150, AMB);
const meio = (inner, h = 520) => { const id = 'm' + (CID++); return `<clipPath id="${id}"><rect x="-340" y="-320" width="680" height="${320 + h}" rx="90"/></clipPath><g clip-path="url(#${id})">${inner}</g><path d="M-250 ${h} H250" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`; };
const arbitrito = (humor, olhar) => meio(tronco('arbitro', 'media', '') + cabeca({ pele: 'media', forma: 'quadrada', cabelo: 'careca', barba: 'bigode', cor: '#20150e', humor, olhar }));
const FA = { pele: 'clara', forma: 'redonda', kit: 'porto', cabelo: 'curto', pintura: true };  // o adepto (sempre o mesmo)

function gancho(t) { // bancada → zoom rápido até ao adepto
  const Tz = .34, z = io(t / Tz), k = .52 + .48 * z + Math.max(0, t - Tz) * .05, ty = 1000 - 60 * z, treme = Math.sin(t * 38) * 7;
  const mundo = d => `<g transform="translate(540 ${ty}) scale(${k}) translate(-540 -940)">${d}</g>`;
  const atras = `<g style="filter:blur(${(4.5 * z).toFixed(1)}px)">` + fila(-190, .5, -520, 250, 10, 1, .2) + fila(150, .6, -430, 290, 8, 4, .12) + fila(560, .72, -300, 340, 6, 2, .05) + '</g>';
  const lado = fila(1130, .8, -500, 415, 6, 3, 0, 420);
  const frente = fila(1500 + 640 * z, .9, -520, 430, 6, 5, .1) + fila(1920 + 760 * z, 1.05, -700, 470, 7, 2, .16) + fila(2420 + 760 * z, 1.15, -520, 500, 6, 4, .24);
  const foco = `<radialGradient id="foco" cx="540" cy="${ty + 60}" r="${380 + 900 * z}" gradientUnits="userSpaceOnUse"><stop offset=".42" stop-color="#020617" stop-opacity="0"/><stop offset="1" stop-color="#020617" stop-opacity="${.3 * (1 - z) + .12}"/></radialGradient><rect width="1080" height="1920" fill="url(#foco)"/>` +
    (z < 1 ? `<path d="M470 0 L610 0 L760 ${ty + 330} L320 ${ty + 330}Z" fill="#fff6c8" opacity="${.2 * (1 - z)}"/>` : '');
  const piii = t >= Tz && t < .85 ? pop(540, 1120, em(t, Tz, .16), `<g transform="translate(540 1120) rotate(-6)"><rect x="-135" y="-36" width="270" height="72" rx="10" fill="#08080a" stroke="#fff" stroke-width="7"/>${txt('PIIII', 0, 23, 62, '#fff', { sw: 0, ls: 10 })}</g>`) : '';
  const balao = t >= Tz ? pop(815, 615, em(t, Tz, .2) * (1 + .05 * Math.sin(t * 24)), explosao(815, 615, 168, '#@!%?!', 92, 9)) : '';
  return { vista: 'bancada', blur: 4, svg: mundo(atras + lado + boneco(540 + treme, 940 + Math.abs(treme), 1.22, Object.assign({ humor: 'raiva', bracos: 'punhos' }, FA)) + frente) + foco + piii + balao };
}
const fundoAdeptos = () => fila(150, .6, -430, 290, 8, 4, .34) + fila(560, .72, -300, 340, 6, 2, .26) + fila(1130, .8, -500, 415, 6, 3, .12, 420);
function festeja(t) { const salto = Math.abs(Math.sin((t - 1.02) * 11)) * 34;
  return { vista: 'bancada', blur: 5, svg: fundoAdeptos() + boneco(540, 1010 - salto, 1.42, Object.assign({ humor: 'raiva', bracos: 'punhos' }, FA)) +
    pop(215, 700, em(t, T(3)), explosao(215, 700, 130, '3-2', 118, -9, '#fff', '#1553c4')) + confete(t, T(4), 26) }; }
function choraArbitro(t) { const tr = Math.sin(t * 44) * 6, a = em(t, T(9) - .12, .24);
  return { vista: 'bancada', blur: 6, svg: fundoAdeptos() + boneco(540 + tr, 1060, 1.3, Object.assign({ humor: 'choro' }, FA)) + lagrimas(t, 540, 1020, 1.3) +
    (a > 0 ? G(175 - (1 - a) * 500, 700, .52, arbitrito('susto', 12), -12) + cartao(355 - (1 - a) * 500, 660, 14, 1.0) : '') }; }

function pontos(t) {
  const t0 = 3.22, tit = 4.55, sobe = T(13), tres = T(16) - .04;
  const carta = (x, cor, kit, nome, dx) => `<g transform="translate(${dx} 0)"><rect x="${x - 215}" y="668" width="430" height="518" rx="40" fill="${cor}" stroke="#fff" stroke-width="10"/><rect x="${x - 185}" y="698" width="60" height="458" rx="30" fill="#fff" opacity=".12"/>` + camisola(x, 712, .54, kit) + txt(nome, x, 990, 92) + '</g>';
  const entra = sai((t - t0) / .3), n40 = Math.round(40 * sai((t - t0 - .15) / .55)), subiu = t >= sobe, n = subiu ? Math.min(37, 35 + Math.floor((t - sobe) / .14)) : 34;
  const salto = Math.sin(cl((t - tres) / .5) * Math.PI) * 60, ok = t >= tres;
  const flash = t >= tres && t < tres + .35 ? `<circle cx="780" cy="1095" r="${80 + (t - tres) * 900}" fill="none" stroke="${AMB}" stroke-width="${22 * (1 - (t - tres) / .35)}"/>` : '';
  const sai2 = sai((t - tit + .12) / .12);
  const ponte = t < tit ? `<g transform="translate(${1500 * sai2} 0)">` + pop(540, 420, em(t, t0, .25), `<g transform="rotate(${-4 + Math.sin(t * 16) * 1.5} 540 420)"><rect x="90" y="245" width="900" height="350" rx="40" fill="#0b1030" stroke="${AMB}" stroke-width="10"/>` + txt('E AO', 540, 392, 130, '#fff', { sw: 0 }) + txt('INTERVALO?', 540, 548, 150, AMB, { sw: 0 }) + cartao(178, 305, -18, .8) + cartao(902, 305, 18, .8) + '</g>') + '</g>' : '';
  const titulo = t >= tit ? pop(540, 400, em(t, tit, .26), txt('SE O BENFICA', 540, 330, 124) + txt('GANHAR HOJE…', 540, 478, 124, AMB)) : '';
  return { vista: 'alto', blur: 8, foco: ok ? [780, 1060, 1 + .1 * sai((t - tres) / .25)] : null, top: ponte + titulo, svg:
    G(300 - (1 - entra) * 600, 592, .41, cabeca({ pele: 'clara', forma: 'redonda', cabelo: 'curto', humor: subiu ? 'choro' : 'raiva', pintura: true })) +
    G(780 + (1 - entra) * 600, 592 - salto * .5, .41, cabeca({ pele: 'bronze', forma: 'longa', cabelo: 'risca', cor: '#15100c', humor: subiu ? 'alegre' : 'raiva' })) +
    carta(300, '#1553c4', 'porto', 'PORTO', -(1 - entra) * 600) + txt(String(n40), 300 - (1 - entra) * 600, 1150, 180) +
    carta(780, '#c8202d', 'benfica', 'BENFICA', (1 - entra) * 600) +
    (subiu ? txt('34', 662, 1140, 110, '#ffb9be') + L('M610 1100 L715 1096', 12, '#fff') + txt('➜', 772, 1125, 72) + flash + pop(895, 1095, em(t, sobe, .3), txt(String(n), 895, 1155, 170, AMB)) : txt('34', 780 + (1 - entra) * 600, 1150, 180)) +
    (t > T(12) ? pop(540, 1255, em(t, T(12), .26) * (ok ? 1 + .25 * Math.max(0, 1 - (t - tres) / .3) : 1), placa(ok ? 'DIFERENÇA: 3' : 'DIFERENÇA: 6', 540, 1272, 78, ok ? '#c8202d' : '#0b1030', '#fff')) : '') };
}

function megafone(t) { const grita = t >= T(21) - .03, pulso = (t * 3.2) % 1;
  const ondas = [0, 1, 2].map(i => { const p = (pulso + i / 3) % 1, r = 90 + p * 330; return L(`M${600 + r * .55} ${900 - r * .8} Q${600 + r * 1.25} ${900} ${600 + r * .55} ${900 + r * .8}`, 22 * (1 - p) + 6, '#fff', `opacity="${1 - p}"`); }).join('');
  return { vista: 'lado', blur: 6, svg: ondas +
    G(385 + Math.sin(t * 40) * (grita ? 9 : 3), 900, 2.05 * em(t, 6.6, .3), P('M-60 -55 L140 -140 L140 140 L-60 55Z', '#1553c4') + P('M-130 -55 H-60 V55 H-130 Q-160 0 -130 -55Z', '#fff') + E(140, 0, 34, 140, '#fff', SK()) + P('M-105 55 L-75 150 L-30 140 L-55 55Z', '#0d3a8a'), -8) +
    (grita ? G(860 + Math.sin(t * 55) * 8, 1150, .55, arbitrito('susto', -12), 12) : '') +
    (grita ? pop(540, 590, em(t, T(21) - .03, .2), explosao(540, 590, 235, 'DESASTROSA!', 100, -7)) : ''),
    top: placa('O PORTO, SOBRE O ÁRBITRO', 540, 310, 66, '#1553c4') }; }

function farioli(t) { const f = t >= T(26) - .03, tr = f ? Math.sin(t * 70) * 9 : 0;
  return { vista: 'lado', blur: 7, foco: f ? [540, 900, 1 + .14 * sai((t - T(26)) / .15)] : null,
    svg: boneco(540 + tr, 990, 1.2, { pele: 'bronze', forma: 'angular', kit: 'blazer', humor: 'raiva', cabelo: 'topete', barba: 'curta', iris: '#7d9170', sobr: '#241811' }) +
      (f ? [[260, 1000, .95], [170, 880, 1.25], [820, 1000, .95], [915, 880, 1.25]].map(([x, y, s], i) => nuvem(x + (x < 540 ? -1 : 1) * (t - T(26)) * 90, y - (t - T(26)) * 120 - (i % 2) * 14, s * em(t, T(26), .25))).join('') +
        txt('!!', 160, 640, 190, '#ff5a4d', { tr: -16 }) + txt('!!', 920, 640, 190, '#ff5a4d', { tr: 16 }) : ''),
    top: pop(540, 310, em(t, 8.93, .25), placa('FARIOLI', 540, 340, 120, '#0b1030')) }; }

const aguaBase = (t, nivel) => { const jato = (p, dx, w, t0) => { const k = sai((t - t0) / .3); if (k <= 0) return ''; const [x, y] = p, d = `M${x} ${y} q${dx * .55 * k} ${-90 * k} ${dx * k} ${250 * k}`;
    return L(d, w + 14, INK) + L(d, w, '#35aef0') + L(d, w * .35, '#d8f4ff', `stroke-dasharray="40 22" stroke-dashoffset="${-t * 420}"`) + nuvem(x, y, .5) + [0, 1, 2, 3, 4, 5].map(i => { const q = (i / 6 + t * 1.6) % 1; return gota(x + dx * k * (.3 + q * 1.05) + ((i % 3) - 1) * 40, y - 70 + q * q * 420 * k, .7 + (i % 3) * .22, -dx / 9); }).join(''); };
  const onda = (y, f) => `M${-360 + f} ${y} q90 -55 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 V1960 H${-360 + f}Z`;
  return { jatos: jato(PROJ.a, -170, 44, 10.66) + jato(PROJ.b, 180, 40, 10.95) + jato(PROJ.c, 120, 28, 11.2),
    agua: (b) => `<path d="${onda(nivel, (t * 130) % 360)}" fill="#2f9fe0" opacity=".66" stroke="${INK}" stroke-width="8"/>` +
      `<clipPath id="agua"><rect x="0" y="0" width="1080" height="${nivel + 75}"/></clipPath><g clip-path="url(#agua)">` + boneco(540, 1090 + Math.sin(t * 6) * 10, .52, { pele: 'media', forma: 'quadrada', kit: 'guarda', humor: 'choro', cabelo: 'risca', cor: '#1c120c', bracos: 'ar' }) + '</g>' +
      `<path d="${onda(nivel + 55, 360 - (t * 170) % 360)}" fill="#35aef0" opacity=".74" stroke="#d8f4ff" stroke-width="8"/>` +
      [1360, 1490, 1630, 1770].map((y, i) => L(`M${-360 + i * 45 + (t * 90) % 360} ${y} q90 34 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0`, 9, '#d8f4ff', 'opacity=".4"')).join('') }; };
function agua(t) { const nivel = 1560 - 290 * sai((t - 10.7) / 1.3), a = aguaBase(t, nivel);
  return { vista: 'baliza', blur: 0, svg: a.jatos + a.agua(), top: pop(540, 330, em(t, T(29), .26), placa('A DEFESA DO PORTO', 540, 340, 96, '#0b1030')) }; }
function quatro(t) { const a = aguaBase(t, 1270), alvos = [[185, 1235, 72], [915, 1225, 70], [375, 1300, 62], [720, 1285, 66]], sai4 = [11.94, 12.42, 12.9, 13.38];
  const bolas = alvos.map(([x, y, r], i) => { const p = (t - sai4[i]) / .34; if (p < 0) return ''; if (p < 1) { const q = io(p); return bola(540 + (x - 540) * q, 1960 + (y - 1960) * q - Math.sin(q * Math.PI) * 520, r * (2.6 - 1.6 * q)); }
    const s = p - 1; return (s < .9 ? [-1, 0, 1].map(j => gota(x + j * (50 + 90 * s), y - 60 - 260 * s + 420 * s * s, 1.3 * (1 - s), j * 30)).join('') : '') + bola(x, y + Math.sin((t * 5) + i) * 9, r); }).join('');
  return { vista: 'baliza', blur: 2, svg: a.jatos + a.agua() + bolas,
    top: pop(540, 420, em(t, T(32) - .03, .22), txt('4', 540, 560, 400, AMB)) + pop(540, 640, em(t, T(33), .22), txt('GOLOS SOFRIDOS', 540, 685, 112)) + pop(540, 760, em(t, T(36) - .05, .22), txt('EM 2 JORNADAS', 540, 790, 90)) }; }

function misterio(t) { const k = sai((t - 14.3) / .9);
  return { vista: 'bancada', blur: 8, foco: [540, 850, 1 + .1 * k], svg: escuro(.62) + `<path d="M430 -100 L650 -100 L960 1500 L120 1500Z" fill="#fff6c8" opacity="${.16 + .05 * Math.sin(t * 30)}"/>` +
    `<g style="filter:brightness(0)">` + boneco(540, 890, 1.0, { pele: 'escura', forma: 'longa', kit: 'porto', humor: 'alegre', cabelo: 'curls' }) + '</g>' + pop(540, 890, em(t, 14.42, .25) * (1 + .06 * Math.sin(t * 18)), txt('?', 540, 990, 330, AMB)),
    top: pop(540, 360, em(t, T(38) - .06), txt('QUEM', 540, 300, 150)) + pop(540, 450, em(t, T(39) - .03), txt('SALVOU?', 540, 470, 180, AMB)) }; }
const samuOpt = { pele: 'escura', forma: 'longa', kit: 'porto', humor: 'alegre', cabelo: 'curls', sobr: '#17100c', labio: '#4f241c', bracos: 'ar', nome: 'SAMU' };
function samu(t) { const k = em(t, T(40) - .04, .28), salto = Math.abs(Math.sin((t - 15.3) * 9)) * 40 * sai((t - T(41)) / .2);
  return { vista: 'bancada', blur: 6, svg: `<g opacity=".5">` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M540 820 L${540 + 1700 * Math.cos(i * .524 + t * .6 - .09)} ${820 + 1700 * Math.sin(i * .524 + t * .6 - .09)} L${540 + 1700 * Math.cos(i * .524 + t * .6 + .09)} ${820 + 1700 * Math.sin(i * .524 + t * .6 + .09)}Z" fill="#ffd93d" opacity=".35"/>`).join('') + '</g>' +
    pop(540, 1000, k, boneco(540, 900 - salto, 1.08, samuOpt)) + confete(t, T(40)),
    top: pop(540, 370, em(t, T(40), .24), explosao(540, 340, 180, 'SAMU!', 150, -5, '#1553c4', '#fff')) }; }
function placar(t) { const y = -260 * (1 - sai((t - 16.8) / .25)), salto = Math.abs(Math.sin((t - 16.8) * 9)) * 45;
  return { vista: 'bancada', blur: 6, svg: boneco(540, 1000 - salto, .86, samuOpt) + confete(t, T(40)) +
    pop(815, 660, em(t, T(45) - .05, .26) * (1 + .05 * Math.sin(t * 20)), explosao(815, 660, 150, '85&#8217;', 136, 8)),
    top: `<g transform="translate(0 ${y})"><rect x="90" y="215" width="900" height="240" rx="30" fill="#0b1030" stroke="#fff" stroke-width="8"/>` + txt('PORTO', 250, 372, 82, '#fff', { sw: 0 }) + txt('3-2', 540, 390, 150, AMB, { sw: 0 }) + txt('ESTRELA', 828, 372, 76, '#fff', { sw: 0 }) + '</g>' }; }

const ARB = { pele: 'media', forma: 'quadrada', kit: 'arbitro', cabelo: 'careca', barba: 'bigode', cor: '#20150e' };
function sussurro(t) { const k = cl((t - 18.15) / 1.13);
  return { vista: 'centro', blur: 8, foco: [540, 900, 1 + .16 * k], svg: escuro(.55) + boneco(540, 1010, 1.25, Object.assign({ humor: 'susto', olhar: Math.sin(t * 7) * 11 }, ARB)) + escuro(.28) +
    `<ellipse cx="540" cy="975" rx="230" ry="80" fill="#fff6c8" opacity=".12"/>`,
    top: pop(540, 330, em(t, T(48) - .05), txt('E AO', 540, 370, 130)) + pop(540, 480, em(t, T(50) - .06, .3), txt('INTERVALO?', 540, 540, 180, AMB)) }; }
const arbitroCartoes = (t, t0) => { const k = em(t, t0, .24), dx = 420 * (1 - k);
  return boneco(540, 760, .8, Object.assign({ humor: 'raiva' }, ARB)) +
    braco(345, 1020, 195 - dx, 960, 225 - dx, 690, 'arbitro', 'media') + braco(735, 1020, 885 + dx, 960, 855 + dx, 690, 'arbitro', 'media') +
    cartao(225 - dx, 570, -12 - 60 * (1 - k), 1.35) + cartao(855 + dx, 570, 12 + 60 * (1 - k), 1.35) + punho(225 - dx, 678, 'media', -8, 1.1) + punho(855 + dx, 678, 'media', 8, 1.1); };
function rua(t) { return { vista: 'centro', blur: 6, svg: arbitroCartoes(t, T(51) - .05) + (t < T(51) + .22 ? `<rect x="-200" y="-200" width="1480" height="2320" fill="#e3202c" opacity="${.45 * (1 - cl((t - T(51)) / .22))}"/>` : ''),
    top: pop(540, 340, em(t, T(51) - .05, .2), txt('RUA!', 540, 440, 300, '#ff4a3d', { tr: -5 })) }; }
function vices(t) {
  const vice = (x, gr, tag, o, t0) => pop(x, 1300, em(t, t0, .28), boneco(x, 1145, .42, Object.assign({ kit: 'fato', humor: 'choro' }, o)) + `<path d="M${x - 15} 1258 h30 l12 66 -27 32 -27 -32Z" fill="${gr}" stroke="${INK}" stroke-width="5"/>` + placa(tag, x + (x < 540 ? 30 : -55), 1528, 42));
  return { vista: 'centro', blur: 6, svg: arbitroCartoes(t, 19) + vice(235, '#1553c4', 'VICE DO PORTO', { pele: 'clara', forma: 'oval', cabelo: 'risca', oculos: true }, T(54) - .1) +
    vice(845, '#d3222e', 'VICE DO ESTRELA', { pele: 'media', forma: 'redonda', cabelo: 'grisalho', barba: 'bigode', cor: '#a7a9b2' }, T(56) - .08),
    top: txt('AO INTERVALO', 540, 330, 130) }; }

function barriga(t, comLagrimas = true) { const b = 1 + .12 * Math.sin(cl((t - T(62)) / .45) * Math.PI) + .012 * Math.sin(t * 9);
  return boneco(540, 860, 1.0, Object.assign({ humor: 'choro' }, FA)) + lagrimas(t, 540, 830) +
    G(540, 1255, b, `<clipPath id="bz"><ellipse cx="0" cy="0" rx="330" ry="198"/></clipPath><ellipse cx="0" cy="0" rx="330" ry="198" fill="#f7f9ff"/><g clip-path="url(#bz)">${[-5, -3, -1, 1, 3, 5].map(i => `<path d="M${i * 62 - 31} -250 q${i * 16} 250 0 500 h62 q${i * 16} -250 0 -500Z" fill="#1553c4"/>`).join('')}<path d="M90 -250 C360 -60 300 180 60 260 L360 260 L360 -250Z" fill="#000" opacity=".2"/></g><ellipse cx="0" cy="0" rx="330" ry="198" fill="none" ${SK(9)}/>` + E(-6, 115, 17, 23, '#8a5538', SK(5))) +
    punho(225, 1300 + Math.sin(t * 13) * 14, 'clara', 62, 1.5) + punho(855, 1300 - Math.sin(t * 13) * 14, 'clara', -62, 1.5); }
function cheia(t) { return { vista: 'bancada', blur: 8, svg: barriga(t),
    top: pop(540, 290, em(t, T(58) - .06), txt('O PORTO', 385, 330, 124)) + pop(755, 290, em(t, T(60) - .05), txt('CHORA', 755, 330, 124)) +
      pop(540, 450, em(t, T(62) - .08), txt('DE BARRIGA', 540, 478, 144, AMB)) + pop(540, 600, em(t, T(63) - .06), txt('CHEIA?', 540, 632, 156, AMB)) }; }
function manda(t) { const vai = (Math.sin(t * 14) + 1) * 16, chip = (x, cor, texto, t0, cx) => pop(cx, 1505, em(t, t0) * (1 + .04 * Math.sin(t * 15 + cx)), `<rect x="${x}" y="1440" width="370" height="130" rx="65" fill="${cor}" stroke="#fff" stroke-width="8"/>` + txt(texto, cx, 1532, 70, '#fff', { sw: 0 }));
  return { vista: 'bancada', blur: 8, svg: barriga(t) + chip(150, '#1553c4', 'TEM RAZÃO', T(65) - .1, 335) + chip(560, '#d5202c', 'CHORA', T(67) - .05, 745),
    top: pop(540, 290, em(t, T(64) - .06), txt('MANDE A UM', 540, 330, 140)) + pop(540, 470, em(t, T(67) - .06), txt('PORTISTA', 540, 505, 184, AMB)) +
      (t > T(67) ? G(880 + vai, 640, em(t, T(67), .25), P('M-110 -38 H10 V-86 L120 0 L10 86 V38 H-110Z', AMB)) : '') }; }

// ---------- montagem ----------
const LOOP = 24.48, DUR = 24.85;
const PLANOS = [[0, 1.02, gancho], [1.02, 2.05, festeja], [2.05, 3.22, choraArbitro], [3.22, 6.58, pontos], [6.58, 8.90, megafone], [8.90, 10.64, farioli], [10.64, 11.90, agua], [11.90, 14.30, quatro],
  [14.30, 15.24, misterio], [15.24, 16.80, samu], [16.80, 18.17, placar], [18.17, 19.30, sussurro], [19.30, 20.08, rua], [20.08, 21.62, vices], [21.62, 23.36, cheia], [23.36, LOOP, manda], [LOOP, DUR, null]];
// socos de câmara [t, força], abanões [t, px], clarões nos cortes
const SOCOS = [[.34, .07], [1.02, .08], [T(4), .05], [2.05, .08], [T(9), .07], [3.22, .06], [4.55, .06], [T(16), .06], [6.58, .08], [T(21), .09], [T(23), .05], [8.90, .08], [T(26), .08], [10.64, .06], [11.90, .07], [T(32), .09], [T(36), .05],
  [14.30, .04], [15.28, .12], [T(41), .05], [16.80, .07], [T(45), .07], [19.34, .14], [T(54), .06], [T(56), .06], [21.62, .07], [T(62), .06], [23.36, .06], [T(67), .06]];
const ABANOES = [[.34, 24], [T(9), 12], [T(16), 10], [T(21), 20], [T(26), 22], [T(32), 24], [15.28, 20], [19.34, 34], [T(62), 8]];
const CLAROES = [.34, 1.02, 6.58, 11.90, 15.26, 16.80, 21.62];
// legendas: grupos de 1–3 palavras; cada elemento [texto, índice da palavra]
const LEG = [
  [['QUE', 0], ['R#@!?', 1]], [['O', 2], ['PORTO', 3], ['GANHOU', 4]], [['E', 5], ['AINDA', 6], ['CHORA', 7]], [['DO', 8], ['ÁRBITRO!', 9]], [['BENFIQUISTAS', 10]],
  [['HOJE', 11], ['PODEM', 12], ['FICAR', 13]], [['SÓ A', 14], ['3', 16], ['PONTOS', 17]], [['O PORTO', 18], ['CHAMA', 20]], [['DESASTROSA', 21]], [['À', 22], ['ARBITRAGEM', 23]],
  [['FARIOLI', 24], ['SAIU', 25]], [['FURIOSO!', 26]], [['MAS A', 27], ['DEFESA', 29]], [['METE', 30], ['ÁGUA', 31]], [['4', 32], ['GOLOS', 33], ['SOFRIDOS', 34]], [['EM', 35], ['2', 36], ['JORNADAS', 37]],
  null, [['', 40]], [['SAÍDO', 41], ['DO', 42], ['BANCO', 43]], [['AOS', 44], ['85', 45]], null, null, [['PARA UM', 52], ['VICE', 54]], [['DE CADA', 55], ['CLUBE!', 57]]];
const GRANDES = { 'DESASTROSA': 150, 'FURIOSO!': 165, 'SAMU!': 170, 'ARBITRAGEM': 112, 'BENFIQUISTAS': 120 };
function legendas(t) {
  const gs = LEG.filter(Boolean); let g = null, i = 0;
  for (; i < gs.length; i++) { const a = T(gs[i][0][1]) - .05, b = Math.min(W[gs[i].at(-1)[1]][2] + .35, i + 1 < gs.length ? T(gs[i + 1][0][1]) - .05 : 99); if (t >= a && t < b) { g = gs[i]; break; } }
  if (!g || (t >= T(38) - .1 && t < T(40) - .05) || (t >= 18.17 && t < T(52) - .05) || t >= 21.62) return '';
  let k = 0; g.forEach(([, w], j) => { if (t >= T(w) - .03) k = j; });
  const a = T(g[0][1]) - .05, esc = .72 + .28 * mola((t - a) / .16), y = t >= 19.3 && t < 21.62 ? 1400 : 1455;
  const tam = g.length === 1 ? (GRANDES[g[0][0]] || 130) : 108;
  return pop(540, y - 40, esc, `<text x="540" y="${y}" font-family="Anton" font-size="${tam}" text-anchor="middle" stroke="${INK}" stroke-width="${Math.round(tam * .22)}" paint-order="stroke" stroke-linejoin="round" letter-spacing="2">` +
    g.map(([p], j) => `<tspan fill="${j === k ? AMB : '#fff'}">${p}${j < g.length - 1 ? ' ' : ''}</tspan>`).join('') + '</text>');
}
function fotograma(t) {
  CID = 0;
  let n = PLANOS.findIndex(([a, b]) => t >= a && t < b); if (n < 0) n = PLANOS.length - 1;
  const [a, b, fn] = PLANOS[n];
  const r = fn ? fn(t) : gancho(.34 * (1 - cl((t - LOOP) / (DUR - LOOP - .02))));  // laço: volta ao primeiro fotograma
  let z = fn && n > 0 ? 1 + .035 * (t - a) / (b - a) : 1; for (const [s, f] of SOCOS) if (t >= s && t < s + .6 && fn) z += f * Math.exp(-(t - s) / .13);
  let sx = 0, sy = 0; for (const [s, p] of ABANOES) if (t >= s && t < s + .32) { const q = p * (1 - (t - s) / .32); sx += Math.sin(t * 95) * q; sy += Math.cos(t * 77) * q * .75; }
  const [fx, fy, fz] = r.foco || [540, 900, 1];
  let svg = `<g transform="translate(${sx} ${sy}) translate(${fx} ${fy}) scale(${z * fz}) translate(${-fx} ${-fy})">${r.svg}</g>`;
  svg += `<g transform="translate(${sx * .4} ${sy * .4})">${r.top || ''}</g>`;
  if (t < 3.22 || !fn) svg += pop(540, 400, 1 + .06 * Math.max(0, 1 - Math.abs(t - .34) / .18), tituloGancho());
  svg += legendas(t);
  for (const c of CLAROES) if (t >= c && t < c + .12) svg += `<rect width="1080" height="1920" fill="#fff" opacity="${.3 * (1 - (t - c) / .12)}"/>`;
  return { vista: r.vista, blur: r.blur, zoom3d: (fn ? 1.06 * Math.pow(z * fz, .6) : 1.02 + .1 * io((t - LOOP) / 1)), dx: sx * .5, dy: sy * .5, svg };
}
