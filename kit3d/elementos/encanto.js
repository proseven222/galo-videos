// encanto(pai, noEdge, {raio, altura, n}) -> {grp, upd(t, força, parte)}: anéis de ouro mágicos que prendem; parte 0..1 = o feitiço estilhaça
function encanto(parent, noEdge, o = {}) {
  const raio = o.raio || 1.05, alt = o.altura || 2.4, n = o.n || 3, cor = o.cor || 0xffd23a;
  const grp = new THREE.Group(); parent.add(grp); const r = R(o.seed || 17), rings = [];
  for (let i = 0; i < n; i++) { const g_ = new THREE.Group(); grp.add(g_);
    const m = mesh(new THREE.TorusGeometry(raio, .035, 8, 70), flat(cor), g_, 0, 0, 0, false); noEdge.push(m);
    const beads = []; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const b = mesh(new THREE.OctahedronGeometry(.085), flat(0xfff1a8), g_, Math.cos(a) * raio, Math.sin(a) * raio, 0, false); noEdge.push(b); beads.push(b); glow(b, cor, .55, .6, noEdge); }
    rings.push({ g_, m, i }); }
  const bits = []; for (let i = 0; i < 90; i++) { const s = glow(grp, i % 3 ? cor : 0xfff1a8, .12 + r() * .2, 0, noEdge); bits.push({ s, d: V3(r() - .5, r() - .35, r() - .5).normalize(), v: .6 + r(), y: r() * alt }); }
  return { grp, upd(t, força = 1, parte = 0) {
    for (const q of rings) { q.g_.visible = parte < .08 && força > 0; q.g_.position.y = .55 + q.i * (alt - .7) / Math.max(1, n - 1) + Math.sin(t * 2 + q.i * 2) * .08;
      q.g_.rotation.set(Math.PI / 2 + Math.sin(t * 1.3 + q.i * 2.1) * .28, Math.cos(t * 1.1 + q.i) * .22, t * (q.i % 2 ? -1.5 : 1.7)); q.g_.scale.setScalar(força * (1 + .03 * Math.sin(t * 7 + q.i))); }
    for (const b of bits) { const a = clamp(parte); b.s.material.opacity = a > 0 ? (1 - a) : 0; const rad = raio + a * 3.5 * b.v; b.s.position.set(b.d.x * rad, b.y + b.d.y * a * 3 - a * a * 1.2, b.d.z * rad); }
  } };
}
