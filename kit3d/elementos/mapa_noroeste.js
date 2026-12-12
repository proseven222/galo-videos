// mapaNoroeste(s, noEdge) -> {pos(lon,lat,y), rota(a,b,desvio)}: relevo do litoral Porto–Galiza com a fronteira do Minho (usa mar.js: rotulo, superficie)
function mapaNoroeste(s, noEdge) {
  const K = 6, P = ([lo, la]) => [(lo + 8.75) * .745 * K, (la - 41.7) * K];
  const COSTA = [[-8.70, 40.55], [-8.66, 40.90], [-8.65, 41.00], [-8.68, 41.15], [-8.71, 41.20], [-8.75, 41.35], [-8.77, 41.40], [-8.79, 41.54], [-8.83, 41.69], [-8.87, 41.80], [-8.87, 41.87]];
  const COSTAG = [[-8.87, 41.87], [-8.88, 41.91], [-8.89, 42.00], [-8.90, 42.11], [-8.84, 42.12], [-8.81, 42.17], [-8.76, 42.23], [-8.85, 42.26], [-8.80, 42.35], [-8.77, 42.40], [-8.89, 42.43], [-8.84, 42.52], [-8.81, 42.58], [-8.97, 42.60], [-9.04, 42.75], [-9.18, 43.10]];
  const MINHO = [[-8.87, 41.87], [-8.75, 41.93], [-8.64, 42.04], [-8.50, 42.07], [-8.35, 42.09], [-8.20, 42.14], [-8.10, 42.07], [-8.15, 41.95], [-8.00, 41.84], [-7.70, 41.88], [-7.20, 41.90], [-6.60, 41.90]];
  const terra = (pts, cor, lado) => { const sh = new THREE.Shape(); pts.map(P).forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); const m = mesh(new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: true, bevelSize: .03, bevelThickness: .04, bevelSegments: 1 }), [toon(cor), toon(lado)], s, 0, .02, 0); m.rotation.x = -Math.PI / 2; return m; };
  terra([...COSTA, ...MINHO.slice(1), [-5.5, 41.9], [-5.5, 40.55]], 0x2c7d4a, 0xb8955a);
  terra([...COSTAG, [-5.5, 43.1], [-5.5, 41.9], ...MINHO.slice(1).reverse()], 0x2a837e, 0xb8955a);
  const pos = (lo, la, y = .45) => { const [x, z] = P([lo, la]); return V3(x, y, -z); };
  const rio = new THREE.CatmullRomCurve3(MINHO.map(([a, b]) => pos(a, b, .46)), false, 'catmullrom', .2); const r = mesh(new THREE.TubeGeometry(rio, 90, .045, 8), flat(0x7fd6ff), s, 0, 0, 0, false); noEdge.push(r);
  const mar = superficie(s, noEdge, { lado: 90, cor: 0x0f567e, amp: .12, y: -.1 });
  const nomes = []; for (const [t, lo, la, a] of [['PORTUGAL', -8.33, 41.55, .48], ['GALIZA', -8.33, 42.32, .55]]) { const l = rotulo(s, noEdge, t, a, '#fff6d8'); l.position.copy(pos(lo, la, .8)); nomes.push(l); }
  const pino = (lo, la, nome) => { const g_ = new THREE.Group(); g_.position.copy(pos(lo, la, .45)); s.add(g_); const mt = new THREE.MeshPhongMaterial({ color: 0xff3b4e, emissive: 0x551018, shininess: 60 }); mesh(new THREE.ConeGeometry(.12, .42, 20), mt, g_, 0, .21, 0).rotation.x = Math.PI; mesh(SPH(.19, 24, 16), mt, g_, 0, .5, 0); mesh(SPH(.07, 14, 10), flat(0xffffff), g_, 0, .5, .15, false); const l = rotulo(g_, noEdge, nome, .55, '#ffd21a'); l.position.set(.75, .72, 0); return g_; };
  return { pos, pino, mar, nomes };
}
