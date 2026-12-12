// arcoFlores(cena, r) -> arco de flores para casamentos; petalas(cena, noEdge, r) -> upd(t): chuva de pétalas. r = R(semente), o mesmo para os dois
function arcoFlores(s, r) {
  for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI; const x = Math.cos(a) * 1.75, y = 1.9 + Math.sin(a) * 1.75; for (let k = 0; k < 5; k++) mesh(SPH(.06 + r() * .05, 8, 6), toon([0x3f9a58, 0x5ab06a, 0xff7ac0, 0x3f9a58, 0xffffff][k]), s, x + (r() - .5) * .22, y + (r() - .5) * .22, -.4 + (r() - .5) * .16); }
  for (const x of [-1.75, 1.75]) for (let j = 0; j < 8; j++) for (let k = 0; k < 5; k++) mesh(SPH(.05 + r() * .045, 8, 6), toon(k === 2 && j % 2 ? 0xff7ac0 : k === 4 && j % 3 === 0 ? 0xffffff : 0x4aa562), s, x + (r() - .5) * .18, j * .25 + (r() - .5) * .2, -.4 + (r() - .5) * .14);
}
function petalas(s, noEdge, r) {
  const l = []; for (let i = 0; i < 90; i++) { const m = mesh(new THREE.CircleGeometry(.07, 7), new THREE.MeshBasicMaterial({ color: [0xff7ac0, 0xffffff, 0xfff1a8][i % 3], side: THREE.DoubleSide }), s, 0, 0, 0, false); noEdge.push(m); l.push({ m, x: (r() - .5) * 6, z: (r() - .5) * 3 + .5, p: r(), v: .14 + r() * .12 }); }
  return t => { for (const q of l) { const u = (q.p + t * q.v) % 1; q.m.position.set(q.x + Math.sin(t * 2 + q.p * 9) * .3, 5.5 - u * 5.5, q.z); q.m.rotation.set(t * 3 + q.p * 6, t * 2, q.p * 5); } };
}
