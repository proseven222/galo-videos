// house(pai,x,z,w,h,cor,telhado,noEdge), chapel(pai,x,z,noEdge), palm(pai,x,z,h,semente)
// ── vila ──
function house(parent, x, z, w, h, col, roof, noEdge) {
  const gr = new THREE.Group(); gr.position.set(x, 0, z); parent.add(gr);
  mesh(BOX(w, h, 1.8), toon(col), gr, 0, h / 2, 0);
  const rf = mesh(new THREE.CylinderGeometry(w * .62, w * .62, 2.05, 3), toon(roof), gr, 0, h + w * .26, 0); rf.rotation.set(-Math.PI / 2, 0, 0); rf.scale.z = .78;
  mesh(BOX(.5, 1.0, .06), toon(0x3a2340), gr, -w * .2, .5, .92);
  for (const dx of [w * .22]) { mesh(BOX(.62, .7, .05), toon(0xffffff), gr, dx, h * .62, .91); const win = mesh(BOX(.46, .54, .06), flat(0xffd860), gr, dx, h * .62, .93, false); noEdge.push(win); glow(gr, 0xffc040, 1.5, .35, noEdge).position.set(dx, h * .62, 1.2); }
  return gr;
}
function chapel(parent, x, z, noEdge) {
  const gr = new THREE.Group(); gr.position.set(x, 0, z); parent.add(gr);
  mesh(BOX(2.6, 2.6, 2), toon(0xf4efe4), gr, 0, 1.3, 0);
  const rf = mesh(new THREE.CylinderGeometry(1.7, 1.7, 2.2, 3), toon(0xc4432b), gr, 0, 3.02, 0); rf.rotation.set(-Math.PI / 2, 0, 0); rf.scale.z = .7;
  mesh(BOX(1.0, 4.4, 1.0), toon(0xf4efe4), gr, 1.55, 2.2, .3); mesh(new THREE.ConeGeometry(.85, 1.3, 4), toon(0x2f6fb0), gr, 1.55, 5.05, .3).rotation.y = Math.PI / 4;
  mesh(BOX(.09, .7, .09), toon(0xffd860), gr, 1.55, 6.0, .3); mesh(BOX(.4, .09, .09), toon(0xffd860), gr, 1.55, 6.1, .3);
  mesh(BOX(.8, 1.3, .06), toon(0x2f6fb0), gr, -.2, .65, 1.02);
  const o = mesh(new THREE.CircleGeometry(.36, 24), flat(0xffd860), gr, -.2, 2.1, 1.03, false); noEdge.push(o); glow(gr, 0xffc040, 2, .4, noEdge).position.set(-.2, 2.1, 1.3);
  return gr;
}
function palm(parent, x, z, h, seed) { const r = R(seed), gr = new THREE.Group(); gr.position.set(x, 0, z); parent.add(gr);
  const b = bone(gr, .17, .1, toon(0x6a4326)); const top = V3((r() - .5) * .9, h, 0); b(V3(0, 0, 0), top);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const l = mesh(new THREE.ConeGeometry(.22, 1.6, 4), toon(i % 2 ? 0x1f8a5b : 0x2aa56a), gr, top.x + Math.cos(a) * .65, h - .08, Math.sin(a) * .65); l.scale.z = .25; l.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(Math.cos(a), -.35, Math.sin(a)).normalize()); } }

