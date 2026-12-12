// usa: lua chamas mula vila mapa_brasil
// duracao: 5
// Teste de 12/12/2026: abertura do vídeo 28 (mula sem cabeça), 0–5 s
// ── cena da vila (planos A e B) ──
const village = (() => {
  const s = new THREE.Scene(), noEdge = []; s.fog = new THREE.Fog(0x45307a, 16, 60);
  sky(s, 0x10123e, 0x45307a, 0xd2517e); stars(s, noEdge);
  s.add(new THREE.AmbientLight(0x8f86e0, 1.35));
  const sun = new THREE.DirectionalLight(0x9fc4ff, 1.5); sun.position.set(-6, 10, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: .5, far: 60 }); sun.shadow.bias = -.001; sun.shadow.normalBias = .04; s.add(sun);
  mesh(new THREE.PlaneGeometry(400, 400), toon(0x1d5c5c), s, 0, -.02, 0, false).rotation.x = -Math.PI / 2;
  mesh(new THREE.PlaneGeometry(400, 3.6), toon(0x9c6b4a), s, 0, .005, 0, false).rotation.x = -Math.PI / 2;
  // morros
  const hills = new THREE.Group(); s.add(hills); const r = R(9);
  for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; const d = 48 + r() * 10; const m = mesh(SPH(9 + r() * 8, 18, 12), toon(i % 2 ? 0x27306e : 0x323a82), hills, Math.cos(a) * d, -3, Math.sin(a) * d, false); m.scale.y = .55 + r() * .4; }
  // faixa que corre (casas, palmeiras, pedras)
  const P = 36, strip = [], near = [];
  for (let k = -1; k <= 1; k++) for (const side of [-1, 1]) {
    const gr = new THREE.Group(); s.add(gr); const rr = R(side < 0 ? 31 : 57);
    const front = new THREE.Group(); gr.add(front); if (side > 0) near.push(front);
    const cols = [0xf26d5b, 0xffc14d, 0x35b8b0, 0x6f8ef0, 0xf59ac0, 0x8fd06c], roofs = [0x9c2f2a, 0xc4532b, 0x7a2f5c];
    for (let i = 0; i < 9; i++) { const x = -P / 2 + i * 4 + rr(); const z = side * (5.6 + rr() * 2.2);
      if (side < 0 && i === 5) chapel(gr, x, z - 1.2, noEdge);
      else if (i % 3 === 2) palm(front, x, z + side * .4, 3.2 + rr() * 1.6, 11 + i);
      else { const h = house(side > 0 ? front : gr, x, z, 2 + rr() * .8, 1.8 + rr() * 1.1, cols[(i + (side > 0 ? 2 : 0)) % 6], roofs[i % 3], noEdge); if (side > 0) h.rotation.y = Math.PI; } }
    for (let i = 0; i < 70; i++) { const m = mesh(new THREE.DodecahedronGeometry(.05 + rr() * .12), toon(rr() > .5 ? 0xc58f66 : 0x2f8a6a), gr, (rr() - .5) * P, .05, side * (.8 + rr() * 2.6)); m.rotation.set(rr() * 3, rr() * 3, 0); }
    strip.push({ gr, k });
  }
  const mn = mule(s, noEdge); const moons = new THREE.Group(); s.add(moons);
  moon(s, -22, 27, -62, noEdge);
  const moon2 = new THREE.Group(); s.add(moon2); moon(moon2, -62, 24, 12, noEdge);
  const dust = []; const rd = R(3); for (let i = 0; i < 46; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOT, color: 0xd9a57a, transparent: true, depthWrite: false })); s.add(m); noEdge.push(m); dust.push({ m, k: rd(), p: rd(), z: rd() - .5 }); }
  const trail = []; for (let i = 0; i < 40; i++) { const sp = glow(s, i % 2 ? 0xff7a1a : 0xffc23a, .25, 1, noEdge); trail.push({ sp, k: rd(), p: rd(), z: rd() - .5 }); }
  return { s, noEdge, mn, near, upd(t) {
    const off = (t * 9) % P; for (const q of strip) q.gr.position.x = q.k * P - off;
    mn.run(t);
    for (const d of dust) { const a = (t * 2.2 + d.p) % 1; d.m.position.set(-.6 - a * 3.6 - d.k, .1 + a * (.6 + d.k), d.z * 1.3); const sz = .3 + a * 1.2; d.m.scale.set(sz, sz, 1); d.m.material.opacity = (1 - a) * .5; }
    for (const q of trail) { const a = (t * 1.6 + q.p) % 1; q.sp.position.set(1.3 - a * 5.5, 3.3 + a * .9 + Math.sin(a * 9 + q.k * 6) * .35, q.z * .9); q.sp.material.opacity = 1 - a; q.sp.scale.setScalar(.12 + q.k * .24); }
  } };
})();

// ── cena do mapa do Brasil (plano C) ──
const brazil = (() => {
  const s = new THREE.Scene(), noEdge = []; sky(s, 0x0b2a5c, 0x1f6fa8, 0x6fd3d0); stars(s, noEdge);
  s.add(new THREE.AmbientLight(0xbfc4ff, 1.5)); const sun = new THREE.DirectionalLight(0xfff1d0, 1.6); sun.position.set(-4, 10, 6); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .04; s.add(sun);
  const { rings, rng: r } = brasil(s, noEdge);
  const mn = mule(s, noEdge); mn.root.scale.setScalar(.56);
  const trail = []; for (let i = 0; i < 90; i++) { const sp = glow(s, i % 2 ? 0xff6a00 : 0xffd23a, .3, 1, noEdge); trail.push({ sp, i, k: r() }); }
  const path = a => V3(Math.cos(a) * 1.3, .55, Math.sin(a) * 1.05);
  return { s, noEdge, mn, upd(t) {
    const a = 1.9 - t * 1.55, p = path(a), q = path(a - .06); mn.run(t); mn.root.position.copy(p); mn.root.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x);
    for (const d of trail) { const lag = d.i / 90 * 2.4; const c = path(a + lag); d.sp.position.set(c.x + (d.k - .5) * .25, .62 + (1 - d.i / 90) * .15 + Math.sin(t * 9 + d.i) * .05, c.z + (d.k - .5) * .25); d.sp.scale.setScalar((1 - d.i / 90) * .55 + .08); d.sp.material.opacity = 1 - d.i / 90; }
    rings.forEach((m, i) => m.scale.setScalar(1 + .04 * Math.sin(t * 3 - i)));
  } };
})();

// ── planos ──
function shot(t) {
  const shake = (a, k) => V3(Math.sin(t * 61) * a * k, Math.cos(t * 47) * a * k, 0);
  village.near.forEach(o => o.visible = t >= 1.45);
  if (t < 1.45) {                                 // A: do fogo ao galope
    village.upd(t); const k = eOut(t / 1.0), u = t / 1.45;
    const pos = lv(V3(5.6, 2.4, 6.2), V3(3.8, 1.7, 10.4), k).add(V3(-u * .9, 0, 0)).add(shake(.07, Math.exp(-t * 5)));
    look(pos, lv(V3(1.25, 3.15, 0), V3(.25, 2.3, 0), k), 44, lerp(-.11, -.015, k)); render3d(village);
  } else if (t < 3.25) {                          // B: investida de frente e pescoço em chamas
    village.upd(t); const a = t - 1.45, up = eIO((a - .45) / .6);
    village.mn.fire.upd(t, 1.0 + .45 * Math.exp(-a * 3), -1);
    const p1 = lv(V3(10.6, 1.15, 2.9), V3(8.6, 1.3, 2.2), eOut(a / .5)), p2 = lv(V3(5.0, 4.9, 3.6), V3(4.2, 4.6, 2.9), clamp((a - 1.0) / .8));
    look(lv(p1, p2, up).add(shake(.09, Math.exp(-a * 6) + .12)), lv(V3(.8, 2.5, 0), V3(1.4, 3.0, 0), up), lerp(44, 42, up), lerp(.07, -.05, up)); render3d(village);
  } else {                                        // C: mapa do Brasil
    const a = t - 3.25; brazil.upd(a); const k = eOut(a / 1.2), ang = -.45 + a * .22;
    const d = lerp(19, 12.6, k);
    look(V3(Math.sin(ang) * d * .62, d * .74, Math.cos(ang) * d * .68), V3(0, 1.75, .25), 40, lerp(.09, 0, k)); render3d(brazil);
  }
}

const CAPS = [[0, 1.25, ['ESTA', 'MULA', 'GALOPA'], [0, .35, .65]], [1.25, 2.0, ['EM', 'CHAMAS'], [1.25, 1.48], '#ff4d4d'], [2.0, 2.95, ['SEM', 'CABEÇA'], [2.0, 2.35]], [3.45, 4.22, ['É', 'UMA', 'DAS'], [3.45, 3.62, 3.9]], [4.22, 4.75, ['LENDAS', 'MAIS'], [4.22, 4.55]], [4.75, 5.01, ['CONHECIDAS', 'DO'], [4.75, 4.97]]];
function overlay(t) {
  const v = g.createRadialGradient(540, 930, 560, 540, 960, 1250); v.addColorStop(0, 'rgba(8,4,24,0)'); v.addColorStop(1, 'rgba(8,4,24,.55)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  for (const c of [1.45, 3.25]) { const a = t - c; if (a >= 0 && a < .22) { g.fillStyle = `rgba(255,${c < 2 ? 170 : 255},${c < 2 ? 60 : 255},${.6 * (1 - a / .22)})`; g.fillRect(0, 0, W, H); } }
  if (t < 2.95) { const pop = 1 + .09 * (1 - eOut(t / .18)); g.save(); g.globalAlpha = t > 2.75 ? clamp((2.95 - t) / .2) : 1; g.translate(540, 432); g.scale(pop, pop); txt('MULA EM CHAMAS', 0, -78, 128, '#fff', 17); txt('E SEM CABEÇA?', 0, 80, 128, '#ffd000', 17); g.restore(); }
  else { const k = eOut((t - 2.95) / .18); g.save(); g.translate(540, 455); g.rotate(-.03); g.scale(lerp(.6, 1, k), lerp(.6, 1, k));
    g.fillStyle = '#ffb347'; g.fillRect(-370, -150, 740, 135); g.fillRect(-300, -8, 600, 135); g.font = '96px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1b0d18'; g.fillText('COMO SE QUEBRA', 0, -80); g.fillText('A MALDIÇÃO?', 0, 62); g.restore(); }
  for (const [a, b, words, starts, col] of CAPS) if (t >= a && t < b) { let idx = 0; starts.forEach((s, i) => { if (t >= s) idx = i; }); caption(words, idx, col && idx === 1 ? col : null, lerp(.82, 1, eOut((t - a) / .11))); }
  if (logo.complete) { g.save(); g.globalAlpha = .85; const w = 170; g.drawImage(logo, W - w - 44, 118, w, w * logo.height / logo.width); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(90, 1645, 900, 8); g.fillStyle = '#ffd000'; g.fillRect(90, 1645, 900 * t / 48.83, 8);
}
window.drawFrame = f => { const t = f / FPS; shot(t); g.drawImage(gl.domElement, 0, 0, W, H); overlay(t); };
document.fonts.load('100px Anton').then(() => logo.decode()).then(() => { window.READY = true; });
