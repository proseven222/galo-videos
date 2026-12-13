// pacos(pai, noEdge) , pelourinho(pai) , candeeiro(pai, noEdge, x, z) , grade(pai, x, z, ry) , calcada(pai, tipo) , loja(pai, noEdge, {cor, toldo, nome}) : Lisboa (Praça do Município e Rossio), desenho estilizado. usa: protesto
function calcada(parent, tipo = 'quadros', w = 70, d = 60) {
  const tex = faixaTexto(1024, 1024, (q) => { q.fillStyle = '#b9b3c4'; q.fillRect(0, 0, 1024, 1024);
    if (tipo === 'ondas') { q.strokeStyle = '#4a445c'; q.lineWidth = 58; for (let y = -64; y < 1100; y += 128) { q.beginPath(); for (let x = 0; x <= 1024; x += 16) q.lineTo(x, y + Math.sin(x / 1024 * Math.PI * 6) * 34); q.stroke(); } }
    else { q.strokeStyle = '#6a6480'; q.lineWidth = 26; for (let i = -1024; i <= 2048; i += 256) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i + 1024, 1024); q.stroke(); q.beginPath(); q.moveTo(i, 1024); q.lineTo(i + 1024, 0); q.stroke(); } }
    const r = R(5); for (let i = 0; i < 9000; i++) { q.fillStyle = r() > .5 ? 'rgba(255,255,255,.10)' : 'rgba(30,20,50,.12)'; q.fillRect(r() * 1024, r() * 1024, 9, 9); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(w / 10, d / 10);
  const m = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshToonMaterial({ map: tex, color: 0x8c87a8, gradientMap: GRAD }), parent, 0, 0, 0, false); m.rotation.x = -Math.PI / 2; return m;
}
function pacos(parent, noEdge) {
  const g_ = new THREE.Group(); parent.add(g_); const pedra = toon(0xd9cdb8), sombra = toon(0xaf9f8e), luz = flat(0xffd27a), vidro = toon(0x2a2a48);
  mesh(BOX(17, 7.6, 1.2), pedra, g_, 0, 3.8, -.8);
  for (let i = 0; i < 3; i++) mesh(BOX(9.4 + (2 - i) * .7, .24, 1.6 + (2 - i) * .5), sombra, g_, 0, .12 + i * .24, .2);
  for (const x of [-3.9, -2.35, -.8, .8, 2.35, 3.9]) { mesh(CYL(.26, .3, 4.3, 16), pedra, g_, x, 2.9, .25); mesh(BOX(.72, .22, .72), sombra, g_, x, 5.14, .25); mesh(BOX(.72, .22, .72), sombra, g_, x, .84, .25); }
  mesh(BOX(9.2, .6, 1.3), sombra, g_, 0, 5.55, .2);
  const tri = new THREE.Shape(); tri.moveTo(-4.7, 0); tri.lineTo(4.7, 0); tri.lineTo(0, 2.1); tri.closePath();
  mesh(new THREE.ExtrudeGeometry(tri, { depth: .9, bevelEnabled: false }), pedra, g_, 0, 5.85, -.1);
  const t2 = new THREE.Shape(); t2.moveTo(-3.4, 0); t2.lineTo(3.4, 0); t2.lineTo(0, 1.45); t2.closePath(); mesh(new THREE.ShapeGeometry(t2), sombra, g_, 0, 6.12, .82, false);
  for (let i = -3; i <= 3; i++) mesh(SPH(.2 + (i === 0 ? .14 : 0), 10, 8), pedra, g_, i * .62, 6.42 + (i === 0 ? .16 : 0), .86);
  const arco = (x, y, w, h, m) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, Math.PI, false); s.lineTo(-w / 2, 0); const q = mesh(new THREE.ShapeGeometry(s, 20), m, g_, x, y, -.18, false); if (m === luz) noEdge.push(q); return q; };
  for (const x of [-1.55, 0, 1.55]) arco(x, .7, .9, 2.0, x ? vidro : luz);
  for (const x of [-7.2, -5.8, -3.1, -1.55, 0, 1.55, 3.1, 5.8, 7.2]) { const on = Math.abs(x * 7) % 3 < 1.6; mesh(BOX(1.0, 1.55, .1), sombra, g_, x, 4.0, -.21); const j = mesh(new THREE.PlaneGeometry(.78, 1.32), on ? luz : vidro, g_, x, 4.0, -.14, false); if (on) noEdge.push(j); mesh(BOX(.05, 1.32, .03), sombra, g_, x, 4.0, -.12);
    if (Math.abs(x) > 4.6) { mesh(BOX(1.0, 1.4, .1), sombra, g_, x, 1.6, -.21); mesh(new THREE.PlaneGeometry(.78, 1.18), vidro, g_, x, 1.6, -.14, false); } }
  mesh(BOX(17.3, .4, 1.5), sombra, g_, 0, 7.7, -.8);
  for (let x = -8.2; x <= 8.21; x += .55) if (Math.abs(x) > 4.8) mesh(CYL(.08, .1, .55, 8), pedra, g_, x, 8.15, -.3);
  return g_;
}
function pelourinho(parent) {
  const g_ = new THREE.Group(); parent.add(g_); const p = toon(0xcfc4b4), o = toon(0xffc832);
  for (let i = 0; i < 3; i++) mesh(CYL(1.0 - i * .24, 1.06 - i * .24, .26, 8), p, g_, 0, .13 + i * .26, 0);
  mesh(CYL(.17, .22, 4.2, 16), p, g_, 0, 2.85, 0);
  for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80, a = u * Math.PI * 5 + k * 2.09; pts.push(V3(Math.cos(a) * .19, .85 + u * 3.95, Math.sin(a) * .19)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, .055, 8), p, g_); }
  mesh(BOX(.55, .2, .55), p, g_, 0, 5.05, 0);
  for (const [rx, rz] of [[0, 0], [Math.PI / 2, 0], [Math.PI / 2, .4], [1.0, .9]]) { const t = mesh(new THREE.TorusGeometry(.36, .025, 8, 32), o, g_, 0, 5.52, 0); t.rotation.set(rx, rz, 0); }
  mesh(SPH(.09), o, g_, 0, 6.0, 0);
  return g_;
}
function candeeiro(parent, noEdge, x, z, comLuz = false) {
  const g_ = new THREE.Group(); g_.position.set(x, 0, z); parent.add(g_); const f = toon(0x24263a);
  mesh(CYL(.2, .26, .35, 10), f, g_, 0, .17, 0); mesh(CYL(.07, .1, 4.4, 10), f, g_, 0, 2.4, 0); mesh(new THREE.ConeGeometry(.38, .28, 8), f, g_, 0, 5.12, 0);
  const l = mesh(CYL(.27, .19, .46, 8), flat(0xffe0a0), g_, 0, 4.75, 0, false); noEdge.push(l); const h = glow(g_, 0xffb050, 3.4, .55, noEdge); h.position.y = 4.75;
  if (comLuz) { const p = new THREE.PointLight(0xffc070, 7, 11, 1.4); p.position.set(0, 4.6, .3); g_.add(p); }
  return g_;
}
function grade(parent, x, z, ry = 0) {
  const g_ = new THREE.Group(); g_.position.set(x, 0, z); g_.rotation.y = ry; parent.add(g_); const m = toon(0xaab4c8);
  for (const y of [.35, 1.55]) mesh(CYL(.055, .055, 2.6, 8), m, g_, 0, y, 0).rotation.z = Math.PI / 2;
  for (let i = -6; i <= 6; i++) mesh(CYL(.032, .032, 1.2, 8), m, g_, i * .2, .95, 0);
  for (const s of [-1, 1]) { mesh(CYL(.06, .06, 1.6, 8), m, g_, s * 1.3, .8, 0); mesh(BOX(.1, .07, .7), m, g_, s * 1.3, .04, 0); }
  return g_;
}
function loja(parent, noEdge, o = {}) {
  const g_ = new THREE.Group(); parent.add(g_); const parede = toon(o.cor ?? 0xe8b86a), moldura = toon(0x3a2430), dentro = flat(0xffd890);
  mesh(BOX(5.2, 6.4, .5), parede, g_, 0, 3.2, -.25);
  mesh(BOX(2.9, 2.9, .12), moldura, g_, -.8, 1.75, .04); const v = mesh(new THREE.PlaneGeometry(2.6, 2.6), dentro, g_, -.8, 1.75, .12, false); noEdge.push(v);
  for (const y of [1.0, 1.9]) { mesh(BOX(2.6, .07, .1), moldura, g_, -.8, y, .16); for (let i = 0; i < 4; i++) mesh(BOX(.34, .26 + (i % 3) * .12, .14), toon([0xe8485a, 0x3aa0e0, 0x5ac27a, 0xb26ad8][(i + Math.round(y)) % 4]), g_, -1.7 + i * .6, y + .2 + (i % 3) * .06, .18); }
  mesh(BOX(1.25, 2.95, .12), moldura, g_, 1.5, 1.48, .04); const p = mesh(new THREE.PlaneGeometry(.95, 2.0), dentro, g_, 1.5, 1.8, .12, false); noEdge.push(p); mesh(SPH(.07), toon(0xffc832), g_, 1.14, 1.3, .2);
  for (let i = 0; i < 11; i++) { const t = mesh(BOX(.47, .09, 1.15), toon(i % 2 ? 0xfff3e6 : (o.toldo ?? 0xd8384a)), g_, -2.35 + i * .47, 3.55, .5); t.rotation.x = .42; const f = mesh(new THREE.CircleGeometry(.235, 14, Math.PI, Math.PI), new THREE.MeshToonMaterial({ color: i % 2 ? 0xfff3e6 : (o.toldo ?? 0xd8384a), gradientMap: GRAD, side: THREE.DoubleSide }), g_, -2.35 + i * .47, 3.31, 1.02, false); }
  const tex = faixaTexto(1024, 220, (q, w, h) => { q.fillStyle = '#2a1a30'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffe2a0'; q.font = '150px Anton'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(o.nome || 'LOJA', w / 2, h / 2 + 8, w - 60); });
  mesh(new THREE.PlaneGeometry(4.2, .9), new THREE.MeshBasicMaterial({ map: tex, color: 0xd8d4d0 }), g_, 0, 4.55, .02, false);
  for (const x of [-1.5, .2, 1.7]) { mesh(BOX(.85, 1.0, .08), moldura, g_, x, 5.65, .02); mesh(new THREE.PlaneGeometry(.68, .82), toon(0x2a2a48), g_, x, 5.65, .08, false); }
  const luzes = []; for (let i = 0; i < 17; i++) { const u = i / 16; const s = glow(g_, [0xff5a6a, 0xffd23a, 0x5ae0a0, 0x6ab8ff][i % 4], .42, .95, noEdge); s.position.set(-2.55 + u * 5.1, 5.02 - Math.sin(u * Math.PI * 4) ** 2 * .22, .3); luzes.push(s); }
  g_.userData.pisca = t => luzes.forEach((s, i) => s.material.opacity = .55 + .4 * Math.sin(t * 5 + i * 1.7));
  return g_;
}
