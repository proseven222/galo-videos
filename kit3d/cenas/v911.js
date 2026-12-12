// usa: pelo macaco peluche recinto memorial pessoas zoo
// duracao: 33.23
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
  // alfinete em Portugal: aparece quando o primeiro arco chega
  const pino = new THREE.Group(); gb.grp.add(pino); pino.position.copy(gb.dir(PT[0], PT[1], 3.02)); pino.quaternion.setFromUnitVectors(V3(0, 1, 0), gb.dir(PT[0], PT[1], 1).normalize());
  const corpoPino = new THREE.Group(); E.s.add(corpoPino); corpoPino.visible = false; /* de pé no ecrã, com a ponta em Portugal */ const matPino = new THREE.MeshPhongMaterial({ color: 0xff3b4e, emissive: 0x551018, shininess: 60 });
  mesh(new THREE.ConeGeometry(.17, .5, 24), matPino, corpoPino, 0, .25, 0).rotation.x = Math.PI; mesh(SPH(.25, 32, 20), matPino, corpoPino, 0, .62, 0); mesh(SPH(.1, 20, 14), flat(0xffffff), corpoPino, 0, .62, .19, false);
  const ondas = [0, 1].map(() => { const m = mesh(new THREE.TorusGeometry(.3, .03, 8, 48), flat(0xffe27a, { transparent: true, depthWrite: false }), pino, 0, .04, 0, false); m.rotation.x = Math.PI / 2; E.noEdge.push(m); return m; });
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
  const sp = new THREE.SpotLight(0xfff0d0, 78, 30, .5, .55, 1.4); sp.position.set(-1.5, 9, 9); sp.target.position.set(0, 3, 1); G.s.add(sp, sp.target);
  const f11 = folha(G.s, texFolha('11')), f10 = folha(G.s, texFolha('10', 'DEZEMBRO', 'QUINTA-FEIRA'));
  // prancheta do relatório: a causa ainda está a ser apurada
  const rel = new THREE.Group(); G.s.add(rel); mesh(BOX(1.36, 1.78, .07), new THREE.MeshLambertMaterial({ color: 0x8a5a34 }), rel, 0, 0, -.045);
  mesh(new THREE.PlaneGeometry(1.2, 1.56), new THREE.MeshLambertMaterial({ map: tela(600, 780, (q, w, h) => { const r = R(29); q.fillStyle = '#ece4d4'; q.fillRect(0, 0, w, h); q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = '#1c1420'; q.font = '118px Anton'; q.fillText('RELATÓRIO', w / 2, 112);
    q.fillStyle = '#c4262e'; q.fillRect(60, 186, w - 120, 8); q.fillStyle = '#7d726a'; for (let i = 0; i < 4; i++) q.fillRect(60, 232 + i * 46, (w - 120) * (.65 + r() * .35), 18);
    q.fillStyle = '#3c3238'; q.font = '70px Anton'; q.fillText('CAUSA DA MORTE', w / 2, 462); q.save(); q.translate(w / 2, 610); q.rotate(-.07); q.strokeStyle = '#c4262e'; q.lineWidth = 11; q.strokeRect(-235, -76, 470, 152); q.fillStyle = '#c4262e'; q.font = '100px Anton'; q.fillText('EM ANÁLISE', 0, 6); q.restore(); }), emissive: 0x080807 }), rel, 0, -.04, 0);
  mesh(BOX(.54, .15, .1), new THREE.MeshPhongMaterial({ color: 0xc9ced6, shininess: 70 }), rel, 0, .85, .03); mesh(new THREE.TorusGeometry(.11, .025, 8, 24, Math.PI), new THREE.MeshPhongMaterial({ color: 0xc9ced6, shininess: 70 }), rel, 0, .92, .02);
  const qm = interrogacao(G.s, 0xe58e0c); const qh = glow(G.s, 0xffb020, 7, .45, G.noEdge); const poG = po(G, 36, 0xffd66a, [9, 9, 3], .12, 41);

  // ── H. reviravolta: o peluche sozinho / as mãos do tratador ──
  const Hh = nova(0x010103, 0x05050b, 0x0b0910); recinto(Hh.s, { seed: 55, parede: false }); Hh.s.fog = new THREE.Fog(0x05050b, 14, 30);
  Hh.s.add(new THREE.HemisphereLight(0x5568aa, 0x0c0806, .55)); const foco = new THREE.SpotLight(0xffe6c0, 230, 34, .36, .6, 1.5); foco.position.set(-2, 12, 5); foco.target.position.set(0, 1.5, 0); foco.castShadow = true; foco.shadow.mapSize.set(2048, 2048); foco.shadow.camera.near = 6; foco.shadow.camera.far = 24; foco.shadow.bias = -.0004; foco.shadow.normalBias = .015; Hh.s.add(foco, foco.target);
  const fr = new THREE.DirectionalLight(0xffd9b8, .75); fr.position.set(1, 2.5, 8); Hh.s.add(fr);
  const rh = new THREE.DirectionalLight(0x6f8cff, 1.8); rh.position.set(5, 5, -6); Hh.s.add(rh);
  const hp = peluche(Hh.s); const mt = manta(Hh.s); mt.position.set(-2.6, 0, .35); mt.rotation.y = .34; mt.scale.setScalar(.78);
  const md = mao(Hh.s, -1), me = mao(Hh.s, 1); for (const h of [md, me]) h.scale.setScalar(.78);
  const poH = po(Hh, 50, 0xffe6c0, [3.4, 8, 3], .07, 51);

  // ── I. fila no zoo e memorial (escala das pessoas) ──
  const I = nova(0x3a4272, 0xd9808c, 0xffcf92, 0xd29c90);
  I.s.add(new THREE.HemisphereLight(0xffe6d6, 0x4a3a44, 1.55)); const si = new THREE.DirectionalLight(0xffc890, 2.0); si.position.set(10, 9, 5); si.castShadow = true; si.shadow.mapSize.set(2048, 2048); Object.assign(si.shadow.camera, { left: -16, right: 16, top: 22, bottom: -22, near: .5, far: 60 }); si.shadow.bias = -.0006; si.shadow.normalBias = .03; si.shadow.radius = 3; I.s.add(si);
  const frente = new THREE.DirectionalLight(0xfff0e4, .75); frente.position.set(2, 4, 10); I.s.add(frente); const tras = new THREE.DirectionalLight(0x9fb8ff, 1.0); tras.position.set(-8, 7, -9); I.s.add(tras);
  const zz = zoo(I.s);
  // visitantes: [x, z, rotação, opções]
  const V_ = [
    [-.45, 3.4, .18, { casaco: 0x24385a, penteado: 'comprido', cachecol: 0xc8423a, pose: 'rosto', objeto: 'lenco', chora: true }],
    [.55, 3.6, -.22, { casaco: 0xd9b23a, penteado: 'bob', crianca: true, gorro: 0xc0303a, pose: 'segura', objeto: 'flor', corFlor: 0xffffff, olhaBaixo: -.02 }],
    [.15, 1.55, -.05, { casaco: 0xa87a48, penteado: 'curto', gorro: 0x3a5a4a, pose: 'segura', objeto: 'flores', seed: 2 }],
    [-.65, -.2, .1, { casaco: 0x6e2432, penteado: 'bob', cachecol: 0xe6dccb, pose: 'segura', objeto: 'maca', comprido: true, chora: true }],
    [.35, -1.5, -.12, { casaco: 0x34343e, penteado: 'curto', mascara: true, pose: 'baixo' }],
    [-.5, -3.0, .05, { casaco: 0x2a6a70, penteado: 'rabo', pose: 'foto', objeto: 'telemovel', foto: FOTO, mochila: 0x2a2a30, oculos: true, olhaBaixo: .04 }],
    [.6, -4.5, -.2, { casaco: 0xcdbfa4, penteado: 'bob', cabelo: [.5, .5, .52], pose: 'segura', objeto: 'banana', comprido: true }],
    [1.25, -4.25, -.25, { casaco: 0x2a7a78, penteado: 'curto', crianca: true, pose: 'mao', gorro: 0xe8b83a }],
    [-.45, -6.1, .12, { casaco: 0x52602f, penteado: 'curto', gorro: 0xd19a2a, pose: 'segura', objeto: 'flor', corFlor: 0xff8fb0, cachecol: 0x2f3a4a }],
    [.45, -7.7, -.1, { casaco: 0xb8862a, penteado: 'comprido', pose: 'segura', objeto: 'flores', seed: 1, chora: true }],
    [-.55, -9.3, .15, { casaco: 0x22314e, penteado: 'curto', oculos: true, pose: 'baixo', mochila: 0x6a3a2a, cachecol: 0x8a8f96 }],
    [.35, -11.0, -.14, { casaco: 0x3a3a42, penteado: 'bob', mascara: true, pose: 'segura', objeto: 'flores', seed: 3, comprido: true }],
    [-.45, -12.9, .05, { casaco: 0x8a3a52, penteado: 'rabo', pose: 'segura', objeto: 'maca', seed: 3 }],
    [.55, -14.8, -.1, { casaco: 0x2f4a6a, penteado: 'curto', gorro: 0x8a2a30, pose: 'baixo' }],
    [-.55, -16.8, .1, { casaco: 0xa87a48, penteado: 'bob', cachecol: 0x2a6a70, pose: 'reza', comprido: true }],
    [.3, -18.9, -.1, { casaco: 0x4a3a5a, penteado: 'curto', pose: 'segura', objeto: 'flores', seed: 4 }],
    [-.4, -21.1, .08, { casaco: 0x3a5a3a, penteado: 'comprido', pose: 'baixo', gorro: 0xd8d0c0 }],
  ];
  const tons = [0xe9b596, 0xdfa583, 0xf0c2a4, 0xd9a07c], cabs = [[.075, .055, .05], [.14, .08, .05], [.05, .04, .045], [.2, .12, .07]];
  const gente = V_.map(([x, z, ry, o], i) => { const q = pessoa(I.s, Object.assign({ pele: tons[i % 4], cabelo: cabs[(i * 3 + 1) % 4], noEdge: I.noEdge, calcas: [0x2a2a32, 0x30384a, 0x4a3e36][i % 3] }, o));
    q.root.position.set(x, 0, z); q.root.rotation.y = ry; if (!o.crianca) q.root.scale.setScalar([1, .95, 1.03, .97][i % 4]); return q; });
  // memorial, com duas pessoas de cada lado da fotografia, de mãos juntas
  const Mm = new THREE.Group(); Mm.position.set(.4, 0, 9.4); I.s.add(Mm); const alt = altar(Mm, FOTO);
  const luto = [
    pessoa(Mm, { casaco: 0x2a2e48, penteado: 'comprido', pose: 'reza', fechados: true, chora: true, cachecol: 0xd8c8a8, comprido: true, olhaBaixo: .2, noEdge: I.noEdge }),
    pessoa(Mm, { casaco: 0x7a3440, penteado: 'curto', crianca: true, pose: 'segura', objeto: 'flor', corFlor: 0xffd23a, gorro: 0x3a5a7a, chora: true, olhaBaixo: .15, noEdge: I.noEdge, pele: 0xf0c2a4 })];
  luto[0].root.position.set(-1.3, 0, -.72); luto[0].root.rotation.y = .42; luto[1].root.position.set(1.28, .42, -.55); luto[1].root.rotation.y = -.45;
  const caixa = mesh(BOX(.9, .42, .9), new THREE.MeshLambertMaterial({ color: 0x8a6a48 }), Mm, 1.28, .21, -.55);
  const velas = [-.62, .62].map((x, i) => { const sp_ = glow(I.s, 0xffb040, .55, .7, I.noEdge); sp_.position.set(.4 + x, .93, 9.4 + (i ? .52 : .5)); return sp_; });
  const poI = po(I, 50, 0xfff0c0, [8, 6, 24], .12, 81);
  const vida = (t, fila) => { zz.anima(t); gente.forEach((q, i) => q.anima(t + i * .7, { anda: fila && i > 1 && i % 3 === 0 })); luto.forEach((q, i) => q.anima(t + i, { curva: i ? .06 : .17 + .03 * Math.sin(t * 1.6) })); velas.forEach((v, i) => { v.material.opacity = .55 + .2 * Math.sin(t * 11 + i * 2) * Math.sin(t * 7); }); };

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
      rasto.forEach((sp_, i) => { const k2 = Math.max(0, k - .022 * (i + 1)); sp_.position.set(lerp(2.0, 1.55, k2) + .5 * Math.sin(i * 2.4), lerp(7.0, 0, k2) + 1.9 + .3 * Math.cos(i * 1.7), lerp(.2, 1.1, k2) - .4); sp_.material.opacity = (1 - i / 26) * (1 - q * q) * .9; }); poC(t, 1); cam3(mix3([-.9, 1.9, 19], [-.4, 2.6, 17], u), mix3([.45, 5.4, .5], [.3, 2.3, .6], u), 34, lerp(-.11, -.05, u)); renderPelo(C, { foco: 16.5, dof: 5 }); },
    // 2B: a dormir enroscados (órbita)
    (t, u) => { poD(t, 1); const an = lerp(-.42, .2, eIO(u)), r_ = lerp(18.5, 15.8, u); d.m.root.position.y = .025 * Math.sin(t * 2.2); d.p.root.scale.setScalar(.72 * (1 + .008 * Math.sin(t * 2.2)));
      cam3([.4 + Math.sin(an) * r_, lerp(4.6, 3.7, u), .8 + Math.cos(an) * r_], [.35, 2.4, .7], 27, .03); renderPelo(D, { foco: r_ - .5, dof: 8, vig: .5 }); },
    // 3A: a imagem vira telemóvel e dezenas saem em espiral
    (t, u) => { const k = eOut(u * 1.3); gb.grp.visible = false; pino.visible = corpoPino.visible = false; haloE.material.opacity = .55; arcos.forEach(q => q.m.visible = false); cors.forEach(c => c.visible = false);
      principal.visible = true; principal.scale.setScalar(lerp(3.4, 2.15, k)); principal.position.set(0, .1, 1.5); principal.rotation.set(lerp(0, -.06, k), lerp(0, -.3, k) + .08 * Math.sin(t * 2), lerp(0, -.06, k));
      tels.forEach(({ g, i }) => { const e = clamp(u * 1.9 - i * .022), an = i * 2.4 + t * 1.4, r_ = eOut(e) * (2.5 + (i % 5) * .75), zz = -1.5 - (i % 7) * 1.1; g.visible = e > 0; g.position.set(Math.cos(an) * r_ * .92, Math.sin(an) * r_ * 1.45, zz); g.scale.setScalar(.72 * eOut(e)); g.rotation.set(Math.sin(an) * .25, -Math.cos(an) * .5, an * .12); });
      poE(t, 1); cam3([0, 0, lerp(15, 17.5, u)], [0, 0, 0], 40, lerp(.02, -.05, u)); renderPelo(E, { foco: 15, dof: 3, vig: .4 }); },
    // 3B: a imagem dá a volta ao mundo
    (t, u) => { const k = eIO(u); gb.grp.visible = true; principal.visible = false; gb.grp.rotation.set(.5, lerp(2.3, 4.6, eIO(u * 1.12)), 0); haloE.material.opacity = .7;
      const c = clamp((u - .52) / .18); pino.visible = corpoPino.visible = c > 0; corpoPino.scale.setScalar(1.3 * (eOut(c) + .3 * Math.sin(c * Math.PI))); gb.grp.updateMatrixWorld(true); pino.getWorldPosition(corpoPino.position); corpoPino.position.y += (1 - eOut(c)) * 1.6; corpoPino.position.z += .1;
      ondas.forEach((m, i) => { const q = (t * 1.3 + i * .5) % 1; m.visible = c >= 1; m.scale.setScalar(.6 + q * 2.2); m.material.opacity = 1 - q; });
      arcos.forEach((q, i) => { q.m.visible = true; q.cresce(u * 2.4 - i * .14); });
      tels.forEach(({ g, i }) => { const alto = i % 2 === 0, an = i / 14 * Math.PI * 2 + t * (alto ? .9 : -.7); g.visible = i < 14; g.position.set(Math.cos(an) * 4.1, (alto ? 4.3 : -4.3) + Math.sin(an) * .7, Math.sin(an) * 3.6); g.scale.setScalar(.78); g.lookAt(cam.position); g.rotateZ(Math.sin(an + i) * .18); });
      cors.forEach((c, i) => { const q = (u * 1.3 + i * .09) % 1, an = i * 1.7; c.visible = i / 22 < u * 2; c.position.set(Math.cos(an) * (1.5 + q * 3.4), -2.5 + q * 8, 2.5 + Math.sin(an) * 1.5); c.scale.setScalar(.45 + .55 * Math.sin(q * Math.PI)); c.rotation.y = Math.sin(t * 3 + i) * .6; });
      poE(t, 1); cam3([0, lerp(1.2, .4, k), lerp(22, 19.5, k)], [0, -.1, 0], 40); renderPelo(E, { foco: 16, dof: 2, vig: .42 }); },
    // 4A: fraco e encolhido, o peluche caído
    (t, u) => { fm.root.scale.setScalar(1 + .012 * Math.sin(t * 5)); fm.root.position.set(-.55, 0, 0); lp.visible = false; poF(t, .5); fm.olhar(0, -.2);
      cam3(mix3([1.3, 4.6, 21.5], [1.1, 3.6, 19], eIO(u)), [1.05, 2.0, .6], 30, .04); renderPelo(F, { foco: 15.5, dof: 6, vig: .55 }); },
    // 4B: a lupa mostra o suspeito (desenho)
    (t, u) => { const k = eOut(u * 1.6); lp.visible = true; poF(t, .5); fm.olhar(.12, -.05);
      lp.position.set(lerp(6, 1.3, k), lerp(.2, 2.05, k) + .06 * Math.sin(t * 3), 5.5); lp.rotation.set(0, lerp(-.7, -.1, k), lerp(.5, .02, k)); lp.scale.setScalar(.86);
      cam3(mix3([.3, 3.6, 16], [.25, 3.4, 15.2], u), [.3, 2.35, .8], 30); renderPelo(F, { foco: 10.5, dof: 5, vig: .55 }); },
    // 5A: folha do calendário cai: 11 de dezembro
    (t, u) => { const k = eOut(u * 1.5); rel.visible = false; qm.visible = false; qh.material.opacity = .2; qh.position.set(0, 3, -1); poG(t, .7);
      f11.visible = f10.visible = true; f11.position.set(0, 3.55, 1.6); f11.rotation.set(-.08, -.18, .06 * Math.sin(t * 2)); f11.scale.setScalar(.95); f11.enrola(.25);
      f10.position.set(lerp(0, 1.8, k), lerp(3.55, -3.2, k), lerp(2.05, 4.4, k)); f10.visible = k < .995; f10.rotation.set(lerp(-.08, -.75, k), lerp(-.18, .12, k), lerp(0, -.55, k)); f10.scale.setScalar(.95); f10.enrola(.25 + k);
      cam3(mix3([-.4, 3.4, 15], [0, 3.2, 13.2], u), [0, 2.75, 1.4], 28, -.03); renderPelo(G, { foco: 11.8, dof: 10, vig: .5 }); },
    // 5B: causa por confirmar
    (t, u) => { const k = eOut(u * 2); f10.visible = f11.visible = false; rel.visible = true; rel.position.set(lerp(-1.5, -.92, eOut(u * 3)), 2.98, 1.3); rel.rotation.set(-.06, .26 - .1 * u, .09 + .02 * Math.sin(t * 2.4)); rel.scale.setScalar(.9);
      qm.visible = true; qm.position.set(.86, 2.75 + .05 * Math.sin(t * 3), 1.8); qm.rotation.set(0, lerp(-3.4, 0, k) + .28 * Math.sin(t * 1.7), .06 * Math.sin(t * 2)); qm.scale.setScalar(.3 * k + .13);
      qh.position.set(.8, 2.9, .4); qh.material.opacity = .28; poG(t, 1);
      cam3(mix3([0, 3.0, 14.5], [0, 3.0, 13], u), [0, 2.75, 1.2], 30, .02); renderPelo(G, { foco: 11.5, dof: 10, vig: .55 }); },
    // 6A: música pára — o peluche, sozinho
    (t, u) => { md.visible = me.visible = mt.visible = false; hp.root.position.set(0, 0, 0); hp.root.rotation.set(.06, .1, 0); hp.root.scale.setScalar(.8); hp.cabeca.rotation.set(.08, -.1, .17); poH(t, .8);
      cam3(mix3([0, 6.4, 20.5], [0, 4.4, 15.5], eIO(u)), [0, 1.75, 0], 30); renderPelo(Hh, { foco: 15.5, dof: 4, vig: .6 }); },
    // 6B: as mãos do tratador pousam-no junto à manta dobrada (o corpo nunca aparece)
    (t, u) => { const k = eOut(u * 1.25), y = lerp(.8, 0, k); md.visible = me.visible = mt.visible = true; hp.root.position.set(.55, y, .15); hp.root.rotation.set(0, -.08, 0); hp.root.scale.setScalar(.8); hp.cabeca.rotation.set(.06, -.2, .1); poH(t, .8);
      me.position.set(-.9, .75 + y, -.05); me.rotation.set(0, -1.38, .12); md.position.set(2.0, .75 + y, -.05); md.rotation.set(0, -1.76, .12);
      cam3(mix3([-1.2, 6.4, 19], [-.6, 5.2, 17.5], u), [-.55, 2.4, .2], 31, -.02); renderPelo(Hh, { foco: 17, dof: 3, vig: .55 }); },
    // 7A: a fila no zoo — começa na cara de quem chora e sobe até se ver a fila inteira
    (t, u) => { const k = eIO(u * 1.08 - .04); vida(t, true); Mm.visible = false; velas.forEach(v => v.visible = false); poI(t, .5);
      cam3(mix3([1.5, 2.7, 11.2], [4.2, 5.8, 13.5], k), mix3([.0, 2.05, 3.4], [-1.0, 1.5, -5], k), lerp(30, 40, k), lerp(-.02, .025, k)); renderPelo(I, { foco: lerp(8.1, 17, k), dof: lerp(7, 3, k) }); },
    // 7B: o memorial: flores, maçãs, bananas e velas diante da fotografia
    (t, u) => { const k = eIO(u * 1.1); vida(t, false); Mm.visible = true; velas.forEach(v => v.visible = true); poI(t, .8);
      cam3(mix3([.4, 2.4, 20.3], [.4, 5.0, 22.6], k), mix3([.4, 1.2, 9.3], [.4, 1.05, 9.3], k), 32); renderPelo(I, { foco: lerp(10.8, 13.4, k), dof: 6, vig: .34 }); },
    // 8A: de volta ao abraço, agora como memória
    (t, u) => { const k = eOut(u); a.m.root.scale.setScalar(1); a.m.piscar(u > .35 && u < .62 ? Math.sin((u - .35) / .27 * Math.PI) : 0); a.m.olhar(.02, 0); poA(t, 1);
      halo[0].material.opacity = .75; halo[1].material.opacity = .5; la.key.color.setRGB(1, .82, .55);
      cam3(mix3([-1.5, 4.5, 14.2], [-.9, 4.2, 13.4], k), [.4, 2.95, .8], 26, lerp(-.06, -.04, k)); renderPelo(A, { foco: 13.2, dof: 8 }); la.key.color.setHex(0xffeed6); },
    // 8B: a memória desvanece e a câmara acaba no enquadramento do segundo zero (loop)
    (t, u) => { const k = eIO(u * 1.04); a.m.root.scale.setScalar(1); a.m.piscar(0); a.m.olhar(.02, 0); poA(t, lerp(1, .45, k));
      halo[0].material.opacity = .75 * (1 - k); halo[1].material.opacity = .5 * (1 - k); la.key.color.setRGB(1, lerp(.82, .933, k), lerp(.55, .84, k));
      cam3(mix3([-.9, 3.9, 16.5], [1.7, 3.35, 18], k), mix3([.4, 2.5, .8], [.42, 2.45, .8], k), 26, lerp(-.04, .09, k)); renderPelo(A, { foco: lerp(15, 14.5, k), dof: lerp(8, 9, k) }); la.key.color.setHex(0xffeed6); }
  ];
  shot = t => { let i = CORTES.length - 1; while (i > 0 && t < CORTES[i] - 1e-6) i--; const t0 = CORTES[i], t1 = i + 1 < CORTES.length ? CORTES[i + 1] : DUR; PLANOS[i](t, clamp((t - t0) / (t1 - t0))); };
}
window.drawFrame = f => { shot(f / FPS); g.drawImage(gl.domElement, 0, 0, W, H); };
document.fonts.load('100px Anton').then(() => logo.decode()).then(() => { montar(); window.READY = true; });
