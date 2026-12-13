// tenda(pai, cor, noEdge) , cartaz(pai, texto, cor) , balaoFala(pai, noEdge, texto, cor) , aviaoPapel(pai) , faixaTexto(w, h, desenha) : adereços de protesto e de grafismo animado
function faixaTexto(w, h, d) { const c = document.createElement('canvas'); c.width = w; c.height = h; d(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t; }
function tenda(parent, cor = 0xff8a2a, noEdge = []) {
  const g_ = new THREE.Group(); parent.add(g_);
  const pano = new THREE.MeshToonMaterial({ color: cor, gradientMap: GRAD, side: THREE.DoubleSide, flatShading: true });
  const escuro = toon(new THREE.Color(cor).multiplyScalar(.55).getHex());
  const corpo = mesh(new THREE.SphereGeometry(1, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), pano, g_); corpo.scale.set(1.55, 1.6, 1.25); corpo.rotation.y = Math.PI / 8;
  const base = mesh(new THREE.CircleGeometry(1, 8), escuro, g_, 0, .03, 0, false); base.rotation.x = -Math.PI / 2; base.rotation.z = Math.PI / 8; base.scale.set(1.58, 1.28, 1);
  // varas cruzadas
  for (const a of [.62, -.62]) { const v = mesh(new THREE.TorusGeometry(1, .022, 8, 40, Math.PI), toon(0xdfe6f2), g_); v.rotation.y = a; v.scale.set(a > 0 ? 1.52 : 1.52, 1.63, 1.4); }
  // porta em arco (calota colada à lona), janela, espias e estacas
  const calota = (r, abre, alto, m) => { const c = mesh(new THREE.SphereGeometry(r, 16, 12, Math.PI / 2 - abre, abre * 2, alto, Math.PI / 2 - alto), m, g_, 0, 0, 0, false); c.scale.copy(corpo.scale); noEdge.push(c); return c; };
  calota(1.012, .5, .66, new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(.45), side: THREE.DoubleSide }));
  calota(1.022, .4, .78, new THREE.MeshBasicMaterial({ color: 0x2a1830, side: THREE.DoubleSide }));
  calota(1.03, .025, .8, new THREE.MeshBasicMaterial({ color: 0xffe2a0 }));
  const faixa = mesh(new THREE.TorusGeometry(1, .03, 6, 60), toon(0xfff3e0), g_, 0, .2, 0); faixa.rotation.x = Math.PI / 2; faixa.scale.set(1.54, 1.245, 1);
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const a = V3(sx * .9, .95, sz * .7), b = V3(sx * 2.0, .02, sz * 1.45); bone(g_, .014, .014, toon(0xf4f1e8))(a, b); mesh(CYL(.04, .02, .22, 6), toon(0xffd23a), g_, b.x, .08, b.z).rotation.z = sx * .4; }
  return g_;
}
function cartaz(parent, linhas, cor = 0xfff3d6, tinta = '#1c1420') {
  const g_ = new THREE.Group(); parent.add(g_);
  mesh(CYL(.045, .045, 1.5, 8), toon(0x8a5a30), g_, 0, -.55, 0);
  const tex = faixaTexto(512, 384, (q, w, h) => { q.fillStyle = '#' + new THREE.Color(cor).getHexString(); q.fillRect(0, 0, w, h); q.strokeStyle = tinta; q.lineWidth = 16; q.strokeRect(14, 14, w - 28, h - 28); q.fillStyle = tinta; q.textAlign = 'center'; q.textBaseline = 'middle';
    if (linhas === 'casa') { q.beginPath(); q.moveTo(256, 62); q.lineTo(430, 190); q.lineTo(390, 190); q.lineTo(390, 320); q.lineTo(122, 320); q.lineTo(122, 190); q.lineTo(82, 190); q.closePath(); q.fill(); q.fillStyle = '#' + new THREE.Color(cor).getHexString(); q.fillRect(222, 224, 68, 96); }
    else linhas.forEach((l, i) => { q.font = '132px Anton'; q.fillText(l, w / 2, h / 2 + (i - (linhas.length - 1) / 2) * 140 + 8, w - 60); }); });
  const face = new THREE.MeshBasicMaterial({ map: tex, color: 0xe8e4e0 }), lado = toon(cor);
  mesh(BOX(1.5, 1.12, .07), [lado, lado, lado, lado, face, lado], g_, 0, .66, 0);
  return g_;
}
function balaoFala(parent, noEdge, texto, cor = 0xffffff, tinta = '#1c1420') {
  const g_ = new THREE.Group(); parent.add(g_);
  const tex = faixaTexto(512, 420, (q, w, h) => { const c = '#' + new THREE.Color(cor).getHexString(); q.lineJoin = 'round'; q.strokeStyle = '#140a14'; q.lineWidth = 18; q.fillStyle = c;
    q.beginPath(); q.roundRect(20, 20, 472, 300, 90); q.stroke(); q.fill(); q.beginPath(); q.moveTo(130, 312); q.lineTo(96, 404); q.lineTo(230, 314); q.closePath(); q.stroke(); q.fill(); q.fillRect(140, 290, 80, 26);
    q.fillStyle = tinta; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = (texto.length > 3 ? 150 : 210) + 'px Anton'; q.fillText(texto, w / 2, 178, 420); });
  const m = mesh(new THREE.PlaneGeometry(1.6, 1.31), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }), g_, 0, 0, 0, false); noEdge.push(m);
  return g_;
}
function aviaoPapel(parent) {
  const g_ = new THREE.Group(); parent.add(g_); const mat = c => new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD, side: THREE.DoubleSide });
  const tri = (a, b, c, cor) => { const geo = new THREE.BufferGeometry().setFromPoints([V3(...a), V3(...b), V3(...c)]); geo.computeVertexNormals(); mesh(geo, mat(cor), g_); };
  tri([1.1, 0, 0], [-.8, .08, -.75], [-.55, 0, 0], 0xffffff); tri([1.1, 0, 0], [-.55, 0, 0], [-.8, .08, .75], 0xf2f6ff); tri([1.1, 0, 0], [-.55, 0, 0], [-.7, -.42, 0], 0xc4d4ee);
  return g_;
}
