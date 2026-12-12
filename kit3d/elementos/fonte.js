// fonte(pai, noEdge) -> {grp, upd(t)}: chafariz de granito com arco, bica, tanque e água (usa agua)
function fonte(parent, noEdge) {
  const grp = new THREE.Group(); parent.add(grp); const r = R(13);
  const pedra = [0x9a93b8, 0x847ea6, 0xaba3c4];
  // tanque: pedras em roda
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; const m = mesh(BOX(.5, .62 + r() * .06, .34), toon(pedra[i % 3]), grp, Math.cos(a) * 1.95, .3, Math.sin(a) * 1.95); m.rotation.y = -a + Math.PI / 2; }
  mesh(new THREE.TorusGeometry(1.95, .11, 8, 52), toon(0xb9b1d1), grp, 0, .64, 0).rotation.x = Math.PI / 2;
  const w = agua(grp, noEdge, 1.85, .45);
  // parede com arco atrás
  const sh = new THREE.Shape(); sh.moveTo(-1.55, 0); sh.lineTo(1.55, 0); sh.lineTo(1.55, 2.9); sh.absarc(0, 2.9, 1.55, 0, Math.PI, false); sh.lineTo(-1.55, 0);
  mesh(new THREE.ExtrudeGeometry(sh, { depth: .4, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 1 }), toon(0x6f688f), grp, 0, 0, -2.45);
  for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; const m = mesh(BOX(.44, .3, .56), toon(pedra[i % 3]), grp, Math.cos(a) * 1.55, 2.9 + Math.sin(a) * 1.55, -2.22); m.rotation.z = a - Math.PI / 2; }
  for (const x of [-1.55, 1.55]) for (let j = 0; j < 8; j++) mesh(BOX(.42, .34, .56), toon(pedra[(j + 1) % 3]), grp, x, .2 + j * .37, -2.22);
  for (let i = 0; i < 26; i++) mesh(SPH(.05 + r() * .09, 8, 6), toon(r() > .5 ? 0x2f8a6a : 0x54a35c), grp, (r() - .5) * 3.2, r() > .7 ? .66 : r() * 2.2, -2.02 + r() * .06);
  // bica e fio de água
  const bica = mesh(CYL(.11, .11, .4, 12), toon(0xffc14d), grp, 0, 1.75, -1.85); bica.rotation.x = Math.PI / 2;
  const jato = mesh(CYL(.03, .055, 1.3, 10), flat(0xbdf4ff, { transparent: true, opacity: .45 }), grp, 0, 1.1, -1.63, false); noEdge.push(jato);
  const gotas = []; for (let i = 0; i < 22; i++) gotas.push({ s: glow(grp, 0xcdf6ff, .1, .9, noEdge), p: r(), a: r() * 6.3 });
  return { grp, jato, upd(t) { w.upd(t); jato.scale.x = jato.scale.z = 1 + Math.sin(t * 22) * .18;
    for (const g_ of gotas) { const a = (t * 1.4 + g_.p) % 1; g_.s.position.set(Math.cos(g_.a) * a * .5, .48 + Math.sin(a * Math.PI) * .45, -1.6 + Math.sin(g_.a) * a * .4); g_.s.material.opacity = 1 - a; } } };
}
