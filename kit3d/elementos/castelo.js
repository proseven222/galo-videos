// castelo(pai, noEdge) -> grupo: castelo de granito com torres, ameias, bandeiras e janelas acesas, sobre um monte
function castelo(parent, noEdge) {
  const grp = new THREE.Group(); parent.add(grp); const c1 = 0xb9a58e, c2 = 0x9d8a78;
  mesh(SPH(4.6, 28, 16), toon(0x2a6a55), grp, 0, -2.6, 0).scale.set(1.25, .85, 1);
  const B = 1.2;
  mesh(BOX(4, 1.7, .5), toon(c1), grp, 0, B + .65, .9); mesh(BOX(.5, 1.7, 2), toon(c2), grp, -2, B + .65, 0); mesh(BOX(.5, 1.7, 2), toon(c2), grp, 2, B + .65, 0);
  for (let x = -1.8; x <= 1.81; x += .45) mesh(BOX(.24, .28, .5), toon(c1), grp, x, B + 1.64, .9);
  const torre = (x, z, rad, h) => { mesh(CYL(rad, rad * 1.08, h, 18), toon(c1), grp, x, B - .2 + h / 2, z); mesh(CYL(rad * 1.18, rad * 1.18, .22, 18), toon(c2), grp, x, B - .2 + h, z);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; mesh(BOX(.2, .28, .2), toon(c1), grp, x + Math.cos(a) * rad * 1.04, B + h + .05, z + Math.sin(a) * rad * 1.04); }
    const w = mesh(BOX(.2, .42, .06), flat(0xffd860), grp, x, B + h * .55, z + rad + .03, false); noEdge.push(w); glow(grp, 0xffc040, 1, .4, noEdge).position.set(x, B + h * .55, z + rad + .2); };
  torre(-2, 1, .55, 2.6); torre(2, 1, .55, 2.6);
  mesh(BOX(1.5, 3.3, 1.3), toon(c2), grp, 0, B + 1.45, -.4); for (let x = -.55; x <= .56; x += .37) mesh(BOX(.22, .3, 1.35), toon(c1), grp, x, B + 3.25, -.4);
  mesh(CYL(.035, .035, 1.2, 6), toon(0x4a3a30), grp, 0, B + 3.9, -.4); mesh(BOX(.8, .45, .04), toon(0xc4432b), grp, .42, B + 4.25, -.4);
  mesh(BOX(.75, 1.05, .08), toon(0x3a2340), grp, 0, B + .35, 1.18);
  return grp;
}
