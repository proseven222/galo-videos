// usa: lua chamas vila palco figura agua fonte encanto gruta ponte castelo anta tesouro objetos mapa_iberia saojoao
// duracao: 56.01
// Vídeo 29 — As Mouras Encantadas. CORTES e DUR vêm de tempos.js (gerado por cenas/v29_prep.py).
// Só desenha as cenas; título, legendas, etiquetas, som e marca de água são postos por tools/edit (finish.sh).
const moura = (s, noEdge, o = {}) => figura(s, Object.assign({ tipo: 'mulher', encanto: 1, noEdge }, o));
function lago(P, x, z, raio) { const a = agua(P.s, P.noEdge, raio, .05); a.grp.position.x = x; a.grp.position.z = z; return a; }
function arvore(s, x, z, h, c = 0x1f8a5b) { mesh(CYL(.1, .16, h * .5, 8), toon(0x5a3a28), s, x, h * .25, z); for (let i = 0; i < 3; i++) mesh(new THREE.ConeGeometry(h * (.3 - i * .06), h * .36, 9), toon(c), s, x, h * (.52 + i * .19), z); }
function poeira(P, n, cor) { const r = R(91), l = []; for (let i = 0; i < n; i++) l.push({ s: glow(P.s, cor, .2 + r() * .2, 0, P.noEdge), a: r() * 6.3, p: r(), d: r() });
  return (t, cx, cy, cz, k) => l.forEach(q => { const u = (t * .7 + q.p) % 1; q.s.position.set(cx + Math.cos(q.a) * (.3 + u * 1.6 * q.d), cy + u * 1.4, cz + Math.sin(q.a) * u); q.s.material.opacity = k * (1 - u); }); }

// ── 1. fonte (cenário principal) ──
const F = (() => {
  const P = palco({ seed: 5 }); const { s, noEdge } = P; moon(s, -13, 19, -62, noEdge);
  const fo = fonte(s, noEdge); for (const [x, z, h] of [[-4.4, -3.5, 4.2], [4.6, -4.2, 5], [-6.2, -1, 3.4], [6, -.5, 3.6], [-3.2, -6, 5.2], [3.3, -7, 4.4]]) arvore(s, x, z, h);
  const m = moura(s, noEdge); m.root.position.set(0, .05, -.15); m.root.scale.setScalar(1.12);
  const enc = encanto(s, noEdge, { raio: 1.02, altura: 2.7 }); enc.grp.position.set(0, .35, -.15);
  const enc2 = encanto(s, noEdge, { raio: 1.38, altura: 3.1, n: 3, cor: 0xff3b4a, seed: 4 }); enc2.grp.position.set(0, .2, -.15);
  const h = figura(s, { tipo: 'homem', noEdge, roupa: 0x2f8a6a }); h.root.scale.setScalar(1.08);
  const pt = pente(m.hand(1), noEdge); pt.scale.setScalar(.3); pt.position.set(.02, .06, .08); pt.rotation.z = -1.1;
  const te = tesouro(s, noEdge); te.grp.position.set(1.45, 0, 2.1); te.grp.scale.setScalar(.8); te.grp.rotation.y = -.45;
  const festa = new THREE.Group(); s.add(festa);
  const b1 = bandeirinhas(festa, V3(-3.6, 5.2, -1.2), V3(3.6, 4.7, -1), 18), b2 = bandeirinhas(festa, V3(-3.4, 4.2, -2), V3(3.6, 5.4, -1.8), 18), bal = baloes(festa, noEdge, 10);
  const cora = coracao(s, noEdge), cad = cadeado(s), q = interroga(s, noEdge);
  const notas = [0, 1, 2, 3, 4].map(i => nota(s, noEdge, [0xfff1a8, 0x9ff5e0, 0xff9ad0][i % 3]));
  const pf = poeira(P, 46, 0xfff1a8);
  const lr = new THREE.PointLight(0x46e6d0, 1.8, 8, 1.3); lr.position.set(0, 2.2, 1.2); s.add(lr);
  const skyU = s.children[0].material.uniforms;
  function base(t) { P.upd(t); fo.upd(t); }
  function reset() { h.root.visible = te.grp.visible = festa.visible = cora.visible = cad.visible = q.visible = pt.visible = false; notas.forEach(n => n.visible = false); enc2.grp.visible = false;
    m.root.position.set(0, .05, -.15); m.root.rotation.set(0, 0, 0); m.tint(1); h.tint(0); lr.color.setHex(0x46e6d0); lr.intensity = 1.8;
    skyU.a.value.setHex(0x10123e); skyU.b.value.setHex(0x45307a); skyU.c.value.setHex(0xd2517e); P.sun.color.setHex(0x9fc4ff); P.amb.color.setHex(0x8f86e0); s.fog.color.setHex(0x45307a); pf(t0, 0, 0, 0, 0); }
  let t0 = 0;
  return { s, noEdge, P, m, h, enc, enc2, te, festa, cora, cad, q, pt, notas, pf, lr, skyU, b1, b2, bal, base, reset };
})();

// ── 2. gruta ──
const G = (() => {
  const P = palco({ top: 0x0b0a2a, mid: 0x2c2066, bot: 0x6a3f9e, ground: 0x2a2450, motes: 24, seed: 12 }); const { s, noEdge } = P;
  const gr = gruta(s, noEdge); const m = moura(s, noEdge, { roupa: 0x7a4fd0 }); m.root.position.set(0, 0, -.55); m.root.scale.setScalar(1.12);
  const enc = encanto(s, noEdge, { raio: 1.0, altura: 2.7, seed: 3 }); enc.grp.position.set(0, .1, -.55);
  const bars = []; for (let x = -1.8; x <= 1.81; x += .6) { const b = mesh(CYL(.035, .035, 4, 8), flat(0xffd23a, { transparent: true, opacity: .9 }), s, x, 1.7, .55, false); noEdge.push(b); glow(b, 0xffc020, .7, .4, noEdge); bars.push(b); }
  lago({ s, noEdge }, 0, 2.6, 1.3);
  const l = new THREE.PointLight(0x9b7bff, 5, 9, 1.3); l.position.set(0, 2.5, 1); s.add(l);
  return { s, noEdge, upd(t, comBarras) { P.upd(t); gr.upd(t); m.pose(t, 'cantar', .45); enc.upd(t, 1); bars.forEach((b, i) => { b.visible = comBarras; b.scale.y = 1 + .02 * Math.sin(t * 8 + i); }); } };
})();

// ── 3. castelo (folclore português e galego) ──
const C = (() => {
  const P = palco({ top: 0x123a72, mid: 0x5a6fc0, bot: 0xffb27a, ground: 0x2f7a55, hill: [0x2e5a7a, 0x3a6d8c], sun: 0xffd9a8, sunI: 1.7, amb: 0x9aa6e8, seed: 21 }); const { s, noEdge } = P;
  const ca = castelo(s, noEdge); ca.position.set(0, 0, -5);
  const a = moura(s, noEdge), b = moura(s, noEdge, { roupa: 0xc93a6b, encanto: .85 }); a.root.position.set(-1.05, 0, 1.2); b.root.position.set(1.05, 0, .7); a.root.rotation.y = .3; b.root.rotation.y = -.35;
  for (const [x, z, h] of [[-3.4, 0, 2.8], [3.5, -.8, 3.4], [-4.4, -3, 3.8], [4.6, -3.5, 3]]) arvore(s, x, z, h);
  return { s, noEdge, upd(t) { P.upd(t); a.pose(t, 'cantar', .6); b.pose(t, 'pentear'); } };
})();

// ── 4. mapa ──
const M = (() => {
  const s = new THREE.Scene(), noEdge = []; sky(s, 0x0b2a5c, 0x1f6fa8, 0x6fd3d0); stars(s, noEdge);
  s.add(new THREE.AmbientLight(0xbfc4ff, 1.5)); const sun = new THREE.DirectionalLight(0xfff1d0, 1.6); sun.position.set(-4, 10, 6); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .04; s.add(sun);
  const ib = iberia(s, noEdge);
  return { s, noEdge, upd: ib.upd };
})();

// ── 5. tesouro ──
const T = (() => {
  const P = palco({ top: 0x0a0a28, mid: 0x241a58, bot: 0x55368a, ground: 0x2a2450, motes: 20, seed: 33 }); const { s, noEdge } = P;
  const gr = gruta(s, noEdge); gr.grp.position.z = -1.6; const te = tesouro(s, noEdge); te.grp.position.set(0, 0, .9); te.grp.scale.setScalar(.8);
  const m = moura(s, noEdge); m.root.position.set(0, 1.0, -1.2); m.root.scale.setScalar(1.05);
  const l = new THREE.PointLight(0xffc040, 7, 8, 1.3); l.position.set(0, 1.9, 1); s.add(l);
  return { s, noEdge, upd(t, abre) { P.upd(t); gr.upd(t); te.upd(t, abre); m.pose(t, 'cantar', .7 * eOut(abre)); l.intensity = 2 + 6 * eOut(abre); } };
})();

// ── 6. rio, ponte, anta ──
const RIO = (() => {
  const P = palco({ top: 0x14305e, mid: 0x3a6fae, bot: 0xf2a37a, ground: 0x23705a, hill: [0x255a72, 0x2f6d86], seed: 44 }); const { s, noEdge } = P;
  const w = agua(s, noEdge, [3.6, 40], .03); w.grp.position.z = -8;
  const r = R(8); for (let i = 0; i < 40; i++) { const sd = i % 2 ? 1 : -1; mesh(new THREE.DodecahedronGeometry(.2 + r() * .3), toon(0x8a86a8), s, sd * (1.85 + r() * .5), .1, 5 - i * .5); }
  for (let i = 0; i < 12; i++) arvore(s, (i % 2 ? 1 : -1) * (3 + r() * 2), -i * 1.3 + 1, 2.6 + r() * 2);
  const pedra = mesh(new THREE.DodecahedronGeometry(.75, 1), toon(0x77729a), s, .15, .15, .5); pedra.scale.y = .6;
  const m = moura(s, noEdge); m.root.position.set(.15, .45, .5);
  return { s, noEdge, upd(t) { P.upd(t); w.upd(t); m.pose(t, 'pentear'); } };
})();
const PO = (() => {
  const P = palco({ top: 0x0e1440, mid: 0x3b3f8f, bot: 0xc56aa0, seed: 55 }); const { s, noEdge } = P; moon(s, 12, 18, -62, noEdge);
  const w = agua(s, noEdge, [30, 14], .04); ponte(s).scale.setScalar(.78);
  const m = moura(s, noEdge); m.root.position.set(0, 1.84, 0); m.root.scale.setScalar(.85);
  for (const [x, z, h] of [[-5, -4, 4], [5, -5, 4.6], [-3.6, -7, 3.4], [3.4, -8, 3.8]]) arvore(s, x, z, h);
  return { s, noEdge, upd(t) { P.upd(t); w.upd(t); m.pose(t, 'cantar'); } };
})();
const A = (() => {
  const P = palco({ top: 0x0c1030, mid: 0x32306e, bot: 0xb0607a, ground: 0x2b6a50, seed: 66 }); const { s, noEdge } = P; moon(s, -11, 17, -62, noEdge);
  const an = anta(s); const m = moura(s, noEdge); m.root.position.set(0, 0, .05); m.root.scale.setScalar(.68);
  const cavam = [[-2.05, 1.5, 0x2f6fb0, 1.05], [2.0, 1.2, 0x9c4a2a, -1.05]].map(([x, z, c, ry]) => { const h = figura(s, { tipo: 'homem', roupa: c, noEdge }); h.root.position.set(x, 0, z); h.root.rotation.y = ry; h.root.scale.setScalar(.9); const p = pa(h.body); p.position.set(.06, 1.05, .72); p.rotation.x = -.45; return { h, p }; });
  const lan = lanterna(s, noEdge); lan.position.set(1.25, .35, 2.1);
  const l = new THREE.PointLight(0xffa030, 6, 9, 1.3); l.position.set(1.25, 1, 2.3); s.add(l);
  const pf = poeira(P, 60, 0xd9c3a0); const frente = new THREE.PointLight(0xbfe8ff, 4.5, 12, 1.2); frente.position.set(.5, 2.6, 4); s.add(frente);
  return { s, noEdge, upd(t, cai, cavar) { P.upd(t); an.cair(cai); m.root.visible = !cavar; m.pose(t, 'cantar', .5); lan.visible = cavar; l.intensity = cavar ? 2.2 : 0; frente.intensity = cavar ? 0 : 4.5;
    cavam.forEach(({ h, p }, i) => { h.root.visible = cavar; h.pose(t + i * .45, 'cavar'); p.rotation.x = -.45 + Math.sin((t + i * .45) * 7) * .28; }); pf(t, 0, .2, 1.2, cai > 0 ? clamp(cai * 2) * (1 - clamp((cai - .8) * 2)) : cavar ? .25 : 0); } };
})();

// ── 7. festa de São João ──
const SJ = (() => {
  const P = palco({ top: 0x0b1038, mid: 0x3a2a78, bot: 0xe06a5a, seed: 77 }); const { s, noEdge } = P;
  const cores = [0xf26d5b, 0xffc14d, 0x35b8b0, 0x6f8ef0, 0xf59ac0];
  [-5.6, -3, 3.1, 5.7].forEach((x, i) => house(s, x, -4.2 - (i % 2), 2.2, 2.2 + (i % 3) * .3, cores[i], 0x9c2f2a, noEdge)); chapel(s, -.4, -7, noEdge);
  const f = fire(s, noEdge, 1.25); f.grp.position.set(0, .15, .6);
  f.grp.children.forEach(o => { if (o.isMesh) { const h = o.material.color.getHex(); o.material.depthWrite = false; o.material.opacity = h === 0xd9280f ? .42 : h === 0xff6a00 ? .6 : .92; o.renderOrder = h === 0xd9280f ? 1 : h === 0xff6a00 ? 2 : h === 0xffb300 ? 3 : 4; } }); for (let i = 0; i < 6; i++) { const lg = mesh(CYL(.11, .11, 1.5, 8), toon(0x5a3a28), s, 0, .14, .6); lg.rotation.set(0, i * 1.05, Math.PI / 2); }
  const b1 = bandeirinhas(s, V3(-3.8, 4.8, -1), V3(3.8, 4.2, -1), 20), b2 = bandeirinhas(s, V3(-3.8, 3.9, -2.6), V3(3.8, 5.3, -2.6), 20), bal = baloes(s, noEdge, 12);
  const gente = [[-1.75, .2, 'mulher', 0xffc14d], [1.75, .2, 'homem', 0x2f6fb0], [-1.3, -1.6, 'homem', 0x9c4a2a], [1.35, -1.6, 'mulher', 0x5ab06a]].map(([x, z, tipo, c]) => { const q = figura(s, { tipo, roupa: c, noEdge }); q.root.position.set(x, 0, z); q.root.rotation.y = -x * .35; q.root.scale.setScalar(.82); return q; });
  const l = new THREE.PointLight(0xff8a2a, 9, 11, 1.3); l.position.set(0, 2, 1.2); s.add(l);
  return { s, noEdge, upd(t) { P.upd(t); f.upd(t, 1, .1); b1(t); b2(t); bal(t); gente.forEach((q, i) => { q.pose(t * 1.6 + i, 'cantar'); q.root.position.y = Math.abs(Math.sin(t * 5 + i * 1.7)) * .18; }); l.intensity = 9 + Math.sin(t * 23) * 1.4; } };
})();

// ── 8. mesa do pão sem sal ──
const MZ = (() => {
  const P = palco({ top: 0x10123e, mid: 0x45307a, bot: 0xd2517e, seed: 88 }); const { s, noEdge } = P;
  mesh(CYL(1.55, 1.65, .28, 24), toon(0x9a93b8), s, 0, 1.26, 0); mesh(CYL(.55, .8, 1.15, 16), toon(0x77729a), s, 0, .57, 0);
  moon(s, -11, 16, -62, noEdge); for (const [x, z, h] of [[-3.6, -4, 4.2], [3.7, -5, 4.8], [-5, -8, 4], [2.2, -9, 4.4]]) arvore(s, x, z, h);
  const p = pao(s); p.position.set(-.3, 1.4, .2); const sal = saleiro(s); sal.position.set(.95, 1.4, -.15); const no = proibido(s, noEdge);
  const l = new THREE.PointLight(0xffd090, 5, 8, 1.3); l.position.set(-.5, 3, 2); s.add(l);
  return { s, noEdge, upd(t, a) { P.upd(t); p.scale.setScalar(.85 * eOut(a / .25) + .001); p.rotation.y = .5 + a * .35; no.position.set(.95, 1.9, .55); no.scale.setScalar(a > .45 ? lerp(1.4, .62, eOut((a - .45) / .2)) : .001); } };
})();

// ── 9. casamento ──
const W2 = (() => {
  const P = palco({ top: 0x2a4a9a, mid: 0x8a7ad0, bot: 0xffc08a, ground: 0x3a8a58, hill: [0x4a6aa0, 0x5a7ab0], sun: 0xffe0b0, sunI: 1.9, amb: 0xb8b0e8, stars: false, motes: 0, seed: 99 }); const { s, noEdge } = P;
  chapel(s, -.55, -5.2, noEdge); for (const [x, z, h] of [[-4, -3, 3.6], [4, -3.6, 4], [-5, 0, 3], [4.8, 0, 3.2]]) arvore(s, x, z, h);
  const r = R(4); for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI; const x = Math.cos(a) * 1.75, y = 1.9 + Math.sin(a) * 1.75; mesh(SPH(.2 + r() * .08, 10, 8), toon([0xff7ac0, 0xfff1a8, 0x5ab06a, 0xffffff][i % 4]), s, x, y, -.4); }
  for (const x of [-1.75, 1.75]) for (let j = 0; j < 8; j++) mesh(SPH(.17, 8, 6), toon(j % 3 ? 0x5ab06a : 0xff7ac0), s, x, j * .25, -.4);
  const n = figura(s, { tipo: 'mulher', roupa: 0xfff4ee, roupa2: 0xffc832, noEdge }), h = figura(s, { tipo: 'homem', roupa: 0x24305e, noEdge }); n.root.position.set(-.55, 0, 0); n.root.rotation.y = .75; h.root.position.set(.55, 0, 0); h.root.rotation.y = -.75;
  const cora = coracao(s, noEdge); const petalas = []; for (let i = 0; i < 90; i++) { const m = mesh(new THREE.CircleGeometry(.07, 7), new THREE.MeshBasicMaterial({ color: [0xff7ac0, 0xffffff, 0xfff1a8][i % 3], side: THREE.DoubleSide }), s, 0, 0, 0, false); noEdge.push(m); petalas.push({ m, x: (r() - .5) * 6, z: (r() - .5) * 3 + .5, p: r(), v: .14 + r() * .12 }); }
  return { s, noEdge, upd(t) { P.upd(t); n.pose(t, 'oferecer'); h.pose(t, 'oferecer'); cora.position.set(0, 4.35 + Math.sin(t * 3) * .08, 0); cora.scale.setScalar(.6 + .05 * Math.sin(t * 8));
    for (const q of petalas) { const u = (q.p + t * q.v) % 1; q.m.position.set(q.x + Math.sin(t * 2 + q.p * 9) * .3, 5.5 - u * 5.5, q.z); q.m.rotation.set(t * 3 + q.p * 6, t * 2, q.p * 5); } } };
})();

// ── planos ──
const shake = (t, a) => V3(Math.sin(t * 61) * a, Math.cos(t * 47) * a, 0);
function cam3(t, p0, p1, t0, t1, u, fov = 44, roll = 0) { const k = clamp(u); look(lv(V3(...p0), V3(...p1), k).add(shake(t, .012)), lv(V3(...t0), V3(...t1), k), fov, roll); }
// composição do frame 0 (também usada no fecho em loop)
function frameZero(t, a, u) {
  F.reset(); F.base(t); F.m.pose(t, 'cantar', .55); F.enc.upd(t, 1);
  cam3(t, [1.0, 3.1, 9.3], [.3, 2.9, 8.4], [0, 2.4, -.3], [0, 2.4, -.3], eOut(u), 44, lerp(-.05, 0, eOut(u * 1.5))); render3d(F);
}
const PLANOS = [
  (t, a, d) => frameZero(t, a, a / d),                                                                 // 1A mulher presa na fonte
  (t, a, d) => { G.upd(t, true); cam3(t, [-.9, 2.4, 11.4], [-.2, 2.3, 9.8], [0, 2.25, -.3], [0, 2.3, -.3], eOut(a / d)); render3d(G); },   // 1B presa na gruta
  (t, a, d) => { F.reset(); F.base(t); F.m.pose(t, 'cantar', .9); F.enc.upd(t, 1); cam3(t, [-2.2, 3.1, 6.6], [-.9, 3.2, 6.0], [0, 2.75, -.2], [0, 2.8, -.2], a / d); render3d(F); },   // 2A moura de perto
  (t, a, d) => { C.upd(t); cam3(t, [1.8, 2.2, 11.6], [-.6, 2.6, 10.4], [0, 2.9, -1.5], [0, 2.6, -1], eIO(a / d)); render3d(C); },          // 2B castelo
  (t, a, d) => { M.upd(t, eOut(a / .8)); const d2 = lerp(14.5, 11.2, eOut(a / d)); look(V3(-2.4, d2 * .78, d2 * .62), V3(-1.55, .2, -.55), 42, lerp(.05, 0, a / d)); render3d(M); },   // 2C mapa
  (t, a, d) => { T.upd(t, (a - .25) / .8); cam3(t, [.9, 5.4, 10.4], [.2, 4.9, 9], [0, 2.5, 0], [0, 2.7, -.2], eOut(a / d)); render3d(T); },   // 2D tesouro
  (t, a, d) => { F.reset(); F.base(t); const s_ = eOut(a / .9); F.m.root.position.y = lerp(-2.4, .05, s_); F.m.pose(t, 'cantar'); F.enc.upd(t, s_);   // 3A surge a cantar
    F.notas.forEach((n, i) => { const u = (t * .45 + i / 5) % 1; n.visible = a > .5; n.position.set((i % 2 ? 1 : -1) * (.6 + u * 1.1), 2.6 + u * 2.4, .5); n.scale.setScalar(.95 * Math.sin(u * Math.PI) + .001); n.rotation.z = Math.sin(t * 3 + i) * .3; });
    F.pf(t, 0, .6, 0, 1 - clamp(a / 2)); cam3(t, [1.6, 2.2, 10.8], [-.4, 3, 9], [0, 2.3, -.3], [0, 2.7, -.2], eIO(a / d)); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); F.m.pose(t, 'pentear'); F.pt.visible = true; F.lr.intensity = .3; F.enc.upd(t, 1); cam3(t, [2.6, 3.4, 5.6], [1.9, 3.3, 5.2], [0, 2.6, -.1], [.1, 2.75, -.1], a / d); render3d(F); },   // 3B penteia
  (t, a, d) => { F.reset(); F.base(t); F.m.pose(t, 'pentear'); F.pt.visible = true; F.lr.intensity = 0; F.enc.upd(t, 0);                                         // 3C pente de ouro de perto
    cam3(t, [1.45, 3.35, 3.2], [1.0, 3.2, 2.55], [.25, 2.85, -.05], [.32, 2.9, -.05], eOut(a / d), 42); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); F.m.pose(t, 'cantar', .4); F.enc.upd(t, .9); cam3(t, [2.8, 3, 9.6], [1.4, 3, 9], [0, 2.3, -.4], [0, 2.3, -.4], a / d); render3d(F); },   // 4 fontes
  (t, a, d) => { RIO.upd(t); cam3(t, [.6, 3.4, 9.6], [.1, 3, 8.4], [0, 1.7, -.5], [0, 1.8, -.5], a / d); render3d(RIO); },                    // rios
  (t, a, d) => { PO.upd(t); cam3(t, [-3.4, 3.4, 13.4], [-2, 3, 12.6], [0, 2.1, 0], [0, 2.15, 0], a / d, 44); render3d(PO); },                 // pontes
  (t, a, d) => { G.upd(t, false); cam3(t, [1.8, 2, 10.6], [1.1, 2.1, 9.8], [0, 2.2, -.4], [0, 2.25, -.4], a / d); render3d(G); },              // grutas
  (t, a, d) => { C.upd(t); cam3(t, [-2.6, 3.4, 12.2], [-1.4, 3.6, 11.4], [0, 3.6, -4], [0, 3.6, -4], a / d); render3d(C); },                   // castelos
  (t, a, d) => { A.upd(t, 0, false); cam3(t, [1.6, 2.5, 10.4], [.5, 2.2, 9.4], [0, 1.7, 0], [0, 1.7, 0], a / d); render3d(A); },               // antas
  (t, a, d) => { SJ.upd(t); cam3(t, [-1.8, 3.6, 13], [-.2, 2.9, 11.4], [0, 2.7, -1], [0, 2.3, -.5], eOut(a / d)); render3d(SJ); },            // 5A São João
  (t, a, d) => { F.reset(); F.base(t); F.festa.visible = F.te.grp.visible = true; F.b1(t); F.b2(t); F.bal(t); F.te.upd(t, (a - .45) / .7); F.m.pose(t, 'cantar', .8); F.enc.upd(t, 1);   // 5B aparece com tesouros
    cam3(t, [-.6, 4.1, 11.4], [.3, 3.6, 10.2], [.25, 2.1, 0], [.3, 2.0, .3], eOut(a / d)); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); F.festa.visible = true; F.b1(t); F.b2(t); F.bal(t); F.m.pose(t, 'oferecer'); const k = a / d;           // 5C o encanto treme
    F.enc.upd(t, 1 + .12 * Math.sin(t * 38) * clamp((k - .2) * 1.6)); F.pf(t, 0, 1.6, 0, clamp((k - .3) * 2)); cam3(t, [-2.4, 3.3, 7.4], [-1.6, 3.1, 6.4], [0, 2.2, -.2], [0, 2.3, -.2], k); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); F.h.root.visible = true; const k = eOut(a / 2.2); F.h.root.position.set(lerp(3.3, 1.45, k), 0, lerp(3.6, 2.05, k)); F.h.root.rotation.y = -2.4; F.h.pose(t, k < .93 ? 'andar' : 'oferecer');   // 6A ele aproxima-se
    F.m.pose(t, 'cantar', .3); F.enc.upd(t, 1); cam3(t, [-1.6, 3.8, 11.6], [-2.4, 3.4, 10.4], [.6, 1.9, .6], [.4, 2, .4], a / d); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); F.h.root.visible = F.cad.visible = true; F.h.root.position.set(.55, .05, 2.6); F.h.root.rotation.y = -.12; F.h.pose(t, 'segredo', eOut(a / .3));   // 6B segredo
    F.m.pose(t, 'parado'); F.enc.upd(t, 1); F.cad.position.set(.55, 4.05, 2.6); F.cad.scale.setScalar(.62 * eOut((a - .15) / .2) + .001); F.cad.rotation.y = Math.sin(t * 4) * .3;
    cam3(t, [.9, 3.1, 9.4], [.7, 3.1, 8.6], [.4, 2.7, 1.2], [.4, 2.75, 1.2], a / d); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); F.h.root.visible = F.cora.visible = true; const k = eOut(a / .45); F.m.root.position.set(-.45, .3, .9); F.m.root.rotation.y = 1.35; F.m.root.rotation.z = -.1 * k;   // 6C beijo
    F.h.root.position.set(lerp(1.1, .38, k), .2, .9); F.h.root.rotation.y = -1.35; F.h.root.rotation.z = .1 * k; F.m.pose(t, 'oferecer'); F.h.pose(t, 'oferecer'); F.enc.upd(t, 0);
    F.cora.position.set(-.04, 3.85 + a * .25, .9); F.cora.scale.setScalar(.6 * eOut((a - .3) / .2) + .001);
    cam3(t, [.3, 3.3, 8.6], [0, 3.2, 7.6], [0, 2.75, .9], [0, 2.8, .9], a / d); render3d(F); },
  (t, a, d) => { MZ.upd(t, a); cam3(t, [-.5, 3.9, 7.6], [.2, 3.6, 6.8], [.1, 2.05, 0], [.1, 2.1, 0], a / d); render3d(MZ); },                   // 6D pão sem sal
  (t, a, d) => { F.reset(); F.base(t); const k = eOut(a / .5); F.skyU.a.value.setHex(0x12040c); F.skyU.b.value.setHex(0x5a1030); F.skyU.c.value.setHex(0xd83a2a); F.s.fog.color.setHex(0x5a1030); F.P.sun.color.setHex(0xff9a80); F.P.amb.color.setHex(0xc07090); F.lr.color.setHex(0xff3040); F.lr.intensity = 7;   // 6E se falhasse
    F.m.pose(t, 'parado'); F.enc.upd(t, 1); F.enc2.grp.visible = true; F.enc2.upd(t * 1.8, lerp(2.2, 1, k)); if ((a > .12 && a < .2) || (a > .75 && a < .8)) { F.P.amb.color.setHex(0xffffff); F.skyU.b.value.setHex(0xd0b0ff); }
    cam3(t, [-.4, 3.1, 11], [.2, 3, 9], [0, 2.2, -.2], [0, 2.3, -.2], eOut(a / d), 44, .04 * Math.sin(a * 9) * (1 - a / d)); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); F.h.root.visible = true; F.h.root.position.set(1.5, 0, 1.9); F.h.root.rotation.y = -2.35; F.h.pose(t, 'oferecer');   // 7A o encanto quebra
    const parte = clamp((a - 1.15) / .7); F.enc.upd(t, 1 + .14 * Math.sin(t * 40) * clamp(a / 1.15), parte); F.m.pose(t, 'cantar', .5 + .5 * parte); F.pf(t, 0, 1.2, 0, parte * (1 - parte) * 4);
    cam3(t, [-1.8, 3.6, 11], [-1.2, 3.1, 9], [.35, 2, .4], [.2, 2.2, .1], eOut(a / d)); render3d(F); },
  (t, a, d) => { F.reset(); F.base(t); const k = eIO((a - .1) / 1.0); F.m.tint(1 - k); F.lr.color.setHex(0x46e6d0).lerp(new THREE.Color(0xffc890), k); F.lr.intensity = 1.8 + 1.4 * k; F.m.pose(t, 'cantar', 1 - k * .7); F.enc.upd(t, 0); F.pf(t, 0, .5, 0, Math.sin(clamp(a / 1.3) * Math.PI));   // 7B vira humana
    cam3(t, [-1.5, 3, 7.4], [-.4, 3, 6.6], [0, 2.5, -.2], [0, 2.6, -.2], a / d); render3d(F); },
  (t, a, d) => { W2.upd(t); cam3(t, [1.4, 2.8, 11.6], [0, 2.9, 10], [0, 2.5, -.5], [0, 2.55, -.3], eOut(a / d)); render3d(W2); },             // 7C casamento
  (t, a, d) => { A.upd(t, 0, true); cam3(t, [-2.6, 3.6, 11.4], [-.8, 3, 10], [0, 1.6, .4], [0, 1.6, .4], eOut(a / d)); render3d(A); },          // 8A caça ao tesouro
  (t, a, d) => { A.upd(t, (a - .5) / 1.5, true); look(V3(1.2, 2.8, 10.6).add(shake(t, a > .5 && a < 2 ? .07 : .01)), V3(0, 1.6, .2), 44); render3d(A); },   // 8B monumento destruído
  (t, a, d) => { F.reset(); F.base(t); F.m.pose(t, 'oferecer'); F.enc.upd(t, 1); F.q.visible = true; F.q.position.set(1.35, 3.25 + Math.sin(t * 3) * .1, .6); F.q.scale.setScalar(.75 * eOut(a / .3) + .001); F.q.rotation.y = Math.sin(t * 2) * .35;   // 8C e a tua moura?
    cam3(t, [-.8, 3.2, 10.6], [.6, 3, 9.8], [0, 2.7, -.2], [0, 2.7, -.2], a / d); render3d(F); },
  (t, a, d) => frameZero(t, a, 1 - eIO(a / d))                                                                                                  // 8D volta ao frame 0 (loop)
];
if (PLANOS.length !== CORTES.length) console.error('planos ' + PLANOS.length + ' != cortes ' + CORTES.length);
function shot(t) { let i = 0; while (i + 1 < CORTES.length && t >= CORTES[i + 1] - 1e-4) i++; const fim = i + 1 < CORTES.length ? CORTES[i + 1] : DUR; PLANOS[i](t, t - CORTES[i], fim - CORTES[i]); }
function overlay() { const v = g.createRadialGradient(540, 930, 600, 540, 960, 1280); v.addColorStop(0, 'rgba(8,4,24,0)'); v.addColorStop(1, 'rgba(8,4,24,.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H); }
window.drawFrame = f => { const t = f / FPS; shot(t); g.drawImage(gl.domElement, 0, 0, W, H); overlay(); };
document.fonts.load('100px Anton').then(() => logo.decode()).then(() => { window.READY = true; });
