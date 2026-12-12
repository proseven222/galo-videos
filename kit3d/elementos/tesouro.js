// tesouro(pai, noEdge) -> {grp, upd(t, abre)}: arca de madeira com moedas e joias; abre 0..1 levanta a tampa
function tesouro(parent, noEdge) {
  const grp = new THREE.Group(); parent.add(grp); const r = R(61); const mad = 0x8a4a26, ouro = 0xffc832;
  mesh(BOX(1.7, .8, 1.05), toon(mad), grp, 0, .4, 0);
  for (const x of [-.6, 0, .6]) mesh(BOX(.14, .84, 1.09), toon(ouro), grp, x, .4, 0);
  const lid = new THREE.Group(); lid.position.set(0, .8, -.52); grp.add(lid);
  const dome = mesh(new THREE.CylinderGeometry(.53, .53, 1.7, 20, 1, false, 0, Math.PI), toon(0xa0582c), lid, 0, 0, .52); dome.rotation.z = Math.PI / 2; dome.material.side = THREE.DoubleSide;
  for (const x of [-.6, 0, .6]) { const b = mesh(new THREE.TorusGeometry(.54, .05, 8, 20, Math.PI), toon(ouro), lid, x, 0, .52); b.rotation.y = Math.PI / 2; }
  mesh(BOX(.22, .28, .08), toon(ouro), grp, 0, .72, .55);
  const moeda = CYL(.075, .075, .022, 12);
  for (let i = 0; i < 340; i++) { const fora = i > 240; const a = r() * 6.3, d = r();
    const x = fora ? Math.cos(a) * (1 + d * .9) : (r() - .5) * 1.45, z = fora ? Math.abs(Math.sin(a)) * (.7 + d * .6) : (r() - .5) * .82;
    const y = fora ? .03 + r() * .05 : .72 + r() * .2 + (1 - Math.abs(x) / .8) * .18;
    const m = mesh(moeda, toon(i % 4 ? ouro : 0xffe27a), grp, x, y, z); m.rotation.set((r() - .5) * (fora ? .3 : 1.3), 0, (r() - .5) * (fora ? .3 : 1.3)); }
  for (let i = 0; i < 7; i++) mesh(new THREE.OctahedronGeometry(.13), toon([0xe8356a, 0x38d0ff, 0x5ce07a][i % 3]), grp, (r() - .5) * 1.2, 1.02 + r() * .1, (r() - .5) * .6);
  const halo = glow(grp, 0xffc840, 3.6, .5, noEdge); halo.position.set(0, 1.15, .2);
  const tw = []; for (let i = 0; i < 22; i++) tw.push({ s: glow(grp, 0xfff1a8, .25, 0, noEdge), x: (r() - .5) * 1.7, y: .9 + r() * 1.3, z: (r() - .5) * .9, p: r() * 7 });
  return { grp, upd(t, abre = 1) { lid.rotation.x = -2.0 * eOut(abre); halo.material.opacity = .55 * clamp(abre); halo.scale.setScalar(3.4 + Math.sin(t * 5) * .25);
    for (const q of tw) { q.s.position.set(q.x, q.y + ((t * .35 + q.p) % 1) * .5, q.z); q.s.material.opacity = clamp(abre) * Math.max(0, Math.sin(t * 5 + q.p * 3)); } } };
}
