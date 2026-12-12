// anta(pai) -> {grp, cair(k)}: anta (dólmen) de granito; cair(0..1) derruba a tampa e os esteios
function anta(parent) {
  const grp = new THREE.Group(); parent.add(grp); const r = R(53), st = [];
  const pedra = (w, h, d, c) => { const geo = new THREE.BoxGeometry(w, h, d, 2, 3, 2), p = geo.attributes.position, seen = {};
    for (let i = 0; i < p.count; i++) { const k = p.getX(i).toFixed(2) + p.getY(i).toFixed(2) + p.getZ(i).toFixed(2); const o = seen[k] || (seen[k] = [(r() - .5) * .2, (r() - .5) * .14, (r() - .5) * .2]); p.setXYZ(i, p.getX(i) + o[0], p.getY(i) + o[1], p.getZ(i) + o[2]); }
    geo.computeVertexNormals(); const g2 = geo.toNonIndexed(); g2.computeVertexNormals(); return new THREE.Mesh(g2, toon(c)); };
  for (const [x, z, ry, tilt] of [[-1.45, .1, .25, -.1], [-.9, -1.05, 1.1, -.05], [.45, -1.3, 1.62, .03], [1.45, -.3, -.4, .12], [1.2, .9, -.9, .07]]) {
    const piv = new THREE.Group(); piv.position.set(x, 0, z); grp.add(piv); const m = pedra(.85, 2.1, .42, 0x8f8aa6); m.position.y = 1; m.rotation.y = ry; m.castShadow = m.receiveShadow = true; piv.add(m); piv.rotation.z = tilt * .6; st.push({ piv, tilt, x }); }
  const cap = pedra(3.8, .55, 2.9, 0xa7a0bd); cap.position.set(0, 2.32, -.15); cap.castShadow = cap.receiveShadow = true; grp.add(cap);
  const cacos = []; for (let i = 0; i < 16; i++) { const m = mesh(new THREE.DodecahedronGeometry(.12 + r() * .2), toon(0x8f8aa6), grp, 0, -1, 0); cacos.push({ m, dx: (r() - .5) * 4.5, dz: r() * 2, h: .6 + r() * 1.6 }); }
  return { grp, cair(k) {
    const e = clamp(k) * clamp(k);
    cap.position.set(-.45 * e, 2.32 - 1.75 * e, -.15 + .5 * e); cap.rotation.z = .42 * e; cap.rotation.x = .12 * e;
    st.forEach((s, i) => { s.piv.rotation.z = s.tilt * .6 + (s.x < 0 ? 1 : -1) * (i === 1 || i === 2 ? .25 : .75) * e; });
    for (const c of cacos) { const a = clamp(k * 1.8 - .7); c.m.visible = a > 0; c.m.position.set(c.dx * (.3 + .7 * a), Math.max(.12, .15 + Math.sin(a * Math.PI) * c.h * .45), c.dz * (.3 + .7 * a)); c.m.rotation.set(a * 5 + c.dx, a * 3, 0); } } };
}
