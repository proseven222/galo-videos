// peluche(parent, {pose:'sentado'|'colo'}) -> {root, cabeca}
// Orangotango de peluche laranja (desenho original: olhos de conta escura, focinho de feltro, coração cosido no peito). usa: pelo
const _pl = {};
const PL_COR = [.55, .22, .065];
function plCor(x, y, z) { const k = .8 + .38 * ruido(x * 5, y * 5, z * 5) + .14 * (ruido(x * 17, y * 17, z * 17) - .5); return [PL_COR[0] * k, PL_COR[1] * k, PL_COR[2] * k]; }
const plCab = (x, y, z) => { let d = sdEl(x, y, z, 0, 0, 0, 1.0, .96, .9); d = smin(d, sdEl(x, y, z, 0, .55, -.12, .62, .56, .6), .25); d = smin(d, sdEl(x, y, z, -.5, -.32, .22, .56, .52, .5), .2); return smin(d, sdEl(x, y, z, .5, -.32, .22, .56, .52, .5), .2); };
const plCoracao = (x, y) => { const u = x / .36, v = (y - 1.7) / .34; return Math.pow(u * u + v * v - .62, 3) - u * u * v * v * v; };

function peluche(parent, o = {}) {
  const pose = o.pose || 'sentado', root = new THREE.Group(); parent.add(root);
  const P = { sentado: { el: [1.38, 1.4, .25], wr: [1.42, .42, .78], an: [1.28, .3, 1.42] }, colo: { el: [1.3, 1.55, .5], wr: [.55, 1.0, 1.35], an: [1.2, .3, 1.45] } }[pose];
  if (!_pl[pose]) {
    const caps = []; for (const s of [-1, 1]) { const m = v => [v[0] * s, v[1], v[2]];
      caps.push([m([.62, 2.1, 0]), m(P.el), .42, .34], [m(P.el), m(P.wr), .34, .29], [m([.45, .62, .15]), m([1.05, .5, .85]), .46, .36], [m([1.05, .5, .85]), m(P.an), .36, .29]); }
    const sdf = (x, y, z) => { let d = sdCap(x, y, z, [0, .85, 0], [0, 1.85, .02], .98, .78); d = smin(d, sdCap(x, y, z, [0, 1.85, .02], [0, 2.55, .05], .78, .55), .25); for (const c of caps) d = smin(d, sdCap(x, y, z, c[0], c[1], c[2], c[3]), .09); return smax(d, -y + .03, .08); };
    const g = malhaSDF(sdf, [-2, -.05, -1.25], [2, 3.15, 2], .045, (x, y, z) => plCor(x, y, z).map(v => v * .85));
    const regra = (x, y, z, nx, ny, nz) => { if (y < .12 || (z > .45 && Math.abs(x) < .5 && plCoracao(x, y) < .03)) return null; return { c: plCor(x, y, z), L: .23, w: .024, lift: .5, grav: .5, jit: .95, flow: [x * .3, -1, z * .1] }; };
    const gc = malhaSDF(plCab, [-1.3, -1.1, -1.15], [1.3, 1.3, 1.15], .035, (x, y, z) => plCor(x, y, z).map(v => v * .85));
    const rcab = (x, y, z) => { if (z > .5 && sdEl(x, y, z, 0, -.35, .75, .64, .5, .46) < .05) return null; const olho = Math.min(Math.hypot(x - .33, y - .2), Math.hypot(x + .33, y - .2)); if (z > .55 && olho < .31) return null;
      const topo = sstep(.7, .95, y) * sstep(.45, .1, Math.abs(x)); return { c: plCor(x, y, z), L: (.2 + .3 * topo) * (z > .55 ? .35 + .65 * sstep(.3, .52, olho) : 1), w: .022, lift: .5 + .25 * topo, grav: .4 - .55 * topo, jit: .9, flow: topo > .3 ? [x, 1, -.2] : [x * .5, -1, -.25] }; };
    _pl[pose] = { g, pelo: fios(g, regra, 760, 21), gc, pc: fios(gc, rcab, 820, 22) };
  }
  const G = _pl[pose]; malhaLisa(G.g, root); root.add(G.pelo.clone());
  const cab = new THREE.Group(); cab.position.set(0, 3.12, .12); root.add(cab); malhaLisa(G.gc, cab); cab.add(G.pc.clone());
  // focinho de feltro, narinas e boca cosida
  const creme = 0xdcc6a6, escuro = 0x3a2016;
  bolha(cab, creme, 0, -.35, .72, .62, .45, .46, .1, 64);
  const fz = (x, y) => .72 + .46 * Math.sqrt(Math.max(0, 1 - (x / .62) ** 2 - ((y + .35) / .45) ** 2)) + .008;
  for (const s of [-1, 1]) { const n = bolha(cab, escuro, s * .11, -.2, fz(s * .11, -.2) - .012, .055, .038, .02); n.rotation.z = s * .5; }
  const linha = (pts, r = .016) => fita(cab, pts.map(([x, y]) => [x, y, fz(x, y)]), r, escuro, 40);
  linha(Array.from({ length: 9 }, (_, i) => { const u = i / 4 - 1; return [u * .36, -.47 - .1 * (1 - u * u)]; }));
  linha([[0, -.26], [0, -.33], [0, -.41]], .009);
  // olhos de conta sobre discos de feltro
  const mo = olhoMat({ esclera: 0x1a0c06, iris: 0x3a1a0a, borda: 0x140804, raio: 1.0, pupila: .7 });
  for (const s of [-1, 1]) { const d = bolha(cab, creme, s * .33, .2, .835, .215, .215, .055, .1); d.rotation.y = s * .34;
    const e = new THREE.Mesh(new THREE.SphereGeometry(.12, 40, 28), mo); e.position.set(s * .335, .2, .85); e.rotation.y = s * .18; cab.add(e); }
  // orelhas
  for (const s of [-1, 1]) { bolha(cab, 0xa8461a, s * 1.02, .14, -.08, .14, .27, .24, .18); const d = bolha(cab, creme, s * 1.1, .14, .03, .09, .17, .14, .1); d.rotation.y = s * .5; }
  // mãos e pés de feltro
  const pele = 0xd39a7a;
  for (const s of [-1, 1]) for (const [p, pe] of [[P.wr, false], [P.an, true]]) { const q = [s * p[0], p[1], p[2]], gr = new THREE.Group(); gr.position.set(q[0] + s * .02, Math.max(.2, q[1] - .18), q[2] + .2); gr.rotation.set(pe ? -.15 : .2, s * .25, 0); root.add(gr);
    bolha(gr, pele, 0, 0, 0, .29, .19, .3, .1); for (let i = 0; i < 4; i++) { const d = bolha(gr, pele, (i - 1.5) * .125, -.03, .29 - Math.abs(i - 1.5) * .04, .072, .08, .16, .1); d.rotation.y = (i - 1.5) * .16; } bolha(gr, pele, -s * .29, -.02, .04, .09, .09, .17, .1).rotation.y = -s * .7; }
  // coração cosido no peito
  const H = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 2; H.push([.34 * Math.pow(Math.sin(t), 3), 1.72 + .021 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); }
  const sh = new THREE.Shape(); sh.moveTo(H[0][0], H[0][1] - 1.72); for (const [x, y] of H) sh.lineTo(x, y - 1.72);
  const hg = new THREE.ExtrudeGeometry(sh, { depth: .09, bevelEnabled: true, bevelSize: .03, bevelThickness: .04, bevelSegments: 3, curveSegments: 40 });
  const hm = malhaLisa(pintar(hg, [.7, .07, .09], .14), root); hm.position.set(0, 1.72, .83); hm.rotation.x = -.09;
  for (let i = 0; i < 60; i += 4) { const a = H[i], b = H[i + 2]; fita(hm, [[a[0] * .84, (a[1] - 1.72) * .84, .137], [b[0] * .84, (b[1] - 1.72) * .84, .137]], .011, 0xfff0d8, 2); }
  peludo(root);
  return { root, cabeca: cab };
}
