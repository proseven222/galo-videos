// iberia(s, noEdge) -> {map, upd(t, k)}: mapa em relevo da Península Ibérica com Portugal e Galiza em destaque (k 0..1 levanta-os)
function iberia(s, noEdge) {
  const P = ([lo, la]) => [(lo + 4) * .5, (la - 40) * .62];
  const forma = pts => { const sh = new THREE.Shape(); pts.map(P).forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); return sh; };
  const tudo = [[-9.3,43.0],[-8.0,43.75],[-5.7,43.6],[-3.0,43.45],[-1.75,43.37],[.7,42.8],[3.2,42.4],[3.0,41.9],[.9,41.0],[-.3,39.5],[.2,38.75],[-.7,37.6],[-2.2,36.75],[-4.4,36.7],[-5.6,36.0],[-6.4,36.8],[-7.4,37.2],[-8.9,37.0],[-8.8,38.4],[-9.5,38.75],[-8.9,39.7],[-8.65,41.15],[-8.85,41.9],[-8.9,42.3]];
  const pt = [[-8.85,41.9],[-8.2,42.1],[-6.6,41.95],[-6.2,41.6],[-6.85,41.0],[-6.9,40.0],[-7.5,39.65],[-7.0,39.0],[-7.3,38.4],[-7.1,38.0],[-7.4,37.2],[-8.9,37.0],[-8.8,38.4],[-9.5,38.75],[-8.9,39.7],[-8.65,41.15]];
  const gz = [[-9.3,43.0],[-8.0,43.75],[-7.0,43.55],[-6.85,43.0],[-7.05,42.5],[-6.75,42.0],[-8.2,42.1],[-8.85,41.9],[-8.9,42.3]];
  const map = new THREE.Group(); s.add(map);
  const terra = (pts, cor, lado, alt, y) => { const m = mesh(new THREE.ExtrudeGeometry(forma(pts), { depth: alt, bevelEnabled: true, bevelSize: .04, bevelThickness: .05, bevelSegments: 2 }), [toon(cor), toon(lado)], map, 0, y, 0); m.rotation.x = -Math.PI / 2; return m; };
  terra(tudo, 0xb7a58c, 0x7d6c58, .25, 0);
  const a = terra(pt, 0x35b85f, 0xf2c230, .4, .1), b = terra(gz, 0x2fc4c0, 0xf2c230, .4, .1);
  mesh(new THREE.CircleGeometry(60, 64), toon(0x1477a8), s, 0, -.12, 0, false).rotation.x = -Math.PI / 2;
  const rings = [3.4, 4.3, 5.3].map(rad => { const m = mesh(new THREE.TorusGeometry(rad, .025, 6, 90), flat(0x8fe6e0, { transparent: true, opacity: .55 }), s, -.3, -.05, 0, false); m.rotation.x = Math.PI / 2; noEdge.push(m); return m; });
  const pins = [[-8.4,41.3],[-7.9,40.2],[-8.1,38.5],[-8.0,42.9]].map(q => { const [x, y] = P(q); const g_ = glow(map, 0xffe27a, .7, .95, noEdge); g_.position.set(x, 1.1, -y); return g_; });
  return { map, upd(t, k = 1) { a.position.y = .08 + .28 * eOut(k); b.position.y = .08 + .28 * eOut(k * 1.3 - .3);
    pins.forEach((p, i) => { p.material.opacity = clamp(k * 1.6 - i * .2); p.scale.setScalar(.55 + .25 * Math.sin(t * 6 + i)); }); rings.forEach((m, i) => m.scale.setScalar(1 + .035 * Math.sin(t * 3 - i))); } };
}
