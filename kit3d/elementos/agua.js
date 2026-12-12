// agua(pai, noEdge, raio|[larg, comp], y) -> {grp, upd(t)}: superfície de água com ondas e brilhos (fontes, rios, lagos)
function agua(parent, noEdge, size, y = .02, cor = 0x1e86b8) {
  const grp = new THREE.Group(); grp.position.y = y; parent.add(grp); const round = !Array.isArray(size);
  const geo = round ? new THREE.CircleGeometry(size, 48) : new THREE.PlaneGeometry(size[0], size[1]);
  mesh(geo, toon(cor), grp, 0, 0, 0, false).rotation.x = -Math.PI / 2;
  const r = R(41), rings = [], W2 = round ? size : size[0] / 2, D2 = round ? size : size[1] / 2;
  for (let i = 0; i < 14; i++) { const m = mesh(new THREE.RingGeometry(.9, 1, 36), flat(0xaef2ff, { transparent: true, opacity: .5, depthWrite: false }), grp, 0, .012 + i * .0004, 0, false); m.rotation.x = -Math.PI / 2; noEdge.push(m);
    const a = r() * 6.3, d = Math.sqrt(r()) * .7; rings.push({ m, p: r(), x: round ? Math.cos(a) * d * size : (r() - .5) * 1.7 * W2, z: round ? Math.sin(a) * d * size : (r() - .5) * 1.7 * D2 }); }
  const max = round ? Math.min(.7, size * .25) : .42;
  return { grp, upd(t) { for (const q of rings) { const a = (t * .55 + q.p) % 1; q.m.position.x = q.x; q.m.position.z = q.z; q.m.scale.setScalar(.06 + a * max); q.m.material.opacity = (1 - a) * .65; } } };
}
// lago(P, x, z, raio) -> espelho de água redondo na posição dada (P = palco)
function lago(P, x, z, raio) { const a = agua(P.s, P.noEdge, raio, .05); a.grp.position.x = x; a.grp.position.z = z; return a; }
