// gruta(pai, noEdge) -> {grp, upd(t)}: boca de gruta em rochas, fundo escuro e cristais que brilham
function gruta(parent, noEdge) {
  const grp = new THREE.Group(); parent.add(grp); const r = R(29); const roca = [0x5a4a7a, 0x473a66, 0x6b5a8c];
  const rock = (x, y, z, s) => { const m = mesh(new THREE.DodecahedronGeometry(s), toon(roca[(r() * 3) | 0]), grp, x, y, z); m.rotation.set(r() * 3, r() * 3, r() * 3); return m; };
  for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI; rock(Math.cos(a) * (2.55 + r() * .25), .4 + Math.sin(a) * 3.7, -.3 - r() * .3, .7 + r() * .35); }
  for (let i = 0; i < 46; i++) { const a = r() * Math.PI, d = 3.4 + r() * 1.9; rock(Math.cos(a) * d * 1.05, Math.sin(a) * d * 1.05, -1 - r() * .8, .9 + r() * .8); }
  const fundo = mesh(new THREE.CircleGeometry(4, 40), flat(0x140d2c), grp, 0, 1, -2, false); noEdge.push(fundo);
  for (let i = 0; i < 7; i++) rock((r() - .5) * 5, .1, .2 + r() * 1.2, .18 + r() * .2);
  const gl_ = []; for (const [x, z, c] of [[-1.9, .1, 0x46e6d0], [-1.5, -.7, 0x9b7bff], [1.85, 0, 0xff7ac0], [1.45, -.8, 0x46e6d0]]) {
    for (let k = 0; k < 4; k++) { const h = .35 + r() * .6; const m = mesh(new THREE.ConeGeometry(.1 + r() * .07, h, 5), flat(c), grp, x + (k - 1.5) * .17, h / 2, z + r() * .2, false); m.rotation.z = (k - 1.5) * -.22; }
    const g_ = glow(grp, c, 1.9, .45, noEdge); g_.position.set(x, .45, z + .3); gl_.push(g_); }
  for (let i = 0; i < 12; i++) { const x = (r() - .5) * 3.6; const m = mesh(new THREE.ConeGeometry(.08 + r() * .1, .4 + r() * .7, 6), toon(0x473a66), grp, x, 3.95 - x * x * .22, -.5 - r()); m.rotation.x = Math.PI; }
  return { grp, upd(t) { gl_.forEach((g_, i) => g_.material.opacity = .35 + .2 * Math.sin(t * 2.6 + i * 2)); } };
}
