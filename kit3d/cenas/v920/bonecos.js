// Bonecos e grafismos 2D (SVG) da notícia 920, por cima do estádio 3D. Desenhos nossos: sem emblemas, mascotes nem retratos.
const INK = '#140a03';
const P = (d, fill, o = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
const L = (d, w = 7, c = INK, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
const E = (x, y, rx, ry, fill, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${o}/>`;
const SK = (w = 7) => `stroke="${INK}" stroke-width="${w}"`;
const G = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
let CID = 0;
const PELE = { clara: ['#f2bd93', '#d8946a'], bronze: ['#dfa277', '#bd7d54'], media: ['#c98a5e', '#a86a42'], escura: ['#7b4a2d', '#5b331d'] };
const KIT = { porto: ['#f7f9ff', '#1553c4'], benfica: ['#dd2433', '#dd2433'], estrela: ['#f7f9ff', '#d3222e', '#1f8a4c'], arbitro: ['#f6d21f', '#f6d21f'], guarda: ['#27b06a', '#27b06a'], fato: ['#39405c', '#39405c'], blazer: ['#1b2033', '#1b2033'], azul: ['#1d63d8', '#1d63d8'], branca: ['#e9edfa', '#e9edfa'], cinza: ['#4a5272', '#4a5272'] };

function riscas(d, kit) { // camisola: corpo às riscas recortado
  const id = 'c' + (CID++), k = KIT[kit]; let r = `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${k[0]}"/><g clip-path="url(#${id})">`;
  for (let i = -8; i < 8; i++) { const cor = k.length === 3 ? [k[1], k[0], k[2], k[0]][((i % 4) + 4) % 4] : (i % 2 ? k[1] : k[0]); r += `<rect x="${i * 62 - 31}" y="-60" width="62" height="2100" fill="${cor}"/>`; }
  r += `<path d="M140 0 C260 120 270 420 250 2000 L420 2000 L420 0Z" fill="#000" opacity=".2"/></g>`;
  return r + L(d, 8);
}
function punho(x, y, pele, rot = 0, s = 1) {
  const [c, d] = PELE[pele];
  return G(x, y, s, P('M-52 -18 C-55 -62 -25 -70 -8 -60 C2 -74 28 -72 36 -56 C60 -58 66 -30 58 -6 C66 30 40 62 0 60 C-44 62 -58 30 -52 -18Z', c) + L('M-12 -56 L-10 -20 M20 -58 L20 -22 M46 -46 L42 -14', 5, d) + P('M-52 4 C-30 -6 10 -2 22 14 C30 32 8 40 -6 30 C-20 20 -38 22 -50 24Z', c), rot);
}
function braco(x0, y0, cx, cy, x1, y1, manga, pele) {
  const [c] = PELE[pele], k = KIT[manga];
  const d = `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`;
  return L(d, 92, INK) + L(d, 78, c) + `<path d="M${x0} ${y0} Q${(x0 + cx) / 2} ${(y0 + cy) / 2} ${(x0 + 2 * cx + x1) / 4} ${(y0 + 2 * cy + y1) / 4}" fill="none" stroke="${INK}" stroke-width="112" stroke-linecap="round"/>` +
    `<path d="M${x0} ${y0} Q${(x0 + cx) / 2} ${(y0 + cy) / 2} ${(x0 + 2 * cx + x1) / 4} ${(y0 + 2 * cy + y1) / 4}" fill="none" stroke="${k[1]}" stroke-width="96" stroke-linecap="round"/>`;
}
// cabeça centrada em (0,0), largura ~300. Cada boneco tem formato de cara, cabelo, barba e olhos próprios.
const FORMAS = {
  oval: 'M-142 -50 C-142 -205 142 -205 142 -50 C142 80 82 176 0 180 C-82 176 -142 80 -142 -50Z',
  redonda: 'M-157 -36 C-157 -204 157 -204 157 -36 C166 92 100 172 0 174 C-100 172 -166 92 -157 -36Z',
  quadrada: 'M-148 -55 C-148 -208 148 -208 148 -55 L144 64 C136 140 84 176 0 178 C-84 176 -136 140 -144 64Z',
  angular: 'M-128 -72 C-128 -218 128 -218 128 -72 L124 34 C120 88 100 130 62 172 C34 196 -34 196 -62 172 C-100 130 -120 88 -124 34Z',
  longa: 'M-130 -64 C-130 -216 130 -216 130 -64 C136 36 114 112 66 166 C34 198 -34 198 -66 166 C-114 112 -136 36 -130 -64Z'
};
function cabeca(o) {
  const [c, d] = PELE[o.pele]; let r = '';
  const face = FORMAS[o.forma || 'oval'], ox = { redonda: 158, quadrada: 150, angular: 130, longa: 131 }[o.forma] || 146;
  r += E(-ox, -6, 28, 42, c, SK()) + E(ox, -6, 28, 42, c, SK()) + L(`M${-ox - 6} -20 q14 18 0 36 M${ox + 6} -20 q-14 18 0 36`, 6, d);
  const id = 'f' + (CID++);
  r += `<clipPath id="${id}"><path d="${face}"/></clipPath><path d="${face}" fill="${c}"/><g clip-path="url(#${id})"><path d="M62 -190 C170 -90 150 90 20 200 L200 200 L200 -190Z" fill="${d}" opacity=".5"/><path d="M-150 -60 C-150 60 -100 140 -40 180 L-170 195Z" fill="#7fa6ff" opacity=".24"/></g>` + L(face, 8);
  const h = o.cabelo;
  if (h === 'curls') { // lados curtos, caracóis em cima (Samu)
    r += `<path d="M-131 -62 C-138 -130 -110 -170 -90 -178 L-92 -112 C-112 -96 -122 -74 -126 -44Z M131 -62 C138 -130 110 -170 90 -178 L92 -112 C112 -96 122 -74 126 -44Z" fill="#17100c" opacity=".7"/>`;
    r += P('M-112 -130 C-132 -190 -82 -240 0 -240 C82 -240 132 -190 112 -130 C62 -156 -62 -156 -112 -130Z', '#17100c');
    for (const [x, y] of [[-98, -172], [-74, -206], [-42, -228], [-4, -236], [34, -232], [70, -212], [98, -180], [-60, -172], [-26, -196], [14, -202], [52, -184], [82, -156], [-90, -144], [-44, -148], [0, -168], [40, -150]]) r += E(x, y, 21, 20, '#17100c', `stroke="#4a362a" stroke-width="5"`);
  } else if (h === 'topete') { // lados rapados e poupa espetada (Farioli)
    r += `<path d="M-129 -40 C-140 -130 -112 -178 -84 -186 L-96 -128 C-114 -108 -120 -76 -122 -34Z M129 -40 C140 -130 112 -178 84 -186 L96 -128 C114 -108 120 -76 122 -34Z" fill="#241a14" opacity=".78"/>`;
    r += P('M-108 -134 C-118 -176 -98 -208 -66 -218 L-52 -240 L-38 -228 L-6 -262 L4 -240 L40 -272 L40 -244 L72 -250 L66 -228 C104 -214 118 -176 108 -134 C62 -158 -58 -162 -108 -134Z', '#221813');
    r += L('M-70 -170 C-34 -212 0 -226 34 -250 M-30 -164 C4 -204 34 -214 58 -232 M20 -166 C48 -190 66 -196 84 -200', 6, '#5a4032');
    r += L('M-70 -132 q70 -14 140 0', 4, d, 'opacity=".7"') + L('M-52 -114 q52 -10 104 0', 4, d, 'opacity=".55"');
  } else if (h === 'curto') {
    r += P('M-148 -44 C-166 -176 -92 -220 10 -218 C116 -220 164 -150 148 -44 C130 -94 116 -110 90 -124 C60 -98 -10 -94 -70 -114 C-104 -102 -128 -84 -148 -44Z', o.cor || '#5a3418') + L('M-60 -190 q40 -22 90 -8 M20 -170 q45 -10 72 16', 6, '#2e1a0c');
  } else if (h === 'risca') { // penteado de lado
    r += P('M-142 -44 C-156 -168 -90 -218 0 -214 C104 -220 160 -156 142 -44 C132 -96 122 -122 96 -130 C30 -126 -30 -136 -66 -164 C-80 -136 -118 -116 -142 -44Z', o.cor || '#2a1c12') + L('M-66 -166 C-40 -192 10 -204 70 -190', 6, '#7a5a40');
  } else if (h === 'grisalho') {
    r += P('M-146 -36 C-158 -150 -96 -204 0 -206 C96 -204 158 -150 146 -36 C130 -80 122 -110 104 -122 C40 -152 -40 -152 -104 -122 C-122 -110 -130 -80 -146 -36Z', '#9598a3');
  } else if (h === 'careca') {
    r += `<path d="M-142 -30 C-156 -90 -146 -120 -128 -134 L-124 -60Z M142 -30 C156 -90 146 -120 128 -134 L124 -60Z" fill="#20150e" stroke="${INK}" stroke-width="5"/>` + E(-40, -160, 46, 16, '#fff', 'opacity=".45" transform="rotate(-18 -40 -160)"');
  }
  const m = o.humor, iris = o.iris || '#2a150a';
  const olho = x => E(x, -28, o.iris ? 33 : 37, m === 'raiva' ? (o.iris ? 25 : 30) : 32, '#fff', SK(6)) + E(x + (x < 0 ? 5 : -5), -26, 15, 16, iris, o.iris ? SK(4) : '') + (o.iris ? E(x + (x < 0 ? 5 : -5), -26, 7, 8, '#141008') : '') + E(x + (x < 0 ? 11 : 1), -33, 5, 5, '#fff');
  const sob = o.sobr || '#2a160a';
  if (m === 'susto') r += E(-58, -26, 36, 40, '#fff', SK(6)) + E(58, -26, 36, 40, '#fff', SK(6)) + E(-58 + (o.olhar || 0), -24, 12, 13, '#2a150a') + E(58 + (o.olhar || 0), -24, 12, 13, '#2a150a') + L('M-96 -96 q38 -26 72 -4 M24 -100 q34 -22 72 4', 13, sob);
  else if (m === 'choro') r += L('M-96 -30 q38 -34 78 0 M18 -30 q40 -34 78 0', 11);
  else if (m === 'alegre') r += olho(-58) + olho(58) + L('M-100 -82 C-76 -102 -44 -102 -20 -90 M20 -90 C44 -102 76 -102 100 -82', 14, sob);
  else r += olho(-58) + olho(58) + P('M-112 -92 L-14 -60 L-20 -40 L-108 -68Z', sob) + P('M112 -92 L14 -60 L20 -40 L108 -68Z', sob);
  if (o.barba === 'curta') r += `<path d="M-126 2 C-120 80 -90 138 -60 172 C-32 198 32 198 60 172 C90 138 120 80 126 2 C112 52 94 62 72 58 C40 40 -40 40 -72 58 C-94 62 -112 52 -126 2Z" fill="#3b2a1f" opacity=".9"/>` + L('M-34 178 l6 -16 M-10 186 l2 -18 M14 185 l2 -18 M36 176 l-4 -16', 4, '#a08f80');
  r += o.iris ? L('M-6 -34 C-6 -4 -12 18 -20 34 C-6 46 10 46 22 34', 7, d) : L('M-8 -8 C-14 22 -34 34 -20 45 C-6 54 10 54 24 45', 7, d);
  if (m === 'susto') r += E(0, 106, 34, 44, '#4a0c0a', SK(7)) + E(0, 130, 18, 12, '#e8636b');
  else if (m === 'alegre') r += P('M-80 68 Q0 86 80 68 C68 136 32 154 0 154 C-32 154 -68 136 -80 68Z', '#5a120f') + P('M-71 72 Q0 88 71 72 L65 93 Q0 107 -65 93Z', '#fff') + E(0, 135, 36, 14, '#e8636b') + L('M-80 68 Q0 86 80 68 C68 136 32 154 0 154 C-32 154 -68 136 -80 68Z', 9, o.labio || INK);
  else if (m === 'choro') r += P('M-70 126 C-56 60 56 60 70 126 C40 108 -40 108 -70 126Z', '#5a120f') + P('M-40 79 Q0 68 40 79 L36 92 Q0 84 -36 92Z', '#fff');
  else { const k = o.barba ? 'translate(0 16) scale(.82 .82)' : ''; r += `<g transform="${k}">` + P('M-86 64 Q0 44 86 64 C86 130 50 166 0 168 C-50 166 -86 130 -86 64Z', '#4a0c0a') + P('M-76 66 Q0 52 76 66 L70 90 Q0 76 -70 90Z', '#fff') + E(0, 143, 46, 21, '#e8636b', SK(5)) + L('M0 130 v26', 5, '#b8404a') + '</g>'; }
  if (o.barba === 'curta') r += P('M-80 74 C-52 40 -16 46 0 56 C16 46 52 40 80 74 C40 62 -40 62 -80 74Z', '#2e2018');
  if (o.barba === 'bigode') r += P('M-84 74 C-62 34 -16 40 0 54 C16 40 62 34 84 74 C50 66 20 60 0 70 C-20 60 -50 66 -84 74Z', o.cor || '#20150e');
  if (o.oculos) r += `<g fill="#bfe0ff" fill-opacity=".18" stroke="${INK}" stroke-width="9"><rect x="-108" y="-64" width="92" height="70" rx="22"/><rect x="16" y="-64" width="92" height="70" rx="22"/></g>` + L('M-16 -42 q16 -10 32 0 M-108 -40 l-34 -6 M108 -40 l34 -6', 9);
  if (o.pintura) r += `<g transform="translate(-112 42) rotate(8)"><rect width="46" height="15" fill="#1553c4"/><rect y="15" width="46" height="15" fill="#fff"/></g><g transform="translate(68 48) rotate(-8)"><rect width="46" height="15" fill="#1553c4"/><rect y="15" width="46" height="15" fill="#fff"/></g>`;
  if (m === 'raiva') r += L('M-182 -150 l30 26 M-198 -96 l38 8 M182 -150 l-30 26', 10, '#fff') + P(`M${ox + 4} -112 C${ox + 26} -82 ${ox + 36} -60 ${ox + 18} -48 C${ox} -40 ${ox - 14} -60 ${ox - 6} -80Z`, '#a7dcff');
  return r;
}
function tronco(kit, pele, nome, extra = '') {
  const [c, d] = PELE[pele];
  let r = P('M-66 110 L-70 236 Q0 278 70 236 L66 110Z', c) + `<path d="M-64 172 Q0 214 64 172 L66 200 Q0 244 -66 200Z" fill="${d}" opacity=".55"/>`;
  r += riscas('M-78 222 C-160 232 -250 262 -280 330 C-300 400 -268 640 -250 2000 L250 2000 C268 640 300 400 280 330 C250 262 160 232 78 222 Q0 282 -78 222Z', kit);
  if (kit !== 'blazer') r += L('M-78 222 Q0 286 78 222', 26, INK) + L('M-78 222 Q0 286 78 222', 14, kit === 'porto' ? '#1553c4' : '#fff');
  if (kit === 'blazer') r += P('M-72 232 L0 440 L72 232 Q0 286 -72 232Z', '#f4f5f8') + L('M-58 232 Q0 270 58 232', 9, '#cfd3dc') + P('M-78 222 L-132 262 L-96 330 L-124 352 L0 520 L-38 392Z', '#262c45') + P('M78 222 L132 262 L96 330 L124 352 L0 520 L38 392Z', '#262c45') + L('M0 520 V900', 8);
  if (nome) r += `<g font-family="Anton" text-anchor="middle"><rect x="-145" y="292" width="290" height="100" rx="18" fill="#0d1b46" stroke="${INK}" stroke-width="7"/><text x="0" y="372" font-size="84" fill="#fff" letter-spacing="4">${nome}</text></g>`;
  return r + extra;
}
function boneco(x, y, s, o) {
  let r = '';
  if (o.bracos === 'punhos') r += braco(-230, 320, -420, 330, -296, 60, o.kit, o.pele) + braco(230, 320, 420, 330, 296, 60, o.kit, o.pele);
  if (o.bracos === 'ar') r += braco(-220, 310, -380, 180, -318, -140, o.kit, o.pele) + braco(220, 310, 380, 180, 318, -140, o.kit, o.pele);
  r += tronco(o.kit, o.pele, o.nome) + cabeca(o);
  if (o.bracos === 'punhos') r += punho(-296, 34, o.pele, -14, 1.35) + punho(296, 34, o.pele, 14, 1.35);
  if (o.bracos === 'ar') r += punho(-318, -168, o.pele, -18, 1.3) + punho(318, -168, o.pele, 18, 1.3);
  return G(x, y, s, r);
}
// texto Anton com contorno
function txt(t, x, y, size, fill = '#fff', o = {}) {
  return `<text x="${x}" y="${y}" font-family="Anton" font-size="${size}" text-anchor="middle" fill="${fill}" stroke="${INK}" stroke-width="${o.sw ?? Math.round(size * .17)}" paint-order="stroke" stroke-linejoin="round" letter-spacing="${o.ls ?? 2}" ${o.tr ? `transform="rotate(${o.tr} ${x} ${y})"` : ''}>${t}</text>`;
}
const AMB = '#ffc400';
function legenda(palavras, k, y = 1450) { return `<text x="540" y="${y}" font-family="Anton" font-size="104" text-anchor="middle" stroke="${INK}" stroke-width="22" paint-order="stroke" stroke-linejoin="round" letter-spacing="2">` + palavras.map((p, i) => `<tspan fill="${i === k ? AMB : '#fff'}">${p}${i < palavras.length - 1 ? ' ' : ''}</tspan>`).join('') + '</text>'; }
function explosao(x, y, r, texto, size, rot = -7, fill = '#ffd93d', cor = '#d5202c') {
  const pts = []; for (let i = 0; i < 26; i++) { const a = Math.PI * 2 * i / 26, q = i % 2 ? r * .76 : r * (1 + (i % 4) * .07); pts.push(`${(Math.cos(a) * q * 1.25).toFixed(0)},${(Math.sin(a) * q * .82).toFixed(0)}`); }
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><polygon points="${pts.join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${txt(texto, 0, size * .36, size, cor, { sw: 14 })}</g>`;
}
function camisola(x, y, s, kit) { return G(x, y, s, riscas('M-60 0 Q0 46 60 0 L170 36 L222 150 L142 190 L120 150 L124 360 L-124 360 L-120 150 L-142 190 L-222 150 L-170 36Z', kit) + L('M-60 0 Q0 46 60 0', 12, INK)); }
function cartao(x, y, rot, s = 1) { return G(x, y, s, `<rect x="-62" y="-92" width="124" height="184" rx="14" fill="#e3202c" stroke="${INK}" stroke-width="9"/><path d="M-40 -70 L20 -70 L-40 40Z" fill="#fff" opacity=".22"/>`, rot); }
function bola(x, y, r) { let p = `<circle cx="0" cy="0" r="50" fill="#fff" stroke="${INK}" stroke-width="6"/>` + P('M0 -17 L17 -4 L10 16 L-10 16 L-17 -4Z', '#1a1a22'); for (const a of [0, 72, 144, 216, 288]) p += `<g transform="rotate(${a})">${L('M0 -17 V-33', 5)}<path d="M-12 -47 L0 -33 L12 -47 Q0 -52 -12 -47Z" fill="#1a1a22"/></g>`; return G(x, y, r / 50, p); }

function nuvem(x, y, s) { const c = [[-42, 8, 34], [0, -16, 46], [44, 6, 36], [4, 18, 40]]; return G(x, y, s, c.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#eef2ff" stroke="${INK}" stroke-width="13"/>`).join('') + c.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r - 1}" fill="#eef2ff"/>`).join('')); }
function gota(x, y, s, rot = 0, fill = '#7fd0ff') { return G(x, y, s, P('M0 -30 C10 -12 22 2 22 14 C22 28 12 36 0 36 C-12 36 -22 28 -22 14 C-22 2 -10 -12 0 -30Z', fill) + E(-8, 14, 6, 10, '#fff'), rot); }
function placa(t, x, y, size, bg = '#0b1030', cor = '#fff') { const w = t.length * size * .46 + 70; return `<rect x="${x - w / 2}" y="${y - size * 1.02}" width="${w}" height="${size * 1.38}" rx="22" fill="${bg}" stroke="#fff" stroke-width="7"/>` + txt(t, x, y + size * .04, size, cor, { sw: 0 }); }

// Bancada em 2D à volta do adepto (vizinhos sentados, espantados). fila(y, escala, opacidade escura)
const VIZ = [['clara', 'oval', 'curto', '#2a1c12', 'azul'], ['media', 'redonda', 'risca', '#15100c', 'porto'], ['bronze', 'quadrada', 'careca', '', 'branca'], ['escura', 'longa', 'curls', '', 'azul'], ['clara', 'angular', 'grisalho', '', 'cinza'], ['media', 'oval', 'curto', '#7a4a22', 'porto']];
function fila(y, s, x0, passo, n, semente, escuro, meio) {
  let r = `<rect x="-900" y="${y + 330 * s}" width="2900" height="${230 * s}" fill="#1c2350" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < n; i++) { const x = x0 + i * passo; if (meio && Math.abs(x - 540) < meio) continue; const v = VIZ[(i * 5 + semente) % VIZ.length];
    r += `<rect x="${x - 150 * s}" y="${y + 60 * s}" width="${300 * s}" height="${380 * s}" rx="${60 * s}" fill="${(i + semente) % 2 ? '#1553c4' : '#dfe5f7'}" stroke="${INK}" stroke-width="6"/>` +
      G(x, y + ((i * 7 + semente) % 3) * 18, s, `<clipPath id="v${CID}"><rect x="-320" y="-300" width="640" height="${760}"/></clipPath><g clip-path="url(#v${CID++})">` + tronco(v[4], v[0], '') + cabeca({ pele: v[0], forma: v[1], cabelo: v[2], cor: v[3], humor: 'susto', olhar: x < 540 ? 12 : -12, sobr: '#22140a' }) + '</g>'); }
  return r + (escuro ? `<rect x="-900" y="${y - 260 * s}" width="2900" height="${600 * s}" fill="#050a22" opacity="${escuro}"/>` : '');
}
