// avioneta(pai) -> {root, helices, upd(t)}: bimotor ligeiro de asa alta (tipo Tecnam P2006T), sem matrícula; nariz em +x, ~6,4 de comprimento e 8 de envergadura
function avioneta(parent) {
  const root = new THREE.Group(); parent.add(root);
  const branco = toon(0xf4f1e8), branco2 = toon(0xdfe3e8), azul = toon(0x1f5fb0), vidro = new THREE.MeshPhongMaterial({ color: 0x14222e, shininess: 110, specular: 0x9fd8ff }), escuro = toon(0x22262c);
  const PF = [[0, 3.25], [.2, 3.12], [.4, 2.65], [.56, 1.95], [.66, 1.0], [.65, .1], [.55, -.8], [.36, -1.8], [.2, -2.75], [.09, -3.3], [0, -3.36]];
  const corpo = mesh(new THREE.LatheGeometry(PF.slice().reverse().map(([r, x]) => new THREE.Vector2(r, x)), 28), branco, root); corpo.rotation.z = -Math.PI / 2; corpo.scale.set(1.08, 1, .88);
  const forma = pts => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); return s; };
  const ext = (pts, esp, mat, pai) => mesh(new THREE.ExtrudeGeometry(forma(pts), { depth: esp, bevelEnabled: true, bevelSize: .045, bevelThickness: .035, bevelSegments: 2 }), mat, pai || root);
  // asa (plano x-z)
  const asa = ext([[.62, 0], [.42, 3.85], [.22, 4.1], [-.22, 4.05], [-.55, 0], [-.22, -4.05], [.22, -4.1], [.42, -3.85]], .1, branco); asa.rotation.x = Math.PI / 2; asa.position.set(.15, .84, 0);
  for (const s of [-1, 1]) { const p = mesh(BOX(.5, .12, .34), azul, root, .12, .79, s * 3.98); p.scale.set(1, 1, 1); }
  mesh(BOX(1.2, .22, .66), branco, root, .12, .68, 0);
  const helices = [];
  for (const s of [-1, 1]) {
    const n = mesh(new THREE.CapsuleGeometry(.24, .95, 8, 18), branco2, root, .52, .62, s * 1.55); n.rotation.z = Math.PI / 2;
    mesh(new THREE.TorusGeometry(.235, .03, 8, 24), azul, root, .9, .62, s * 1.55).rotation.y = Math.PI / 2;
    const h = new THREE.Group(); h.position.set(1.3, .62, s * 1.55); root.add(h); helices.push(h);
    const cone = mesh(new THREE.ConeGeometry(.12, .3, 16), escuro, h, .06, 0, 0); cone.rotation.z = -Math.PI / 2;
    for (let i = 0; i < 2; i++) { const g_ = new THREE.Group(); g_.rotation.x = i * Math.PI + .5 * s; h.add(g_); const pa = mesh(SPH(1, 16, 10), escuro, g_, 0, .42, 0); pa.scale.set(.028, .42, .085); }
  }
  // cauda
  const deriva = ext([[-2.15, .18], [-2.95, 1.78], [-3.42, 1.78], [-3.22, .12]], .07, branco); deriva.position.z = -.035;
  const faixa = ext([[-2.72, 1.32], [-2.95, 1.74], [-3.38, 1.74], [-3.35, 1.32]], .1, azul); faixa.position.z = -.05;
  const est = ext([[-2.62, 0], [-2.82, 1.45], [-3.05, 1.5], [-3.3, 0], [-3.05, -1.5], [-2.82, -1.45]], .07, branco); est.rotation.x = Math.PI / 2; est.position.y = .2;
  // vidros colados à fuselagem (para-brisas único e janelas baixas, sem parecer uma cara)
  const pedaco = (x0, x1, phi0, dphi) => { const pts = []; for (let k = 0; k <= 8; k++) { const x = lerp(x0, x1, k / 8); let j = 1; while (j < PF.length - 1 && PF[j][1] > x) j++; const [ra, xa] = PF[j - 1], [rb, xb] = PF[j]; pts.push(new THREE.Vector2(lerp(ra, rb, clamp((x - xa) / (xb - xa))) * 1.02, x)); }
    const m = mesh(new THREE.LatheGeometry(pts, 14, phi0, dphi), vidro, root); m.rotation.z = -Math.PI / 2; m.scale.set(1.08, 1, .88); return m; };
  pedaco(1.72, 2.3, Math.PI * 1.5 - .95, 1.9);
  for (const [a, b] of [[1.0, 1.45], [.45, .86], [-.1, .31]]) { pedaco(a, b, Math.PI + .28, .42); pedaco(a, b, Math.PI * 2 - .7, .42); }
  for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3(PF.slice(1, 9).map(([r, x]) => V3(x, -.02, s * r * .885))); mesh(new THREE.TubeGeometry(c, 40, .045, 8), azul, root); }
  return { root, helices, upd(t, roda = 0) { helices.forEach(h => h.rotation.x = roda ? t * roda : h.rotation.x); } };
}
