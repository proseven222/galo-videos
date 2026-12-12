// pessoa(pai, {pele, cabelo, penteado, casaco, calcas, comprido, cachecol, gorro, oculos, mascara, mochila, pose, objeto, chora, fechados, crianca, noEdge})
// -> {root, tronco, cabeca, anima(t, {anda, curva})}. Pessoas de inverno com cara, mãos, cabelo fio a fio e gestos.
// Adulto ≈ 3 unidades (1,70 m). Poses: 'baixo', 'segura', 'rosto', 'foto', 'mao', 'reza'. usa: pelo memorial
const _pp = {}, _pm = {};
const tinta = (c, vc) => _pm[c + '|' + !!vc] || (_pm[c + '|' + !!vc] = macio({ color: c, vertexColors: !!vc }));
const veste = (geo, c, p, x = 0, y = 0, z = 0) => mesh(geo, tinta(c, !!geo.attributes.color), p, x, y, z);   // só usa cor por vértice se a geometria a tiver
const grao = (x, y, z, f = 24, a = .09) => { const k = 1 + (ruido(x * f, y * f, z * f) - .5) * a; return [k, k, k]; };
const emCache = (chave, faz) => _pp[chave] || (_pp[chave] = faz());

const pcabSDF = (x, y, z) => {
  let d = sdEl(x, y, z, 0, .035, -.01, .27, .3, .285);
  d = smin(d, sdEl(x, y, z, 0, -.085, .045, .222, .22, .225), .08);
  d = smin(d, sdEl(x, y, z, 0, -.225, .155, .085, .062, .08), .065);
  d = smax(d, -(Math.hypot(x - .105, y + .004, z - .302) - .07), .025); d = smax(d, -(Math.hypot(x + .105, y + .004, z - .302) - .07), .025);
  d = smin(d, sdCap(x, y, z, [0, .0, .258], [0, -.07, .292], .02, .033), .03);
  d = smin(d, sdEl(x, y, z, 0, -.083, .278, .052, .03, .03), .02);
  d = smin(d, sdEl(x, y, z, -.268, -.01, -.02, .035, .075, .052), .02); d = smin(d, sdEl(x, y, z, .268, -.01, -.02, .035, .075, .052), .02);
  return smin(d, sdCap(x, y, z, [0, -.18, -.02], [0, -.42, -.03], .11, .115), .05);
};
const pfrente = (x, y) => { let z = .5; for (let i = 0; i < 90; i++) { const d = pcabSDF(x, y, z); if (d < .001) break; z -= Math.max(d * .7, .001); } return z; };
function pcabGeo() { return emCache('cab', () => malhaSDF(pcabSDF, [-.33, -.46, -.33], [.33, .36, .36], .012, (x, y, z) => {
  const [k] = grao(x, y, z, 30, .06); let r = 1, g = 1, b = 1;
  for (const s of [-1, 1]) { const c = sstep(.1, .01, Math.hypot(x - s * .15, y + .075)) * sstep(.1, .2, z); g -= c * .075; b -= c * .06; const o = sstep(.095, .06, Math.hypot(x - s * .105, y + .004)) * sstep(.15, .22, z); r -= o * .06; g -= o * .1; b -= o * .1; }
  const n = sstep(.05, .015, Math.hypot(x, y + .083)) * sstep(.25, .29, z); g -= n * .09; b -= n * .08; return [r * k, g * k, b * k]; })); }

function cabeloGeo(est, cor, gorro) { return emCache('cab' + est + cor + !!gorro, () => {
  const aba = (y, z) => y - (.072 + .266 * (z + .025));   // > 0 = tapado pelo gorro
  const sdf = (x, y, z) => {
    let d, corte;
    if (est === 'curto' || est === 'rabo') { d = sdEl(x, y, z, 0, .055, -.028, .293, .318, .31); corte = sdEl(x, y, z, 0, -.13, .24, .3, .29, .3); corte = Math.min(corte, y + .03 - sstep(.02, -.14, z) * .11);
      corte = Math.min(corte, Math.hypot(Math.abs(x) - .27, y + .01, z + .02) - .085);
      if (est === 'rabo') d = smin(d, sdCap(x, y, z, [0, .12, -.29], [0, -.24, -.36], .1, .045), .05); }
    else { d = smin(sdEl(x, y, z, 0, .035, -.035, .325, .345, .325), sdEl(x, y, z, 0, -.13, -.07, .315, .21, .255), .08);
      if (est === 'comprido') d = smin(d, sdEl(x, y, z, 0, -.36, -.14, .29, .34, .17), .1);
      corte = sdEl(x, y, z, 0, -.14, .27, .232, .34, .24); corte = Math.min(corte, y + (est === 'comprido' ? .66 : .3)); }
    d = smax(d, -corte, .025);
    return gorro ? smax(d, aba(y, z) - .012, .02) : d;
  };
  const g = malhaSDF(sdf, [-.38, -.74, -.46], [.38, .42, .36], .018, (x, y, z) => cor.map(v => v * (.8 + .3 * ruido(x * 30, y * 30, z * 30))));
  const L = est === 'comprido' ? .075 : est === 'bob' ? .062 : .045;
  return { g, fio: fios(g, (x, y, z) => gorro && aba(y, z) > -.035 ? null : ({ c: cor.map(v => v * (.95 + .75 * ruido(x * 38, y * 5, z * 38))), L: y > .12 && z > .1 ? L * .6 : L, w: .011, lift: .03, grav: .28, jit: .14, flow: est === 'curto' || est === 'rabo' ? [x * .7, -.55, y > .2 ? .5 : -.2] : [x * .12, -1, -.1] }), 9000, 31) };
}); }

// braços: ombro, cotovelo, pulso, direção dos dedos (por lado -1 / 1)
const PBRACOS = {
  baixo: s => [[s * .37, 2.1, 0], [s * .49, 1.68, .01], [s * .52, 1.25, .1], [s * .02, -1, .12]],
  segura: s => [[s * .37, 2.1, 0], [s * .5, 1.68, .14], [s * .19, 1.7, .5], [-s * .75, .15, .65]],
  rosto: s => s > 0 ? [[.37, 2.1, 0], [.47, 1.8, .36], [.24, 2.3, .41], [-.55, .82, -.12]] : PBRACOS.baixo(-1),
  foto: s => [[s * .37, 2.1, 0], [s * .5, 1.86, .34], [s * .2, 2.14, .62], [-s * .35, .9, .25]],
  mao: s => s < 0 ? [[-.37, 2.1, 0], [-.56, 1.68, .02], [-.7, 1.3, .08], [-.2, -1, .05]] : PBRACOS.baixo(1),
  reza: s => [[s * .37, 2.1, 0], [s * .46, 1.66, .2], [s * .062, 1.86, .47], [-s * .06, .92, .38]],
};
function corpoP(comprido, pose) { return emCache('corpo' + comprido + pose, () => {
  const br = [-1, 1].map(PBRACOS[pose]);
  const sdf = (x, y, z) => {
    let t = sdCap(x, y, z, [0, 1.36, -.005], [0, 1.9, 0], .285, .3);
    t = smin(t, sdCap(x, y, z, [-.23, 2.06, -.01], [.23, 2.06, -.01], .17, .17), .14);
    t = smin(t, sdCap(x, y, z, [0, 2.05, 0], [0, 2.26, -.01], .2, .125), .08);
    if (comprido) t = smin(t, sdCap(x, y, z, [0, .98, 0], [0, 1.45, 0], .345, .28), .1);
    t = smin(t, sdCap(x, y, z * 1.12, [0, 1.3, 0], [0, 1.8, 0], .27, .29), .05);
    let a = 1e3; for (const [sh, el, wr] of br) a = Math.min(a, smin(sdCap(x, y, z, sh, el, .118, .1), sdCap(x, y, z, el, wr, .1, .083), .05));
    return smax(smin(t, a, .045), (comprido ? .92 : 1.24) - y, .03);
  };
  return malhaSDF(sdf, [-.85, .8, -.45], [.85, 2.4, .75], .024, (x, y, z) => {
    let [k] = grao(x, y, z, 26, .1);
    if (z > .1 && Math.abs(x) < .011 && y < 2.12) k *= .6;
    if (y < (comprido ? .99 : 1.31)) k *= .82;
    return [k, k, k];
  });
}); }
function maoGeo(s) { return emCache('mao' + s, () => {
  const dedos = [0, 1, 2, 3].map(i => { const x = (i - 1.5) * .033, L = [.085, .1, .097, .078][i]; return [[x, .115, 0], [x * 1.12, .115 + L, .022], .018, .0145]; });
  dedos.push([[s * .045, .035, .012], [s * .098, .11, .042], .023, .017]);
  const sdf = (x, y, z) => { let d = sdEl(x, y, z, 0, .07, 0, .066, .08, .036); d = smin(d, sdCap(x, y, z, [0, -.04, 0], [0, .05, 0], .052, .055), .025); for (const c of dedos) d = smin(d, sdCap(x, y, z, c[0], c[1], c[2], c[3]), .012); return d; };
  return malhaSDF(sdf, [-.14, -.1, -.07], [.14, .25, .09], .0075, (x, y, z) => grao(x, y, z, 40, .08));
}); }
const pernaGeo = () => emCache('perna', () => malhaSDF((x, y, z) => smin(sdCap(x, y, z, [0, 0, 0], [0, -.62, .012], .148, .105), sdCap(x, y, z, [0, -.62, .012], [0, -1.2, -.01], .105, .082), .03), [-.19, -1.32, -.19], [.19, .17, .19], .022, (x, y, z) => grao(x, y, z, 30, .12)));

function buque(parent, seed = 1) { const g_ = new THREE.Group(); parent.add(g_); const r = R(seed * 37 + 5);
  const cores = [[0xffffff, 0xffd23a], [0xff8fb0, 0xffffff], [0xffd23a, 0xff7a4a], [0xc9a0ff, 0xffffff], [0xe8485a, 0xffb3c1]][seed % 5];
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, rr = k ? .075 : 0; const f = flor(g_, Math.cos(a) * rr * .4, -.2, Math.sin(a) * rr * .4, cores[k % 2], .56 + r() * .1, seed * 9 + k); f.rotation.set(Math.sin(a) * rr * 2.6 + .2, 0, -Math.cos(a) * rr * 2.6); }
  const papel = new THREE.Mesh(new THREE.CylinderGeometry(.15, .025, .36, 18, 1, true, -.5, Math.PI * 2 - .9), new THREE.MeshLambertMaterial({ color: seed % 2 ? 0xc9a06a : 0xefe6d8, side: THREE.DoubleSide })); papel.position.y = -.06; papel.rotation.y = Math.PI; papel.castShadow = true; g_.add(papel);
  mesh(new THREE.TorusGeometry(.052, .012, 8, 20), tinta(0xc23b46), g_, 0, -.17, 0).rotation.x = Math.PI / 2; return g_; }

function pessoa(parent, o = {}) {
  const pele = o.pele ?? 0xe9b596, casaco = o.casaco ?? 0x2f4a6a, calcas = o.calcas ?? 0x2a2a32, est = o.penteado || 'curto', corCab = o.cabelo || [.075, .055, .05];
  const pose = o.pose || 'baixo', noEdge = o.noEdge || [], cr = !!o.crianca;
  const root = new THREE.Group(); parent.add(root);
  const M = veste;
  // pernas e sapatos
  const pernas = [-1, 1].map(s => { const g_ = new THREE.Group(); g_.position.set(s * .155, 1.36, 0); root.add(g_); M(pernaGeo(), calcas, g_);
    bolha(g_, o.sapatos ?? 0x2a1f1c, 0, -1.25, .05, .112, .1, .17, .1); bolha(g_, o.sapatos ?? 0x2a1f1c, 0, -1.14, -.005, .108, .09, .11, .1); bolha(g_, 0x6a5e54, 0, -1.33, .05, .116, .032, .185, .05); return g_; });
  const tronco = new THREE.Group(); tronco.position.y = 1.36; root.add(tronco); const t = new THREE.Group(); t.position.y = -1.36; tronco.add(t);
  M(corpoP(!!o.comprido, pose), casaco, t);
  // gola, botões, cachecol
  const gola = o.gola ?? casaco, escura = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
  M(new THREE.CylinderGeometry(.128, .175, .13, 28, 1, true), escura(gola, .92), t, 0, 2.25, -.004);
  if (!o.cachecol) for (const s of [-1, 1]) { const f = bolha(t, escura(gola, 1.08), s * .085, 2.185, .185, .105, .042, .034, .04, 16); f.rotation.set(-.55, s * .35, s * .55); }
  // bolsos
  for (const s of [-1, 1]) fita(t, [[s * .1, 1.43, .325], [s * .17, 1.455, .3], [s * .235, 1.485, .245]], .012, escura(casaco, .55), 10);
  if (!o.cachecol) for (const y of [2.02, 1.8, 1.58]) bolha(t, 0x2a2228, .045, y, .325, .028, .028, .018, .05, 12);
  if (o.cachecol) { const c = o.cachecol; const volta = new THREE.TorusGeometry(.14, .058, 16, 96), pv_ = volta.attributes.position; for (let i = 0; i < pv_.count; i++) { const x = pv_.getX(i), y = pv_.getY(i), an = Math.atan2(y, x), k = 1 + .09 * Math.sin(an * 30); pv_.setXYZ(i, x + (x - Math.cos(an) * .14) * (k - 1), y + (y - Math.sin(an) * .14) * (k - 1), pv_.getZ(i) * k + .012 * Math.sin(an * 3)); } volta.computeVertexNormals();
    const a = M(volta, c, t, 0, 2.22, .01); a.rotation.x = Math.PI / 2 - .2; a.scale.set(1.08, 1.12, 1.25);
    // ponta do cachecol: tira achatada com canelado e franja
    const tira = new THREE.BoxGeometry(.155, .5, .045, 24, 40, 2), p = tira.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) * (1 + .25 * Math.sin(x * 190)) + .012 * Math.sin(y * 9) - .05 * sstep(.12, .25, y)); p.setX(i, x * (1 - .18 * sstep(0, .25, y))); } tira.computeVertexNormals();
    const listra = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = (y < -.13 && y > -.16) || (y < -.19 && y > -.215) ? .62 : 1; listra.push(k, k, k); } tira.setAttribute('color', new THREE.Float32BufferAttribute(listra, 3));
    const b = M(tira, c, t, -.07, 1.97, .325); b.rotation.set(-.06, 0, -.07); for (let k = -3; k <= 3; k++) M(CYL(.006, .003, .07, 5), c, t, -.088 + k * .022, 1.69, .345); }
  if (o.mochila) { const m = bolha(t, o.mochila, 0, 1.8, -.36, .25, .34, .17, .12); for (const s of [-1, 1]) fita(t, [[s * .17, 1.56, -.27], [s * .2, 1.66, .25], [s * .19, 2.1, .2], [s * .17, 2.2, -.08], [s * .14, 2.08, -.3]], .022, o.mochila, 24); }
  // mãos
  const maos = [-1, 1].map(s => { const [, el, wr, dir] = PBRACOS[pose](s); const h = new THREE.Group(); h.position.set(...wr); h.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(...dir).normalize()); t.add(h);
    const m = M(maoGeo(-s), pele, h); if (pose === 'reza') m.rotation.y = -s * Math.PI / 2;
    const punho = M(CYL(.091, .096, .085, 18), o.punho ?? new THREE.Color(casaco).multiplyScalar(.78).getHex(), h, 0, -.022, 0); punho.scale.set(1, 1, .92); return h; });
  // objeto
  if (o.objeto === 'flores') { const b = buque(t, o.seed || 1); b.position.set(0, 1.83, .6); b.rotation.x = .12; }
  if (o.objeto === 'flor') { const f = flor(t, .02, 1.5, .6, o.corFlor ?? 0xffffff, .8, o.seed || 3); f.rotation.set(.15, 0, .1); }
  if (o.objeto === 'maca') maca(t, 0, 1.68, .63, .5, (o.seed || 0) % 3 ? 0xc8202c : 0x9fbf3a);
  if (o.objeto === 'banana') for (let k = 0; k < 3; k++) { const b = banana(t, 0, 1.69 + k * .045, .6 + k * .035, .08 * k, .5); b.rotation.z = .06 * (k - 1); }
  if (o.objeto === 'telemovel') { const f = telemovel(t, o.foto); f.scale.setScalar(.2); f.position.set(0, 2.36, .66); f.rotation.set(0, Math.PI, 0); }
  if (o.objeto === 'lenco') { const geo = new THREE.PlaneGeometry(.17, .2, 10, 12), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x * (1 - .45 * sstep(.0, .1, -y)), y, .022 * Math.sin(x * 70 + y * 20) + .012 * Math.sin(y * 55)); } geo.computeVertexNormals(); const l = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: 0xfbfaf6, emissive: 0x2a2a2a, side: THREE.DoubleSide })); l.position.set(.17, 2.4, .43); l.rotation.set(-.15, -.2, .55); l.castShadow = true; t.add(l); }
  // cabeça
  const pesc = new THREE.Group(); pesc.position.set(0, 1.0, -.005); tronco.add(pesc); const cab = new THREE.Group(); cab.position.y = .31; pesc.add(cab); if (cr) pesc.scale.setScalar(1.3);
  const vz = R((o.seed || 0) * 977 + ((pessoa.n || 0) + 1) * 6151)(); cab.scale.set(.955 + vz * .09, 1.04 - vz * .08, 1);   // cabeças não são todas iguais
  M(pcabGeo(), pele, cab);
  const H = cabeloGeo(est, corCab, !!o.gorro); malhaLisa(H.g, cab);
  cab.add(peludo(H.fio.clone()));
  if (o.gorro) { const g_ = new THREE.Group(); g_.position.set(0, .075, -.025); g_.rotation.x = -.26; cab.add(g_);
    const geo = new THREE.SphereGeometry(.318, 48, 20, 0, Math.PI * 2, 0, Math.PI * .5), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .014 * Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 34); p.setXYZ(i, p.getX(i) * k, p.getY(i) * 1.06, p.getZ(i) * k); } geo.computeVertexNormals(); M(pintar(geo, [1, 1, 1], .1), o.gorro, g_);
    M(new THREE.TorusGeometry(.315, .042, 10, 48), new THREE.Color(o.gorro).multiplyScalar(.8).getHex(), g_).rotation.x = Math.PI / 2; bolha(g_, o.gorro, 0, .355, 0, .075, .075, .075, .7, 24); }
  // olhos, pálpebras, sobrancelhas, boca
  const mo = emCache('olho', () => olhoMat({ esclera: 0xe9e2dc, iris: 0x5a3018, borda: 0x1c0d06, raio: .72, pupila: .38 }));
  const palp = emCache('palp', () => pintar(new THREE.SphereGeometry(.0575, 32, 16, 0, Math.PI * 2, 0, 1.0), [.93, .87, .87], .04));
  const fita_ = emCache('pest', () => pintar(new THREE.TorusGeometry(.0575 * Math.sin(1.0), .0036, 6, 40), [.16, .1, .09]));
  for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * .102, -.004, .233); cab.add(e);
    e.add(new THREE.Mesh(emCache('globo', () => new THREE.SphereGeometry(.054, 32, 24)), mo)); e.children[0].rotation.y = -s * .05;
    const inc = new THREE.Group(); inc.rotation.z = -s * .24; e.add(inc); const l = M(palp, pele, inc); l.rotation.x = o.fechados ? 1.42 : .06;
    if (o.fechados) fita(e, [[-.043, -.002], [-.024, -.015], [0, -.019], [.024, -.015], [.043, -.002]].map(([x, y]) => [x, y, Math.sqrt(Math.max(.0588 * .0588 - x * x - y * y, 0)) + .001]), .0042, 0x2a1a16, 16);
    else { const pe = new THREE.Mesh(fita_, MATPELE); pe.rotation.x = Math.PI / 2; pe.position.y = .0575 * Math.cos(1.0); l.add(pe); }
    const sob = [[s * .045, .1], [s * .1, .093], [s * .168, .062]].map(([x, y]) => [x, y, pfrente(x, y) + .006]); fita(cab, sob, .0072, (corCab[0] * 255 << 16) + (corCab[1] * 255 << 8) + (corCab[2] * 255 | 0), 16); }
  const boca = [-1, -.5, 0, .5, 1].map(u => { const x = u * .056, y = -.156 - .015 * u * u; return [x, y, pfrente(x, y) + .003]; }); fita(cab, boca, .0075, 0xa04a45, 20);
  if (o.oculos) { const z = .318; for (const s of [-1, 1]) { M(new THREE.TorusGeometry(.066, .0055, 8, 36), 0x1a1a22, cab, s * .104, -.006, z); fita(cab, [[s * .18, .0, z], [s * .27, .012, .12], [s * .283, -.01, -.04]], .0055, 0x1a1a22, 12); } fita(cab, [[-.037, .012, z], [0, .028, z + .012], [.037, .012, z]], .0055, 0x1a1a22, 8); }
  if (o.mascara) { const g_ = emCache('masc', () => malhaSDF((x, y, z) => { const casca = Math.abs(pcabSDF(x, y, z) - .016) - .007; return Math.max(casca, Math.max(y + .055, -.25 - y, .1 - z, Math.abs(x) - .2)); }, [-.24, -.3, .06], [.24, -.02, .37], .007, (x, y, z) => { const k = 1 - .09 * sstep(.6, 1, Math.sin(y * 190)); return [k, k, k]; }));
    M(g_, 0xf2f4f6, cab); for (const s of [-1, 1]) fita(cab, [[s * .19, -.07, .2], [s * .28, -.0, .0]], .0045, 0xf2f4f6, 8); }
  const lagrimas = []; if (o.chora) for (const s of (pose === 'rosto' ? [-1] : [-1, 1])) { const g_ = new THREE.Group(); cab.add(g_); const m = new THREE.Mesh(emCache('lag', () => new THREE.SphereGeometry(.017, 14, 10)), emCache('lagm', () => new THREE.MeshPhongMaterial({ color: 0x8fd4ff, emissive: 0x1c4a66, specular: 0xffffff, shininess: 120, transparent: true, opacity: .85 }))); m.scale.set(.85, 1.55, .7); g_.add(m); noEdge.push(m); lagrimas.push({ m, s }); }
  peludo(root);
  if (cr) root.scale.setScalar(.6);
  const fase = (pessoa.n = (pessoa.n || 0) + 1) * 1.73;
  const anima = (tm, a = {}) => {
    const soluco = o.chora ? Math.max(0, Math.sin(tm * 2.3 + fase)) * Math.sin(tm * 17) * .012 : 0;
    tronco.rotation.x = (a.curva || 0) + soluco; tronco.scale.y = 1 + .007 * Math.sin(tm * 2 + fase);
    pesc.rotation.set((o.olhaBaixo ?? .13) + .035 * Math.sin(tm * 1.3 + fase) + soluco * 2, (o.vira || 0) + .08 * Math.sin(tm * .7 + fase * 2), o.inclina || 0);
    pernas.forEach((p, i) => { p.rotation.x = a.anda ? Math.sin(tm * 3.2 + fase + i * Math.PI) * .13 : 0; });
    if (pose === 'rosto') maos[1].position.y = 2.3 + .025 * Math.sin(tm * 5);
    for (const l of lagrimas) { const c = (tm * .65 + fase * .37 + (l.s > 0 ? .5 : 0)) % 1, x = l.s * (.11 + .022 * c), y = -.055 - c * .15; l.m.position.set(x, y, emCache('lz' + (c * 12 | 0) + l.s, () => pfrente(l.s * (.11 + .022 * (c * 12 | 0) / 12), -.055 - (c * 12 | 0) / 12 * .15)) + .01); l.m.visible = c < .92; }
  };
  anima(0);
  return { root, tronco, cabeca: pesc, anima };
}
