// figura(pai, {tipo:'mulher'|'homem', roupa, cabelo, pele, encanto, noEdge}) -> {root, pose(t, nome, k), tint(k), mao(lado)}: boneco sem rosto (moura, camponês, noivos)
// poses: 'parado', 'pentear', 'cantar', 'oferecer', 'segredo', 'cavar', 'andar', 'abracar'
function figura(parent, o = {}) {
  const tipo = o.tipo || 'mulher', noEdge = o.noEdge || [];
  const root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); root.add(body);
  const own = c => new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD });
  const base = { roupa: o.roupa ?? (tipo === 'mulher' ? 0xc93a6b : 0x2f6fb0), roupa2: o.roupa2 ?? (tipo === 'mulher' ? 0xffc14d : 0x5a3a28), cabelo: o.cabelo ?? 0x3a1a16, pele: o.pele ?? 0xe8ad84 };
  const magic = { roupa: 0x1c8fa6, roupa2: 0xbdf5e6, cabelo: 0x122440, pele: 0x9fd2c4 };
  const M = {}; for (const k in base) M[k] = own(base[k]);
  const tint = k => { for (const n in M) { M[n].color.setHex(base[n]).lerp(new THREE.Color(magic[n]), k); M[n].emissive.setHex(0x0a3c4a).multiplyScalar(k * .5); } };
  let hair = [];
  if (tipo === 'mulher') {
    const prof = [[0, 0], [.68, 0], [.62, .28], [.45, .85], [.3, 1.35], [.24, 1.6], [0, 1.6]].map(p => new THREE.Vector2(p[0], p[1]));
    mesh(new THREE.LatheGeometry(prof, 28), M.roupa, body);
    mesh(new THREE.TorusGeometry(.635, .04, 8, 40), M.roupa2, body, 0, .14, 0).rotation.x = Math.PI / 2;
    mesh(new THREE.TorusGeometry(.265, .06, 8, 24), M.roupa2, body, 0, 1.55, 0).rotation.x = Math.PI / 2;
    for (const sx of [-.17, .17]) mesh(SPH(.11, 12, 8), M.cabelo, body, sx, .06, .66).scale.set(1, .6, 1.5);
  } else {
    for (const sx of [-.2, .2]) { const l = bone(body, .15, .12, M.roupa2); l(V3(sx, 1.3, 0), V3(sx * 1.15, .1, 0)); mesh(BOX(.26, .16, .42), M.cabelo, body, sx * 1.15, .08, .08); }
    mesh(CYL(.3, .42, .85, 18), M.roupa, body, 0, 1.55, 0);
    mesh(new THREE.TorusGeometry(.375, .055, 8, 30), M.roupa2, body, 0, 1.38, 0).rotation.x = Math.PI / 2;
  }
  const chest = mesh(new THREE.CapsuleGeometry(.27, .3, 8, 18), M.roupa, body, 0, 1.85, 0); chest.scale.set(1.05, 1, .8);
  mesh(CYL(.085, .095, .24, 10), M.pele, body, 0, 2.23, 0);
  for (const sx of [-.29, .29]) mesh(SPH(.135, 14, 10), M.roupa, body, sx, 2.0, 0);
  const head = new THREE.Group(); head.position.set(0, 2.52, 0); body.add(head); head.scale.setScalar(.9); head.position.y = 2.5;
  mesh(SPH(.29, 24, 18), M.pele, head).scale.set(.95, 1.08, .95);
  const cap = mesh(new THREE.SphereGeometry(.325, 24, 14, 0, Math.PI * 2, 0, Math.PI * .52), M.cabelo, head, 0, .045, -.02); cap.rotation.x = -.38;
  if (tipo === 'mulher') {
    mesh(SPH(.3), M.cabelo, head, 0, -.06, -.14).scale.set(1.08, 1.25, .75);
    const strands = [[-.27, -.04, 1.15], [-.2, -.17, 1.35], [-.07, -.23, 1.5], [.07, -.23, 1.5], [.2, -.17, 1.35], [.27, -.04, 1.15]];
    for (const [x, z, len] of strands) hair.push({ x, z, len, a: bone(body, .12, .1, M.cabelo), b: bone(body, .1, .045, M.cabelo) });
    const flor = new THREE.Group(); flor.position.set(-.27, .14, .14); head.add(flor);
    for (let i = 0; i < 5; i++) mesh(SPH(.05, 8, 6), toon(0xfff1a8), flor, Math.cos(i * 1.257) * .06, Math.sin(i * 1.257) * .06, 0);
  } else { mesh(CYL(.25, .31, .2, 18), M.roupa2, head, 0, .27, -.02); mesh(CYL(.44, .44, .04, 24), M.roupa2, head, 0, .2, -.02); }
  const arms = [-1, 1].map(sd => ({ sd, sh: V3(sd * .31, 2.02, 0), up: bone(body, .115, .085, M.roupa), lo: bone(body, .085, .065, tipo === 'homem' ? M.roupa : M.pele), hand: (() => { const h = new THREE.Group(); body.add(h); mesh(SPH(.085, 12, 8), M.pele, h, 0, .05, 0).scale.set(.85, 1.3, .6); mesh(SPH(.035, 8, 6), M.pele, h, -sd * .075, .03, .02).scale.set(1, 1.5, 1); mesh(CYL(.078, .078, .07, 10), M.roupa2, h, 0, -.06, 0); return h; })(), pos: V3() }));
  function pose(t, nome = 'parado', k = 1) {
    const sw = Math.sin(t * 2.1);
    const P = {
      parado: [[-.55, 1.32 + sw * .03, .1], [.55, 1.32 - sw * .03, .1]],
      pentear: [[-.26, 1.72, .46], [.5, 2.7 - ((t * .8) % 1) * .75, .2]],
      cantar: [[-.95, 1.95 + sw * .14, .4], [.95, 1.95 - sw * .14, .4]],
      oferecer: [[-.24, 1.68, .72], [.24, 1.68, .72]],
      beijo: [[-.2, 1.75, .34], [.2, 1.75, .34]],
      segredo: [[-.5, 1.35, .12], [.08, 2.33, .4]],
      cavar: [[-.12, 1.5 + Math.sin(t * 7) * .28, .62], [.22, 1.85 + Math.sin(t * 7) * .28, .45]],
      andar: [[-.5, 1.45, .1 + Math.sin(t * 8) * .38], [.5, 1.45, .1 - Math.sin(t * 8) * .38]],
      abracar: [[-.2, 1.75, .62], [.55, 2.15, .55]]
    }[nome];
    const base0 = [[-.55, 1.32, .1], [.55, 1.32, .1]];
    arms.forEach((a, i) => { const h = V3(...base0[i]).lerp(V3(...P[i]), k); const el = a.sh.clone().lerp(h, .5).add(V3(a.sd * .2, nome === 'segredo' && i === 1 ? -.55 : -.16, -.04));
      a.up(a.sh, el); a.lo(el, h); a.hand.position.copy(h); a.hand.quaternion.setFromUnitVectors(V3(0, 1, 0), h.clone().sub(el).normalize()); a.pos.copy(h); });
    hair.forEach((hh, i) => { const w = Math.sin(t * 1.7 + i * .9) * .07; const p0 = V3(hh.x * .85, 2.48, hh.z - .06), p1 = V3(hh.x * 1.3 + w * .5, 2.48 - hh.len * .52, hh.z - .2), p2 = V3(hh.x * 1.45 + w, 2.48 - hh.len, hh.z - .14 + w); hh.a(p0, p1); hh.b(p1, p2); });
    head.rotation.z = nome === 'pentear' ? -.16 : nome === 'cantar' ? Math.sin(t * 2.6) * .12 : 0;
    head.rotation.x = nome === 'cantar' ? -.18 : 0;
    body.rotation.x = nome === 'cavar' ? .22 + Math.sin(t * 7) * .1 : 0;
    body.position.y = nome === 'andar' ? Math.abs(Math.sin(t * 8)) * .08 : 0;
  }
  tint(o.encanto || 0); pose(0);
  return { root, body, head, pose, tint, hand: i => arms[i].hand };
}
