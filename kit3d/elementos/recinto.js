// recinto(cena, {chao, parede, seed}) -> {parede:grupo}: canto de um recinto de zoo (muro de betão com rebordo,
// terra húmida, pedras e palhas) à escala do macaco(). luzes(cena, {...}) -> {hemi, key, rim, amb}. tela(w,h,desenho) -> textura.
function tela(w, h, desenho) { const c = document.createElement('canvas'); c.width = w; c.height = h; desenho(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t; }
const _rt = {};
const texBetao = () => _rt.b || (_rt.b = tela(1024, 1024, (q, w, h) => { const r = R(41); q.fillStyle = '#8b8d8e'; q.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { const x = r() * w, y = r() * h, s = 3 + r() * r() * 46; const v = 105 + r() * 80 | 0; q.fillStyle = `rgba(${v},${v + 1},${v + 2},${.05 + r() * .16})`; q.beginPath(); q.ellipse(x, y, s, s * (.4 + r()), r() * 3, 0, 7); q.fill(); }
  for (let i = 0; i < 9000; i++) { const v = r() > .5 ? 45 : 200; q.fillStyle = `rgba(${v},${v},${v},${.08 + r() * .2})`; q.fillRect(r() * w, r() * h, 2, 2); }
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h * .5, l = 60 + r() * 300, g_ = q.createLinearGradient(0, y, 0, y + l); g_.addColorStop(0, 'rgba(50,52,50,.20)'); g_.addColorStop(1, 'rgba(50,52,50,0)'); q.fillStyle = g_; q.fillRect(x, y, 4 + r() * 16, l); }
  q.strokeStyle = 'rgba(40,40,42,.4)'; q.lineWidth = 2; for (let i = 0; i < 9; i++) { let x = r() * w, y = r() * h; q.beginPath(); q.moveTo(x, y); for (let k = 0; k < 14; k++) { x += (r() - .35) * 34; y += (r() - .35) * 28; q.lineTo(x, y); } q.stroke(); } }));
const texTerra = () => _rt.t || (_rt.t = tela(1024, 1024, (q, w, h) => { const r = R(52); q.fillStyle = '#5b4636'; q.fillRect(0, 0, w, h);
  const mancha = (n, a, b, cores, al) => { for (let i = 0; i < n; i++) { q.fillStyle = cores[r() * cores.length | 0]; q.globalAlpha = al * (.5 + r() * .5); const x = r() * w, y = r() * h, s = a + r() * r() * b; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { q.beginPath(); q.ellipse(x + dx, y + dy, s, s * .7, i, 0, 7); q.fill(); } } };
  mancha(90, 20, 90, ['#3b2b20', '#47352a', '#6d5542'], .45); mancha(2500, 2, 9, ['#7a6550', '#8c755c', '#33251c', '#9a8b76'], .7); mancha(400, 1, 3, ['#cbb892'], .8); q.globalAlpha = 1; }));

function luzes(s, o = {}) {
  const c = Object.assign({ ceu: 0xdfe9ff, chao: 0x6b5440, hi: 1.9, sol: 0xffeed6, si: 2.3, sp: [-5, 9, 7], rc: 0xbcd4ff, ri: 1.7, rp: [6, 5, -1], sombra: 10 }, o);
  const hemi = new THREE.HemisphereLight(c.ceu, c.chao, c.hi); s.add(hemi);
  const key = new THREE.DirectionalLight(c.sol, c.si); key.position.set(...c.sp); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -c.sombra, right: c.sombra, top: c.sombra, bottom: -c.sombra, near: .5, far: 50 }); key.shadow.bias = -.0006; key.shadow.normalBias = .035; key.shadow.radius = 3; s.add(key);
  const rim = new THREE.DirectionalLight(c.rc, c.ri); rim.position.set(...c.rp); s.add(rim);
  return { hemi, key, rim };
}
function recinto(s, o = {}) {
  const r = R(o.seed || 8), lam = (c, map) => new THREE.MeshLambertMaterial({ color: c, map: map || null });
  const tt = texTerra().clone(); tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(7, 7); tt.needsUpdate = true;
  const chao = mesh(new THREE.PlaneGeometry(90, 90), lam(o.chao || 0xffffff, tt), s, 0, -.02, 0, false); chao.rotation.x = -Math.PI / 2;
  const grupo = new THREE.Group(); s.add(grupo);
  if (o.parede !== false) {
    const bloco = (w, h, d, x, y, z, c, rx, ry) => { const t = texBetao().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.offset.set(r(), r()); t.needsUpdate = true; return mesh(BOX(w, h, d), lam(c, t), grupo, x, y, z); };
    for (let i = -4; i <= 4; i++) { bloco(5.96, 9 + (i % 2) * .02, .8, i * 6, 4.5, -3, 0xe2e6ea, 1.4, 2.1); bloco(5.96, 2.15, .9, i * 6, 1.075, -2.25, 0xc9cbcc, 1.6, .55);
      bloco(5.96, .16, 1.0, i * 6, 2.2, -2.22, 0xdfe1e3, 2, .1); }
    bloco(60, .55, 1.3, 0, 9.2, -3, 0xb7b9bc, 16, .2);
    for (let i = -5; i <= 5; i++) for (const y of [3.4, 6.4]) mesh(new THREE.CircleGeometry(.065, 14), lam(0x6c6f71), grupo, i * 3 + 1.5, y, -2.595, false);
  }
  for (let i = 0; i < 170; i++) { const x = (r() - .5) * 26, z = -1.6 + r() * 14; if (Math.abs(x) < 2.6 && z < 3.2 && z > -1) continue;
    const m = mesh(new THREE.DodecahedronGeometry(.05 + r() * r() * .3, 0), lam([0x8b7b6a, 0x6e6257, 0x9a9187][i % 3]), s, x, .04, z); m.rotation.set(r() * 3, r() * 3, r() * 3); m.scale.y = .6; }
  for (let i = 0; i < 170; i++) { const x = (r() - .5) * 18, z = -1.7 + r() * 9; const m = mesh(CYL(.005, .009, .18 + r() * .45, 4), lam([0xa89058, 0x8a7040, 0xb9a36e][i % 3]), s, x, .02 + r() * .03, z, false); m.rotation.set(Math.PI / 2, 0, r() * 6.3); }
  return { grupo, chao };
}
