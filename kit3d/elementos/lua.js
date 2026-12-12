// moon(cena, x, y, z, noEdge): lua com crateras e halo
function moon(scene, x, y, z, noEdge) { const m = mesh(new THREE.CircleGeometry(9, 48), flat(0xffeaa0), scene, x, y, z, false); m.lookAt(0, 3, 0); noEdge.push(m);
  for (const [dx, dy, r] of [[-3, 2, 2], [2.5, -1, 1.4], [0, -4, 1]]) { const c = mesh(new THREE.CircleGeometry(r, 24), flat(0xf2d27c), m, dx, dy, .05, false); noEdge.push(c); }
  glow(scene, 0xffc861, 48, .45, noEdge).position.set(x, y, z + 1); }

