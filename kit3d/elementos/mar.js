// mar.js: fundoMar (areia, rochas, algas, raios, bolhas, partículas), superficie (ondas), lancha, navioGrua, mergulhador, rotulo (texto 3D), flutuante (flor na água)
function areiaY(x, z) { return .34 * Math.sin(x * .33 + z * .21) + .2 * Math.sin(x * .9 - z * .55) * .5 + .12 * Math.sin(z * 1.3); }
function fundoMar(s, noEdge, o = {}) {
  const geo = new THREE.PlaneGeometry(130, 130, 120, 120); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, areiaY(p.getX(i), p.getZ(i))); geo.computeVertexNormals();
  mesh(geo, toon(o.areia || 0x8f8466), s, 0, 0, 0, false);
  const r = R(o.seed || 31);
  for (let i = 0; i < 46; i++) { const a = r() * 6.283, d = 5 + r() * 22, x = Math.cos(a) * d, z = Math.sin(a) * d * .9 - 3, q = .2 + r() * r() * 1.5; if (z > 7 && Math.abs(x) < 6) continue; const m = mesh(new THREE.DodecahedronGeometry(q, 0), toon([0x5c6a6e, 0x746a58, 0x4d5a60][i % 3]), s, x, areiaY(x, z) + q * .25, z); m.scale.y = .6; m.rotation.set(r() * 3, r() * 3, r() * 3); }
  const algas = [];
  for (let i = 0; i < 34; i++) { const a = r() * 6.283, d = 6 + r() * 17, x = Math.cos(a) * d * 1.2, z = Math.sin(a) * d * .8 - 6; if (z > -5 && Math.abs(x) < 8.5) continue; const g_ = new THREE.Group(); g_.position.set(x, areiaY(x, z), z); s.add(g_); const h = 1.1 + r() * 2.6, partes = [];
    let pai = g_; for (let k = 0; k < 5; k++) { const seg = new THREE.Group(); seg.position.y = k ? h / 5 : 0; pai.add(seg); const f = mesh(CYL(.04, .1 * (1 - k * .13), h / 5, 6), toon([0x2f8f5a, 0x3f7a35, 0x1f7a70][i % 3]), seg, 0, h / 10, 0); f.scale.z = .35; partes.push(seg); pai = seg; }
    algas.push({ partes, f: r() * 6 }); }
  const raios = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.25 + r() * .4, 1.3 + r() * 1.4, 26, 16, 1, true), flat(0xbdf2ff, { transparent: true, opacity: .055, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.position.set(-13 + i * 5.2 + r() * 2, 10, -7 - r() * 6); m.rotation.z = -.22; s.add(m); noEdge.push(m); raios.push(m); }
  const bolhas = []; const mb = new THREE.MeshBasicMaterial({ color: 0xdffaff, transparent: true, opacity: .55, depthWrite: false, fog: false });
  for (let i = 0; i < (o.bolhas == null ? 34 : o.bolhas); i++) { const m = mesh(SPH(.035 + r() * .08, 10, 8), mb, s, 0, 0, 0, false); noEdge.push(m); bolhas.push({ m, x: (r() - .5) * 3.2, z: (r() - .5) * 1.6, f: r(), v: .12 + r() * .16 }); }
  const po = []; for (let i = 0; i < 110; i++) po.push({ sp: glow(s, 0xcdeeff, .05 + r() * .11, .35 + r() * .4, noEdge), x: (r() - .5) * 26, y: r() * 13, z: (r() - .5) * 18, f: r() * 9 });
  const O = o.fonte || [.4, 1.3, 0];
  return { upd(t) { algas.forEach(a => a.partes.forEach((p_, k) => p_.rotation.z = .09 * Math.sin(t * 1.7 + a.f + k * .7)));
    raios.forEach((m, i) => { m.material.opacity = .045 + .03 * Math.sin(t * 1.3 + i * 1.9); m.rotation.z = -.22 + .04 * Math.sin(t * .7 + i); });
    bolhas.forEach(b => { const k = (t * b.v + b.f) % 1; b.m.position.set(O[0] + b.x + .25 * Math.sin(t * 2.4 + b.f * 9) * k, O[1] + k * 9, O[2] + b.z); b.m.scale.setScalar(.6 + k * .8); });
    po.forEach(q => q.sp.position.set(q.x + .4 * Math.sin(t * .5 + q.f), ((q.y + t * .12) % 13) + .2, q.z + .3 * Math.cos(t * .4 + q.f))); } };
}
function superficie(s, noEdge, o = {}) {
  const geo = new THREE.PlaneGeometry(o.lado || 150, o.lado || 150, 130, 130); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position, base = p.array.slice();
  const m = mesh(geo, o.mat || toon(o.cor || 0x1b7fa8), s, 0, o.y || 0, 0, false); if (o.semContorno) noEdge.push(m);
  const amp = o.amp == null ? 1 : o.amp;
  return { m, alt: (x, z, t) => amp * (.17 * Math.sin(x * .75 + t * 1.6) + .11 * Math.sin(z * 1.15 - t * 2.1) + .07 * Math.sin((x + z) * 1.9 + t * 2.7)),
    upd(t) { for (let i = 0; i < p.count; i++) p.setY(i, this.alt(base[i * 3], base[i * 3 + 2], t)); p.needsUpdate = true; geo.computeVertexNormals(); } };
}
function _planta(pai, pts, alt, mat, y) { const s = new THREE.Shape(); pts.forEach(([a, b], i) => i ? s.lineTo(a, -b) : s.moveTo(a, -b)); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: alt, bevelEnabled: true, bevelSize: .08, bevelThickness: .07, bevelSegments: 2 }), mat, pai); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; }
function _perfil(pai, pts, esp, mat) { const s = new THREE.Shape(); pts.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: esp, bevelEnabled: true, bevelSize: .09, bevelThickness: .08, bevelSegments: 2 }), mat, pai); m.position.z = -esp / 2; return m; }
// lancha de patrulha sem insígnias; proa em +x
function lancha(parent, noEdge) {
  const root = new THREE.Group(); parent.add(root);
  const bico = k => [[-3.3, -.98 * k], [1.6, -.98 * k], [2.9, -.66 * k], [4.1 * (.93 + .07 * k), 0], [2.9, .66 * k], [1.6, .98 * k], [-3.3, .98 * k]];
  _planta(root, bico(1), .85, toon(0x1f6b4a), .2); _planta(root, bico(.86), .6, toon(0x123f2d), -.4);
  _planta(root, bico(1.03), .08, toon(0xf2f2ea), 1.08);
  _perfil(root, [[-1.7, 1.15], [1.35, 1.15], [.75, 2.35], [-1.55, 2.35]], 1.4, toon(0xf4f1e8));
  const vid = new THREE.MeshPhongMaterial({ color: 0x17303f, shininess: 100, specular: 0x9fd8ff });
  for (const z of [-.8, .8]) for (let i = 0; i < 3; i++) mesh(BOX(.55, .42, .06), vid, root, -1.15 + i * .75, 1.92, z);
  const vf = mesh(BOX(.07, .5, 1.25), vid, root, 1.13, 1.9, 0); vf.rotation.z = .47;
  mesh(CYL(.05, .07, 1.5, 8), toon(0xdfe3e8), root, -.6, 3.1, 0);
  const radar = mesh(BOX(1.1, .12, .16), toon(0xf4f1e8), root, -.6, 3.55, 0);
  const luz = glow(root, 0xfff2b0, 1.1, .9, noEdge); luz.position.set(-.6, 4.0, 0); mesh(SPH(.1, 12, 8), flat(0xfff2b0), root, -.6, 3.92, 0, false);
  for (const z of [-.95, .95]) { for (let i = 0; i < 5; i++) mesh(CYL(.025, .025, .5, 6), toon(0xc9ced6), root, -3 + i * 1.12, 1.42, z); mesh(BOX(4.6, .05, .05), toon(0xc9ced6), root, -.75, 1.68, z); }
  const foco = new THREE.Group(); foco.position.set(1.0, 2.55, .35); root.add(foco);
  mesh(CYL(.2, .14, .34, 16), toon(0xc9ced6), foco, 0, 0, 0).rotation.z = Math.PI / 2; const fg = glow(foco, 0xfff4c8, 1.5, .95, noEdge); fg.position.x = .24;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.9, 9, 28, 1, true), flat(0xfff0b8, { transparent: true, opacity: .17, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); cone.geometry.translate(0, -4.5, 0); cone.rotation.z = Math.PI / 2; foco.add(cone); noEdge.push(cone);
  return { root, foco, radar, upd(t) { radar.rotation.y = t * 3.2; luz.material.opacity = .35 + .6 * Math.max(0, Math.sin(t * 6)); } };
}
// navio-grua: convés, cabine e lança; ponta() dá o ponto de onde sai o cabo
function navioGrua(parent, noEdge) {
  const root = new THREE.Group(); parent.add(root);
  _perfil(root, [[-4.6, -.3], [3.8, -.3], [4.6, 1.2], [-4.8, 1.2]], 3.0, toon(0xc0472f));
  mesh(BOX(9.4, .16, 3.3), toon(0x8b8f96), root, -.1, 1.28, 0);
  _perfil(root, [[-4.3, 1.35], [-2.2, 1.35], [-2.3, 3.2], [-4.2, 3.2]], 2.2, toon(0xf4f1e8));
  for (let i = 0; i < 3; i++) mesh(BOX(.45, .45, .06), toon(0x17303f), root, -3.9 + i * .65, 2.6, 1.2);
  mesh(CYL(.55, .7, 1.0, 18), toon(0xf2b21c), root, .2, 1.85, 0);
  const b = bone(root, .22, .13, toon(0xf2b21c)); b(V3(.2, 2.3, 0), V3(5.6, 6.2, 0));
  const tir = bone(root, .035, .035, toon(0x2a2d33)); tir(V3(-.6, 4.3, 0), V3(5.6, 6.2, 0)); mesh(CYL(.08, .1, 2.2, 8), toon(0xf2b21c), root, -.6, 3.3, 0);
  mesh(new THREE.TorusGeometry(.2, .07, 10, 20), toon(0x2a2d33), root, 5.6, 6.2, 0);
  return { root, ponta: V3(5.6, 6.1, 0) };
}
// mergulhador com máscara (cara visível), garrafa, barbatanas e lanterna; de pé em +y
function mergulhador(parent, noEdge) {
  const root = new THREE.Group(); parent.add(root);
  const fato = toon(0x1c2430), risca = toon(0xf26b1d), pele = toon(0xf0bd92);
  const cap = (r, l, mat, x, y, z, pai = root) => mesh(new THREE.CapsuleGeometry(r, l, 8, 18), mat, pai, x, y, z);
  cap(.42, .75, fato, 0, 0, 0); for (const s of [-1, 1]) mesh(BOX(.08, .9, .5), risca, root, s * .41, .05, 0);
  const gar = cap(.24, .85, toon(0xf2c230), 0, .08, -.52); mesh(CYL(.07, .07, .18, 10), toon(0x9aa0a8), root, 0, .82, -.52);
  const cabeca = new THREE.Group(); cabeca.position.set(0, 1.08, .04); root.add(cabeca);
  mesh(SPH(.4, 28, 20), fato, cabeca, 0, 0, -.04); const cara = mesh(SPH(.33, 28, 20), pele, cabeca, 0, -.02, .1); cara.scale.set(1, 1.02, .8);
  for (const s of [-1, 1]) { mesh(SPH(.075, 14, 10), flat(0xffffff), cabeca, s * .12, .05, .36, false); mesh(SPH(.038, 10, 8), flat(0x1b1206), cabeca, s * .12, .05, .425, false); const so = mesh(BOX(.14, .03, .03), toon(0x4a2c18), cabeca, s * .12, .17, .38); so.rotation.z = s * -.18; }
  const masc = mesh(new THREE.TorusGeometry(.25, .045, 10, 32), toon(0xf26b1d), cabeca, 0, .05, .4); masc.scale.set(1.15, .72, 1);
  const v = mesh(new THREE.CircleGeometry(.245, 28), flat(0x9fe8ff, { transparent: true, opacity: .22, depthWrite: false }), cabeca, 0, .05, .445, false); v.scale.set(1.15, .72, 1); noEdge.push(v);
  mesh(CYL(.085, .085, .14, 12), toon(0x2a2d33), cabeca, 0, -.19, .39).rotation.x = Math.PI / 2;
  const braco = []; for (const s of [-1, 1]) { const a = bone(root, .15, .11, fato), b = bone(root, .11, .09, fato), m = mesh(SPH(.11, 14, 10), pele, root); braco.push({ s, a, b, m }); }
  const lant = new THREE.Group(); root.add(lant); mesh(CYL(.1, .08, .34, 14), toon(0x2a2d33), lant, 0, 0, 0); const lg = glow(lant, 0xfff4c8, 1.0, .95, noEdge); lg.position.y = .22;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.25, 5.5, 26, 1, true), flat(0xfff0b8, { transparent: true, opacity: .2, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); cone.geometry.translate(0, -2.75, 0); cone.rotation.x = Math.PI; lant.add(cone); noEdge.push(cone);
  const pernas = []; for (const s of [-1, 1]) { const g_ = new THREE.Group(); g_.position.set(s * .22, -.6, 0); root.add(g_); cap(.19, .7, fato, 0, -.42, 0, g_); cap(.14, .6, fato, 0, -1.15, 0, g_);
    const f = _perfil(g_, [[-.14, -1.55], [.14, -1.55], [.34, -2.5], [-.34, -2.5]], .08, toon(0xf2c230)); f.position.z = -.04; pernas.push({ s, g: g_ }); }
  return { root, upd(t) { pernas.forEach(q => q.g.rotation.x = .28 * Math.sin(t * 7 + (q.s > 0 ? 0 : Math.PI)));
    braco.forEach(({ s, a, b, m }) => { const om = V3(s * .46, .48, 0), co = s > 0 ? V3(.7, .75, .35) : V3(-.66, -.1, .15), mao = s > 0 ? V3(.55, 1.35, .7) : V3(-.55, -.65, .35); a(om, co); b(co, mao); m.position.copy(mao); });
    lant.position.set(.57, 1.5, .76); lant.rotation.set(.35, 0, -.12); } };
}
// rotulo(pai, noEdge, texto, altura, cor) -> sprite com texto (lê-se sempre de frente)
function rotulo(parent, noEdge, texto, alt = 1, cor = '#ffffff') {
  const c = document.createElement('canvas'), q = c.getContext('2d'); q.font = '150px Anton'; c.width = Math.ceil(q.measureText(texto).width) + 60; c.height = 200;
  q.font = '150px Anton'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round'; q.lineWidth = 26; q.strokeStyle = '#140a14'; q.strokeText(texto, c.width / 2, 108); q.fillStyle = cor; q.fillText(texto, c.width / 2, 108);
  const tx = new THREE.CanvasTexture(c), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false, fog: false })); s.renderOrder = 10; s.scale.set(alt * c.width / c.height, alt, 1); parent.add(s); noEdge.push(s); return s;
}
// flor branca pousada na água
function flutuante(parent, s = 1) { const g_ = new THREE.Group(); parent.add(g_); g_.scale.setScalar(s);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, p = mesh(SPH(1, 16, 10), toon(0xfdfaf0), g_, Math.cos(a) * .42, .08, Math.sin(a) * .42); p.scale.set(.42, .07, .19); p.rotation.set(0, -a, .2); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .3, p = mesh(SPH(1, 14, 8), toon(0xfff6dc), g_, Math.cos(a) * .22, .18, Math.sin(a) * .22); p.scale.set(.26, .06, .13); p.rotation.set(0, -a, .55); }
  mesh(SPH(.17, 16, 12), toon(0xf5b820), g_, 0, .2, 0); return g_; }
