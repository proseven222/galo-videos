// fire(pai, noEdge, escala) -> {grp, upd(t, força, vento)}: chamas em camadas e brasas
// ── chamas ──
function fire(parent, noEdge, scale = 1) {
  const grp = new THREE.Group(); parent.add(grp); const r = R(5), tongues = [];
  const layers = [[0xd9280f, .42, 1.55, 9, .2], [0xff6a00, .32, 1.3, 8, .13], [0xffb300, .23, 1.0, 6, .08], [0xfff1a8, .14, .65, 3, .03]];
  for (const [col, rad, hgt, n, spread] of layers) for (let i = 0; i < n; i++) {
    const prof = [[0, 0], [.75, .06], [1, .2], [.82, .42], [.45, .66], [.18, .85], [0, 1]].map(([a, b]) => new THREE.Vector2(a * rad * (.75 + r() * .5), b * hgt * (.7 + r() * .6)));
    const m = mesh(new THREE.LatheGeometry(prof, 10), flat(col, { transparent: true, opacity: .93 }), grp, (r() - .5) * spread * 2.4, -.05, (r() - .5) * spread * 2.4, false);
    noEdge.push(m); tongues.push({ m, p: r() * 9, tx: (r() - .5) * .5, tz: (r() - .5) * .5 });
  }
  const g1 = glow(grp, 0xff7a1a, 3.4, .55, noEdge); g1.position.y = .55; const g2 = glow(grp, 0xffd35a, 1.6, .7, noEdge); g2.position.y = .35;
  const embers = []; for (let i = 0; i < 60; i++) { const s = glow(grp, i % 3 ? 0xffa030 : 0xffe27a, .1 + r() * .12, 1, noEdge); embers.push({ s, k: r(), p: r(), a: r() * 6.3 }); }
  grp.scale.setScalar(scale);
  return { grp, upd(t, power = 1, wind = -1) {
    for (const f of tongues) { const k = (.82 + .24 * Math.sin(t * 13 + f.p) + .14 * Math.sin(t * 27 + f.p * 3)) * power; f.m.scale.set(1.1 - k * .08, k, 1.1 - k * .08); f.m.rotation.set(f.tz * .5 + Math.sin(t * 8 + f.p) * .14, f.p, f.tx * .5 - wind * .42 + Math.sin(t * 10 + f.p * 2) * .16); }
    for (const e of embers) { const age = (t * (.9 + e.k) + e.p) % 1; e.s.position.set(Math.cos(e.a + age * 5) * (.2 + age * .5) + wind * age * age * 2.4, .4 + age * 2.8 * (.5 + e.k), Math.sin(e.a + age * 4) * (.2 + age * .4)); e.s.material.opacity = 1 - age; }
    g1.scale.setScalar(3.2 * power + Math.sin(t * 19) * .25);
  } };
}
