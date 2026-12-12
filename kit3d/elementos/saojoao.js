// bandeirinhas(pai, p0, p1, n) -> upd(t): fiada de bandeirinhas de festa; baloes(pai, noEdge, n) -> upd(t): balões de São João a subir
function bandeirinhas(parent, p0, p1, n = 16) {
  const cores = [0xff4d5a, 0xffc832, 0x38d0ff, 0x5ce07a, 0xff7ac0]; const flags = [];
  const tri = new THREE.Shape(); tri.moveTo(-.17, 0); tri.lineTo(.17, 0); tri.lineTo(0, -.4); const geo = new THREE.ShapeGeometry(tri);
  const pt = u => p0.clone().lerp(p1, u).add(V3(0, -Math.sin(u * Math.PI) * .6, 0));
  for (let i = 0; i < n; i++) { const a = bone(parent, .015, .015, toon(0x3a2340)); a(pt(i / n), pt((i + 1) / n)); const f = mesh(geo, new THREE.MeshToonMaterial({ color: cores[i % 5], gradientMap: GRAD, side: THREE.DoubleSide }), parent, 0, 0, 0, false); f.position.copy(pt((i + .5) / n)); flags.push(f); }
  return t => flags.forEach((f, i) => f.rotation.set(Math.sin(t * 3 + i) * .25, 0, Math.sin(t * 2.3 + i * .7) * .12));
}
function baloes(parent, noEdge, n = 9) {
  const r = R(83), bs = [];
  for (let i = 0; i < n; i++) { const g_ = new THREE.Group(); parent.add(g_); const c = [0xff8a2a, 0xff4d5a, 0xffc832][i % 3];
    const corpo = mesh(CYL(.3, .2, .55, 8), flat(c), g_, 0, 0, 0, false); const topo = mesh(new THREE.SphereGeometry(.3, 8, 6, 0, 6.3, 0, Math.PI / 2), flat(c), g_, 0, .27, 0, false); noEdge.push(corpo, topo);
    glow(g_, 0xffa030, 1.6, .55, noEdge); bs.push({ g_, x: (r() - .5) * 13, z: -4 - r() * 9, y: r(), v: .5 + r() * .5 }); }
  return t => bs.forEach((b, i) => b.g_.position.set(b.x + Math.sin(t * .8 + i) * .3, 3.2 + ((b.y * 6 + t * b.v) % 6.5), b.z));
}
