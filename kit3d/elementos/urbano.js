// urbano(pai, {pele, cabelo, penteado:'curto'|'comprido'|'rabo', casaco, calcas, gorro, bone, capacete, cachecol, avental, noEdge}) -> {root, pose(t, {maoE, maoD, anda, inclina, vira, olha, humor, fala})}: pessoa de cidade com cara expressiva (humor: 'neutro'|'feliz'|'zangado'|'susto'|'grito'|'triste'); adulto ≈ 3 unidades
function urbano(parent, o = {}) {
  const noEdge = o.noEdge || [];
  const root = new THREE.Group(); parent.add(root); const body = new THREE.Group(); root.add(body);
  const P = toon(o.pele ?? 0xe8ad84), C = toon(o.casaco ?? 0xd9534f), L = toon(o.calcas ?? 0x2b3350), H = toon(o.cabelo ?? 0x3a2218), S = toon(0x1d1a24);
  const pernas = [-1, 1].map(s => ({ s, perna: bone(body, .19, .13, L), pe: mesh(BOX(.3, .17, .52), S, body) }));
  mesh(CYL(.34, .36, .3, 20), L, body, 0, 1.36, 0).scale.z = .75;
  const tronco = new THREE.Group(); tronco.position.y = 1.4; body.add(tronco); const t = new THREE.Group(); t.position.y = -1.4; tronco.add(t);
  const peito = mesh(CYL(.43, .37, .86, 22), C, t, 0, 1.83, 0); peito.scale.z = .7;
  mesh(SPH(.43, 22, 14), C, t, 0, 2.2, 0).scale.set(1, .52, .7);
  mesh(BOX(.035, .9, .02), toon(0x1d1a24), t, 0, 1.83, .29, false);
  mesh(CYL(.11, .13, .22, 12), P, t, 0, 2.44, 0);
  if (o.cachecol) { const c = mesh(new THREE.TorusGeometry(.17, .09, 10, 28), toon(o.cachecol), t, 0, 2.38, .01); c.rotation.x = Math.PI / 2 - .15; mesh(BOX(.17, .5, .07), toon(o.cachecol), t, -.09, 2.1, .3).rotation.z = -.08; }
  if (o.avental) { mesh(BOX(.62, 1.05, .06), toon(o.avental), t, 0, 1.45, .31); mesh(BOX(.34, .3, .05), toon(o.avental), t, 0, 2.08, .3); for (const s of [-1, 1]) mesh(BOX(.05, .34, .05), toon(o.avental), t, s * .15, 2.27, .28).rotation.z = -s * .25; }
  if (o.capacete || o.bone) { mesh(new THREE.TorusGeometry(.385, .055, 8, 30), S, t, 0, 1.45, 0).rotation.x = Math.PI / 2; mesh(BOX(.16, .12, .06), toon(0x8a93ad), t, 0, 1.45, .3); }
  // cabeça
  const head = new THREE.Group(); head.position.set(0, 2.86, 0); t.add(head);
  mesh(SPH(.4, 30, 22), P, head).scale.set(.95, 1.06, .95);
  for (const s of [-1, 1]) mesh(SPH(.085, 12, 8), P, head, s * .385, -.02, -.02).scale.set(.55, 1, .8);
  const est = o.penteado || 'curto';
  const cap = mesh(new THREE.SphereGeometry(.425, 30, 16, 0, Math.PI * 2, 0, Math.PI * .5), H, head, 0, .05, -.02); cap.rotation.x = -.42;
  if (est !== 'curto') mesh(SPH(.4), H, head, 0, -.08, -.17).scale.set(1.12, 1.2, .7);
  if (est === 'comprido') for (const s of [-1, 1]) mesh(new THREE.CapsuleGeometry(.12, .5, 6, 12), H, head, s * .36, -.28, -.1).rotation.z = s * .12;
  if (est === 'rabo') mesh(new THREE.CapsuleGeometry(.11, .5, 6, 12), H, head, 0, -.3, -.46).rotation.x = .5;
  if (o.gorro) { const g_ = new THREE.Group(); g_.position.set(0, .1, -.02); g_.rotation.x = -.2; head.add(g_); const c = toon(o.gorro); mesh(new THREE.SphereGeometry(.45, 30, 16, 0, Math.PI * 2, 0, Math.PI * .46), c, g_); mesh(new THREE.TorusGeometry(.44, .065, 10, 36), c, g_, 0, .07, 0).rotation.x = Math.PI / 2; mesh(SPH(.11), c, g_, 0, .5, 0); }
  if (o.bone) { const c = toon(o.bone); const g_ = new THREE.Group(); g_.position.set(0, .17, -.02); g_.rotation.x = -.16; head.add(g_); mesh(CYL(.45, .41, .2, 30), c, g_, 0, .12, 0); mesh(CYL(.47, .47, .05, 30), c, g_, 0, .23, 0); mesh(CYL(.415, .415, .07, 30), toon(0x0f1426), g_, 0, .02, 0); const v = mesh(CYL(.33, .33, .04, 24, 1), S, g_, 0, -.01, .28); v.scale.z = .75; v.rotation.x = .12; }
  if (o.capacete) { const c = toon(o.capacete); const g_ = new THREE.Group(); g_.position.set(0, .08, -.01); head.add(g_); mesh(new THREE.SphereGeometry(.485, 30, 18, 0, Math.PI * 2, 0, Math.PI * .5), c, g_); mesh(new THREE.TorusGeometry(.485, .045, 8, 40), S, g_).rotation.x = Math.PI / 2; const vis = mesh(new THREE.SphereGeometry(.52, 24, 10, Math.PI * .2, Math.PI * .6, Math.PI * .2, Math.PI * .2), new THREE.MeshPhongMaterial({ color: 0x9fd4ff, transparent: true, opacity: .45, shininess: 140, specular: 0xffffff, side: THREE.DoubleSide, depthWrite: false }), g_, 0, .02, .03, false); noEdge.push(vis); }
  // cara
  const rx = .38, ry = .424, rz = .38;
  const no = (p, geo, mat, x = 0, y = 0, z = 0) => { const m = mesh(geo, mat, p, x, y, z, false); m.receiveShadow = false; noEdge.push(m); return m; };
  const em = (x, y, d = .004) => { const z = rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2 - (y / ry) ** 2)); const g_ = new THREE.Group(); g_.position.set(x, y, z + d); g_.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(x / rx ** 2, y / ry ** 2, z / rz ** 2).normalize()); head.add(g_); return g_; };
  const escuro = flat(0x24121c), branco = flat(0xf4f0f8), dentro = flat(0x4a0f1e), arco = (r, e) => new THREE.TorusGeometry(r, e, 8, 20, Math.PI);
  const olhos = [-1, 1].map(s => { const g_ = em(s * .13, .0); no(g_, SPH(.072, 18, 14), branco).scale.set(1, 1.16, .3); const iris = no(g_, SPH(.043, 14, 10), escuro, -s * .006, -.004, .018); iris.scale.z = .4; no(g_, SPH(.015, 8, 6), flat(0xffffff), .016, .022, .038); const pisca = no(g_, SPH(.076, 14, 10), P, 0, 0, .02); pisca.scale.set(1.04, 1.2, .38); const linha = no(g_, BOX(.12, .016, .01), escuro, 0, -.01, .052); return { g_, iris, pisca, linha }; });
  const sobr = [-1, 1].map(s => { const g_ = em(s * .132, .13, .012); const b = no(g_, BOX(.15, .038, .02), toon(o.cabelo ?? 0x3a2218)); return { s, b }; });
  no(em(0, -.07, -.004), SPH(.045, 12, 8), P).scale.set(.85, 1, .95);
  for (const s of [-1, 1]) no(em(s * .22, -.09, .002), new THREE.CircleGeometry(.055, 18), flat(0xff6f7d, { transparent: true, opacity: .34, depthWrite: false }));
  const bc = em(0, -.175, .01);
  const sorriso = no(bc, arco(.085, .018), dentro, 0, .04, 0); sorriso.rotation.z = Math.PI;
  const tristeM = no(bc, arco(.075, .018), dentro, 0, -.05, 0);
  const reta = no(bc, BOX(.11, .024, .012), dentro);
  const aberta = new THREE.Group(); bc.add(aberta); no(aberta, SPH(.085, 18, 12), dentro).scale.set(1, 1, .32); no(aberta, SPH(.046, 12, 8), flat(0xe0566a), 0, -.038, .02).scale.set(1.25, .6, .35); no(aberta, BOX(.1, .024, .01), branco, 0, .055, .03);
  // braços
  const bracos = [-1, 1].map(s => ({ s, ombro: V3(s * .42, 2.2, 0), a: bone(t, .14, .11, C), b: bone(t, .11, .085, C), mao: (() => { const g_ = new THREE.Group(); t.add(g_); mesh(SPH(.115, 14, 10), P, g_).scale.set(.9, 1.15, .75); return g_; })() }));
  const fase = (urbano.n = (urbano.n || 0) + 1) * 1.37;
  function braco(br, alvo) {
    const d = V3(...alvo).sub(br.ombro); const l = .6, dist = clamp(d.length(), .25, l * 2 - .02); d.normalize();
    const mao = br.ombro.clone().addScaledVector(d, dist); const polo = V3(br.s * 1, -.6, -.5); polo.addScaledVector(d, -polo.dot(d)).normalize();
    const cot = br.ombro.clone().addScaledVector(d, dist / 2).addScaledVector(polo, Math.sqrt(Math.max(0, l * l - dist * dist / 4)));
    br.a(br.ombro, cot); br.b(cot, mao); br.mao.position.copy(mao);
  }
  function pose(tm, q = {}) {
    const respira = Math.sin(tm * 2.2 + fase) * .02;
    braco(bracos[0], q.maoE || [-.66, 1.25 + respira, .08]); braco(bracos[1], q.maoD || [.66, 1.25 - respira, .08]);
    pernas.forEach(p => { const sw = q.anda ? Math.sin(tm * 7 + fase + (p.s > 0 ? Math.PI : 0)) * .42 : 0; const pe = V3(p.s * (q.abre ?? .24), .14 + Math.max(0, sw) * .35, sw); p.perna(V3(p.s * .18, 1.36, 0), pe); p.pe.position.set(pe.x, pe.y - .05, pe.z + .09); });
    body.position.y = q.anda ? Math.abs(Math.sin(tm * 7 + fase)) * .07 : 0;
    tronco.rotation.x = q.inclina || 0; tronco.rotation.z = q.tomba || 0;
    head.rotation.set((q.olha || 0) + Math.sin(tm * 1.7 + fase) * .03, (q.vira || 0) + Math.sin(tm * .9 + fase) * .05, q.lado || 0);
    const h = q.humor || 'neutro', pisca = ((tm + fase) % 3.1) < .1;
    olhos.forEach(e => { const k = h === 'susto' ? 1.22 : 1; e.g_.scale.set(k, k, 1); e.iris.scale.set(h === 'susto' ? .68 : 1, h === 'susto' ? .68 : 1, .4); e.pisca.visible = e.linha.visible = pisca; });
    sobr.forEach(z => { z.b.position.y = h === 'susto' ? .05 : (h === 'zangado' || h === 'grito') ? -.028 : 0; z.b.rotation.z = z.s * ((h === 'zangado' || h === 'grito') ? .42 : h === 'triste' ? -.36 : h === 'susto' ? -.14 : -.05); });
    sorriso.visible = h === 'feliz'; tristeM.visible = h === 'triste' || h === 'zangado'; reta.visible = h === 'neutro'; aberta.visible = h === 'susto' || h === 'grito';
    if (aberta.visible) { const a = q.fala ? .7 + .45 * Math.abs(Math.sin(tm * 9 + fase)) : 1; aberta.scale.set(h === 'susto' ? .8 : 1.15, (h === 'susto' ? 1.15 : .95) * a, 1); }
  }
  pose(0);
  return { root, head, pose };
}
