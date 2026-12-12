// ponte(pai) -> grupo: ponte de pedra romana com três arcos
function ponte(parent) {
  const grp = new THREE.Group(); parent.add(grp);
  const sh = new THREE.Shape(); sh.moveTo(-5.4, 0); const arco = (cx, rad) => { sh.lineTo(cx - rad, 0); sh.absarc(cx, 0, rad, Math.PI, 0, true); };
  arco(-3.1, 1.05); arco(0, 1.55); arco(3.1, 1.05); sh.lineTo(5.4, 0); sh.lineTo(5.4, 1.35); sh.quadraticCurveTo(0, 3.25, -5.4, 1.35); sh.lineTo(-5.4, 0);
  mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false, curveSegments: 20 }), toon(0x9c8fae), grp, 0, 0, -.6);
  const bez = x => { const u = (x + 5.4) / 10.8; return (1 - u) * (1 - u) * 1.35 + 2 * u * (1 - u) * 3.25 + u * u * 1.35; };
  for (let x = -5.2; x <= 5.21; x += .52) for (const z of [-.6, .6]) mesh(BOX(.4, .38, .22), toon(0xbdb0c9), grp, x, bez(x) + .17, z);
  for (const [cx, rad] of [[-3.1, 1.05], [0, 1.55], [3.1, 1.05]]) for (let i = 0; i <= 9; i++) { const a = i / 9 * Math.PI; const m = mesh(BOX(.3, .22, .1), toon(i % 2 ? 0xc9bdd3 : 0xaea1bd), grp, cx + Math.cos(a) * (rad + .12), Math.sin(a) * (rad + .12), .64); m.rotation.z = a - Math.PI / 2; }
  return grp;
}
