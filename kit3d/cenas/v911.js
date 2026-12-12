// usa: pelo macaco peluche recinto memorial figura
// duracao: 30
// Notícia 911 — o adeus ao macaco Punch. CORTES e DUR vêm de tempos.js. Só desenha as cenas;
// título, legendas, etiquetas, som e marca de água são postos por tools/edit.
let shot = () => {};
const V = (a) => V3(a[0], a[1], a[2]);
const cam3 = (p, t, fov, roll = 0) => look(V(p), V(t), fov, roll);
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

function montar() {
  const nova = (topo, meio, baixo, nev) => { const s = new THREE.Scene(), noEdge = []; sky(s, topo, meio, baixo); if (nev) s.fog = new THREE.Fog(nev, 26, 90); return { s, noEdge }; };
  const juntos = (C, o = {}) => { const m = macaco(C.s, { pose: 'abraco' }); m.root.position.set(-.45, 0, 0);
    const p = peluche(C.s); p.root.position.set(1.32, 0, 1.05); p.root.scale.setScalar(.72); p.root.rotation.set(0, -.34, .06); return { m, p }; };
  const po = (C, n, cor, caixa, tam = .12, seed = 5) => { const r = R(seed), l = []; for (let i = 0; i < n; i++) l.push({ sp: glow(C.s, cor, tam * (.6 + r()), .8, C.noEdge), x: (r() - .5) * caixa[0], y: .4 + r() * caixa[1], z: (r() - .5) * caixa[2], p: r() * 9 });
    return (t, k = 1) => l.forEach(q => { q.sp.position.set(q.x + Math.sin(t * .8 + q.p) * .3, q.y + Math.sin(t * 1.3 + q.p * 2) * .25, q.z); q.sp.material.opacity = k * (.4 + .4 * Math.sin(t * 3 + q.p)); }); };

  // ── A. recinto de dia: o abraço (gancho, recuo e fecho) ──
  const A = nova(0x5d7390, 0xa9b6c2, 0xc9c0b2); recinto(A.s); const la = luzes(A.s); const a = juntos(A);
  const halo = [glow(A.s, 0xffdf9a, 13, 0, A.noEdge), glow(A.s, 0xfff2cc, 6, 0, A.noEdge)]; halo[0].position.set(.4, 3, -1.4); halo[1].position.set(.3, 3.4, -1.2);
  const poA = po(A, 46, 0xffe6a0, [11, 7, 5], .16);

  // ── B. a mãe afasta-se ──
  const B = nova(0x1c2233, 0x3b4358, 0x6a6470); recinto(B.s, { seed: 19 }); luzes(B.s, { hi: 1.25, ceu: 0xaebcdc, chao: 0x40342c, sol: 0xffd9a8, si: 2.3, sp: [4, 8, 8], rc: 0xb8ccff, ri: 2.8, rp: [-3, 7, -2] });
  const bf = macaco(B.s, { pose: 'sentado' }); bf.triste(true); bf.root.position.set(1.55, 0, 2.6); bf.root.rotation.y = -.62; bf.cabeca.rotation.set(.02, -.38, .08);
  const mae = macaco(B.s, { pose: 'quadrupede', cabecaEsc: .8 }); mae.root.scale.setScalar(1.55); bf.root.scale.setScalar(.8);
  const sombra = (() => { const tx = tela(256, 256, (q) => { const g_ = q.createRadialGradient(128, 128, 0, 128, 128, 128); g_.addColorStop(0, 'rgba(6,6,14,.95)'); g_.addColorStop(.55, 'rgba(6,6,14,.6)'); g_.addColorStop(1, 'rgba(6,6,14,0)'); q.fillStyle = g_; q.fillRect(0, 0, 256, 256); });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, fog: false })); sp.scale.set(6, 15, 1); sp.position.set(-6.4, 3.5, -.6); B.s.add(sp); B.noEdge.push(sp); return sp; })();

  // ── C. o peluche chega ──
  const C = nova(0x5d7390, 0xb9c2c8, 0xd9cbb5); recinto(C.s, { seed: 27 }); luzes(C.s, { sol: 0xfff3da });
  const cm = macaco(C.s, { pose: 'alcancar' }); cm.root.position.set(-.55, 0, -.2); cm.root.rotation.y = .12;
  const cp = peluche(C.s); const rasto = Array.from({ length: 26 }, (_, i) => glow(C.s, i % 3 ? 0xffd66a : 0xff9a5a, .75 - i * .018, 0, C.noEdge)); const poC = po(C, 60, 0xffd66a, [9, 9, 4], .22, 11);
  const riscos = Array.from({ length: 44 }, (_, i) => { const r = R(100 + i); const m = mesh(CYL(.055, .002, 1, 6), flat(0xfff0c0, { transparent: true, opacity: .55, depthWrite: false }), C.s, 0, 0, 0, false); C.noEdge.push(m); m.userData = { x: (r() - .5) * 4.6, z: r() * 1.6 - .6, y: r() * 2.4, l: .3 + r() * .8 }; return m; });

  // ── D. a dormir, de noite ──
  const D = nova(0x070b24, 0x1d2458, 0x49407a); recinto(D.s, { seed: 8 }); luzes(D.s, { ceu: 0x8b9cff, chao: 0x2a2238, hi: 1.25, sol: 0xb9ccff, si: 1.7, sp: [-6, 9, 6], rc: 0x7fd8ff, ri: 2.2 });
  const d = juntos(D); d.m.piscar(1); d.m.cabeca.rotation.z = -.34; d.m.cabeca.position.y -= .1;
  const lq = new THREE.PointLight(0xffb45a, 14, 11, 1.6); lq.position.set(2.8, 1.6, 3.2); D.s.add(lq);
  const poD = po(D, 70, 0xffe27a, [11, 8, 5], .2, 13);
  const lua = glow(D.s, 0xcfdcff, 9, .9, D.noEdge); lua.position.set(-9, 17, -30);

  // foto do abraço (para os ecrãs e para o memorial)
  const instantaneo = () => { cam3([.3, 3.0, 13.4], [.4, 2.45, .8], 26); a.m.piscar(0); renderPelo(A, { foco: 12.8, dof: 6 }); return tela(540, 960, q => q.drawImage(gl.domElement, 0, 0, 540, 960)); };
  const FOTO = instantaneo();

  // ── E. telemóveis e globo ──
  const E = nova(0x05081f, 0x141c4c, 0x2a2470); stars(E.s, E.noEdge); E.s.add(new THREE.HemisphereLight(0xdfe8ff, 0x1c1640, 2.3)); const ke = new THREE.DirectionalLight(0xffffff, 1.8); ke.position.set(-4, 5, 8); E.s.add(ke); const ke2 = new THREE.DirectionalLight(0x66ccff, 2); ke2.position.set(6, 2, -5); E.s.add(ke2);
  const gb = globo(E.s, 3); const PT = [-9, 39], JP = [139, 36];
  const arcos = [PT, [-100, 40], [-47, -15], [2, 48], [78, 21], [151, -33], [37, 55], [31, 30]].map((p, i) => gb.arco(JP, p, [0xffd23a, 0xff6f91, 0x7af0ff][i % 3]));
  const principal = telemovel(E.s, FOTO);
  const tels = Array.from({ length: 30 }, (_, i) => ({ g: telemovel(E.s, FOTO), i }));
  const cors = Array.from({ length: 22 }, (_, i) => coracao3d(E.s, [0xff3b5c, 0xff6f91, 0xffc21a][i % 3], .5));
  const poE = po(E, 80, 0x9fd6ff, [14, 16, 8], .14, 21);
  const haloE = glow(E.s, 0x3f7bff, 11, .55, E.noEdge); haloE.position.z = -1.5;

  // ── F. fraco: suspeita de parasita ──
  const F = nova(0x0e1830, 0x2b3c5c, 0x55647c); recinto(F.s, { seed: 33 }); luzes(F.s, { ceu: 0xa8c0f0, chao: 0x3a3438, hi: 1.75, sol: 0xd4e4ff, si: 2.1, rc: 0x8fc4ff, ri: 3.0 });
  const fm = macaco(F.s, { pose: 'enrolado' }); fm.triste(true); fm.piscar(.42); fm.root.position.set(-.55, 0, 0); fm.root.rotation.y = .22;
  const fp = peluche(F.s); fp.root.scale.setScalar(.72); fp.root.rotation.set(-.15, -.55, -1.42); fp.root.position.set(1.3, .66, 1.45);
  const lp = lupa(F.s, 1.15); const poF = po(F, 30, 0x9fc8ff, [8, 7, 4], .1, 31);

  // ── G. calendário e causa por confirmar ──
  const G = nova(0x0c1022, 0x252c4a, 0x4a4560); recinto(G.s, { seed: 44 }); const lg = luzes(G.s, { hi: 1.0, ceu: 0x8fa0cc, si: 1.1, ri: 1.4 });
  const sp = new THREE.SpotLight(0xfff0d0, 110, 30, .5, .55, 1.4); sp.position.set(-1.5, 9, 9); sp.target.position.set(0, 3, 1); G.s.add(sp, sp.target);
  const f11 = folha(G.s, texFolha('11')), f10 = folha(G.s, texFolha('10', 'DEZEMBRO', 'QUINTA-FEIRA'));
  const qm = interrogacao(G.s, 0xe58e0c); const qh = glow(G.s, 0xffb020, 7, .45, G.noEdge); const poG = po(G, 36, 0xffd66a, [9, 9, 3], .12, 41);

  // ── H. reviravolta: o peluche sozinho / as mãos do tratador ──
  const Hh = nova(0x010103, 0x05050b, 0x0b0910); recinto(Hh.s, { seed: 55, parede: false }); Hh.s.fog = new THREE.Fog(0x05050b, 14, 30);
  Hh.s.add(new THREE.HemisphereLight(0x5568aa, 0x0c0806, .55)); const foco = new THREE.SpotLight(0xffe6c0, 230, 34, .36, .6, 1.5); foco.position.set(-2, 12, 5); foco.target.position.set(0, 1.5, 0); foco.castShadow = true; foco.shadow.mapSize.set(2048, 2048); foco.shadow.bias = -.0005; Hh.s.add(foco, foco.target);
  const fr = new THREE.DirectionalLight(0xffd9b8, .75); fr.position.set(1, 2.5, 8); Hh.s.add(fr);
  const rh = new THREE.DirectionalLight(0x6f8cff, 1.8); rh.position.set(5, 5, -6); Hh.s.add(rh);
  const hp = peluche(Hh.s); const mt = manta(Hh.s); mt.position.set(-2.6, 0, .35); mt.rotation.y = .34; mt.scale.setScalar(.78);
  const md = mao(Hh.s, -1), me = mao(Hh.s, 1); for (const h of [md, me]) h.scale.setScalar(.78);
  const poH = po(Hh, 50, 0xffe6c0, [3.4, 8, 3], .07, 51);

  // ── I. fila no zoo e memorial (escala das pessoas) ──
  const I = nova(0x33346e, 0xd9738a, 0xffc27a, 0xd9928a);
  I.s.add(new THREE.HemisphereLight(0xffe2d2, 0x4a3a44, 2.0)); const si = new THREE.DirectionalLight(0xffc890, 2.4); si.position.set(9, 9, 6); si.castShadow = true; si.shadow.mapSize.set(2048, 2048); Object.assign(si.shadow.camera, { left: -16, right: 16, top: 22, bottom: -22, near: .5, far: 60 }); si.shadow.bias = -.0008; si.shadow.normalBias = .04; I.s.add(si);
  const lam = c => new THREE.MeshLambertMaterial({ color: c });
  const tp = texTerra().clone(); tp.wrapS = tp.wrapT = THREE.RepeatWrapping; tp.repeat.set(16, 16); tp.needsUpdate = true;
  mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshLambertMaterial({ map: tp, color: 0xcfc0b4 }), I.s, 0, -.02, 0, false).rotation.x = -Math.PI / 2;
  const rz = R(61);
  for (let z = -26; z <= 12; z += 1.6) { mesh(BOX(.16, 2.1, .16), toon(0x4a6b52), I.s, -2.2, 1.05, z); for (const y of [.75, 1.85]) mesh(BOX(.08, .1, 1.6), toon(0x5d8265), I.s, -2.2, y, z + .8); for (let k = 1; k < 5; k++) mesh(CYL(.022, .022, 1.15, 6), toon(0x5d8265), I.s, -2.2, 1.3, z + k * .32); }
  for (let i = 0; i < 46; i++) { const z = -28 + rz() * 40, x = -5 - rz() * 9; const m = mesh(new THREE.IcosahedronGeometry(.9 + rz() * 1.5, 1), toon([0x3f7a4f, 0x5a8c48, 0x2f6448][i % 3]), I.s, x, 1 + rz() * 1.6, z); m.scale.y = .85; }
  const placa = mesh(BOX(.1, 1.25, 2.9), lam(0x6a4428), I.s, -2.06, 2.55, -1.2);
  const txPlaca = tela(580, 250, (q, w, h) => { q.fillStyle = '#f2e3c4'; q.fillRect(0, 0, w, h); q.strokeStyle = '#3f6b4a'; q.lineWidth = 18; q.strokeRect(9, 9, w - 18, h - 18); q.fillStyle = '#2f5138'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '96px Anton'; q.fillText('ZOO DE', w / 2, 82); q.fillText('ICHIKAWA', w / 2, 180); });
  mesh(new THREE.PlaneGeometry(2.7, 1.16), new THREE.MeshLambertMaterial({ map: txPlaca }), I.s, -2.0, 2.55, -1.2, false).rotation.y = Math.PI / 2;
  const roupas = [0x2f6fb0, 0xc93a6b, 0x6a4fb0, 0x2f8a6a, 0xd98a2b, 0x3a4a68, 0xa8414b, 0x4f7f8a];
  const gente = Array.from({ length: 16 }, (_, i) => { const tipo = i % 2 ? 'homem' : 'mulher'; const f = figura(I.s, { tipo, noEdge: I.noEdge, roupa: roupas[i % 8], cabelo: [0x1c1418, 0x3a1a16, 0x241a14, 0x8a8a90][i % 4] }); f.humor = 'triste';
    const x = -.35 + .5 * Math.sin(i * 1.9), z = 3.4 - i * 1.75; f.root.position.set(x, 0, z); f.root.rotation.y = -.12 + (rz() - .5) * .35; f.root.scale.setScalar(.95 + rz() * .12);
    let traz = null; if (i % 3 !== 2) { traz = new THREE.Group(); f.body.add(traz); traz.position.set(0, 1.62, .86); if (i % 3 === 0) { for (let k = 0; k < 3; k++) flor(traz, (k - 1) * .09, -.35, 0, [0xffffff, 0xff8fb0, 0xffd23a][k], .72, i * 3 + k).rotation.z = (1 - k) * .28; } else maca(traz, 0, -.12, 0, .55, i % 2 ? 0xc8202c : 0x9fbf3a); }
    const lagrimas = []; if (i % 2 === 0 || i % 5 === 0) for (const sx of [-1, 1]) { const l = mesh(SPH(.03, 10, 8), flat(0x9fe2ff), f.head, sx * .115, -.04, .275, false); l.scale.set(.85, 1.6, .7); I.noEdge.push(l); lagrimas.push(l); }
    return { f, i, lagrimas, pose: i % 3 !== 2 ? 'oferecer' : 'parado' }; });
  // memorial
  const Mm = new THREE.Group(); Mm.position.set(.4, 0, 9.4); I.s.add(Mm);
  const mesa_ = mesh(BOX(2.9, .55, 1.3), lam(0xf1ebe0), Mm, 0, .275, 0);
  const qd = new THREE.Group(); qd.position.set(0, .58, -.3); qd.rotation.x = -.12; Mm.add(qd); mesh(BOX(1.3, 2.2, .1), lam(0x7a5230), qd, 0, 1.1, -.06); mesh(new THREE.PlaneGeometry(1.14, 2.03), new THREE.MeshBasicMaterial({ map: FOTO, fog: false }), qd, 0, 1.1, .002, false);
  const rm = R(73); const cores = [0xffffff, 0xff8fb0, 0xffd23a, 0xf4f0ff, 0xff7a4a, 0xc9a0ff];
  for (let i = 0; i < 110; i++) { const x = (rm() - .5) * 4.8, z = -.1 + rm() * 2.2, em = Math.abs(x) < 1.35 && z < .25; const fl = flor(Mm, x, em ? .66 : .09 + rm() * .16, z, cores[i % 6], .55 + rm() * .35, i + 9); fl.rotation.order = 'YXZ'; fl.rotation.set(1.2 + rm() * .3, (rm() - .5) * 1.3, 0); }
  for (let i = 0; i < 11; i++) maca(Mm, (rm() - .5) * 3.6, i < 4 ? .55 : 0, i < 4 ? .35 + rm() * .2 : 1.5 + rm() * 1.1, .55 + rm() * .15, i % 4 ? 0xc8202c : 0x9fbf3a);
  for (let i = 0; i < 6; i++) banana(Mm, (rm() - .5) * 3.8, i < 2 ? .55 : .02, i < 2 ? .42 : 1.7 + rm() * 1.1, rm() * 6, .9);
  const poI = po(I, 50, 0xfff0c0, [8, 6, 24], .12, 81);

  // ── planos ──
  const PLANOS = [
    // 1A: gancho — grande plano, a apertar o peluche, empurrão da câmara
    (t, u) => { const k = eOut(u * 1.15); a.m.root.scale.setScalar(1 + .015 * Math.sin(t * 9) * (1 - u)); a.m.piscar(t > .88 && t < 1.08 ? Math.sin((t - .88) / .2 * Math.PI) : 0); a.m.olhar(.02, 0); halo.forEach(h => h.material.opacity = 0); poA(t, .45);
      cam3(mix3([1.7, 3.35, 18], [.3, 3.0, 14.9], k), [.42, 2.45, .8], 26, lerp(.09, -.015, k)); renderPelo(A, { foco: 14.5, dof: 9 }); },
    // 1B: a câmara foge: minúsculo num recinto enorme
    (t, u) => { const k = eOut(u * 1.6); a.m.piscar(0); a.m.olhar(.05, .1); halo.forEach(h => h.material.opacity = 0); poA(t, .2);
      cam3(mix3([.3, 3.0, 14.9], [3.2, 10.5, 40], k), mix3([.4, 2.45, .8], [.4, 2.3, 0], k), lerp(26, 36, k), lerp(-.015, -.05, u)); renderPelo(A, { foco: lerp(12.6, 38, k), dof: 3, vig: .45 }); },
    // 1C: a mãe afasta-se para a sombra
    (t, u) => { const k = u; mae.root.position.set(lerp(.4, -.9, k), Math.abs(Math.sin(t * 9)) * .1, lerp(-.2, -.9, k)); mae.root.rotation.y = -1.92; bf.piscar(piscadela(t, 1.9, .4)); bf.olhar(-.18, .02);
      cam3(mix3([.2, 5.2, 24], [.4, 4.9, 22.5], k), [-.4, 3.9, .8], 33); renderPelo(B, { foco: 16.5, dof: 5, vig: .42 }); },
    // 2A: o peluche cai do céu a rodar
    (t, u) => { const q = clamp(u / .9), k = q * q; cm.piscar(0); cm.olhar(.08, .28); cm.cabeca.rotation.set(-.3, .14, 0);
      cp.root.position.set(lerp(2.0, 1.55, k), lerp(7.0, 0, k), lerp(.2, 1.1, k)); cp.root.rotation.set(lerp(.5, 0, k), lerp(-1.4, -.3, k), lerp(5.6, .28, k)); const amassa = u > .9 ? Math.sin((u - .9) / .1 * Math.PI) * .14 : 0; cp.root.scale.set(.66 * (1 + amassa), .66 * (1 - amassa), .66 * (1 + amassa));
      riscos.forEach((m, i) => { const d_ = m.userData; m.position.set(cp.root.position.x + d_.x * .75, cp.root.position.y + .9 + d_.y * .8, cp.root.position.z + d_.z - 1); m.scale.y = d_.l; m.material.opacity = 0; });
      rasto.forEach((sp_, i) => { const k2 = Math.max(0, k - .022 * (i + 1)); sp_.position.set(lerp(2.0, 1.55, k2) + .5 * Math.sin(i * 2.4), lerp(7.0, 0, k2) + 1.9 + .3 * Math.cos(i * 1.7), lerp(.2, 1.1, k2) - .4); sp_.material.opacity = (1 - i / 26) * (1 - q * q) * .9; }); poC(t, 1); cam3(mix3([-.9, 1.9, 19], [-.4, 2.6, 17], u), mix3([.45, 5.4, .5], [.3, 4.0, .6], u), 34, lerp(-.11, -.05, u)); renderPelo(C, { foco: 16.5, dof: 5 }); },
    // 2B: a dormir enroscados (órbita)
    (t, u) => { poD(t, 1); const an = lerp(-.42, .2, eIO(u)), r_ = lerp(18.5, 15.8, u); d.m.root.position.y = .025 * Math.sin(t * 2.2); d.p.root.scale.setScalar(.72 * (1 + .008 * Math.sin(t * 2.2)));
      cam3([.4 + Math.sin(an) * r_, lerp(4.6, 3.7, u), .8 + Math.cos(an) * r_], [.35, 2.4, .7], 27, .03); renderPelo(D, { foco: r_ - .5, dof: 8, vig: .5 }); },
    // 3A: a imagem vira telemóvel e dezenas saem em espiral
    (t, u) => { const k = eOut(u * 1.3); gb.grp.visible = false; haloE.material.opacity = .55; arcos.forEach(q => q.m.visible = false); cors.forEach(c => c.visible = false);
      principal.visible = true; principal.scale.setScalar(lerp(3.4, 2.15, k)); principal.position.set(0, .1, 1.5); principal.rotation.set(lerp(0, -.06, k), lerp(0, -.3, k) + .08 * Math.sin(t * 2), lerp(0, -.06, k));
      tels.forEach(({ g, i }) => { const e = clamp(u * 1.9 - i * .022), an = i * 2.4 + t * 1.4, r_ = eOut(e) * (2.5 + (i % 5) * .75), zz = -1.5 - (i % 7) * 1.1; g.visible = e > 0; g.position.set(Math.cos(an) * r_ * .92, Math.sin(an) * r_ * 1.45, zz); g.scale.setScalar(.72 * eOut(e)); g.rotation.set(Math.sin(an) * .25, -Math.cos(an) * .5, an * .12); });
      poE(t, 1); cam3([0, 0, lerp(15, 17.5, u)], [0, 0, 0], 40, lerp(.02, -.05, u)); renderPelo(E, { foco: 15, dof: 3, vig: .4 }); },
    // 3B: a imagem dá a volta ao mundo
    (t, u) => { const k = eIO(u); gb.grp.visible = true; principal.visible = false; gb.grp.rotation.set(.45, lerp(2.3, 3.55, k), 0); haloE.material.opacity = .7;
      arcos.forEach((q, i) => { q.m.visible = true; q.cresce(u * 2.4 - i * .14); });
      tels.forEach(({ g, i }) => { const alto = i % 2 === 0, an = i / 14 * Math.PI * 2 + t * (alto ? .9 : -.7); g.visible = i < 14; g.position.set(Math.cos(an) * 4.1, (alto ? 4.3 : -4.3) + Math.sin(an) * .7, Math.sin(an) * 3.6); g.scale.setScalar(.78); g.lookAt(cam.position); g.rotateZ(Math.sin(an + i) * .18); });
      cors.forEach((c, i) => { const q = (u * 1.3 + i * .09) % 1, an = i * 1.7; c.visible = i / 22 < u * 2; c.position.set(Math.cos(an) * (1.5 + q * 3.4), -2.5 + q * 8, 2.5 + Math.sin(an) * 1.5); c.scale.setScalar(.45 + .55 * Math.sin(q * Math.PI)); c.rotation.y = Math.sin(t * 3 + i) * .6; });
      poE(t, 1); cam3([0, lerp(1.2, .4, k), lerp(22, 19.5, k)], [0, -.1, 0], 40); renderPelo(E, { foco: 16, dof: 2, vig: .42 }); },
    // 4A: fraco e encolhido, o peluche caído
    (t, u) => { fm.root.scale.setScalar(1 + .012 * Math.sin(t * 5)); fm.root.position.set(-.55, 0, 0); lp.visible = false; poF(t, .5); fm.olhar(0, -.2);
      cam3(mix3([1.3, 4.6, 21.5], [1.1, 3.6, 19], eIO(u)), [1.05, 2.0, .6], 30, .04); renderPelo(F, { foco: 15.5, dof: 6, vig: .55 }); },
    // 4B: a lupa mostra o suspeito (desenho)
    (t, u) => { const k = eOut(u * 1.6); lp.visible = true; poF(t, .5); fm.olhar(.12, -.05);
      lp.position.set(lerp(6, 1.25, k), lerp(.2, 2.05, k) + .06 * Math.sin(t * 3), 5.5); lp.rotation.set(0, lerp(-.7, -.1, k), lerp(.5, .02, k)); lp.scale.setScalar(.98);
      cam3(mix3([.3, 3.6, 16], [.25, 3.4, 15.2], u), [.3, 2.35, .8], 30); renderPelo(F, { foco: 10.5, dof: 5, vig: .55 }); },
    // 5A: folha do calendário cai: 11 de dezembro
    (t, u) => { const k = eOut(u * 1.5); qm.visible = false; qh.material.opacity = .2; qh.position.set(0, 3, -1); poG(t, .7);
      f11.visible = f10.visible = true; f11.position.set(0, 3.55, 1.6); f11.rotation.set(-.08, -.18, .06 * Math.sin(t * 2)); f11.scale.setScalar(.95); f11.enrola(.25);
      f10.position.set(lerp(0, 1.8, k), lerp(3.55, -3.2, k), lerp(1.75, 4.2, k)); f10.visible = k < .995; f10.rotation.set(lerp(-.08, -.75, k), lerp(-.18, .12, k), lerp(0, -.55, k)); f10.scale.setScalar(.95); f10.enrola(.25 + k);
      cam3(mix3([-.4, 3.4, 15], [0, 3.2, 13.2], u), [0, 2.75, 1.4], 28, -.03); renderPelo(G, { foco: 11.8, dof: 10, vig: .5 }); },
    // 5B: causa por confirmar
    (t, u) => { const k = eOut(u * 2); f10.visible = false; f11.visible = true; f11.position.set(-1.3, 3.05, 1.0); f11.rotation.set(-.12, .3, .16); f11.scale.setScalar(.44);
      qm.visible = true; qm.position.set(.4, 2.75 + .05 * Math.sin(t * 3), 1.8); qm.rotation.set(0, lerp(-3.4, 0, k) + .28 * Math.sin(t * 1.7), .06 * Math.sin(t * 2)); qm.scale.setScalar(.4 * k + .03);
      qh.position.set(.35, 2.9, .4); qh.material.opacity = .28; poG(t, 1);
      cam3(mix3([0, 3.0, 14.5], [0, 3.0, 13], u), [0, 2.75, 1.2], 30, .02); renderPelo(G, { foco: 11.5, dof: 10, vig: .55 }); },
    // 6A: música pára — o peluche, sozinho
    (t, u) => { md.visible = me.visible = mt.visible = false; hp.root.position.set(0, 0, 0); hp.root.rotation.set(.06, .1, 0); hp.root.scale.setScalar(.8); hp.cabeca.rotation.set(.08, -.1, .17); poH(t, .8);
      cam3(mix3([0, 6.4, 20.5], [0, 4.4, 15.5], eIO(u)), [0, 1.75, 0], 30); renderPelo(Hh, { foco: 15.5, dof: 4, vig: .6 }); },
    // 6B: as mãos do tratador pousam-no junto à manta dobrada (o corpo nunca aparece)
    (t, u) => { const k = eOut(u * 1.25), y = lerp(.8, 0, k); md.visible = me.visible = mt.visible = true; hp.root.position.set(.55, y, .15); hp.root.rotation.set(0, -.08, 0); hp.root.scale.setScalar(.8); hp.cabeca.rotation.set(.06, -.2, .1); poH(t, .8);
      me.position.set(-.9, .75 + y, -.05); me.rotation.set(0, -1.38, .12); md.position.set(2.0, .75 + y, -.05); md.rotation.set(0, -1.76, .12);
      cam3(mix3([-1.2, 6.4, 19], [-.6, 5.2, 17.5], u), [-.55, 2.4, .2], 31, -.02); renderPelo(Hh, { foco: 17, dof: 3, vig: .55 }); },
    // 7A: a fila no zoo
    (t, u) => { const k = u; gente.forEach(q => { q.f.pose(t + q.i, q.pose, q.pose === 'oferecer' ? 1 : .2); q.f.body.position.y = q.i % 4 === 1 ? Math.abs(Math.sin(t * 2.4 + q.i)) * .035 : 0; q.lagrimas.forEach((l, j) => { const c = (t * .8 + q.i * .37 + j * .43) % 1; l.position.y = -.03 - c * .14; l.scale.set(.85, 1.6, .7).multiplyScalar(c < .85 ? 1 : (1 - c) / .15); }); }); Mm.visible = false; poI(t, .6);
      cam3(mix3([4.6, 4.3, 12.6], [3.4, 3.9, 8.4], k), mix3([-.9, 2.0, -3], [-.9, 1.95, -6.5], k), 40, .02); render3d(I); },
    // 7B: flores, maçãs e bananas diante da vedação
    (t, u) => { const k = eIO(u * 1.1); gente.forEach(q => { q.f.pose(t + q.i, q.pose, q.pose === 'oferecer' ? 1 : .2); }); Mm.visible = true; poI(t, .9);
      cam3(mix3([.5, 2.3, 16.4], [.4, 5.2, 19], k), mix3([.4, 1.55, 9.4], [.4, 1.35, 9.6], k), 32); render3d(I); },
    // 8: de volta ao abraço do início, agora como memória
    (t, u) => { const k = eIO(u); a.m.root.scale.setScalar(1); a.m.piscar(u < .5 ? Math.sin(clamp((u - .25) / .2) * Math.PI) : 0); a.m.olhar(.02, 0); poA(t, 1);
      halo[0].material.opacity = .75 * (1 - eIO((u - .7) / .3)); halo[1].material.opacity = .5 * (1 - eIO((u - .7) / .3)); la.key.color.setRGB(1, lerp(.82, .933, u > .8 ? (u - .8) * 5 : 0), lerp(.55, .84, u > .8 ? (u - .8) * 5 : 0));
      cam3(mix3([-.9, 3.9, 16.5], [1.7, 3.35, 18], k), [.4, 2.45, .8], 26, lerp(-.04, .09, k)); renderPelo(A, { foco: 15, dof: 8 }); la.key.color.setHex(0xffeed6); }
  ];
  shot = t => { let i = CORTES.length - 1; while (i > 0 && t < CORTES[i] - 1e-6) i--; const t0 = CORTES[i], t1 = i + 1 < CORTES.length ? CORTES[i + 1] : DUR; PLANOS[i](t, clamp((t - t0) / (t1 - t0))); };
}
window.drawFrame = f => { shot(f / FPS); g.drawImage(gl.domElement, 0, 0, W, H); };
document.fonts.load('100px Anton').then(() => logo.decode()).then(() => { montar(); window.READY = true; });
