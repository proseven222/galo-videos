// Bonecos e grafismos 2D (SVG) da notícia 920, por cima do estádio 3D. Desenhos nossos: sem emblemas, mascotes nem retratos.
const INK = '#140a03';
const P = (d, fill, o = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
const L = (d, w = 7, c = INK, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
const E = (x, y, rx, ry, fill, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${o}/>`;
const SK = (w = 7) => `stroke="${INK}" stroke-width="${w}"`;
const G = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
let CID = 0;
const PELE = { clara: ['#f2bd93', '#d8946a'], media: ['#c98a5e', '#a86a42'], escura: ['#7b4a2d', '#5b331d'] };
const KIT = { porto: ['#f7f9ff', '#1553c4'], benfica: ['#dd2433', '#dd2433'], estrela: ['#f7f9ff', '#d3222e', '#1f8a4c'], arbitro: ['#f6d21f', '#f6d21f'], guarda: ['#27b06a', '#27b06a'], fato: ['#39405c', '#39405c'] };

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
// cabeça centrada em (0,0), largura ~300
function cabeca(o) {
  const [c, d] = PELE[o.pele]; let r = '';
  r += E(-146, -6, 30, 42, c, SK()) + E(146, -6, 30, 42, c, SK()) + L('M-152 -20 q14 18 0 36 M152 -20 q-14 18 0 36', 6, d);
  const face = 'M-142 -50 C-142 -205 142 -205 142 -50 C142 80 82 176 0 180 C-82 176 -142 80 -142 -50Z';
  const id = 'f' + (CID++);
  r += `<clipPath id="${id}"><path d="${face}"/></clipPath><path d="${face}" fill="${c}"/><g clip-path="url(#${id})"><path d="M62 -190 C170 -90 150 90 20 200 L200 200 L200 -190Z" fill="${d}" opacity=".55"/><path d="M-150 -60 C-150 60 -100 140 -40 175 L-170 190Z" fill="#7fa6ff" opacity=".28"/></g>` + L(face, 8);
  if (o.cabelo === 'curls') { // curto, encaracolado, mais alto em cima
    r += P('M-146 -34 C-166 -150 -100 -226 0 -228 C100 -226 166 -150 146 -34 C132 -66 128 -104 96 -122 C52 -140 -52 -140 -96 -122 C-128 -104 -132 -66 -146 -34Z', '#17100c');
    const q = [[-112, -148], [-88, -182], [-52, -206], [-10, -220], [36, -214], [76, -194], [108, -164], [-70, -154], [-30, -176], [14, -182], [58, -166], [92, -138], [-102, -118], [-50, -136], [0, -146], [46, -136]];
    for (const [x, y] of q) r += E(x, y, 27, 25, '#17100c', `stroke="#3a2a20" stroke-width="5"`);
  } else if (o.cabelo === 'curto') {
    r += P('M-146 -40 C-160 -168 -90 -214 10 -212 C112 -214 160 -150 146 -40 C128 -92 116 -108 90 -122 C60 -96 -10 -92 -70 -112 C-104 -100 -128 -82 -146 -40Z', o.cor || '#5a3418') + L('M-60 -186 q40 -22 90 -8 M20 -168 q45 -10 72 16', 6, '#2e1a0c');
  } else if (o.cabelo === 'grisalho') {
    r += P('M-146 -36 C-158 -150 -96 -202 0 -204 C96 -202 158 -150 146 -36 C130 -80 122 -110 104 -122 C40 -152 -40 -152 -104 -122 C-122 -110 -130 -80 -146 -36Z', '#8c8f9a');
  }
  const m = o.humor;
  // olhos
  const olho = x => E(x, -28, 38, m === 'raiva' ? 30 : 34, '#fff', SK(6)) + E(x + (x < 0 ? 6 : -6), -24, 15, 17, '#2a150a') + E(x + (x < 0 ? 12 : 0), -31, 5, 5, '#fff');
  if (m === 'choro') r += L('M-96 -30 q38 -34 78 0 M18 -30 q40 -34 78 0', 11);
  else if (m === 'alegre') r += olho(-58) + olho(58) + L('M-98 -84 q40 -26 78 -6 M20 -90 q40 -20 78 6', 13);
  else r += olho(-58) + olho(58) + P('M-112 -94 L-14 -58 L-20 -38 L-108 -68Z', '#2a160a') + P('M112 -94 L14 -58 L20 -38 L108 -68Z', '#2a160a');
  r += L('M-8 -8 C-14 22 -30 34 -18 44 C-6 52 10 52 22 44', 7, d);
  if (m === 'alegre') r += P('M-78 70 Q0 88 78 70 C66 138 30 152 0 152 C-30 152 -66 138 -78 70Z', '#5a120f') + P('M-70 74 Q0 90 70 74 L64 94 Q0 108 -64 94Z', '#fff') + E(0, 134, 36, 14, '#e8636b');
  else if (m === 'choro') r += P('M-70 126 C-56 60 56 60 70 126 C40 108 -40 108 -70 126Z', '#5a120f') + P('M-40 79 Q0 68 40 79 L36 92 Q0 84 -36 92Z', '#fff');
  else r += P('M-86 64 Q0 44 86 64 C86 130 50 166 0 168 C-50 166 -86 130 -86 64Z', '#4a0c0a') + P('M-76 66 Q0 52 76 66 L70 90 Q0 76 -70 90Z', '#fff') + E(0, 143, 46, 21, '#e8636b', SK(5)) + L('M0 130 v26', 5, '#b8404a');
  if (o.pintura) r += `<g transform="translate(-108 42) rotate(8)"><rect width="46" height="15" fill="#1553c4"/><rect y="15" width="46" height="15" fill="#fff"/></g><g transform="translate(64 48) rotate(-8)"><rect width="46" height="15" fill="#1553c4"/><rect y="15" width="46" height="15" fill="#fff"/></g>`;
  if (m === 'raiva') r += L('M-180 -150 l30 26 M-196 -96 l38 8 M180 -150 l-30 26', 10, '#fff') + P('M150 -112 C172 -82 182 -60 164 -48 C146 -40 132 -60 140 -80Z', '#a7dcff');
  return r;
}
function tronco(kit, pele, nome, extra = '') {
  const [c, d] = PELE[pele];
  let r = P('M-66 110 L-70 236 Q0 278 70 236 L66 110Z', c) + `<path d="M-64 172 Q0 214 64 172 L66 200 Q0 244 -66 200Z" fill="${d}" opacity=".55"/>`;
  r += riscas('M-78 222 C-160 232 -250 262 -280 330 C-300 400 -268 640 -250 2000 L250 2000 C268 640 300 400 280 330 C250 262 160 232 78 222 Q0 282 -78 222Z', kit);
  r += L('M-78 222 Q0 286 78 222', 26, INK) + L('M-78 222 Q0 286 78 222', 14, kit === 'porto' ? '#1553c4' : '#fff');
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
