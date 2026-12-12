// zoo(cena, {seed, placa:['ZOO DE','ICHIKAWA']}) -> {grupo, anima(t)}: passeio de lajes, vedação de madeira, árvores de fim
// de outono (ginkgo, ácer, sempre-verde), folhas caídas, monte de rocha com macacos e placa. Vedação em x=-2.2; fila a x≈0.
// altar(pai, texturaFoto, {seed}) -> grupo: mesa com toalha, fotografia com fita preta, ramos, flores, maçãs, bananas e cartão.
// Escala das pessoas (adulto ≈ 3). usa: pelo macaco recinto memorial pessoas
const _z = {};
const texLajes = () => _z.l || (_z.l = tela(1024, 1024, (q, w, h) => { const r = R(91); q.fillStyle = '#6f665e'; q.fillRect(0, 0, w, h);
  const n = 7, c = w / n; for (let j = 0; j < n; j++) for (let i = -1; i < n; i++) { const x = i * c + (j % 2) * c * .5 + (r() - .5) * 10, y = j * c + (r() - .5) * 8, v = 148 + r() * 46 | 0; q.fillStyle = `rgb(${v + 6},${v - 2},${v - 12})`;
    for (const dx of [0, w]) { q.beginPath(); q.roundRect(x + dx + 4, y + 4, c - 9 - r() * 6, c - 9 - r() * 6, 14 + r() * 16); q.fill(); } }
  for (let i = 0; i < 14000; i++) { const v = r() > .5 ? 40 : 225; q.fillStyle = `rgba(${v},${v},${v},${.06 + r() * .16})`; q.fillRect(r() * w, r() * h, 2.5, 2.5); } }));
// nuvem de folhas instanciadas (uma única geometria, cores por folha)
function folhagem(parent, n, centro, raio, cores, tam, seed, chao = false) {
  const geo = _z.folha || (_z.folha = (() => { const s = new THREE.Shape(); s.moveTo(0, -.5); s.lineTo(.04, -.15); s.quadraticCurveTo(.6, -.05, .46, .34); s.quadraticCurveTo(.3, .5, .05, .36); s.lineTo(0, .46); s.lineTo(-.05, .36); s.quadraticCurveTo(-.3, .5, -.46, .34); s.quadraticCurveTo(-.6, -.05, -.04, -.15); s.closePath(); return new THREE.ShapeGeometry(s, 6); })());
  const m = new THREE.InstancedMesh(geo, _z.fm || (_z.fm = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, emissive: 0x1a1006 })), n), o = new THREE.Object3D(), r = R(seed * 389 + 11), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    if (chao) { o.position.set(centro[0] + (r() - .5) * raio[0], centro[1] + r() * .012, centro[2] + (r() - .5) * raio[2]); o.rotation.set(-Math.PI / 2 + (r() - .5) * .35, (r() - .5) * .3, r() * 6.3); }
    else { let x, y, z; do { x = r() * 2 - 1; y = r() * 2 - 1; z = r() * 2 - 1; } while (x * x + y * y + z * z > 1); const k = .55 + .45 * Math.cbrt(r()); o.position.set(centro[0] + x * raio[0] * k * 1.15, centro[1] + y * raio[1] * k, centro[2] + z * raio[2] * k * 1.15); o.rotation.set(r() * 6.3, r() * 6.3, r() * 6.3); }
    o.scale.setScalar(tam * (.65 + r() * .7)); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    c.setHex(cores[r() * cores.length | 0]).multiplyScalar(.85 + r() * .3 + (chao ? 0 : (o.position.y - centro[1]) / raio[1] * .16)); m.setColorAt(i, c);
  }
  m.castShadow = !chao; m.receiveShadow = true; parent.add(m); return m;
}
function arvore_outono(parent, x, z, tipo, s, seed) {
  const g_ = new THREE.Group(); g_.position.set(x, 0, z); g_.scale.setScalar(s); parent.add(g_); const r = R(seed * 53 + 2);
  const tronco = _z.tronco || (_z.tronco = new THREE.MeshLambertMaterial({ color: 0x5a4032 }));
  mesh(CYL(.16, .3, 3.4, 10), tronco, g_, 0, 1.7, 0);
  for (let k = 0; k < 4; k++) { const b = mesh(CYL(.04, .11, 1.8, 7), tronco, g_, 0, 3.1 + k * .25, 0); const a = k * 1.7 + r(); b.rotation.set(Math.sin(a) * .75, 0, Math.cos(a) * .75); b.position.x = -Math.cos(a) * .0 - Math.sin(b.rotation.z) * .8; b.position.z = Math.sin(b.rotation.x) * .8; }
  const cores = [[0xf2c22c, 0xe9a91e, 0xf7d24a], [0xc8402e, 0xe0662a, 0xa82c28], [0x2f6244, 0x3f7a4c, 0x254f3a], [0xe58a26, 0xf0b02e, 0xc8641e]][tipo];
  peludo(folhagem(g_, 750, [0, 4.6, 0], [1.9, 1.55, 1.9], cores, .3, seed)); peludo(folhagem(g_, 260, [(r() - .5) * 2, 3.4, (r() - .5) * 2], [1.2, .8, 1.2], cores, .28, seed + 40));
  return g_;
}
function zoo(s, o = {}) {
  const grupo = new THREE.Group(); s.add(grupo); const r = R(o.seed || 61), lam = (c, map) => new THREE.MeshLambertMaterial({ color: c, map: map || null });
  const tl = texLajes().clone(); tl.wrapS = tl.wrapT = THREE.RepeatWrapping; tl.repeat.set(1.7, 24); tl.needsUpdate = true;
  const tt = texTerra().clone(); tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(20, 20); tt.needsUpdate = true;
  mesh(new THREE.PlaneGeometry(160, 160), lam(0xc4ad98, tt), grupo, 0, -.03, 0, false).rotation.x = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(8, 110), lam(0xd8ccc0, tl), grupo, 1.4, -.012, -22, false).rotation.x = -Math.PI / 2;
  // vedação de madeira
  const madeira = lam(0x8a5e3c), madeiraE = lam(0x6c472e);
  for (let z = -30; z <= 13; z += 1.7) {
    mesh(CYL(.1, .12, 1.5, 12), madeira, grupo, -2.2, .75, z); mesh(SPH(.125, 14, 10), madeiraE, grupo, -2.2, 1.52, z).scale.y = .7;
    for (const y of [.62, 1.22]) { const b = mesh(CYL(.055, .055, 1.72, 8), madeira, grupo, -2.2, y + (r() - .5) * .02, z + .85); b.rotation.x = Math.PI / 2; }
  }
  // monte de rocha com três macacos
  const rocha = (x, z, rx, ry, rz, seed) => { const geo = malhaSDF((px, py, pz) => sdEl(px, py, pz, 0, 0, 0, rx, ry, rz) + (ruido(px * 1.6 + seed, py * 2.6, pz * 1.6) - .5) * .5 + (ruido(px * 5, py * 6 + seed, pz * 5) - .5) * .12, [-rx - .5, -.2, -rz - .5], [rx + .5, ry + .5, rz + .5], .11,
      (px, py, pz, nx, ny) => { const k = .82 + .36 * ruido(px * 3, py * 7, pz * 3); const musgo = sstep(.75, .95, ny) * sstep(.45, .65, ruido(px * 2.2, seed, pz * 2.2)); return mixC([.53 * k, .47 * k, .42 * k], [.3, .4, .2], musgo); });
    const m = malhaLisa(geo, grupo); m.position.set(x, 0, z); return m; };
  rocha(-6.2, -5.0, 2.6, 1.9, 2.4, 1); rocha(-4.2, -6.8, 1.3, 2.75, 1.5, 2); rocha(-3.7, -2.9, .9, .8, 1.0, 6); rocha(-7.4, -8.6, 2.2, 2.9, 2.2, 3); rocha(-4.4, -9.6, 1.1, .9, 1.2, 4); rocha(-5.6, 3.4, 1.6, 1.1, 1.5, 5);
  const bichos = [['sentado', -3.85, 2.62, -6.6, .95], ['sentado', -3.65, .72, -2.85, 1.2], ['quadrupede', -4.9, 1.05, 3.3, 1.5]].map(([pose, x, y, z, ry]) => { const m = macaco(grupo, { pose, cabecaEsc: .82 }); m.root.scale.setScalar(.29); m.root.position.set(x, y, z); m.root.rotation.y = ry; return m; });
  // árvores, arbustos e folhas no chão
  const onde = [[-9.5, 4, 0], [-10.5, -2, 1], [-9, -9, 3], [-11, -15, 2], [-7.5, -15.5, 0], [-6, -22, 1], [-10.5, -25, 3], [-5, -31, 0], [-13, -8, 2], [-14, 2, 3], [8.5, -12, 2], [9.5, -20, 0], [8, -28, 1], [2, -38, 3], [-2.5, -36, 2], [12, -4, 3]];
  onde.forEach(([x, z, t], i) => arvore_outono(grupo, x, z, t, .95 + r() * .55, i + 3));
  for (let i = 0; i < 26; i++) { const lado = i % 2 ? 5.9 + r() * 1.4 : -3.2 - r() * .5; if (!(i % 2) && i % 4) continue; const z = -30 + i * 1.6; peludo(folhagem(grupo, 150, [lado, .35, z], [.62, .42, .62], [0x35663f, 0x2a5236, 0x4a7c44], .2, 200 + i)); }
  peludo(folhagem(grupo, 800, [1.2, .004, -8], [7, 0, 44], [0xf0c230, 0xe2a61e, 0xf6d456, 0xc87a2a], .13, 301, true));
  peludo(folhagem(grupo, 500, [-5, .004, -6], [5.4, 0, 30], [0xf0c230, 0xc8502e, 0xc87a2a], .15, 302, true));
  // serra ao longe, para o horizonte não ficar vazio
  const serra = [lam(0x6a5578), lam(0x55506a)];
  for (let i = 0; i < 16; i++) { const m = mesh(SPH(1, 24, 16), serra[i % 2], grupo, -70 + i * 9.5 + (r() - .5) * 5, -1.5, -52 - (i % 2) * 9, false); m.scale.set(8 + r() * 6, 4 + r() * 4.5 + (i % 2) * 2, 5); }
  // placa em dois postes
  const txt_ = o.placa || ['ZOO DE', 'ICHIKAWA'];
  const tx = tela(580, 250, (q, w, h) => { q.fillStyle = '#f2e3c4'; q.fillRect(0, 0, w, h); q.strokeStyle = '#3f6b4a'; q.lineWidth = 18; q.strokeRect(9, 9, w - 18, h - 18); q.fillStyle = '#2f5138'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '96px Anton'; txt_.forEach((t, i) => q.fillText(t, w / 2, 82 + i * 98)); });
  const placa = new THREE.Group(); placa.position.set(-2.55, 0, -4.1); placa.rotation.y = 1.15; grupo.add(placa);
  for (const sx of [-1.2, 1.2]) mesh(CYL(.09, .1, 2.9, 10), madeiraE, placa, sx, 1.45, -.06);
  mesh(BOX(2.9, 1.34, .12), madeira, placa, 0, 2.45, 0); mesh(new THREE.PlaneGeometry(2.7, 1.16), new THREE.MeshLambertMaterial({ map: tx, emissive: 0x161410 }), placa, 0, 2.45, .066, false);
  // folhas a cair
  const caem = Array.from({ length: 34 }, (_, i) => { const m = folhagem(grupo, 1, [0, 0, 0], [0, 0, 0], [0xf6c830, 0xe2a61e, 0xd8682a], .13, 400 + i, true); m.userData = { x: -3.5 + r() * 7, z: -17 + r() * 18, f: r(), v: .08 + r() * .07, p: r() * 6 }; peludo(m); return m; });
  const anima = t => { caem.forEach(m => { const d = m.userData, c = (d.f + t * d.v) % 1; m.position.set(d.x + Math.sin(t * 1.4 + d.p) * .5, 5.8 * (1 - c) + .05, d.z + Math.cos(t + d.p) * .3); m.rotation.set(t * 1.3 + d.p, d.p, t * .9); });
    bichos.forEach((b, i) => { b.piscar(piscadela(t, 2.3 + i * .6, i * .31)); b.cabeca.rotation.y = .25 * Math.sin(t * .9 + i * 2); }); };
  anima(0);
  return { grupo, anima };
}
function altar(parent, foto, o = {}) {
  const g_ = new THREE.Group(); parent.add(g_); const r = R(o.seed || 73), lam = c => new THREE.MeshLambertMaterial({ color: c });
  // mesa com toalha branca que cai em pregas
  mesh(BOX(2.9, .08, 1.2), lam(0xf4efe6), g_, 0, .6, 0);
  const saia = new THREE.PlaneGeometry(2.96, .62, 160, 6), p = saia.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), k = (.31 - y) / .62; p.setZ(i, k * (.07 * Math.sin(x * 13) + .03 * Math.sin(x * 29 + 1))); } saia.computeVertexNormals();
  const pano = new THREE.MeshLambertMaterial({ color: 0xf4efe6, side: THREE.DoubleSide });
  mesh(saia, pano, g_, 0, .33, .62); mesh(BOX(2.86, .6, 1.1), lam(0xd9d2c6), g_, 0, .3, -.02);
  // fotografia com moldura e fita preta
  const q = new THREE.Group(); q.position.set(0, .66, -.22); q.rotation.x = -.09; g_.add(q);
  mesh(BOX(1.34, 2.24, .1), lam(0x33241c), q, 0, 1.12, -.07); mesh(BOX(1.22, 2.11, .02), lam(0xc9a45a), q, 0, 1.12, -.012);
  mesh(new THREE.PlaneGeometry(1.14, 2.03), new THREE.MeshBasicMaterial({ map: foto, fog: false }), q, 0, 1.12, .002, false);
  const fita_ = lam(0x141216);
  for (const s of [-1, 1]) { const a = mesh(BOX(.11, .92, .03), fita_, q, s * .42, 1.98, .045); a.rotation.z = s * .82; const b = mesh(BOX(.1, .62, .03), fita_, q, s * .77, 1.42, .04); b.rotation.z = s * .1; }
  for (const [dx, ry] of [[-.11, -.5], [.11, .5]]) { const l = mesh(SPH(.11, 16, 10), fita_, q, dx, 2.27, .06); l.scale.set(1.1, .7, .4); l.rotation.z = ry; } mesh(SPH(.06, 12, 8), fita_, q, 0, 2.25, .1);
  // cartão
  const tc = tela(512, 240, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b98a'; c.lineWidth = 10; c.strokeRect(14, 14, w - 28, h - 28); c.fillStyle = '#2a1c20'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '124px Anton'; c.fillText('PUNCH', w / 2 - 42, h / 2 + 8); c.fillStyle = '#d8364a'; c.font = '110px sans-serif'; c.fillText('♥', w / 2 + 170, h / 2 + 6); });
  const cartao = mesh(new THREE.PlaneGeometry(.92, .43), new THREE.MeshLambertMaterial({ map: tc, emissive: 0x151210, side: THREE.DoubleSide }), g_, 0, .86, .4); cartao.rotation.x = -.22;
  // ramos embrulhados, flores pousadas, fruta
  const cores = [0xffffff, 0xff8fb0, 0xffd23a, 0xf4f0ff, 0xff7a4a, 0xc9a0ff];
  for (const [x, y, z, rx, rz, k, sd] of [[-1.05, .93, .12, -.5, .45, 1.35, 1], [1.08, .93, .12, -.5, -.45, 1.35, 3], [-1.7, .42, .8, -.9, .8, 1.3, 2], [1.75, .42, .8, -.9, -.8, 1.3, 5], [-.95, .3, 1.15, -1.2, .35, 1.2, 4], [1.0, .3, 1.15, -1.2, -.35, 1.2, 6], [-2.1, .5, .1, -.3, .25, 1.45, 7], [2.15, .5, .1, -.3, -.25, 1.45, 8]]) { const b = buque(g_, sd); b.position.set(x, y, z); b.rotation.set(rx, 0, rz); b.scale.setScalar(k); }
  for (let i = 0; i < 90; i++) { const x = (r() - .5) * 4.9, z = .75 + r() * 1.6; const f = flor(g_, x, .07 + r() * .13, z, cores[i % 6], .5 + r() * .3, i + 9); f.rotation.order = 'YXZ'; f.rotation.set(1.2 + r() * .3, (r() - .5) * 1.3, 0); }
  for (const [x, y, z, k, c] of [[-.56, .63, .34, .62, 0xc8202c], [.58, .63, .34, .6, 0xc8202c], [.78, .63, .12, .55, 0x9fbf3a], [-1.35, .02, 1.75, .62, 0x9fbf3a], [1.4, .02, 1.6, .62, 0xc8202c], [-.3, .02, 2.05, .56, 0xc8202c], [.1, .02, 2.25, .52, 0xc8202c], [1.9, .02, 1.9, .5, 0x9fbf3a]]) maca(g_, x, y, z, k, c);
  for (const [x, y, z, ry, k] of [[-.95, .66, .42, .5, .75], [-.9, .72, .36, .15, .75], [.55, .02, 1.95, -.5, .95], [.62, .1, 1.9, -.2, .95], [-1.95, .02, 1.55, .8, .9]]) banana(g_, x, y, z, ry, k);
  // velas de pilha
  const chamas = []; for (const [x, z] of [[-.62, .5], [.62, .52]]) { mesh(CYL(.07, .07, .22, 14), lam(0xf6efdd), g_, x, .75, z); const ch = mesh(SPH(.038, 10, 8), flat(0xffc860), g_, x, .9, z, false); ch.scale.y = 1.5; chamas.push(ch); }
  g_.userData.chamas = chamas;
  return g_;
}
