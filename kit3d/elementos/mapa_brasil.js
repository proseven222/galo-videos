// Mapa 3D do Brasil com mar, anéis e árvores. brasil(s, noEdge) -> {map, rings, rng}
function brasil(s, noEdge) {
  const LL = [[-60,5],[-52,4],[-50,0],[-44,-2.5],[-38.5,-3.7],[-35,-5.5],[-35,-9],[-39,-13],[-39,-18],[-41,-22],[-45,-23.5],[-48.5,-26],[-50,-30],[-53.5,-33.7],[-57.5,-30],[-54,-27],[-54.5,-24],[-58,-20],[-58,-17],[-60.5,-16],[-60.5,-13],[-65,-11],[-70,-11],[-73.8,-7.5],[-70,-4],[-69.5,0],[-66,1],[-64,4]];
  const sh = new THREE.Shape(); LL.forEach(([lo, la], i) => { const x = (lo + 54) * .112, y = (la + 14) * .112; i ? sh.lineTo(x, y) : sh.moveTo(x, y); });
  const map = new THREE.Group(); s.add(map);
  const ext = new THREE.ExtrudeGeometry(sh, { depth: .45, bevelEnabled: true, bevelSize: .07, bevelThickness: .08, bevelSegments: 2 });
  const land = mesh(ext, [toon(0x35b85f), toon(0xf2c230)], map, 0, 0, 0); land.rotation.x = -Math.PI / 2;
  mesh(new THREE.CircleGeometry(9, 64), toon(0x1477a8), s, 0, -.12, 0, false).rotation.x = -Math.PI / 2;
  const rings = [2.9, 3.6, 4.4].map(rad => { const m = mesh(new THREE.TorusGeometry(rad, .03, 6, 90), flat(0x8fe6e0, { transparent: true, opacity: .6 }), s, 0, -.05, 0, false); m.rotation.x = Math.PI / 2; noEdge.push(m); return m; });
  const r = R(21); for (let i = 0; i < 46; i++) { const lo = -66 + r() * 24, la = -20 + r() * 19; const tr = mesh(new THREE.ConeGeometry(.1, .32, 7), toon(r() > .5 ? 0x1c8a44 : 0x27a355), map, (lo + 54) * .112, .66, -(la + 14) * .112); }
  return { map, rings, rng: r };   // rng: continua a mesma sequência aleatória
}
