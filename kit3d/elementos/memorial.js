// Adereços da história: coracao3d, flor, maca, banana, manta, mao (tratador), telemovel, globo (+ arcos),
// lupa com parasita estilizado, calendario e interrogacao. Escala do macaco() salvo indicação. usa: pelo recinto
function coracao3d(parent, c = 0xff3b5c, s = 1) { const sh = new THREE.Shape(); for (let i = 0; i <= 48; i++) { const t = i / 48 * Math.PI * 2, x = Math.pow(Math.sin(t), 3), y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16; i ? sh.lineTo(x * .5 * s, y * .5 * s) : sh.moveTo(x * .5 * s, y * .5 * s); }
  return mesh(new THREE.ExtrudeGeometry(sh, { depth: .16 * s, bevelEnabled: true, bevelSize: .06 * s, bevelThickness: .08 * s, bevelSegments: 4 }), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .35 }), parent); }
const _lam = c => new THREE.MeshLambertMaterial({ color: c });
function flor(parent, x, y, z, cor, s = 1, seed = 1) { const g_ = new THREE.Group(); g_.position.set(x, y, z); parent.add(g_); const r = R(seed * 131 + 7);
  mesh(CYL(.025 * s, .03 * s, .7 * s, 6), _lam(0x3f7a3a), g_, 0, .35 * s, 0); const h = new THREE.Group(); h.position.y = .72 * s; h.rotation.set(.5 + r() * .5, r() * 6, 0); g_.add(h);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const p = mesh(SPH(.11 * s, 12, 8), _lam(cor), h, Math.cos(a) * .13 * s, 0, Math.sin(a) * .13 * s); p.scale.set(1, .35, .62); p.rotation.y = -a; }
  mesh(SPH(.075 * s, 12, 8), _lam(0xf2b21c), h, 0, .03 * s, 0); const f = mesh(SPH(.1 * s, 10, 6), _lam(0x4f9a45), g_, .09 * s, .3 * s, 0); f.scale.set(1.3, .2, .6); f.rotation.z = .5; return g_; }
function maca(parent, x, y, z, s = 1, cor = 0xc8202c) { const g_ = new THREE.Group(); g_.position.set(x, y, z); parent.add(g_); const a = mesh(SPH(.3 * s, 24, 18), _lam(cor), g_, 0, .27 * s, 0); a.scale.set(1.05, .93, 1.05); mesh(CYL(.015 * s, .02 * s, .17 * s, 6), _lam(0x5a3a20), g_, 0, .58 * s, 0).rotation.z = .25; const f = mesh(SPH(.09 * s, 10, 6), _lam(0x4f9a45), g_, .09 * s, .6 * s, 0); f.scale.set(1.3, .2, .65); return g_; }
function banana(parent, x, y, z, ry = 0, s = 1) { const g_ = new THREE.Group(); g_.position.set(x, y, z); g_.rotation.y = ry; parent.add(g_); const c = new THREE.CatmullRomCurve3([V3(-.45, .2, 0), V3(-.2, .09, 0), V3(.15, .09, 0), V3(.45, .24, 0)].map(v => v.multiplyScalar(s)));
  const geo = new THREE.TubeGeometry(c, 24, .09 * s, 8, false), p = geo.attributes.position; for (let i = 0; i <= 24; i++) { const u = i / 24, k = .35 + .65 * Math.pow(Math.sin(Math.PI * (.08 + u * .84)), .6), cc = c.getPointAt(u); for (let j = 0; j <= 8; j++) { const n = i * 9 + j; p.setXYZ(n, cc.x + (p.getX(n) - cc.x) * k, cc.y + (p.getY(n) - cc.y) * k, cc.z + (p.getZ(n) - cc.z) * k); } } geo.computeVertexNormals();
  mesh(geo, _lam(0xf0c62a), g_); mesh(SPH(.035 * s, 8, 6), _lam(0x4a3418), g_, -.45 * s, .2 * s, 0); mesh(CYL(.022 * s, .03 * s, .12 * s, 6), _lam(0x6a5a24), g_, .48 * s, .27 * s, 0).rotation.z = -.9; return g_; }
function retangulo(w, h, rr) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + rr, y); s.lineTo(x + w - rr, y); s.quadraticCurveTo(x + w, y, x + w, y + rr); s.lineTo(x + w, y + h - rr); s.quadraticCurveTo(x + w, y + h, x + w - rr, y + h); s.lineTo(x + rr, y + h); s.quadraticCurveTo(x, y + h, x, y + h - rr); s.lineTo(x, y + rr); s.quadraticCurveTo(x, y, x + rr, y); return s; }
function manta(parent) { const g_ = new THREE.Group(); parent.add(g_);
  const cor = (x, y, z) => { const k = .9 + .2 * ruido(x * 9, y * 9, z * 9); const lista = Math.abs(Math.abs(x) - 1.15) < .09 || Math.abs(Math.abs(x) - .9) < .05; return (lista ? [.82, .76, .62] : [.25, .36, .5]).map(v => v * k); };
  const caixa = (x, y, z, w, h, d, r) => { const qx = Math.max(Math.abs(x) - w + r, 0), qy = Math.max(Math.abs(y) - h + r, 0), qz = Math.max(Math.abs(z) - d + r, 0); return Math.hypot(qx, qy, qz) - r; };
  const sdf = (x, y, z) => { const o = .035 * Math.sin(x * 3.1 + z * 1.7) + .02 * Math.sin(z * 5.3); return smin(smin(caixa(x, y - .2 - o, z, 1.7, .21, 1.25, .2), caixa(x - .04, y - .59 - o, z + .02, 1.62, .2, 1.18, .2), .06), caixa(x + .03, y - .95 - o, z - .02, 1.55, .19, 1.12, .19), .06); };
  const geo = malhaSDF(sdf, [-1.95, -.1, -1.45], [1.95, 1.35, 1.45], .055, cor); malhaLisa(geo, g_);
  g_.add(fios(geo, (x, y, z, nx, ny, nz) => ({ c: cor(x, y, z), L: .055, w: .014, lift: .7, grav: .2, flow: [nz, 0, -nx] }), 500, 71));
  peludo(g_); return g_; }
// mão humana do tratador com manga de farda; dedos apontam a +x, palma virada a -z (espelho = -1 para a outra)
function mao(parent, espelho = 1) {
  const dedos = []; for (let i = 0; i < 4; i++) { const y = .62 - i * .4, L = [1, 1.13, 1.06, .84][i];
    dedos.push([[.55, y, 0], [.55 + .72 * L, y * 1.05, -.12], .23, .2], [[.55 + .72 * L, y * 1.05, -.12], [.55 + 1.22 * L, y * 1.06, -.52], .2, .165]); }
  dedos.push([[-.3, .72, -.1], [.35, 1.12, -.42], .3, .23], [[.35, 1.12, -.42], [.85, 1.14, -.8], .23, .18]);
  const sdf = (x, y, z) => { let d = sdEl(x, y, z, 0, .05, 0, .85, .82, .36); d = smin(d, sdCap(x, y, z, [-.45, .05, 0], [-1.6, .02, .02], .55, .5), .35); for (const c of dedos) d = smin(d, sdCap(x, y, z, c[0], c[1], c[2], c[3]), .1); return d; };
  const g = malhaSDF(sdf, [-2.3, -1, -1.15], [2.1, 1.55, .65], .05, (x, y, z) => { const k = 1 + (ruido(x * 6, y * 6, z * 6) - .5) * .12; return [.82 * k, .57 * k, .44 * k]; });
  const g_ = new THREE.Group(); parent.add(g_); const miolo = new THREE.Group(); g_.add(miolo); miolo.scale.z = espelho;
  const m = malhaLisa(g, miolo, macio({ side: THREE.DoubleSide }));
  // unhas, no dorso de cada dedo
  const unha = (x, y, z, a, sx, sy) => { const u = mesh(SPH(1, 18, 12), _lam(0xe3a695), miolo, x + Math.sin(a) * .15, y, z + Math.cos(a) * .15); u.scale.set(sx, sy, .045); u.rotation.y = a; };
  for (let i = 0; i < 4; i++) { const y = .62 - i * .4, L = [1, 1.13, 1.06, .84][i], a = Math.atan2(.4, .5 * L); unha(.55 + 1.08 * L, y * 1.058, -.41, a, .15, .105); }
  unha(.73, 1.139, -.71, Math.atan2(.38, .5), .15, .12);
  const manga = mesh(CYL(.66, .8, 3.2, 24), _lam(0x2f6b57), miolo, -3.0, .02, .02); manga.rotation.z = Math.PI / 2 * -1;
  mesh(new THREE.TorusGeometry(.66, .12, 10, 28), _lam(0x24523f), miolo, -1.42, .02, .02).rotation.y = Math.PI / 2;
  return g_; }
// telemóvel com a imagem (textura) no ecrã, virado a +z; altura 2
function telemovel(parent, tex) { const g_ = new THREE.Group(); parent.add(g_);
  mesh(new THREE.ExtrudeGeometry(retangulo(1.14, 2.04, .17), { depth: .1, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 3 }), _lam(0x22252e), g_, 0, 0, -.13);
  const ec = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 1.85), new THREE.MeshBasicMaterial({ map: tex, fog: false })); ec.position.z = .004; g_.add(ec);
  mesh(new THREE.CircleGeometry(.03, 12), flat(0x0b0c10), g_, 0, .965, .006, false); return g_; }
// contornos simplificados [longitude, latitude]
const TERRAS = [
  [[-168,66],[-162,70],[-141,70],[-125,70],[-110,68],[-95,72],[-85,69],[-95,61],[-92,57],[-82,55],[-80,52],[-78,62],[-70,61],[-60,54],[-56,51],[-66,45],[-70,43],[-74,40],[-76,35],[-81,31],[-80,25],[-82,28],[-84,30],[-90,29],[-97,26],[-97,22],[-94,18],[-90,21],[-87,21],[-88,16],[-83,15],[-83,10],[-78,9],[-83,8],[-87,13],[-95,16],[-105,20],[-110,24],[-114,31],[-117,33],[-122,37],[-124,42],[-124,48],[-133,55],[-140,60],[-150,61],[-158,57],[-166,55],[-160,59],[-165,61]],
  [[-77,8],[-72,12],[-63,11],[-52,5],[-50,0],[-44,-2],[-35,-5],[-37,-13],[-40,-20],[-48,-26],[-54,-34],[-58,-35],[-62,-39],[-65,-43],[-66,-50],[-69,-52],[-68,-55],[-74,-52],[-73,-42],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,0],[-78,3]],
  [[-17,15],[-17,21],[-13,28],[-9,32],[-6,36],[0,36],[10,37],[11,33],[20,31],[25,32],[32,31],[34,28],[39,18],[43,12],[51,12],[48,6],[41,-2],[39,-6],[40,-15],[35,-20],[35,-24],[32,-29],[28,-33],[20,-35],[18,-32],[15,-27],[12,-17],[14,-11],[12,-5],[9,-1],[9,4],[4,6],[-4,5],[-8,4],[-13,9]],
  [[-9,37],[-9,43],[-2,43],[-1,46],[-5,48],[-1,49],[4,52],[8,54],[8,57],[11,56],[12,54],[19,55],[21,57],[24,59],[30,60],[22,60],[21,63],[25,66],[22,66],[18,62],[19,60],[16,56],[11,59],[5,59],[5,62],[14,68],[25,71],[40,68],[45,66],[60,69],[73,73],[105,77],[130,71],[160,70],[180,68],[178,64],[170,60],[162,59],[157,51],[156,57],[142,59],[135,55],[141,53],[135,43],[129,42],[129,35],[126,35],[125,39],[121,39],[118,38],[122,37],[119,35],[122,31],[120,26],[113,22],[108,21],[106,20],[109,15],[109,11],[105,9],[103,11],[100,13],[99,9],[104,1],[101,3],[98,8],[97,17],[94,16],[92,21],[87,21],[80,15],[80,10],[77,8],[73,17],[72,21],[67,24],[61,25],[57,26],[56,27],[52,24],[59,23],[55,17],[45,13],[43,13],[39,21],[35,28],[35,36],[31,37],[27,37],[26,40],[23,40],[23,36],[21,37],[19,42],[13,45],[12,44],[18,40],[16,38],[11,42],[8,44],[3,43],[0,40],[-2,37],[-6,36]],
  [[114,-22],[122,-18],[125,-14],[131,-12],[136,-12],[136,-15],[141,-17],[142,-11],[146,-19],[153,-25],[153,-31],[150,-37],[144,-39],[138,-35],[132,-32],[124,-33],[115,-34],[113,-26]],
  [[130,31],[131,34],[133,35],[136,37],[139,38],[140,41],[142,39],[141,38],[140,35],[137,35],[135,34],[132,34]], [[140,42],[141,45],[145,44],[143,42]],
  [[-52,60],[-43,60],[-22,70],[-20,77],[-32,83],[-56,82],[-68,77],[-55,70]], [[-5,50],[-5,54],[-6,58],[-3,59],[-2,56],[1,53],[1,51]], [[-10,52],[-10,55],[-6,55],[-6,52]],
  [[95,5],[104,-3],[106,-6],[102,-4]], [[109,1],[117,7],[119,1],[116,-4],[110,-3]], [[131,-1],[141,-3],[150,-10],[141,-9]], [[44,-25],[43,-17],[49,-12],[50,-16],[47,-25]]];
function globo(parent, raio = 3) {
  const tx = tela(2048, 1024, (q, w, h) => { const P = (lo, la) => [(lo + 180) / 360 * w, (90 - la) / 180 * h]; q.fillStyle = '#1b4f9c'; q.fillRect(0, 0, w, h);
    q.strokeStyle = 'rgba(160,200,255,.22)'; q.lineWidth = 2; for (let lo = -180; lo < 180; lo += 20) { q.beginPath(); q.moveTo(...P(lo, 90)); q.lineTo(...P(lo, -90)); q.stroke(); } for (let la = -60; la <= 60; la += 20) { q.beginPath(); q.moveTo(...P(-180, la)); q.lineTo(...P(180, la)); q.stroke(); }
    for (const t of TERRAS) { q.beginPath(); t.forEach((p, i) => i ? q.lineTo(...P(...p)) : q.moveTo(...P(...p))); q.closePath(); q.fillStyle = '#58b368'; q.fill(); q.strokeStyle = '#b9efb0'; q.lineWidth = 5; q.lineJoin = 'round'; q.stroke(); } });
  const g_ = new THREE.Group(); parent.add(g_); mesh(new THREE.SphereGeometry(raio, 64, 48), new THREE.MeshLambertMaterial({ map: tx, emissive: 0x0a1c3a }), g_);
  const dir = (lo, la, r = raio) => { const th = (lo + 180) / 360 * Math.PI * 2, ph = (90 - la) / 180 * Math.PI; return V3(-r * Math.cos(th) * Math.sin(ph), r * Math.cos(ph), r * Math.sin(th) * Math.sin(ph)); };
  const arco = (a, b, cor = 0xffd23a) => { const A = dir(a[0], a[1]), B = dir(b[0], b[1]), alt = raio * (1.12 + .22 * A.distanceTo(B) / (2 * raio));
    const pts = Array.from({ length: 33 }, (_, i) => { const u = i / 32, v = A.clone().lerp(B, u); return v.setLength(lerp(raio * 1.005, alt, Math.sin(u * Math.PI))); });
    const m = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, raio * .012, 8, false), flat(cor), g_, 0, 0, 0, false); return { m, pts, cresce: k => m.geometry.setDrawRange(0, Math.floor(clamp(k) * 64) * 48) }; };
  return { grp: g_, dir, arco };
}
// desenho estilizado (sem imagens clínicas) de um protozoário ciliado
const texParasita = () => tela(768, 768, (q, w, h) => { const bg = q.createRadialGradient(384, 340, 40, 384, 384, 400); bg.addColorStop(0, '#e9fbf2'); bg.addColorStop(1, '#7fc7b4'); q.fillStyle = bg; q.fillRect(0, 0, w, h); const r = R(17);
  for (let i = 0; i < 60; i++) { q.fillStyle = `rgba(40,120,110,${.08 + r() * .14})`; q.beginPath(); q.arc(r() * w, r() * h, 6 + r() * 20, 0, 7); q.fill(); }
  q.save(); q.translate(384, 390); q.rotate(-.5);
  q.strokeStyle = '#47306e'; q.lineWidth = 7; q.lineCap = 'round'; for (let i = 0; i < 84; i++) { const a = i / 84 * Math.PI * 2, x = Math.cos(a) * 158, y = Math.sin(a) * 236; const nx = Math.cos(a) / 158, ny = Math.sin(a) / 236, l = Math.hypot(nx, ny); q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + nx / l * 28 - ny / l * 16, y + ny / l * 28 + nx / l * 16, x + nx / l * 52, y + ny / l * 52); q.stroke(); }
  const gg = q.createRadialGradient(-40, -70, 20, 0, 0, 250); gg.addColorStop(0, '#d9b8ff'); gg.addColorStop(1, '#8a5cc4'); q.fillStyle = gg; q.beginPath(); q.ellipse(0, 0, 158, 236, 0, 0, 7); q.fill(); q.lineWidth = 12; q.stroke();
  q.fillStyle = '#4a2b7c'; q.beginPath(); q.ellipse(18, 40, 46, 100, .55, 0, 7); q.fill(); for (const [x, y, s] of [[-72, -60, 30], [52, -112, 22], [-50, 96, 36], [66, 130, 18], [-8, -160, 16]]) { q.fillStyle = 'rgba(236,224,255,.75)'; q.beginPath(); q.arc(x, y, s, 0, 7); q.fill(); q.lineWidth = 4; q.stroke(); }
  q.restore(); });
function lupa(parent, raio = 1.2) { const g_ = new THREE.Group(); parent.add(g_);
  const vidro = new THREE.Mesh(new THREE.CircleGeometry(raio, 64), new THREE.MeshBasicMaterial({ map: texParasita(), fog: false })); g_.add(vidro);
  mesh(new THREE.TorusGeometry(raio, raio * .11, 18, 80), new THREE.MeshPhongMaterial({ color: 0xc9a14a, shininess: 90, specular: 0xfff1c0 }), g_, 0, 0, .02);
  const cabo = new THREE.Group(); cabo.rotation.z = -.7; g_.add(cabo); mesh(CYL(raio * .13, raio * .16, raio * 1.25, 18), _lam(0x5a3420), cabo, 0, -raio * 1.72, 0); mesh(CYL(raio * .15, raio * .15, raio * .2, 18), _lam(0xc9a14a), cabo, 0, -raio * 1.15, 0);
  const br = new THREE.Mesh(new THREE.RingGeometry(raio * .72, raio * .82, 40, 1, 1.9, .9), flat(0xffffff, { transparent: true, opacity: .65 })); br.position.z = .03; g_.add(br); return g_; }
const texFolha = (dia, mes = 'DEZEMBRO', sem = 'SEXTA-FEIRA') => tela(512, 640, (q, w, h) => { q.fillStyle = '#e6ddca'; q.fillRect(0, 0, w, h); q.fillStyle = '#b4222a'; q.fillRect(0, 0, w, 150); q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = '#fff'; q.font = '84px Anton'; q.fillText(mes, w / 2, 82); q.fillStyle = '#1c1420'; q.font = '330px Anton'; q.fillText(dia, w / 2, 372); q.fillStyle = '#3f343c'; q.font = '60px Anton'; q.fillText(sem, w / 2, 572); });
function folha(parent, tex, w = 2.4) { const geo = new THREE.PlaneGeometry(w, w * 1.25, 16, 24), m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex, color: 0xc4c2be, side: THREE.DoubleSide })); parent.add(m); m.castShadow = true;
  const base = geo.attributes.position.array.slice(); m.enrola = k => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = base[i * 3 + 1]; p.setZ(i, k * Math.pow((y - w * .625) / (w * 1.25), 2) * w); } p.needsUpdate = true; geo.computeVertexNormals(); }; return m; }
function interrogacao(parent, cor = 0xffc21a) { const g_ = new THREE.Group(); parent.add(g_); const mt = new THREE.MeshPhongMaterial({ color: cor, emissive: 0x1c0e00, shininess: 45, specular: 0x886622 });
  const pts = [[-.95, .65], [-.72, 1.38], [0, 1.66], [.76, 1.4], [.98, .7], [.66, .1], [.16, -.28], [0, -.66], [0, -1.0]].map(p => V3(p[0], p[1], 0));
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, .27, 20, false), mt, g_); mesh(SPH(.27, 20, 14), mt, g_, -.95, .65, 0); mesh(SPH(.27, 20, 14), mt, g_, 0, -1.0, 0); mesh(SPH(.36, 24, 18), mt, g_, 0, -1.9, 0); return g_; }
