// mule(cena, noEdge) -> {root, run(t), fire, neckTop}: mula sem cabeça a galope (usa chamas)
// ── mula sem cabeça ──
function mule(scene, noEdge) {
  const root = new THREE.Group(); scene.add(root); const body = new THREE.Group(); root.add(body);
  const coat = toon(0x5c3426), dark = toon(0x1c0d0c), belly = toon(0x8a5a40), hoof = toon(0x17100e);
  const barrel = mesh(new THREE.CapsuleGeometry(.56, 1.05, 10, 24), coat, body, 0, 1.75, 0); barrel.rotation.z = Math.PI / 2;
  mesh(SPH(.66), coat, body, -.62, 1.82, 0).scale.set(1, 1, .93); mesh(SPH(.62), coat, body, .58, 1.79, 0).scale.set(1, 1.06, .9);
  const b2 = mesh(SPH(.5), belly, body, 0, 1.45, 0); b2.scale.set(1.5, .55, 1.02);
  const neck = bone(body, .46, .27, coat); const na = V3(.72, 1.95, 0), nb = V3(1.45, 3.02, 0); neck(na, nb);
  const rim = mesh(new THREE.TorusGeometry(.25, .075, 10, 28), dark, body); rim.position.copy(nb); rim.quaternion.setFromUnitVectors(V3(0, 0, 1), nb.clone().sub(na).normalize());
  for (let i = 0; i < 9; i++) { const p = na.clone().lerp(nb, i / 9); const c = mesh(new THREE.ConeGeometry(.13, .5, 8), dark, body, p.x - .36 + i * .012, p.y + .2, 0); c.rotation.z = .95; }
  const fl = fire(body, noEdge, .72); fl.grp.position.copy(nb).add(V3(.02, .1, 0));
  const light = new THREE.PointLight(0xff8a2a, 6, 9, 1.4); light.position.copy(nb).add(V3(.1, .7, 0)); body.add(light);
  const tail = [], tn = 5; for (let i = 0; i < tn; i++) tail.push(bone(body, .17 - i * .02, .15 - i * .02, dark));
  const legs = [[.66, .38, 0, true], [.62, -.38, .55, true], [-.66, .4, 3.0, false], [-.72, -.4, 3.55, false]].map(([x, z, ph, front]) => ({ x, z, ph, front,
    up: bone(body, .24, .13, coat), lo: bone(root, .12, .085, dark), hf: mesh(CYL(.11, .17, .2, 14), hoof, root) }));
  return { root, body, fire: fl, light, neckTop: nb,
    run(t, speed = 13) {
      const ph = t * speed; body.position.y = Math.abs(Math.sin(ph * .5)) * .2; body.rotation.z = Math.sin(ph) * .07;
      body.updateMatrix();
      for (const l of legs) {
        const a = ph + l.ph, hip = V3(l.x, 1.6, l.z), swing = Math.sin(a), lift = Math.max(0, Math.cos(a));
        const foot = V3(l.x + swing * .72 + (l.front ? .12 : -.1), .1 + lift * .72, l.z);
        const hipW = hip.clone().applyMatrix4(body.matrix);
        const mid = hipW.clone().lerp(foot, .5).add(V3(l.front ? .1 + lift * .42 : -.22 - lift * .25, lift * .12, 0));
        l.up(hip, mid.clone().applyMatrix4(body.matrix.clone().invert()));
        l.lo(mid, foot); l.hf.position.copy(foot).add(V3(0, -.02, 0)); l.hf.rotation.z = -swing * .35 * lift;
      }
      let p = V3(-1.18, 2.08, 0); for (let i = 0; i < tn; i++) { const q = p.clone().add(V3(-.3, -.05 - i * .07 + Math.sin(ph * .8 - i * .9) * .13, Math.sin(ph * .6 - i) * .1)); tail[i](p, q); p = q; }
      fl.upd(t, 1 + .12 * Math.sin(ph), -1); light.intensity = 6 + Math.sin(t * 29) * 1.2 + Math.sin(t * 17);
    } };
}
