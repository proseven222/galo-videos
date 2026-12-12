// macaco(parent, {pose:'sentado'|'abraco'|'enrolado'|{...}}) -> {root, cabeca, piscar(v 0..1), olhar(dx,dy), triste(bool), pose}
// Cria de macaco-japonês (usa: pelo). Cabeça com raio 1, altura sentado ≈ 4,3 unidades; olha para +z.
const MAC_POSES = (() => {
  const perna = s => ({ hj: [s * .5, .62, -.05], kn: [s * .98, 1.02, .72], an: [s * .8, .24, .92], toe: [s * .88, .13, 1.42] });
  const sentado = { hip: [0, .68, -.2], belly: [0, 1.35, -.05], chest: [0, 1.95, .05], neck: [0, 2.45, .15], cab: { p: [0, 3.14, .32], r: [0, 0, 0] }, pernas: [perna(-1), perna(1)],
    bracos: [-1, 1].map(s => ({ sh: [s * .54, 2.02, .02], el: [s * .82, 1.14, .45], wr: [s * .4, .34, 1.08], md: [s * .05, -.4, .92], ms: [1, 0, 0], mc: [0, -1, 0] })) };
  const abraco = Object.assign({}, sentado, { cab: { p: [.2, 3.2, .5], r: [.06, .1, -.24] }, bracos: [
    { sh: [-.54, 2.02, .05], el: [.02, 1.36, 1.08], wr: [.86, 1.34, 1.38], md: [1, -.08, .12], ms: [0, 1, 0], mc: [0, 0, -1] },
    { sh: [.56, 2.02, .02], el: [1.4, 1.85, .22], wr: [1.95, 1.55, .45], md: [.1, -.4, .9], ms: [0, 1, 0], mc: [-1, 0, 0] }] });
  const alcancar = Object.assign({}, sentado, { cab: { p: [0, 3.12, .22], r: [-.3, 0, 0] }, bracos: [-1, 1].map(s => ({ sh: [s * .55, 2.05, .05], el: [s * 1.25, 2.2, .75], wr: [s * 1.22, 2.95, 1.25], md: [-s * .12, .9, .42], ms: [1, 0, 0], mc: [-s * .3, 0, .6] })) });
  const quadrupede = { hip: [0, 1.75, -1.05], belly: [0, 1.75, -.3], chest: [0, 1.85, .5], neck: [0, 2.15, 1.05], cab: { p: [0, 2.6, 1.55], r: [0, 0, 0] },
    pernas: [-1, 1].map(s => ({ hj: [s * .48, 1.65, -1.1], kn: [s * .66, .98, -.62 + s * .16], an: [s * .55, .26, -1.12 + s * .38], toe: [s * .58, .13, -.65 + s * .38] })),
    bracos: [-1, 1].map(s => ({ sh: [s * .52, 1.82, .62], el: [s * .66, 1.05, .52 - s * .12], wr: [s * .55, .32, .88 - s * .36], md: [0, -.3, .95], ms: [1, 0, 0], mc: [0, -1, 0] })) };
  const enrolado = { hip: [0, .6, -.35], belly: [0, 1.05, -.05], chest: [0, 1.5, .25], neck: [0, 1.85, .5], cab: { p: [0, 2.38, .9], r: [.3, 0, .06] },
    pernas: [-1, 1].map(s => ({ hj: [s * .48, .55, -.2], kn: [s * .9, 1.15, .55], an: [s * .55, .22, .75], toe: [s * .5, .12, 1.3] })),
    bracos: [-1, 1].map(s => ({ sh: [s * .55, 1.6, .28], el: [s * 1.02, .9, .72], wr: [s * .22, .62, 1.22], md: [-s * .95, -.1, .2], ms: [0, 1, 0], mc: [0, 0, -1] })) };
  return { sentado, abraco, enrolado, alcancar, quadrupede };
})();
const _mc = {};
const olhoC = [[-.272, -.02, .668], [.272, -.02, .668]];
// distância (no plano da cara) ao contorno em coração da pele nua; negativo = pele
const caraD = (x, y) => Math.min(Math.hypot(x - .27, y - .03) - .29, Math.hypot(x + .27, y - .03) - .29, sdEl(x, y, 0, 0, -.37, 0, .43, .39, 1), Math.hypot(x, y + .1) - .3);

function cabecaSDF(x, y, z) {
  let d = sdEl(x, y, z, 0, .08, -.1, .99, .92, .95);
  d = smin(d, sdEl(x, y, z, -.36, -.3, .34, .5, .46, .48), .26); d = smin(d, sdEl(x, y, z, .36, -.3, .34, .5, .46, .48), .26);
  d = smin(d, sdEl(x, y, z, 0, -.4, .66, .36, .28, .33), .18);
  d = smin(d, sdEl(x, y, z, 0, -.6, .48, .27, .2, .26), .16);
  d = smin(d, sdCap(x, y, z, [-.36, .2, .73], [.36, .2, .73], .135, .135), .14);
  d = smax(d, -(Math.hypot(x - .272, y + .02, z - .93) - .19), .07); d = smax(d, -(Math.hypot(x + .272, y + .02, z - .93) - .19), .07);
  d = smin(d, sdCap(x, y, z, [0, .08, .84], [0, -.22, .96], .062, .08), .1);
  d = smin(d, sdEl(x, y, z, 0, -.265, .95, .135, .088, .085), .07);
  d = smin(d, sdCap(x, y, z, [-.095, -.428, .953], [.095, -.428, .953], .047, .047), .05);   // lábio de cima
  d = smin(d, sdCap(x, y, z, [-.045, -.515, .925], [.045, -.515, .925], .046, .046), .09);   // lábio de baixo
  return d;
}
function peleCara(x, y, z) {
  let c = [.785, .598, .52];
  c = mixC(c, [.71, .5, .43], sstep(-.05, .22, y) * .7);
  c = mixC(c, [.87, .71, .62], sstep(.12, -.08, sdEl(x, y, 0, 0, -.4, 0, .3, .24, 1)));
  for (const s of [-1, 1]) {
    c = mixC(c, [.84, .53, .49], sstep(.22, .04, Math.hypot(x - s * .45, y + .26)) * .27);
    const d = Math.hypot(x - s * .272, (y + .02) * 1.08);
    c = mixC(c, [.61, .4, .36], sstep(.3, .19, d) * .85);
    c = mixC(c, [.27, .14, .12], sstep(.183, .152, d));
    const u = (x - s * .055) * Math.cos(.55 * s) + (y + .272) * Math.sin(.55 * s), v = -(x - s * .055) * Math.sin(.55 * s) + (y + .272) * Math.cos(.55 * s);
    if (z > .85) c = mixC(c, [.2, .08, .07], sstep(1.25, .75, Math.hypot(u / .033, v / .018)));
  }
  if (z > .8) c = mixC(c, [.6, .35, .31], sstep(.014, .004, Math.abs(x)) * sstep(-.33, -.36, y) * sstep(-.47, -.44, y));
  if (z > .8) c = mixC(c, [.68, .4, .38], sstep(1.3, .6, Math.min(Math.hypot(x / .13, (y + .437) / .03), Math.hypot(x / .11, (y + .505) / .032))) * .5);
  const n = (ruido(x * 16, y * 16, z * 16) - .5) * .13 + (ruido(x * 5, y * 5, z * 5) - .5) * .08;
  return [c[0] + n, c[1] + n * .8, c[2] + n * .7];
}
function pelagemCabeca(x, y, z) {
  let c = [.28, .212, .155];
  c = mixC(c, [.12, .09, .072], Math.max(sstep(.2, .7, y), sstep(.15, -.45, z)));
  c = mixC(c, [.47, .34, .21], sstep(.55, .9, ruido(x * 3.1, y * 3.1, z * 3.1)) * sstep(.95, .4, y) * .4);
  c = mixC(c, [.095, .07, .058], sstep(.38, .62, Math.abs(x)) * sstep(-.08, .14, y) * .85);
  c = mixC(c, [.68, .6, .5], sstep(.02, -.32, y) * sstep(-.25, .3, z));
  c = mixC(c, [.82, .76, .66], sstep(-.42, -.72, y) * sstep(-.1, .35, z));
  const d = caraD(x, y); if (z > .25) c = mixC(c, [.17, .11, .08], sstep(.14, .02, d) * sstep(.08, .32, y));
  const k = .82 + .36 * ruido(x * 8, y * 8, z * 8); return [c[0] * k, c[1] * k, c[2] * k];
}
const orelhaC = [[-.93, .03, -.1], [.93, .03, -.1]];
function regraCabeca(x, y, z) {
  const d = z > .3 ? caraD(x, y) : 1; if (d < -.008) return null;
  for (const o of orelhaC) if (Math.hypot(x - o[0], y - o[1], z - o[2]) < .2) return null;
  const perto = sstep(-.008, .2, d);
  let L = .17, lift = .24, grav = .3, flow = [x, y + .15, z - 1.15];
  if (y > .38) { L = .2; lift = .4; grav = 0; flow = [x * .5, .5, z - .85]; }
  if (y > .68 && z > -.35) { const t = sstep(.68, .95, y) * sstep(.55, .1, Math.abs(x)); L = .2 + .16 * t; lift = .4 + .35 * t; grav = -.25 * t; flow = [x * .6, 1, -.35]; }
  if (y < -.02 && Math.abs(x) > .38 && z > -.1) { L = .2; lift = .4; flow = [x * 1.4, -.55, -.5]; }
  if (y < -.52 && z > .1) { L = .15; lift = .3; flow = [x * .8, -1, .1]; }
  return { c: pelagemCabeca(x, y, z), L: L * (.28 + .72 * perto), w: .016, lift, grav, flow };
}
const regraPenugem = (x, y, z) => { if (z < .3 || caraD(x, y) > .02 || y < -.52) return null; if (Math.hypot(Math.abs(x) - .272, y + .02) < .23 || sdEl(x, y, 0, 0, -.37, 0, .24, .18, 1) < 0) return null; return { c: mixC(peleCara(x, y, z), [.95, .84, .7], .45), L: .035, w: .0045, lift: .5, flow: [x, y + .2, 0], grav: .1 }; };

function cabecaGeo() {
  if (_mc.cab) return _mc.cab;
  const g = malhaSDF(cabecaSDF, [-1.25, -1.05, -1.25], [1.25, 1.2, 1.2], .026, (x, y, z) => (z > .25 && caraD(x, y) < .012) ? peleCara(x, y, z) : pelagemCabeca(x, y, z).map(v => v * .82));
  return (_mc.cab = { g, pelo: fios(g, regraCabeca, 2300, 5), penugem: fios(g, regraPenugem, 420, 6) });
}

function corpoGeo(P, chave) {
  if (_mc[chave]) return _mc[chave];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const tronco = [[P.hip, P.belly, .8, .73], [P.belly, P.chest, .73, .61], [P.chest, P.neck, .61, .44], [P.neck, add(P.cab.p, [0, -.35, -.14]), .44, .46]];
  const rabo = [[0, P.hip[1] - .15, P.hip[2] - .65], [.35, .22, P.hip[2] - 1.15]];
  const pernas = [], bracos = [], dedos = [], palmas = [];
  for (const p of P.pernas) { pernas.push([p.hj, p.kn, .46, .28], [p.kn, p.an, .26, .17], [p.an, p.toe, .17, .13]);
    for (let i = 0; i < 4; i++) { const sx = (i - 1.5) * .095, a = add(p.toe, [sx * .8, .0, -.03]), b = add(p.toe, [sx * 1.25, -.04, .2]); dedos.push([a, b, .062, .044]); } }
  for (const b of P.bracos) { bracos.push([b.sh, b.el, .32, .2], [b.el, b.wr, .2, .14]);
    const fim = add(b.wr, b.md, .2); palmas.push([b.wr, fim, .13, .12]);
    for (let i = 0; i < 4; i++) { const base = add(fim, b.ms, (i - 1.5) * .088), meio = add(add(add(base, b.md, .18), b.mc, .03), b.ms, (i - 1.5) * .026), ponta = add(add(add(meio, b.md, .1), b.mc, .11), b.ms, (i - 1.5) * .012); dedos.push([base, meio, .05, .039], [meio, ponta, .039, .029]); }
    const s = b.sh[0] < 0 ? 1 : -1, t0 = add(add(b.wr, b.md, .07), b.ms, s * .13), t1 = add(add(add(t0, b.ms, s * .1), b.md, .1), b.mc, .07); dedos.push([t0, t1, .062, .034]); }
  const un = (lista, x, y, z, k) => { let d = 1e3; for (const c of lista) d = smin(d, sdCap(x, y, z, c[0], c[1], c[2], c[3]), k); return d; };
  const minu = (lista, x, y, z) => { let d = 1e3; for (const c of lista) d = Math.min(d, sdCap(x, y, z, c[0], c[1], c[2], c[3])); return d; };
  const todos = [...tronco, ...pernas, ...bracos, ...palmas, ...dedos], mn = [1e3, 1e3, 1e3], mx = [-1e3, -1e3, -1e3];
  for (const c of todos) for (const [p, r] of [[c[0], c[2]], [c[1], c[3]]]) for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], p[i] - r - .12); mx[i] = Math.max(mx[i], p[i] + r + .12); }
  mn[2] = Math.min(mn[2], rabo[1][2] - .25); mn[1] = Math.min(mn[1], -.05);
  const perto = dedos.map(c => ({ c, m: [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2, (c[0][2] + c[1][2]) / 2] }));
  const sdf = (x, y, z) => {
    let d = un(tronco, x, y, z, .28);
    d = smin(d, un(pernas, x, y, z, .12), .2);
    d = smin(d, un(bracos, x, y, z, .1), .14);
    d = smin(d, sdCap(x, y, z, rabo[0], rabo[1], .2, .1), .15);
    d = smin(d, un(palmas, x, y, z, .05), .07);
    for (const q of perto) if (Math.abs(x - q.m[0]) < .3 && Math.abs(y - q.m[1]) < .3 && Math.abs(z - q.m[2]) < .3) d = smin(d, sdCap(x, y, z, q.c[0], q.c[1], q.c[2], q.c[3]), .022);
    return smax(d, -y + .02, .06);
  };
  const info = (x, y, z) => ({ t: minu(tronco, x, y, z), pe: minu(pernas, x, y, z), br: minu(bracos, x, y, z), mao: Math.min(minu(palmas, x, y, z), minu(dedos, x, y, z)) });
  const cor = (x, y, z, nx, ny, nz, q) => {
    q = q || info(x, y, z); let c;
    if (q.br < q.t && q.br < q.pe) { const dentro = sstep(.05, .6, -Math.sign(x || 1) * nx * .8 + nz * .35); c = mixC([.215, .165, .13], [.52, .45, .36], dentro); }
    else if (q.pe < q.t) { c = mixC([.3, .245, .19], [.57, .49, .39], sstep(.1, .8, nz * .6 - Math.sign(x || 1) * nx * .6)); }
    else { c = [.37, .3, .23]; c = mixC(c, [.17, .13, .105], sstep(.15, -.55, nz)); c = mixC(c, [.78, .72, .62], sstep(-.05, .55, nz) * sstep(.95, .45, Math.abs(x)) * sstep(.55, 1.1, y)); c = mixC(c, [.2, .15, .12], sstep(.35, .8, ny) * sstep(.45, -.1, nz)); }
    const mao = sstep(.05, -.0, q.mao - Math.min(q.br, q.pe, q.t));
    c = mixC(c, [.47, .35, .325], mao);
    const k = .84 + .32 * ruido(x * 7, y * 7, z * 7); return [c[0] * k, c[1] * k, c[2] * k];
  };
  const g = malhaSDF(sdf, mn, mx, .028, (x, y, z, a, b, c) => cor(x, y, z, a, b, c));
  const regra = (x, y, z, nx, ny, nz) => {
    const q = info(x, y, z), outro = Math.min(q.br, q.pe, q.t); if (q.mao < outro + .015 || y < .1) return null;
    const braco = q.br < q.t && q.br < q.pe, perna = !braco && q.pe < q.t, k = sstep(.02, .3, q.mao);
    let L = braco ? .16 : perna ? .17 : .24; if (!braco && !perna && nz > .3 && y > 1.5) L = .3;
    return { c: cor(x, y, z, nx, ny, nz, q), L: L * (.3 + .7 * k), w: .017, lift: .27, grav: .35, flow: [x * .25, -1, -.2] };
  };
  return (_mc[chave] = { g, pelo: fios(g, regra, 1350, 9) });
}

function macaco(parent, o = {}) {
  const P = typeof o.pose === 'object' ? o.pose : MAC_POSES[o.pose || 'sentado'], chave = 'c' + JSON.stringify(P);
  const root = new THREE.Group(); parent.add(root);
  const C = corpoGeo(P, chave); malhaLisa(C.g, root); root.add(C.pelo.clone());
  const cab = new THREE.Group(); cab.position.set(...P.cab.p); cab.rotation.set(...P.cab.r); root.add(cab);
  if (o.cabecaEsc) cab.scale.setScalar(o.cabecaEsc);
  const G = cabecaGeo(); malhaLisa(G.g, cab); cab.add(G.pelo.clone()); cab.add(G.penugem.clone());
  // olhos e pálpebras
  const mat = olhoMat({ esclera: 0x533226, iris: 0x87491a, borda: 0x2a1406, raio: .71, pupila: .38 }), olhos = [], cima = [], baixo = [], incl = [];
  const palpebra = (grp, rr, th0, thl, edge) => { const g = new THREE.SphereGeometry(rr, 40, 20, 0, Math.PI * 2, th0, thl); const m = malhaLisa(pintar(g, [.63, .41, .36], .1), grp);
    if (edge) { const t = new THREE.Mesh(pintar(new THREE.TorusGeometry(rr * Math.sin(edge), .0078, 6, 48), [.2, .09, .07]), MATPELE); t.rotation.x = Math.PI / 2; t.position.y = rr * Math.cos(edge); m.add(t); } return m; };
  olhoC.forEach((c, i) => { const grp = new THREE.Group(); grp.position.set(...c); cab.add(grp);
    const e = new THREE.Mesh(new THREE.SphereGeometry(.205, 48, 36), mat); grp.add(e); olhos.push(e);
    const inc = new THREE.Group(); grp.add(inc); incl.push(inc); cima.push(palpebra(inc, .218, 0, 1.04, 1.04)); baixo.push(palpebra(grp, .214, Math.PI - .76, .76, 0)); });
  // linha das pestanas quando os olhos estão fechados
  const fechados = olhos.map(e => fita(e.parent, [-1, -.6, 0, .6, 1].map(u => { const x = u * .165, y = -.012 - .062 * (1 - u * u); return [x, y, Math.sqrt(.224 * .224 - x * x - y * y)]; }), .0085, 0x3a1c14, 20));
  // orelhas
  orelhaC.forEach((c, i) => { const s = i ? 1 : -1, gr = new THREE.Group(); gr.position.set(c[0] + s * .05, c[1], c[2]); gr.rotation.set(0, s * .45, s * -.12); cab.add(gr);
    bolha(gr, 0xa97870, 0, 0, 0, .085, .2, .165, .12); bolha(gr, 0x855650, s * .048, -.005, .015, .055, .125, .1, .12); });
  // boca (neutra e triste)
  const proj = (x, y) => { let z = 1.6; for (let i = 0; i < 80; i++) { const d = cabecaSDF(x, y, z); if (d < .002) break; z -= Math.max(d * .7, .002); } return [x, y, z + .006]; };
  const boca = curva => fita(cab, Array.from({ length: 11 }, (_, i) => { const u = i / 5 - 1; return proj(u * .16, curva(u)); }), .007, 0x45241f);
  const bn = boca(u => -.468 - .016 * u * u), bt = boca(u => -.462 - .055 * u * u); bt.visible = false;
  peludo(root);
  let tr = false, pv = 0;
  const lids = () => { const t = tr ? 1 : 0; cima.forEach((m, i) => { m.rotation.x = lerp(-.09 + t * .3, 1.34, pv); incl[i].rotation.z = (i ? -1 : 1) * t * .26 * (1 - pv); }); baixo.forEach(m => m.rotation.x = lerp(0, -.3, pv)); fechados.forEach(f => f.visible = pv > .8); };
  lids();
  return { root, cabeca: cab, P,
    piscar(v) { pv = clamp(v); lids(); },
    triste(v) { tr = v; bn.visible = !v; bt.visible = v; lids(); },
    olhar(dx, dy) { olhos.forEach(e => e.rotation.set(-dy, dx, 0)); } };
}
// piscadelas naturais: 0..1 em função do tempo
const piscadela = (t, cada = 2.7, fase = 0) => { const u = (t + fase) % cada; return u < .16 ? Math.sin(u / .16 * Math.PI) : 0; };
