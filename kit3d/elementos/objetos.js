// pente(pai,noEdge), pao(pai), saleiro(pai), coracao(pai,noEdge), pa(pai), lanterna(pai,noEdge), nota(pai,noEdge,cor), interroga(pai,noEdge), proibido(pai,noEdge)
function pente(parent, noEdge) {
  const g_ = new THREE.Group(); parent.add(g_); const ouro = toon(0xffc832);
  mesh(BOX(1.3, .2, .12), ouro, g_, 0, .28, 0); const arco = mesh(new THREE.CylinderGeometry(.65, .65, .12, 32, 1, false, -Math.PI / 2, Math.PI), ouro, g_, 0, .38, 0); arco.rotation.x = -Math.PI / 2; arco.scale.z = .55;
  for (let i = 0; i < 13; i++) { const x = -.6 + i * .1; mesh(CYL(.033, .012, .62, 8), ouro, g_, x, -.12, 0); }
  for (const [x, y, c] of [[0, .55, 0xe8356a], [-.3, .48, 0x38d0ff], [.3, .48, 0x38d0ff]]) mesh(new THREE.OctahedronGeometry(.09), toon(c), g_, x, y, .09);
  glow(g_, 0xffd860, 2.2, .35, noEdge); return g_;
}
function pao(parent) {
  const g_ = new THREE.Group(); parent.add(g_);
  mesh(SPH(.8, 28, 18), toon(0xd58a38), g_, 0, .42, 0).scale.set(1.35, .72, .95);
  mesh(CYL(.95, 1.02, .16, 28), toon(0xb8702c), g_, 0, .08, 0).scale.set(1.08, 1, .76);
  for (const x of [-.45, 0, .45]) { const c = mesh(new THREE.CapsuleGeometry(.06, .55, 4, 10), toon(0xffd995), g_, x, .97 - x * x * .28, 0); c.rotation.x = Math.PI / 2; c.rotation.z = .5; }
  return g_;
}
function saleiro(parent) {
  const g_ = new THREE.Group(); parent.add(g_);
  mesh(CYL(.32, .4, .8, 20), toon(0xeaf4ff), g_, 0, .4, 0); mesh(new THREE.SphereGeometry(.34, 20, 10, 0, 6.3, 0, Math.PI / 2), toon(0x9aa4bd), g_, 0, .8, 0);
  for (let i = 0; i < 5; i++) mesh(SPH(.035, 8, 6), toon(0x35304a), g_, Math.cos(i * 1.26) * .13, 1.09, Math.sin(i * 1.26) * .13);
  return g_;
}
function proibido(parent, noEdge) {
  const g_ = new THREE.Group(); parent.add(g_); const m = flat(0xff3b30);
  noEdge.push(mesh(new THREE.TorusGeometry(.8, .11, 10, 48), m, g_, 0, 0, 0, false)); const b = mesh(BOX(1.55, .2, .14), m, g_, 0, 0, 0, false); b.rotation.z = -Math.PI / 4; noEdge.push(b); return g_;
}
function coracao(parent, noEdge) {
  const g_ = new THREE.Group(); parent.add(g_); const s = new THREE.Shape();
  s.moveTo(0, -.6); s.bezierCurveTo(-.9, 0, -.75, .65, -.35, .65); s.bezierCurveTo(-.1, .65, 0, .45, 0, .3); s.bezierCurveTo(0, .45, .1, .65, .35, .65); s.bezierCurveTo(.75, .65, .9, 0, 0, -.6);
  mesh(new THREE.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 3 }), toon(0xff3f6c), g_, 0, 0, -.1);
  glow(g_, 0xff5a8a, 2.4, .45, noEdge).position.z = .3; return g_;
}
function cadeado(parent) {
  const g_ = new THREE.Group(); parent.add(g_); mesh(BOX(.9, .75, .34), new THREE.MeshToonMaterial({ color: 0xffc832, gradientMap: GRAD, emissive: 0x6a4a00 }), g_, 0, 0, 0);
  mesh(new THREE.TorusGeometry(.3, .09, 10, 24, Math.PI), toon(0xaab2cc), g_, 0, .46, 0); for (const x of [-.3, .3]) mesh(CYL(.09, .09, .12, 10), toon(0xaab2cc), g_, x, .42, 0);
  mesh(CYL(.1, .1, .06, 14), toon(0x35203a), g_, 0, .06, .18).rotation.x = Math.PI / 2; mesh(BOX(.08, .24, .06), toon(0x35203a), g_, 0, -.1, .18); return g_;
}
function pa(parent) {
  const g_ = new THREE.Group(); parent.add(g_); mesh(CYL(.045, .045, 1.5, 8), toon(0x8a5a30), g_, 0, .35, 0);
  mesh(BOX(.42, .5, .07), toon(0xaab2cc), g_, 0, -.62, 0); mesh(CYL(.21, .21, .07, 16), toon(0xaab2cc), g_, 0, -.86, 0).rotation.x = Math.PI / 2;
  mesh(BOX(.3, .07, .07), toon(0x8a5a30), g_, 0, 1.12, 0); return g_;
}
function lanterna(parent, noEdge) {
  const g_ = new THREE.Group(); parent.add(g_); mesh(CYL(.17, .2, .07, 10), toon(0x35304a), g_, 0, -.24, 0); mesh(new THREE.ConeGeometry(.22, .2, 10), toon(0x35304a), g_, 0, .27, 0);
  const v = mesh(CYL(.14, .14, .4, 10), flat(0xffd860), g_, 0, 0, 0, false); noEdge.push(v); glow(g_, 0xffb030, 2.6, .55, noEdge); return g_;
}
function nota(parent, noEdge, cor = 0xfff1a8) {
  const g_ = new THREE.Group(); parent.add(g_); const m = flat(cor);
  const h = mesh(SPH(.16, 12, 8), m, g_, 0, 0, 0, false); h.scale.set(1.2, .85, .7); h.rotation.z = .4; const v = mesh(BOX(.05, .62, .05), m, g_, .17, .31, 0, false); const f = mesh(BOX(.26, .08, .05), m, g_, .28, .56, 0, false); f.rotation.z = -.5;
  noEdge.push(h, v, f); glow(g_, cor, .9, .5, noEdge); return g_;
}
function interroga(parent, noEdge) {
  const g_ = new THREE.Group(); parent.add(g_); const m = flat(0xffd000);
  const c = new THREE.CatmullRomCurve3([V3(-.42, .55, 0), V3(-.3, .95, 0), V3(.12, 1.05, 0), V3(.45, .8, 0), V3(.36, .45, 0), V3(.04, .22, 0), V3(0, -.12, 0)]);
  mesh(new THREE.TubeGeometry(c, 40, .13, 10), m, g_); mesh(SPH(.13), m, g_, -.42, .55, 0); mesh(SPH(.13), m, g_, 0, -.12, 0); mesh(SPH(.17), m, g_, 0, -.55, 0);
  glow(g_, 0xffc040, 2.2, .35, noEdge).position.z = -.2; return g_;
}
