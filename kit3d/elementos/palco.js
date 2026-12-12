// palco(opts) -> {s, noEdge, sun, upd(t)}: cenário base (céu, estrelas, chão, morros, luzes, pirilampos) para qualquer cena
function palco(o = {}) {
  const c = Object.assign({ top: 0x10123e, mid: 0x45307a, bot: 0xd2517e, ground: 0x1d5c5c, hill: [0x27306e, 0x323a82], amb: 0x8f86e0, ambI: 1.35, sun: 0x9fc4ff, sunI: 1.5, stars: true, hills: true, motes: 40, seed: 9 }, o);
  const s = new THREE.Scene(), noEdge = []; s.fog = new THREE.Fog(c.mid, 18, 70);
  sky(s, c.top, c.mid, c.bot); if (c.stars) stars(s, noEdge);
  const amb = new THREE.AmbientLight(c.amb, c.ambI); s.add(amb);
  const sun = new THREE.DirectionalLight(c.sun, c.sunI); sun.position.set(-6, 10, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: .5, far: 60 }); sun.shadow.bias = -.001; sun.shadow.normalBias = .04; s.add(sun);
  mesh(new THREE.PlaneGeometry(400, 400), toon(c.ground), s, 0, -.02, 0, false).rotation.x = -Math.PI / 2;
  const r = R(c.seed);
  if (c.hills) for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, d = 46 + r() * 10; const m = mesh(SPH(9 + r() * 8, 18, 12), toon(c.hill[i % 2]), s, Math.cos(a) * d, -3, Math.sin(a) * d, false); m.scale.y = .5 + r() * .45; }
  // tufos e pedras
  for (let i = 0; i < 150; i++) { const a = r() * 6.3, d = 3.2 + r() * 14; const x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (i % 3) mesh(new THREE.ConeGeometry(.07 + r() * .06, .25 + r() * .25, 5), toon(r() > .5 ? 0x2f8a6a : 0x237055), s, x, .12, z, false);
    else { const m = mesh(new THREE.DodecahedronGeometry(.08 + r() * .2), toon(0x6c6f96), s, x, .06, z); m.rotation.set(r() * 3, r() * 3, 0); } }
  const motes = []; for (let i = 0; i < c.motes; i++) { const sp = glow(s, i % 3 ? 0xffe27a : 0x9ff5e0, .07 + r() * .1, .9, noEdge); motes.push({ sp, x: (r() - .5) * 11, y: .3 + r() * 4.5, z: (r() - .5) * 7, p: r() * 9 }); }
  return { s, noEdge, sun, amb, upd(t) { for (const m of motes) { m.sp.position.set(m.x + Math.sin(t * .7 + m.p) * .35, m.y + Math.sin(t * 1.1 + m.p * 2) * .25, m.z); m.sp.material.opacity = .45 + .45 * Math.sin(t * 3 + m.p); } } };
}
