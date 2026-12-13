// casasPorto(pai, noEdge, z) , ponteArco(pai) , capaceteObj(pai) , lupaObj(pai, noEdge) : Porto à noite e adereços de contagem e de relatório
function casasPorto(parent, noEdge, z = -9) {
  const g_ = new THREE.Group(); g_.position.z = z; parent.add(g_); const r = R(41); let x = -15;
  const cores = [0xe8a23a, 0xd85a4a, 0x3a8ac8, 0xe9d3a0, 0x6ab89a, 0xc86a9a, 0xf0c25a];
  let i = 0; while (x < 15) { const w = 1.3 + r() * .9, h = 3.2 + r() * 3.4; mesh(BOX(w - .06, h, 1.6), toon(cores[i % 7]), g_, x + w / 2, h / 2, -r() * .8);
    const tri = new THREE.Shape(); tri.moveTo(-w / 2 - .05, 0); tri.lineTo(w / 2 + .05, 0); tri.lineTo(0, .7); mesh(new THREE.ExtrudeGeometry(tri, { depth: 1.7, bevelEnabled: false }), toon(0xa8402e), g_, x + w / 2, h, -1.6);
    for (let y = .8; y < h - .5; y += 1.05) for (const dx of [-.25, .25]) { const on = r() > .45; const j = mesh(new THREE.PlaneGeometry(.3, .55), flat(on ? 0xffd27a : 0x23234a), g_, x + w / 2 + dx * w * .8, y, .82, false); if (on) noEdge.push(j); }
    x += w; i++; }
  return g_;
}
function ponteArco(parent) {
  const g_ = new THREE.Group(); parent.add(g_); const f = toon(0x6a7a9a);
  const arco = new THREE.QuadraticBezierCurve3(V3(-12, 0, 0), V3(0, 13, 0), V3(12, 0, 0));
  for (const dy of [0, .7]) mesh(new THREE.TubeGeometry(arco, 80, .14, 8), f, g_, 0, dy, 0);
  for (let i = 1; i < 24; i++) { const p = arco.getPoint(i / 24); const a = mesh(CYL(.05, .05, .8, 6), f, g_, p.x, p.y + .35, 0); a.rotation.z = (i % 2 ? .6 : -.6); }
  mesh(BOX(30, .35, 1.1), f, g_, 0, 7.6, 0);
  for (let i = -5; i <= 5; i += 1) { const x = i * 2.1, t = (x + 12) / 24, y = t >= 0 && t <= 1 ? arco.getPoint(t).y + .7 : 0; if (7.6 - y > .3) mesh(CYL(.08, .08, 7.6 - y, 8), f, g_, x, (7.6 + y) / 2, 0); }
  return g_;
}
function capaceteObj(parent, cor = 0x1b2a55) {
  const g_ = new THREE.Group(); parent.add(g_); const c = toon(cor);
  mesh(new THREE.SphereGeometry(.5, 28, 16, 0, Math.PI * 2, 0, Math.PI * .5), c, g_); mesh(new THREE.TorusGeometry(.5, .06, 8, 36), toon(0x10131f), g_).rotation.x = Math.PI / 2;
  mesh(new THREE.SphereGeometry(.53, 24, 8, Math.PI * .2, Math.PI * .6, Math.PI * .24, Math.PI * .2), new THREE.MeshPhongMaterial({ color: 0x9fd4ff, transparent: true, opacity: .55, shininess: 140, side: THREE.DoubleSide }), g_, 0, .02, .03, false);
  mesh(BOX(.12, .06, .6), toon(0x2e4480), g_, 0, .49, 0);
  return g_;
}
function lupaObj(parent, noEdge) {
  const g_ = new THREE.Group(); parent.add(g_); mesh(new THREE.TorusGeometry(.85, .11, 14, 56), new THREE.MeshPhongMaterial({ color: 0xd8ac48, shininess: 90, specular: 0xfff1c0 }), g_);
  const v = mesh(new THREE.CircleGeometry(.8, 48), flat(0xdff8ff, { transparent: true, opacity: .14, depthWrite: false }), g_, 0, 0, 0, false); noEdge.push(v);
  const b = mesh(new THREE.RingGeometry(.58, .68, 32, 1, 1.9, .9), flat(0xffffff, { transparent: true, opacity: .75, depthWrite: false }), g_, 0, 0, .02, false); noEdge.push(b);
  const cabo = new THREE.Group(); cabo.rotation.z = .72; g_.add(cabo); mesh(CYL(.12, .14, 1.15, 16), toon(0x6a3c22), cabo, 0, -1.5, 0); mesh(CYL(.14, .14, .2, 16), toon(0xd8ac48), cabo, 0, -.98, 0);
  return g_;
}
