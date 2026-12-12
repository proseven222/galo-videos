// figura(pai, {tipo:'mulher'|'homem', roupa, cabelo, pele, encanto, noEdge}) -> {root, pose(t, nome, k), tint(k), mao(lado)}: boneco com cara (moura, camponês, noivos); .humor = null|'feliz'|'canta'|'triste'|'susto'|'beijo'|'segredo'|'esforco' (null segue a pose); o.cara = false tira a cara
// poses: 'parado', 'pentear', 'cantar', 'oferecer', 'segredo', 'cavar', 'andar', 'abracar'
function figura(parent, o = {}) {
  const tipo = o.tipo || 'mulher', noEdge = o.noEdge || [];
  const root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); root.add(body);
  const own = c => new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD });
  const base = { roupa: o.roupa ?? (tipo === 'mulher' ? 0xc93a6b : 0x2f6fb0), roupa2: o.roupa2 ?? (tipo === 'mulher' ? 0xffc14d : 0x5a3a28), cabelo: o.cabelo ?? 0x3a1a16, pele: o.pele ?? 0xe8ad84 };
  const magic = { roupa: 0x1c8fa6, roupa2: 0xbdf5e6, cabelo: 0x122440, pele: 0x9fd2c4 };
  const M = {}; for (const k in base) M[k] = own(base[k]);
  let encanto = 0; const tint = k => { encanto = k; for (const n in M) { M[n].color.setHex(base[n]).lerp(new THREE.Color(magic[n]), k); M[n].emissive.setHex(0x0a3c4a).multiplyScalar(k * .5); } M.pele.emissive.add(new THREE.Color(0x2c1208).multiplyScalar(1 - k)); };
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
  // ── cara: olhos, sobrancelhas, nariz, boca e bochechas (ficam fora do passe de contornos) ──
  const cara = o.cara === false ? null : (() => {
    const rx = .2755, ry = .3132, rz = .2755;
    const no = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = mesh(geo, mat, parent, x, y, z, false); m.receiveShadow = false; noEdge.push(m); return m; };
    const em = (x, y, d = .002) => { const z = rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2 - (y / ry) ** 2)); const g_ = new THREE.Group(); g_.position.set(x, y, z + d);
      g_.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(x / rx ** 2, y / ry ** 2, z / rz ** 2).normalize()); head.add(g_); return g_; };
    const escuro = flat(0x2a1420), branco = flat(0xeeeaf4), labio = flat(tipo === 'mulher' ? 0xb02a48 : 0x7a2e2e);
    const arco = (r, esp) => new THREE.TorusGeometry(r, esp, 8, 20, Math.PI);
    const olhos = [-1, 1].map(sd => { const g_ = em(sd * .098, .012);
      const aberto = new THREE.Group(); g_.add(aberto);
      no(aberto, SPH(.052, 16, 12), branco).scale.set(1, 1.18, .28);
      const iris = no(aberto, SPH(.034, 14, 10), escuro, -sd * .004, -.004, .012); iris.scale.set(1, 1.12, .4);
      no(aberto, SPH(.012, 8, 6), flat(0xffffff), .012, .016, .028);
      const fechado = no(g_, arco(.042, .01), escuro, 0, -.012, .012);
      return { aberto, fechado, iris }; });
    const sobr = [-1, 1].map(sd => { const g_ = em(sd * .1, .108, .006); const b = no(g_, BOX(.092, tipo === 'mulher' ? .016 : .024, .012), escuro); return { sd, g_, b }; });
    no(em(0, -.045, -.004), SPH(.032, 12, 8), M.pele).scale.set(.85, 1, .9);
    const rubor = flat(0xff6f7d, { transparent: true, opacity: .42, depthWrite: false });
    for (const sd of [-1, 1]) no(em(sd * .162, -.058, .001), new THREE.CircleGeometry(.038, 16), rubor);
    const bc = em(0, -.118, .006);
    const sorriso = no(bc, arco(.062, .013), labio, 0, .028, 0); sorriso.rotation.z = Math.PI;
    const triste = no(bc, arco(.05, .012), labio, 0, -.036, 0);
    const reta = no(bc, BOX(.07, .016, .012), labio);
    const canto = new THREE.Group(); canto.position.y = .022; bc.add(canto); no(canto, new THREE.CircleGeometry(.062, 24, Math.PI, Math.PI), flat(0x4a0f1e), 0, 0, .012); no(canto, new THREE.CircleGeometry(.032, 16, Math.PI, Math.PI), flat(0xe0566a), 0, -.026, .014).scale.y = .8;
    const aberta = new THREE.Group(); bc.add(aberta); no(aberta, SPH(.05, 16, 12), flat(0x4a0f1e)).scale.set(1, 1, .3); no(aberta, SPH(.028, 10, 8), flat(0xe0566a), 0, -.02, .012).scale.set(1.2, .6, .35);
    return (t, exp, fase) => {
      rubor.opacity = .42 - .3 * encanto;
      const pisca = ((t + fase) % 3.4) < .11, fech = exp === 'beijo' || pisca;
      olhos.forEach(e => { e.aberto.visible = !fech; e.fechado.visible = fech; e.fechado.rotation.z = exp === 'beijo' ? Math.PI : 0; e.aberto.scale.setScalar(exp === 'susto' ? 1.18 : 1); e.aberto.scale.z = 1; e.iris.scale.set(exp === 'susto' ? .7 : 1, exp === 'susto' ? .8 : 1.12, .4); });
      sobr.forEach(q => { q.b.position.y = exp === 'susto' ? .034 : 0; q.b.rotation.z = q.sd * (exp === 'triste' ? -.36 : exp === 'esforco' ? .34 : -.06); });
      sorriso.visible = exp === 'feliz'; triste.visible = exp === 'triste'; reta.visible = exp === 'esforco' || exp === 'segredo';
      canto.visible = exp === 'canta'; aberta.visible = exp === 'susto' || exp === 'beijo';
      if (exp === 'canta') canto.scale.set(1, .45 + .75 * Math.abs(Math.sin((t + fase) * 7.5)), 1);
      else if (exp === 'susto') aberta.scale.set(.8, 1.15, 1); else aberta.scale.set(.36, .42, 1);
    };
  })();
  const fase = (figura.n = (figura.n || 0) + 1) * 1.31, api = { root, body, head, humor: null };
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
    if (cara) cara(t, api.humor || { cantar: 'canta', beijo: 'beijo', cavar: 'esforco', segredo: 'segredo' }[nome] || 'feliz', fase);
  }
  tint(o.encanto || 0); pose(0);
  return Object.assign(api, { pose, tint, hand: i => arms[i].hand });
}
