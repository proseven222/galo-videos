// Estádio à noite em 3D (three.js): relva, baliza, bancadas com público, holofotes. estadio(W,H) -> {draw(vista), projetar(x,y,z)}
function estadio(canvas) {
  const R = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(9);
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  gl.setSize(1080, 1920, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  gl.outputColorSpace = THREE.SRGBColorSpace; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15;
  const s = new THREE.Scene(); s.fog = new THREE.Fog(0x141c44, 40, 110);
  const cam = new THREE.PerspectiveCamera(50, 1080 / 1920, .1, 500);
  const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .85 }, o));
  const add = (g, m, x = 0, y = 0, z = 0, p = s) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; p.add(q); return q; };
  // céu
  add(new THREE.SphereGeometry(200, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, fog: false,
    vertexShader: 'varying vec3 p; void main(){p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p; void main(){float h=clamp(normalize(p).y*1.6,0.,1.); vec3 a=vec3(.16,.17,.42), b=vec3(.015,.02,.09); gl_FragColor=vec4(mix(a,b,pow(h,.7)),1.);}' }));
  // relva às riscas e linhas
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 2048; const c = cv.getContext('2d');
  for (let i = 0; i < 20; i++) { c.fillStyle = i % 2 ? '#2b8a43' : '#237638'; c.fillRect(0, i * 102.4, 1024, 103); }
  for (let i = 0; i < 26000; i++) { c.fillStyle = R() > .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)'; c.fillRect(R() * 1024, R() * 2048, 2, 5); }
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 9;
  const PX = x => (x + 22) / 44 * 1024, PZ = z => (z + 14) / 56 * 2048; // x -22..22, z -14..42
  const box = (x0, z0, x1, z1) => c.strokeRect(PX(x0), PZ(z0), PX(x1) - PX(x0), PZ(z1) - PZ(z0));
  box(-20, -12, 20, 40); box(-11, -12, 11, -1); box(-6.5, -12, 6.5, -8); c.beginPath(); c.arc(PX(0), PZ(18), 150, 0, 7); c.stroke();
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  add(new THREE.PlaneGeometry(44, 56), std(0xffffff, { map: tx }), 0, 0, 14).rotation.x = -Math.PI / 2;
  add(new THREE.PlaneGeometry(200, 200), std(0x12301f), 0, -.03, 0).rotation.x = -Math.PI / 2;
  // baliza
  const white = std(0xf4f6ff, { emissive: 0x333344 });
  const cyl = (a, b, r = .12) => { const d = b.clone().sub(a); const q = add(new THREE.CylinderGeometry(r, r, d.length(), 12), white); q.position.copy(a).addScaledVector(d, .5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  cyl(V(-4, 0, -12), V(-4, 3.4, -12)); cyl(V(4, 0, -12), V(4, 3.4, -12)); cyl(V(-4.1, 3.4, -12), V(4.1, 3.4, -12));
  cyl(V(-4, 3.4, -12), V(-4, 2.4, -14), .06); cyl(V(4, 3.4, -12), V(4, 2.4, -14), .06);
  const pts = [];
  for (let x = -4; x <= 4.01; x += .4) pts.push(V(x, 3.4, -12), V(x, 2.4, -14), V(x, 2.4, -14), V(x, 0, -14));
  for (let y = 0; y <= 2.41; y += .34) pts.push(V(-4, y, -14), V(4, y, -14), V(-4, y, -12), V(-4, y, -14), V(4, y, -12), V(4, y, -14));
  s.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xcfd6ff, transparent: true, opacity: .55 })));
  // bancadas e público (azul e branco de um lado, vermelho do outro)
  const N = 5200, corpo = new THREE.InstancedMesh(new THREE.BoxGeometry(.42, .55, .3), std(0xffffff), N), cab = new THREE.InstancedMesh(new THREE.SphereGeometry(.17, 8, 6), std(0xffffff), N);
  const o = new THREE.Object3D(), col = new THREE.Color(); let n = 0;
  const gente = (x, y, z, esq) => { if (n >= N) return; o.position.set(x + (R() - .5) * .18, y + .3, z + (R() - .5) * .15); o.updateMatrix(); corpo.setMatrixAt(n, o.matrix);
    corpo.setColorAt(n, col.set(esq ? [0x1757c2, 0xe9efff, 0x1757c2, 0x0d3a8a][R() * 4 | 0] : [0xd3222e, 0xf3f3f3, 0xd3222e, 0x1f8a4c][R() * 4 | 0]));
    o.position.y += .42; o.updateMatrix(); cab.setMatrixAt(n, o.matrix); cab.setColorAt(n, col.set([0xf0c09a, 0xc98e66, 0x8a5a3b, 0xe8b48c][R() * 4 | 0])); n++; };
  for (let k = 0; k < 11; k++) { const y = 1 + k * .8, z = -20 - k * 1.05;
    add(new THREE.BoxGeometry(46, .8, 1.05), std(k % 2 ? 0x2a3160 : 0x20264e), 0, y - .4, z);
    for (let x = -22; x < 22; x += .56) if (Math.abs(x % 7.3) > .5) gente(x, y, z, x < 2);
    for (const lado of [-1, 1]) { const X = lado * (23 + k * 1.05); add(new THREE.BoxGeometry(1.05, .8, 40), std(k % 2 ? 0x2a3160 : 0x20264e), X, y - .4, 0);
      for (let zz = -19; zz < 6; zz += .62) gente(X, y, zz, lado < 0); } }
  corpo.count = cab.count = n; s.add(corpo, cab);
  // cobertura e publicidade lisa (sem marcas)
  add(new THREE.BoxGeometry(50, .5, 8), std(0x0e1230), 0, 12.3, -29);
  for (let i = -5; i <= 5; i++) add(new THREE.BoxGeometry(3.7, .9, .12), std([0x1d4ed8, 0xf2b01e, 0xd3222e, 0x14875a][(i + 8) % 4], { emissive: [0x0a1c55, 0x503a08, 0x450b10, 0x06301f][(i + 8) % 4] }), i * 4, .45, -17);
  // holofotes
  const gc = document.createElement('canvas'); gc.width = gc.height = 256; const g = gc.getContext('2d'); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(210,225,255,.55)'); gr.addColorStop(1, 'rgba(120,150,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const gt = new THREE.CanvasTexture(gc);
  const luz = (x, y, z, tam) => { add(new THREE.CylinderGeometry(.18, .25, y, 8), std(0x3a4170), x, y / 2, z); add(new THREE.BoxGeometry(2.6, 1.3, .3), std(0x222844), x, y, z);
    for (let i = -2; i <= 2; i++) for (let j = 0; j < 2; j++) add(new THREE.SphereGeometry(.17, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), x + i * .46, y - .28 + j * .55, z + .2);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); sp.scale.set(tam, tam, 1); sp.position.set(x, y, z + .6); s.add(sp); };
  luz(-13, 17, -31, 13); luz(13, 17, -31, 13); luz(-27, 15, -8, 10); luz(27, 15, -8, 10);
  s.add(new THREE.HemisphereLight(0xaac0ff, 0x1a3a22, 1.5));
  const sol = new THREE.DirectionalLight(0xfff0d8, 2.2); sol.position.set(9, 18, 10); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 70 }); s.add(sol);
  const rim = new THREE.DirectionalLight(0x7fa0ff, 1.4); rim.position.set(-12, 8, -18); s.add(rim);
  const VISTAS = { bancada: [[0, 2.4, 6], [0, 4.4, -20], 55], lado: [[-9, 3.2, 1], [1.5, 2.6, -16], 52], baliza: [[0, 2.6, 3.5], [0, 2.3, -13], 48], alto: [[11, 11, 10], [-1, 0, -14], 52], centro: [[0, 7, 14], [0, 2, -18], 50] };
  return {
    draw(v) { const [p, a, f] = VISTAS[v]; cam.position.set(...p); cam.fov = f; cam.updateProjectionMatrix(); cam.lookAt(...a); cam.updateMatrixWorld(); gl.render(s, cam); },
    projetar(x, y, z) { const q = new THREE.Vector3(x, y, z).project(cam); return [(q.x + 1) / 2 * 1080, (1 - q.y) / 2 * 1920]; }
  };
}
