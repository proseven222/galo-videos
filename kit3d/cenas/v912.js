// usa: pelo recinto memorial avioneta mar mapa_noroeste
// duracao: 32.14
// Notícia 912 — avioneta na Galiza. CORTES e DUR vêm de tempos.js. Só desenha as cenas;
// título, legendas, etiquetas, som e marca de água são postos por tools/edit. Sóbrio: sem vítimas, sem insígnias, sem matrícula.
let shot = () => {};
const V = a => V3(a[0], a[1], a[2]);
const cam3 = (p, t, fov, roll = 0) => look(V(p), V(t), fov, roll);
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const tela2 = (w, h, d) => { const c = document.createElement('canvas'); c.width = w; c.height = h; d(c.getContext('2d'), w, h); return new THREE.CanvasTexture(c); };

function montar() {
  const nova = (topo, meio, baixo, nev, o = {}) => { const s = new THREE.Scene(), noEdge = []; sky(s, topo, meio, baixo); if (nev != null) s.fog = new THREE.Fog(nev, o.perto || 20, o.longe || 75);
    const h = new THREE.HemisphereLight(o.ceu || 0xcfefff, o.chao || 0x50604a, o.hi == null ? 1.7 : o.hi); s.add(h);
    const d = new THREE.DirectionalLight(o.sol || 0xfff4d8, o.si == null ? 2.0 : o.si); d.position.set(...(o.sp || [-6, 16, 8])); d.castShadow = true; d.shadow.mapSize.set(1536, 1536); const c = d.shadow.camera; c.left = c.bottom = -16; c.right = c.top = 16; c.near = 1; c.far = 60; d.shadow.bias = -.0008; s.add(d);
    const rim = new THREE.DirectionalLight(o.rc || 0x6fd8ff, o.ri == null ? 1.0 : o.ri); rim.position.set(7, 4, -8); s.add(rim); return { s, noEdge, d }; };
  const pousada = (C, ry = -.28) => { const a = avioneta(C.s); a.root.position.set(0, .74, 0); a.root.rotation.set(.13, ry, -.03); return a; };

  // ── A. fundo do mar com a avioneta (gancho, detalhes e fecho) ──
  const A = nova(0x4fa9bd, 0x135f80, 0x061f33, 0x0f4d6c, { perto: 16, longe: 56, ceu: 0x9fd4ee, chao: 0x1f3036, hi: 1.25, sol: 0xd8f0ff, si: 1.35 }); const fA = fundoMar(A.s, A.noEdge); const av = pousada(A);
  const luzA = new THREE.PointLight(0xfff0c0, 0, 9, 1.4); A.s.add(luzA); const haloA = glow(A.s, 0xfff0c0, 3, 0, A.noEdge);
  // lupa (causa por apurar)
  const lupaG = new THREE.Group(); A.s.add(lupaG); mesh(new THREE.TorusGeometry(1.15, .13, 18, 72), new THREE.MeshPhongMaterial({ color: 0xd8ac48, shininess: 90, specular: 0xfff1c0 }), lupaG, 0, 0, 0);
  const vidroL = mesh(new THREE.CircleGeometry(1.1, 64), flat(0xdff8ff, { transparent: true, opacity: .16, depthWrite: false }), lupaG, 0, 0, 0, false); A.noEdge.push(vidroL);
  const brilho = mesh(new THREE.RingGeometry(.82, .93, 40, 1, 1.9, .9), flat(0xffffff, { transparent: true, opacity: .7, depthWrite: false }), lupaG, 0, 0, .02, false); A.noEdge.push(brilho);
  const cabo = new THREE.Group(); cabo.rotation.z = .72; lupaG.add(cabo); mesh(CYL(.15, .18, 1.5, 18), toon(0x6a3c22), cabo, 0, -2.0, 0); mesh(CYL(.18, .18, .24, 18), toon(0xd8ac48), cabo, 0, -1.3, 0);
  const HOOK0 = [3.4, 13.4, 13.6], ALVO0 = [0, 1.45, 0];

  // ── B. lancha à superfície, ao fim do dia ──
  const B = nova(0x0c1f46, 0x3b5d92, 0xf2a860, 0x4a5c80, { perto: 26, longe: 110, ceu: 0xbfd4ff, chao: 0x2a3448, hi: 1.5, sol: 0xffc98a, si: 2.2, sp: [8, 9, 7] });
  const marB = superficie(B.s, B.noEdge, { cor: 0x1a5f86 }); const lB = lancha(B.s, B.noEdge);
  const rastoB = glow(B.s, 0xfff0b8, 5, .5, B.noEdge);

  // ── C. corte do mar: superfície, coluna de água e fundo ──
  const C = nova(0x071a2c, 0x0b2c46, 0x07192a, null, { hi: 1.9, si: 1.9, sp: [-4, 20, 14] });
  const fundoTex = tela2(64, 1024, (q, w, h) => { const g_ = q.createLinearGradient(0, 0, 0, h), y = v => (30 - v) / 46; g_.addColorStop(0, '#16335c'); g_.addColorStop(y(14), '#5d86b4'); g_.addColorStop(y(10.3), '#f3bd7c'); g_.addColorStop(y(9.98), '#35b4cc'); g_.addColorStop(y(6), '#17789c'); g_.addColorStop(y(2), '#0d4766'); g_.addColorStop(y(-3), '#082a42'); g_.addColorStop(1, '#04141f'); q.fillStyle = g_; q.fillRect(0, 0, w, h); });
  const painel = mesh(new THREE.PlaneGeometry(70, 46), new THREE.MeshBasicMaterial({ map: fundoTex, fog: false }), C.s, 0, 7, -7, false); C.noEdge.push(painel);
  const chaoC = new THREE.PlaneGeometry(50, 12, 90, 12); chaoC.rotateX(-Math.PI / 2); { const p = chaoC.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, areiaY(p.getX(i), p.getZ(i)) * .5 - .1); chaoC.computeVertexNormals(); } mesh(chaoC, toon(0x8f8466), C.s, 0, 0, 0, false);
  mesh(BOX(50, 9, .3), toon(0x2e2a22), C.s, 0, -4.7, 5.9, false);
  const rc_ = R(9); for (let i = 0; i < 22; i++) { const q = .2 + rc_() * .6, x = (rc_() - .5) * 18, z = 1.5 + rc_() * 4; const m = mesh(new THREE.DodecahedronGeometry(q, 0), toon([0x5c6a6e, 0x746a58][i % 2]), C.s, x, q * .2, z); m.scale.y = .55; m.rotation.y = rc_() * 3; }
  const linhaGeo = new THREE.PlaneGeometry(50, .16, 160, 1); const linha = mesh(linhaGeo, flat(0xdff8ff), C.s, 0, 10, 0, false); C.noEdge.push(linha); const lb = linhaGeo.attributes.position.array.slice();
  const ondaC = t => { const p = linhaGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, lb[i * 3 + 1] + .14 * Math.sin(lb[i * 3] * 2.1 + t * 3) + .08 * Math.sin(lb[i * 3] * .9 - t * 2)); p.needsUpdate = true; };
  const avC = pousada(C, -.28); avC.root.scale.setScalar(.82); avC.root.position.set(.9, .65, 0);
  const lC = lancha(C.s, C.noEdge); lC.root.scale.setScalar(.6);
  const gr = navioGrua(C.s, C.noEdge); gr.root.scale.setScalar(.66);
  const cabos = [0, 1, 2].map(() => bone(C.s, .035, .035, toon(0xf4f1e8)));
  const mg = mergulhador(C.s, C.noEdge);
  const regua = new THREE.Group(); C.s.add(regua); mesh(BOX(.09, 10, .09), flat(0xffffff), regua, 0, 5, 0, false);
  for (let m = 0; m <= 70; m += 10) { const y = 10 - m / 7; mesh(BOX(m % 20 === 0 || m === 70 ? .6 : .32, .08, .08), flat(0xffffff), regua, .25, y, 0, false); }
  regua.traverse(o => { if (o.isMesh) C.noEdge.push(o); });
  const rotM = [[0, '0 m'], [20, '20 m'], [40, '40 m']].map(([m, t]) => { const r_ = rotulo(C.s, C.noEdge, t, .62); r_.position.set(0, 10 - m / 7 + (m ? 0 : .5), 0); return [r_, m]; });
  const r70 = rotulo(C.s, C.noEdge, '70 m', 1.0, '#ffd21a');
  const feixe = new THREE.Mesh(new THREE.ConeGeometry(2.3, 9.4, 30, 1, true), flat(0xfff0b8, { transparent: true, opacity: .14, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); C.s.add(feixe); C.noEdge.push(feixe);
  const bolC = Array.from({ length: 16 }, (_, i) => { const m = mesh(SPH(.05 + (i % 4) * .025, 10, 8), flat(0xdffaff, { transparent: true, opacity: .6, depthWrite: false }), C.s, 0, 0, 0, false); C.noEdge.push(m); return m; });

  // ── D. mapa ──
  const D = nova(0x0b2a4a, 0x10507f, 0x1a6a94, null, { hi: 1.45, si: 1.25, ri: .5, sp: [-5, 14, 6] }); const mp = mapaNoroeste(D.s, D.noEdge);
  const pMaia = mp.pino(-8.62, 41.27, 'MAIA'), pOia = mp.pino(-8.93, 42.00, 'OIA');
  const rota = new THREE.QuadraticBezierCurve3(mp.pos(-8.62, 41.27, .75), mp.pos(-9.12, 41.6, 1.25), mp.pos(-8.93, 42.0, .72));
  const tubo = new THREE.TubeGeometry(rota, 120, .045, 8); const nIdx = tubo.index.count; mesh(tubo, flat(0xffffff), D.s, 0, 0, 0, false);
  const mini = avioneta(D.s); mini.root.scale.setScalar(.17);
  const ondasD = [0, 1, 2].map(() => { const m = mesh(new THREE.TorusGeometry(.3, .022, 8, 60), flat(0xffe27a, { transparent: true, depthWrite: false }), D.s, 0, 0, 0, false); m.rotation.x = Math.PI / 2; m.position.copy(mp.pos(-8.93, 42.0, .2)); D.noEdge.push(m); return m; });

  // ── E. calendário ──
  const E = nova(0x06101f, 0x12365a, 0x0a2440, null, { hi: 1.9, si: 1.6, sp: [-3, 6, 9] });
  const SEM = ['DOMINGO', 'SEGUNDA-FEIRA', 'TERÇA-FEIRA', 'QUARTA-FEIRA', 'QUINTA-FEIRA', 'SEXTA-FEIRA', 'SÁBADO'];
  const folhas = SEM.map((d, i) => folha(E.s, texFolha(String(6 + i), 'DEZEMBRO', d), 2.0));
  const poE = Array.from({ length: 60 }, (_, i) => { const r = R(300 + i); return { sp: glow(E.s, 0x9fd6ff, .05 + r() * .09, .5, E.noEdge), x: (r() - .5) * 8, y: r() * 8, z: -r() * 5, f: r() * 9 }; });

  // ── F. buscas vistas de cima ──
  const F = nova(0x0b2a4a, 0x14608c, 0x1a78a8, null, { hi: 1.4, si: 1.4, sp: [-8, 14, 5] });
  const marF = superficie(F.s, F.noEdge, { cor: 0x13739f, amp: .5 });
  const bar = [lancha(F.s, F.noEdge), lancha(F.s, F.noEdge)]; bar.forEach(b => { b.root.scale.setScalar(.5); b.foco.visible = false; b.radar.visible = false; });
  const aneis = bar.map(() => [0, 1, 2].map(() => { const m = mesh(new THREE.TorusGeometry(1, .02, 8, 72), flat(0xbdf4ff, { transparent: true, depthWrite: false }), F.s, 0, 0, 0, false); m.rotation.x = Math.PI / 2; F.noEdge.push(m); return m; }));
  const esteiras = bar.map(() => [-1, 1].map(s_ => { const m = mesh(BOX(.12, .02, 7), flat(0xdff8ff, { transparent: true, opacity: .45, depthWrite: false }), F.s, 0, .32, 0, false); F.noEdge.push(m); return m; }));

  // ── G. no escuro, um foco à procura ──
  const G = nova(0x06192c, 0x06233a, 0x020b14, 0x041420, { perto: 16, longe: 50, hi: .42, si: .25, ri: .6 }); const fG = fundoMar(G.s, G.noEdge, { bolhas: 14, seed: 31 }); pousada(G);
  const spot = new THREE.SpotLight(0xfff0c8, 420, 40, .2, .45, 1.5); spot.position.set(7, 13, 8); spot.castShadow = true; G.s.add(spot, spot.target);
  const coneG = new THREE.Mesh(new THREE.ConeGeometry(2.4, 17.6, 30, 1, true), flat(0xfff0b8, { transparent: true, opacity: .075, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); coneG.geometry.translate(0, -8.8, 0); G.s.add(coneG); G.noEdge.push(coneG);

  // ── H. três flores no mar, ao pôr do sol ──
  const H_ = nova(0x2a2f66, 0xc2607a, 0xffc36a, 0xb8707a, { perto: 22, longe: 90, ceu: 0xffd6c0, chao: 0x2a3448, hi: 1.7, sol: 0xffb070, si: 1.9, sp: [2, 7, -9] });
  const marH = superficie(H_.s, H_.noEdge, { cor: 0x2c5d80, amp: .6 }); const sol = mesh(SPH(3.2, 30, 20), flat(0xffe3a0), H_.s, 0, -.6, -46, false); H_.noEdge.push(sol); const solG = glow(H_.s, 0xffb060, 26, .7, H_.noEdge); solG.position.set(0, .5, -45);
  const flores = [[-1.4, -.2, 1.15], [.6, -2.4, 1.0], [1.3, .9, 1.1]].map(([x, z, s_]) => { const f = flutuante(H_.s, s_); const an = mesh(new THREE.TorusGeometry(1, .012, 6, 64), flat(0xfff0d8, { transparent: true, depthWrite: false }), H_.s, 0, 0, 0, false); an.rotation.x = Math.PI / 2; H_.noEdge.push(an); return { f, an, x, z }; });

  // ── auxiliares de cena ──
  const corte = (t, modo) => { ondaC(t); feixe.visible = modo === 'feixe'; mg.root.visible = modo === 'mergulho' || modo === 'fundo'; lC.root.visible = modo !== 'grua'; gr.root.visible = modo === 'grua'; cabos.forEach((c, i) => { });
    regua.visible = modo === 'mergulho'; rotM.forEach(([r_]) => r_.visible = regua.visible); r70.visible = modo === 'mergulho'; lC.upd(t); lC.foco.visible = false;
    lC.root.position.set(1.0, 10.05 + .09 * Math.sin(t * 2.3), 0); lC.root.rotation.z = .025 * Math.sin(t * 1.7);
    bolC.forEach((b, i) => { const k = (t * .24 + i / 16) % 1; b.position.set(.9 + .35 * Math.sin(t * 3 + i * 2) + (i % 3 - 1) * .5, 1.3 + k * 6, .8); });
    renderCena(C); };
  const renderCena = sc => render3d(sc);

  const PLANOS = [
    // 1A: a avioneta pousada no fundo (gancho)
    (t, u) => { fA.upd(t); lupaG.visible = false; luzA.intensity = 0; haloA.material.opacity = 0; const k = eOut(t / .9), sh = Math.exp(-t * 7) * .35;
      cam3([HOOK0[0] * lerp(.8, 1, k) + Math.sin(t * 70) * sh, HOOK0[1] * lerp(.82, 1, k) + Math.cos(t * 55) * sh, HOOK0[2] * lerp(.8, 1, k)], mix3([0, 1.5, 0], ALVO0, k), 36, lerp(-.1, 0, k)); render3d(A); },
    // 1B: mais perto, a rodar à volta
    (t, u) => { fA.upd(t); lupaG.visible = false; const k = eIO(u); cam3(mix3([8.6, 7.2, 9.6], [11.4, 7.6, 5.4], k), [.35, 1.15, -.1], 33, .04); render3d(A); },
    // 2A: a lancha, com o foco sobre a água
    (t, u) => { marB.upd(t); lB.upd(t); const y = marB.alt(0, 0, t) * .7; lB.root.position.set(lerp(-.9, .3, u), y + .12, 0); lB.root.rotation.set(.02 * Math.sin(t * 2), -.28, .03 * Math.sin(t * 1.6));
      lB.foco.rotation.set(0, lerp(-.5, .35, eIO(u)), -.6); rastoB.position.set(3.4 + 2.2 * u, .5, 1.6 - u);
      cam3(mix3([7.4, 3.6, 19], [6.2, 3.3, 17.4], u), [.35, 1.95, 0], 34); render3d(B); },
    // 2B: corte: a lancha à superfície e a avioneta no fundo
    (t, u) => { mg.root.visible = false; feixe.position.set(1.0, 5.5, 0); feixe.rotation.z = .03 * Math.sin(t * 2.4); avC.root.position.set(.9, .65, 0); avC.root.rotation.set(.13, -.28, -.035); gr.root.visible = false; cabos.forEach(c => c(V3(0, -9, 0), V3(0, -9.01, 0)));
      cam3([0, 2.4, lerp(41, 36, eIO(u))], [0, lerp(2.9, 2.5, u), 0], 30); corte(t, 'feixe'); },
    // 2C: a lancha de frente
    (t, u) => { marB.upd(t); lB.upd(t); const y = marB.alt(0, 0, t) * .7; lB.root.position.set(0, y + .12, 0); lB.root.rotation.set(.025 * Math.sin(t * 2.2), -1.05, .035 * Math.sin(t * 1.7));
      lB.foco.rotation.set(0, .2 * Math.sin(t * 2), -.48); rastoB.position.set(1.5, .4, 4.5);
      cam3(mix3([.8, 3.0, 17], [-.4, 2.7, 14.5], u), [0, 2.0, 0], 33); render3d(B); },
    // 3A: a cabina, com uma luz calma
    (t, u) => { fA.upd(t); lupaG.visible = false; const x = lerp(2.6, .9, eIO(u)); luzA.position.set(x, 2.9, 1.9); luzA.intensity = 3.2; haloA.position.set(x, 2.3, 1.2); haloA.material.opacity = .14;
      cam3(mix3([8.6, 4.6, 8.4], [7.4, 4.0, 7.0], eIO(u)), [.9, 1.2, .4], 31, -.03); render3d(A); },
    // 3B: ao longe, no fundo do mar
    (t, u) => { fA.upd(t); lupaG.visible = false; luzA.intensity = 0; haloA.material.opacity = 0; cam3(mix3([6, 13, 21], [8, 17, 28], eIO(u)), [0, 1.0, 0], 36, .03); render3d(A); },
    // 3C: Oia no mapa
    (t, u) => { mp.mar.upd(t); tubo.setDrawRange(0, 0); mini.root.visible = false; mp.nomes.forEach(n => n.visible = false); pMaia.visible = false; pOia.visible = true; pOia.scale.setScalar(1 + .06 * Math.sin(t * 6));
      ondasD.forEach((m, i) => { const q = (t * .9 + i / 3) % 1; m.visible = true; m.scale.setScalar(.5 + q * 3); m.material.opacity = 1 - q; });
      const a = mp.pos(-8.82, 42.0, 0), d = lerp(10.5, 8.6, eIO(u)); cam3([a.x, d * .84, a.z + d * .55], [a.x, 0, a.z - .2], 36); render3d(D); },
    // 4A: a rota desde a Maia
    (t, u) => { mp.nomes.forEach(n => n.visible = true); mp.mar.upd(t); const k = eIO(clamp(u * 1.12)) * .9; tubo.setDrawRange(0, Math.floor(nIdx * k / 48) * 48); pMaia.visible = true; pOia.visible = false; ondasD.forEach(m => m.visible = false);
      mini.root.visible = true; const p = rota.getPointAt(k), dir = rota.getTangentAt(Math.max(.001, k)); mini.root.position.copy(p).add(V3(0, .16, 0)); mini.root.rotation.set(0, Math.atan2(-dir.z, dir.x), 0); mini.helices.forEach(h => h.rotation.x = t * 40);
      const a = mp.pos(-8.76, 41.5, 0), d = lerp(19, 16.5, u); cam3([a.x - .2, d * .86, a.z + d * .52], [a.x, 0, a.z - .2], 36); render3d(D); },
    // 4B: perto de Oia
    (t, u) => { mp.nomes.forEach(n => n.visible = false); mp.mar.upd(t); const k = .9 + .1 * eOut(u); tubo.setDrawRange(0, Math.floor(nIdx * k / 48) * 48); pMaia.visible = false; pOia.visible = false; ondasD.forEach(m => m.visible = false);
      mini.root.visible = true; const p = rota.getPointAt(k), dir = rota.getTangentAt(k); mini.root.position.copy(p).add(V3(0, .16, 0)); mini.root.rotation.set(0, Math.atan2(-dir.z, dir.x), 0); mini.helices.forEach(h => h.rotation.x = t * 40);
      const a = mp.pos(-8.95, 41.93, 0), d = lerp(8.4, 7.6, u); cam3([a.x - .5, d * .78, a.z + d * .66], [a.x, .3, a.z], 36, -.03); render3d(D); },
    // 5A: os dias passam: 6 a 12 de dezembro
    (t, u) => { const n = u * 7.6; folhas.forEach((f, i) => { const q = clamp((n - i) * 1.15 - .15), cai = i < 6 ? q : 0, e = cai * cai; f.visible = cai < .98; f.position.set(e * (i % 2 ? 3.6 : -3.6), 3.2 - e * 5.2, -i * .05 + cai * 1.4); f.rotation.set(-.06 - e * .9, -.12 + e * (i % 2 ? .5 : -.5), e * (i % 2 ? -.9 : .9)); f.enrola(.2 + cai); });
      poE.forEach(p => p.sp.position.set(p.x, (p.y + t * .3) % 8, p.z)); cam3(mix3([-.5, 3.4, 15.4], [0, 3.2, 14], u), [0, 3.12, 0], 30, -.02); render3d(E); },
    // 5B: as buscas no mar
    (t, u) => { marF.upd(t); bar.forEach((b, i) => { const d = i ? -1 : 1, x = i ? 1.7 : -1.7, z = d * (2.6 - u * 3.6); b.upd(t); b.root.position.set(x, marF.alt(x, z, t) * .5 + .25, z); b.root.rotation.set(0, d > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
        aneis[i].forEach((m, k) => { const q = (t * .8 + k / 3) % 1; m.position.set(x, .45, z); m.scale.setScalar(1 + q * 3.2); m.material.opacity = (1 - q) * .8; });
        esteiras[i].forEach((m, k) => { const s_ = k ? 1 : -1; m.position.set(x + s_ * .9, .34, z + d * 4.6); m.rotation.y = s_ * d * .12; }); });
      cam3([0, 21, 11], [0, 0, -.2], 34, .05); render3d(F); },
    // 6A: como os encontraram? um foco à procura
    (t, u) => { fG.upd(t); const k = eIO(clamp(u * 1.2)); const alvo = V3(lerp(-5.5, .9, k) + .3 * Math.sin(t * 3), .9, lerp(2.5, .1, k)); spot.target.position.copy(alvo); spot.target.updateMatrixWorld();
      coneG.position.copy(spot.position); coneG.quaternion.setFromUnitVectors(V3(0, -1, 0), alvo.clone().sub(spot.position).normalize());
      cam3(mix3([8.6, 9.6, 14.6], [7.6, 8.2, 12.6], u), [0, 1.3, 0], 35); render3d(G); },
    // 6B: os mergulhadores descem
    (t, u) => { const k = eIO(clamp(u * 1.08)); avC.root.position.set(.9, .65, 0); avC.root.rotation.set(.13, -.28, -.035); mg.root.scale.setScalar(.72); const y = lerp(8.7, 3.3, k), x = lerp(.4, -.9, k); mg.root.position.set(x, y, 1.4); mg.root.rotation.set(.15, .5, Math.PI - .45 + .06 * Math.sin(t * 3)); mg.upd(t);
      regua.position.set(-4.0, 0, 1.0); rotM.forEach(([r_]) => r_.position.x = -2.75); r70.position.set(-2.4, 1.0, 1.4);
      cam3([0, 3.4, lerp(39, 36, u)], [0, lerp(3.2, 2.5, u), 0], 30); corte(t, 'mergulho'); },
    // 6C: a cerca de 70 metros
    (t, u) => { avC.root.position.set(.9, .65, 0); avC.root.rotation.set(.13, -.28, -.035); mg.root.scale.setScalar(.78); mg.root.position.set(-1.45, 2.4 + .1 * Math.sin(t * 3), 2.0); mg.root.rotation.set(.1, .75, Math.PI + 1.95 - .1 * u); mg.upd(t);
      r70.position.set(-2.1, .55, 3.4);
      cam3([.1, 3.0, lerp(28, 25.5, u)], [-.1, 1.55, 0], 30, .02); corte(t, 'fundo'); },
    // 7A: o navio-grua prepara a retirada
    (t, u) => { const sobe = .75 + eIO(u) * 1.9; gr.root.position.set(-1.9, 10.45 + .08 * Math.sin(t * 2), 0); gr.root.rotation.z = .015 * Math.sin(t * 1.6); gr.root.updateMatrixWorld(true);
      const pt = gr.ponta.clone().applyMatrix4(gr.root.matrixWorld); const py = .65 + sobe, px = pt.x; avC.root.position.set(px, py, 0); avC.root.rotation.set(.04, -.2, .02 * Math.sin(t * 2));
      const gancho = V3(px, py + 2.6, 0); cabos[0](pt, gancho); cabos[1](gancho, V3(px - 1.5, py + .8, .3)); cabos[2](gancho, V3(px + 1.3, py + .8, -.3));
      cam3([0, 4.6, lerp(40, 36, u)], [0, lerp(3.6, 4.4, u), 0], 30); corte(t, 'grua'); },
    // 7B: a causa está por apurar
    (t, u) => { fA.upd(t); luzA.intensity = 0; haloA.material.opacity = 0; lupaG.visible = true; const k = eIO(u); cam3([2.5, 13, 16], [.2, 1.2, 0], 34);
      const alvo = V3(lerp(-1.7, 1.7, k), 1.6, .3 * Math.sin(k * 3)); const p = alvo.clone().lerp(cam.position, .3); lupaG.position.copy(p); lupaG.lookAt(cam.position); lupaG.scale.setScalar(.82); render3d(A); },
    // 8A: os nossos sentimentos às famílias
    (t, u) => { marH.upd(t * .6); flores.forEach(({ f, an, x, z }, i) => { const y = marH.alt(x, z, t * .6); f.position.set(x, y + .06, z); f.rotation.y = t * .12 + i * 2; const q = (t * .22 + i / 3) % 1; an.position.set(x, y + .12, z); an.scale.setScalar(.7 + q * 1.5); an.material.opacity = (1 - q) * .6; });
      cam3(mix3([0, 3.5, 12.4], [0, 4.0, 14], eIO(u)), [0, .55, 0], 36); render3d(H_); },
    // 8B: de volta à avioneta, no enquadramento do segundo zero (loop)
    (t, u) => { fA.upd(t); lupaG.visible = false; luzA.intensity = 0; haloA.material.opacity = 0; const k = eIO(u * 1.04);
      cam3(mix3([2.6, 15.6, 16.4], [HOOK0[0] * .8, HOOK0[1] * .82, HOOK0[2] * .8], k), mix3([0, 1.3, 0], [0, 1.5, 0], k), 36, lerp(0, -.1, k)); render3d(A); }
  ];
  shot = t => { let i = CORTES.length - 1; while (i > 0 && t < CORTES[i] - 1e-6) i--; const t0 = CORTES[i], t1 = i + 1 < CORTES.length ? CORTES[i + 1] : DUR; PLANOS[i](t, clamp((t - t0) / (t1 - t0))); };
}
window.drawFrame = f => { shot(f / FPS); g.drawImage(gl.domElement, 0, 0, W, H); };
document.fonts.load('100px Anton').then(() => logo.decode()).then(() => { montar(); window.READY = true; });
