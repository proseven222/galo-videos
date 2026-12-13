// usa: urbano protesto lisboa porto mapa_iberia
// duracao: 31.0
// Notícia 915 C — Acampada: tendas retiradas em Lisboa. CORTES e DUR vêm de tempos.js. Só desenha as cenas;
// título, legendas, etiquetas, som e marca de água são postos por tools/edit. Sem agressões desenhadas, sem feridos, sem insígnias.
let shot = () => {};
const V = a => V3(a[0], a[1], a[2]);
const cam3 = (p, t, fov, roll = 0) => look(V(p), V(t), fov, roll);
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const salta = t => { t = clamp(t); return t < 1 ? 1 + Math.pow(t - 1, 3) * 2.7 + Math.pow(t - 1, 2) * 1.7 : 1; };   // entrada com ressalto

function montar() {
  const nova = (topo, meio, baixo, nev, o = {}) => { const s = new THREE.Scene(), noEdge = []; sky(s, topo, meio, baixo); if (nev != null) s.fog = new THREE.Fog(nev, o.perto || 24, o.longe || 80);
    s.add(new THREE.HemisphereLight(o.ceu || 0xbcc6ff, o.chao || 0x4a3a58, o.hi == null ? 1.55 : o.hi));
    const d = new THREE.DirectionalLight(o.sol || 0xfff0dc, o.si == null ? 1.7 : o.si); d.position.set(...(o.sp || [-7, 14, 10])); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); const c = d.shadow.camera; c.left = c.bottom = -15; c.right = c.top = 15; c.near = 1; c.far = 60; d.shadow.bias = -.0008; d.shadow.normalBias = .03; s.add(d);
    const rim = new THREE.DirectionalLight(o.rc || 0x6fb8ff, o.ri == null ? 1.1 : o.ri); rim.position.set(8, 5, -7); s.add(rim); return { s, noEdge }; };
  const policia = (C, o = {}) => urbano(C.s, Object.assign({ casaco: 0x26408a, calcas: 0x1a2448, bone: 0x26408a, cabelo: 0x2a1a12, pele: 0xd99a74, noEdge: C.noEdge }, o));
  const gente = (C, i, o = {}) => urbano(C.s, Object.assign([
    { casaco: 0xe4584a, penteado: 'comprido', cabelo: 0x2a1812, cachecol: 0xffc832, pele: 0xeab08a, calcas: 0x33406a },
    { casaco: 0x2f9a6a, gorro: 0x5a3a9a, cabelo: 0x3a2414, pele: 0xc98a64, calcas: 0x2a2a3a },
    { casaco: 0xf0a828, penteado: 'rabo', cabelo: 0x8a4a1c, pele: 0xf0c0a0, calcas: 0x2c3a5c },
    { casaco: 0x3a86c8, cabelo: 0x1a1210, pele: 0x9a6448, cachecol: 0xe4584a, calcas: 0x2a2a3a },
    { casaco: 0x9a5ac0, penteado: 'comprido', cabelo: 0xd8a84a, pele: 0xeab08a, calcas: 0x33406a },
    { casaco: 0xd86a9a, gorro: 0x2f7a8a, penteado: 'rabo', cabelo: 0x2a1812, pele: 0xd99a74 }][i % 6], { noEdge: C.noEdge }, o));
  const disco = (C, x, z, r, cor, op) => { const m = mesh(new THREE.CircleGeometry(r, 40), flat(cor, { transparent: true, opacity: op, depthWrite: false }), C.s, x, .03, z, false); m.rotation.x = -Math.PI / 2; C.noEdge.push(m); return m; };
  const pedacos = (C, n, seed, cores) => { const r = R(seed); return Array.from({ length: n }, (_, i) => { const m = mesh(BOX(.09 + r() * .1, .02, .14 + r() * .12), flat(cores[i % cores.length]), C.s, 0, 0, 0, false); C.noEdge.push(m); return { m, a: r() * 6.3, v: 1.2 + r() * 2.6, h: 2 + r() * 3.4, f: r() * 9 }; }); };
  const rebenta = (ps, x, y, z, k) => ps.forEach(p => { p.m.visible = k > 0 && k < 1; p.m.position.set(x + Math.cos(p.a) * p.v * k, y + p.h * k - 4.2 * k * k, z + Math.sin(p.a) * p.v * k * .6); p.m.rotation.set(p.f + k * 9, p.f * 2 + k * 7, k * 5); });

  // ═══ A. Praça do Município, de noite ═══
  const A = nova(0x0d1140, 0x35307a, 0x8a4a86, 0x2e2a62, { perto: 26, longe: 80 }); stars(A.s, A.noEdge); calcada(A.s, 'quadros');
  const paco = pacos(A.s, A.noEdge); paco.position.z = -12.5;
  const pel = pelourinho(A.s); pel.position.set(-4.6, 0, -6.5);
  candeeiro(A.s, A.noEdge, -4.3, -1.6, true); candeeiro(A.s, A.noEdge, 4.5, -3.4, true); candeeiro(A.s, A.noEdge, 7.6, -8);
  grade(A.s, -5.2, -8.6, .2); grade(A.s, 4.6, -8.4, -.2); grade(A.s, 7.2, -5.5, -1.2);
  const tA = tenda(A.s, 0xff8a1e, A.noEdge); const tA2 = tenda(A.s, 0x2ab0c8, A.noEdge), tA3 = tenda(A.s, 0x8ac83a, A.noEdge);
  const pol = policia(A), mani = gente(A, 0), mani2 = gente(A, 1), pol2 = policia(A, { pele: 0xeab08a, cabelo: 0x6a4020 }), com = urbano(A.s, { casaco: 0xf2ead8, avental: 0x2f7a55, cabelo: 0xb8b0a8, pele: 0xe0a47c, calcas: 0x4a3a30, noEdge: A.noEdge });
  const extra = [2, 3, 4].map(i => gente(A, i));
  const estacas = pedacos(A, 26, 4, [0xffd23a, 0xfff3e0, 0xff8a1e]);
  const dEsq = disco(A, -3.1, .6, 2.9, 0x35a8ff, .34), dDir = disco(A, 3.1, .6, 2.9, 0xb060ee, .34);
  const baloes = [['FICA!', 0x8ad0ff, -1], ['SAI!', 0xd8b0ff, 1], ['?', 0xffffff, -1], ['!', 0xffd23a, 1], ['FICA!', 0x8ad0ff, -1], ['SAI!', 0xd8b0ff, 1]].map(([t, c, l]) => ({ g: balaoFala(A.s, A.noEdge, t, c), l }));
  const aviao = aviaoPapel(A.s); const rasto = Array.from({ length: 14 }, () => glow(A.s, 0xbfe0ff, .25, .6, A.noEdge));
  const limpa = () => { [tA, tA2, tA3, pol.root, pol2.root, mani.root, mani2.root, com.root, aviao, dEsq, dDir, ...extra.map(e => e.root), ...baloes.map(b => b.g), ...rasto].forEach(o => o.visible = false); rebenta(estacas, 0, 0, 0, 0);
    tA.scale.setScalar(1); tA.rotation.set(0, 0, 0); };
  // o puxão: polícia à direita, manifestantes à esquerda, a tenda no meio (puxa: -1..1; alto: elevação)
  const puxao = (t, puxa, alto, o = {}) => { limpa(); [tA, pol.root, mani.root, mani2.root].forEach(x => x.visible = true);
    const x = .28 * puxa, treme = Math.sin(t * 19) * .03;
    tA.position.set(x, alto, 0); tA.rotation.set(.03 * Math.sin(t * 7), -.12, -.14 * puxa + treme);
    pol.root.position.set(2.12 + x, 0, -.05); pol.root.rotation.y = -.98;
    pol.pose(t, { maoE: [-.34, 1.45 + alto * .7, 1.05], maoD: [.34, 1.95 + alto * .6, .98], inclina: -.1 - .08 * puxa, humor: o.humorP || 'zangado', abre: .42, olha: .02, vira: o.viraP || 0 });
    mani.root.position.set(-2.12 + x, 0, .12); mani.root.rotation.y = .98;
    mani.pose(t, { maoE: [-.34, 1.9 + alto * .6, .98], maoD: [.34, 1.4 + alto * .7, 1.05], inclina: -.12 + .06 * puxa, humor: o.humorM || 'grito', fala: true, abre: .42, vira: o.viraM || 0 });
    mani2.root.position.set(-1.55 + x * .5, 0, -2.0); mani2.root.rotation.y = .45; mani2.pose(t, { maoE: [-.75, 3.25 + .12 * Math.sin(t * 9), .2], maoD: [.75, 3.25 - .12 * Math.sin(t * 9), .2], humor: 'susto', fala: true }); };

  // ═══ B. protesto com cartazes ═══
  const B = nova(0x1a2a78, 0x7a58a8, 0xf0906a, 0x6a4a80, { perto: 24, longe: 70, ceu: 0xd8ccff, hi: 1.7, sol: 0xffd0a0 }); calcada(B.s, 'quadros');
  const pacoB = pacos(B.s, B.noEdge); pacoB.position.z = -17;
  const tB = [[-4.2, -3.4, 0x2ab0c8], [3.9, -3.9, 0x8ac83a], [.3, -5.6, 0xff8a1e]].map(([x, z, c]) => { const t_ = tenda(B.s, c, B.noEdge); t_.position.set(x, 0, z); t_.rotation.y = -x * .08; return t_; });
  const marcha = [[0, 0, .7, 0], [1, -1.75, -.2, .22], [2, 1.75, -.15, -.22], [3, -1.0, -1.9, .1], [4, 1.05, -2.0, -.1]].map(([i, x, z, ry], n) => { const p = gente(B, i); p.root.position.set(x, 0, z); p.root.rotation.y = ry;
    const cz = cartaz(B.s, n === 0 ? ['RENDAS!'] : n === 3 ? ['RENDAS'] : 'casa', [0xfff3d6, 0xffd23a, 0xaee6ff, 0xfff3d6, 0xffc0d0][n]); return { p, cz, x, z, n }; });

  // ═══ C. a renda que sobe ═══
  const C = nova(0x251a5c, 0x6a3a8a, 0xd86a7a, null, { ceu: 0xd8ccff, hi: 1.6 }); calcada(C.s, 'quadros'); stars(C.s, C.noEdge);
  const casaG = new THREE.Group(); C.s.add(casaG); casaG.position.set(.9, 0, -2.2);
  mesh(BOX(3.0, 2.8, 2.2), toon(0xf2d9a8), casaG, 0, 1.4, 0); { const s = new THREE.Shape(); s.moveTo(-1.8, 0); s.lineTo(1.8, 0); s.lineTo(0, 1.55); mesh(new THREE.ExtrudeGeometry(s, { depth: 2.5, bevelEnabled: false }), toon(0xc8483a), casaG, 0, 2.8, -1.25); }
  mesh(BOX(.7, 1.35, .1), toon(0x6a3c22), casaG, 0, .68, 1.12); for (const x of [-.95, .95]) { const j = mesh(new THREE.PlaneGeometry(.66, .72), flat(0xffd27a), casaG, x, 1.75, 1.115, false); C.noEdge.push(j); mesh(BOX(.05, .72, .03), toon(0x6a3c22), casaG, x, 1.75, 1.13); }
  const seta = (cena, cor) => { const g_ = new THREE.Group(); cena.s.add(g_); const m = new THREE.MeshToonMaterial({ color: cor, gradientMap: GRAD, emissive: new THREE.Color(cor).multiplyScalar(.35) }); mesh(BOX(.42, 1.5, .42), m, g_, 0, .75, 0); mesh(new THREE.ConeGeometry(.62, .85, 4), m, g_, 0, 1.9, 0).rotation.y = Math.PI / 4; return g_; };
  const setas = [seta(C, 0xff3b4a), seta(C, 0xff3b4a), seta(C, 0xff3b4a)];
  const inq = gente(C, 2, { penteado: 'rabo' }); inq.root.position.set(-1.45, 0, 1.0); inq.root.rotation.y = .5;
  const moedas = Array.from({ length: 16 }, (_, i) => { const m = mesh(CYL(.16, .16, .05, 18), new THREE.MeshToonMaterial({ color: 0xffc832, gradientMap: GRAD, emissive: 0x3a2600 }), C.s, 0, 0, 0); return { m, f: i / 16 }; });

  // ═══ D. Rossio: a loja e as tendas ═══
  const D = nova(0x101a52, 0x4a4a92, 0xc87a8a, 0x3a3a70, { perto: 26, longe: 70 }); calcada(D.s, 'ondas'); stars(D.s, D.noEdge);
  const lj = loja(D.s, D.noEdge, { nome: 'COMÉRCIO', cor: 0xeac07a }); lj.position.set(0, 0, -3.6);
  const lj2 = loja(D.s, D.noEdge, { nome: 'CAFÉ', cor: 0x7ab0b8, toldo: 0x2f6a9a }); lj2.position.set(5.35, 0, -3.6); const lj3 = loja(D.s, D.noEdge, { nome: 'LIVROS', cor: 0xd88a8a, toldo: 0x3a7a55 }); lj3.position.set(-5.35, 0, -3.6);
  const tD = [tenda(D.s, 0xff8a1e, D.noEdge), tenda(D.s, 0x2ab0c8, D.noEdge)];
  const dono = urbano(D.s, { casaco: 0xf2ead8, avental: 0x2f7a55, cabelo: 0xb8b0a8, pele: 0xe0a47c, calcas: 0x4a3a30, noEdge: D.noEdge });
  candeeiro(D.s, D.noEdge, -3.4, -.6, true);
  const barras = [[3.0, 0x3ab8ff], [2.1, 0xffb02a]].map(([h, c]) => { const g_ = new THREE.Group(); D.s.add(g_); const m = new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD, emissive: new THREE.Color(c).multiplyScalar(.28) }); mesh(BOX(.95, 1, .7), m, g_, 0, .5, 0); return { g_, h }; });
  const fantasma = mesh(BOX(.95, .9, .7), flat(0xff3b4a, { transparent: true, opacity: .42, depthWrite: false }), D.s, 1.35, 2.55, .9, false); D.noEdge.push(fantasma);
  const placas = ['ANTES', 'ATÉ −30%'].map(txt => { const tex = faixaTexto(512, 200, (q, w, h) => { q.fillStyle = '#fff6e0'; q.beginPath(); q.roundRect(4, 4, w - 8, h - 8, 40); q.fill(); q.fillStyle = '#1c1420'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '124px Anton'; q.fillText(txt, w / 2, h / 2 + 8, w - 50); }); const m = mesh(new THREE.PlaneGeometry(1.3, .5), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false }), D.s, 0, 0, 0, false); D.noEdge.push(m); return m; });
  const setaD = seta(D, 0xff3b4a);

  // ═══ E. 1 de novembro ═══
  const E = nova(0x07061c, 0x1a1440, 0x3a1c40, null, { hi: 1.5, si: 1.6, sp: [-4, 8, 9] });
  const folhaTex = faixaTexto(640, 800, (q, w, h) => { q.fillStyle = '#efe6d2'; q.fillRect(0, 0, w, h); q.fillStyle = '#c0242c'; q.fillRect(0, 0, w, 190); q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = '#fff'; q.font = '108px Anton'; q.fillText('NOVEMBRO', w / 2, 100); q.fillStyle = '#1c1420'; q.font = '540px Anton'; q.fillText('1', w / 2, 515); });
  const bloco = new THREE.Group(); E.s.add(bloco);
  for (let i = 3; i >= 1; i--) mesh(BOX(3.6, 4.5, .08), toon(i % 2 ? 0xd8ceba : 0xc8bea8), bloco, i * .05, -i * .06, -i * .1);
  const pag = mesh(new THREE.PlaneGeometry(3.6, 4.5), new THREE.MeshBasicMaterial({ map: folhaTex, color: 0xdcd8d4 }), bloco, 0, 0, .02, false);
  for (const x of [-1.1, 1.1]) mesh(new THREE.TorusGeometry(.22, .07, 10, 24), toon(0xaab2cc), bloco, x, 2.3, .05);
  const roda = mesh(new THREE.TorusGeometry(1.45, .09, 10, 90), flat(0xff2a3a), bloco, -.02, -.66, .1, false); E.noEdge.push(roda); roda.scale.set(.92, 1.08, 1);
  const rodaG = roda.geometry, rodaN = rodaG.index.count;
  const brasas = Array.from({ length: 46 }, (_, i) => { const r = R(500 + i); return { sp: glow(E.s, i % 2 ? 0xff5060 : 0x6a8aff, .08 + r() * .16, .7, E.noEdge), x: (r() - .5) * 9, y: r() * 9, z: -2 - r() * 4, f: r() * 9 }; });

  // ═══ F. o relatório ═══
  const F = nova(0x0a0a22, 0x1c2048, 0x2a3a60, null, { hi: 1.35, si: 1.8, sp: [-4, 12, 6] });
  mesh(BOX(14, .5, 9), toon(0x6a4330), F.s, 0, -.25, 0, false);
  const doss = new THREE.Group(); F.s.add(doss); mesh(BOX(3.9, .16, 5.1), toon(0x2f5a8a), doss, 0, .08, 0);
  const papelTex = faixaTexto(512, 680, (q, w, h) => { q.fillStyle = '#f4efe2'; q.fillRect(0, 0, w, h); q.fillStyle = '#2a2438'; q.font = '74px Anton'; q.textAlign = 'center'; q.fillText('RELATÓRIO', w / 2, 112); q.fillStyle = '#c0242c'; q.fillRect(110, 140, 292, 8); q.fillStyle = '#9a93a6'; const r = R(9); for (let y = 200; y < 640; y += 42) q.fillRect(56, y, 250 + r() * 150, 14); });
  const papel = mesh(new THREE.PlaneGeometry(3.4, 4.5), new THREE.MeshBasicMaterial({ map: papelTex, color: 0xd6d2cc }), doss, 0, .175, .1, false); papel.rotation.x = -Math.PI / 2;
  mesh(BOX(1.4, .18, .3), toon(0xaab2cc), doss, 0, .24, -2.3);
  const lp = lupaObj(F.s, F.noEdge); const luzF = new THREE.PointLight(0xffe8b0, 5, 9, 1.4); F.s.add(luzF);
  const caneta = new THREE.Group(); F.s.add(caneta); mesh(CYL(.09, .09, 2.2, 12), toon(0x1a1a2a), caneta, 0, 0, 0); mesh(new THREE.ConeGeometry(.09, .28, 12), toon(0xd8ac48), caneta, 0, -1.24, 0).rotation.z = Math.PI; caneta.position.set(2.45, .12, .9); caneta.rotation.set(Math.PI / 2, 0, .35);

  // ═══ G. quem se afastava: sombra do bastão na parede ═══
  const G = nova(0x08081e, 0x1a1844, 0x34285a, 0x161238, { perto: 18, longe: 50, hi: 1.15, si: 1.2 }); calcada(G.s, 'ondas');
  mesh(BOX(26, 13, .6), toon(0x9a86a8), G.s, 0, 6.5, -4.2, false); for (let y = .9; y < 13; y += 1.1) mesh(BOX(26, .05, .05), toon(0x6a5a80), G.s, 0, y, -3.88, false);
  const sombraM = flat(0x140c26, { transparent: true, opacity: .88, depthWrite: false });
  const vulto = new THREE.Group(); G.s.add(vulto); vulto.position.set(-1.25, 0, -3.83);
  { const f = sh => { const m = mesh(new THREE.ShapeGeometry(sh, 20), sombraM, vulto, 0, 0, 0, false); G.noEdge.push(m); return m; };
    const c = new THREE.Shape(); c.moveTo(-1.25, 0); c.lineTo(-.75, 2.5); c.quadraticCurveTo(-1.15, 4.2, -.45, 4.55); c.quadraticCurveTo(-.2, 4.75, -.15, 5.0); c.lineTo(.55, 5.0); c.quadraticCurveTo(.7, 4.6, .95, 4.45); c.quadraticCurveTo(1.4, 4.0, 1.0, 2.5); c.lineTo(1.35, 0); c.lineTo(.55, 0); c.lineTo(.2, 2.0); c.lineTo(-.4, 0); c.closePath(); f(c);
    const cab = new THREE.Shape(); cab.absarc(.2, 5.45, .6, 0, Math.PI * 2); f(cab); const elmo = new THREE.Shape(); elmo.absarc(.2, 5.55, .72, 0, Math.PI, false); elmo.lineTo(-.52, 5.55); f(elmo); }
  const bracoS = new THREE.Group(); vulto.add(bracoS); bracoS.position.set(.7, 4.35, .01);
  { const f = sh => { const m = mesh(new THREE.ShapeGeometry(sh, 12), sombraM, bracoS, 0, 0, 0, false); G.noEdge.push(m); }; const b = new THREE.Shape(); b.moveTo(-.1, -.3); b.lineTo(1.3, .5); b.lineTo(1.55, 1.9); b.lineTo(1.05, 2.0); b.lineTo(.85, .85); b.lineTo(-.35, .25); b.closePath(); f(b);
    const bt = new THREE.Shape(); bt.moveTo(1.12, 1.9); bt.lineTo(1.44, 1.86); bt.lineTo(2.35, 3.9); bt.lineTo(2.08, 4.02); bt.closePath(); f(bt); const punho = new THREE.Shape(); punho.absarc(1.3, 2.02, .3, 0, Math.PI * 2); f(punho); }
  const luzG = new THREE.PointLight(0xff5a6a, 7, 16, 1.2); luzG.position.set(-4.5, 1.2, .5); G.s.add(luzG); const luzG2 = new THREE.PointLight(0x5a8aff, 6, 16, 1.2); luzG2.position.set(5, 5, 1); G.s.add(luzG2);
  const fogem = [0, 3, 4].map((i, k) => { const p = gente(G, i); return { p, k }; });

  // ═══ H. Porto à noite ═══
  const H_ = nova(0x081038, 0x283a78, 0x6a5a92, 0x223060, { perto: 30, longe: 90 }); stars(H_.s, H_.noEdge);
  mesh(BOX(60, .4, 9), toon(0x7a7490), H_.s, 0, -.2, 1.5, false); mesh(new THREE.PlaneGeometry(90, 50), toon(0x123a60), H_.s, 0, -.5, -28, false).rotation.x = -Math.PI / 2;
  casasPorto(H_.s, H_.noEdge, -7.5); const pnt = ponteArco(H_.s); pnt.position.set(1.5, 0, -15); pnt.scale.setScalar(1.05);
  candeeiro(H_.s, H_.noEdge, -3.9, -1.2, true); candeeiro(H_.s, H_.noEdge, 4.1, -2.0, true);
  const pols = [[-1.45, .5, .2], [0, -.4, 0], [1.45, .5, -.2]].map(([x, z, ry], i) => { const p = policia(H_, { bone: null, capacete: 0x1b2a55, pele: [0xd99a74, 0xeab08a, 0x9a6448][i] }); p.root.position.set(x, 0, z); p.root.rotation.y = ry; return p; });
  const I = nova(0x07102c, 0x14285a, 0x2a3a6a, null, { hi: 1.6, si: 1.7, sp: [-4, 9, 10] });
  mesh(new THREE.PlaneGeometry(80, 80), toon(0x1c2458), I.s, 0, 0, 0, false).rotation.x = -Math.PI / 2;
  const elmos = Array.from({ length: 13 }, (_, i) => { const lin = i < 5 ? 0 : i < 9 ? 1 : 2, col = lin === 0 ? i : lin === 1 ? i - 5 : i - 9; const x = (col - (lin === 0 ? 2 : 1.5)) * 1.22, z = [-3.6, -1.2, 1.2][lin];
    const p = urbano(I.s, { casaco: 0x2d4a9a, calcas: 0x1a2448, capacete: 0x3560c0, cabelo: 0x2a1a12, pele: [0xd99a74, 0xeab08a, 0x9a6448][i % 3], noEdge: I.noEdge }); p.root.position.set(x, 0, z);
    const d = disco(I, x, z, .52, 0x5aa0ff, .4); return { p, d, i }; });
  const halo13 = glow(I.s, 0x5a8aff, 9, .28, I.noEdge); halo13.position.set(0, .3, -2);

  // ═══ J. mapa e sondagem ═══
  const J = nova(0x0b2a5c, 0x1f6fa8, 0x6fd3d0, null, { hi: 1.6, si: 1.5, sp: [-4, 10, 6] }); stars(J.s, J.noEdge); const ib = iberia(J.s, J.noEdge); ib.map.children.filter(o => o.isSprite).forEach(o => o.material.visible = false);
  ib.map.children[2].visible = false;
  const duvidas = [[-2.75, -1.0], [-1.0, -.1], [-2.55, .95]].map(([x, z]) => { const g_ = balaoFala(J.s, J.noEdge, '?', 0xffffff); g_.position.set(x, 1.5, z); return g_; });
  const K = nova(0x101448, 0x2c3a8a, 0x5a5ab0, null, { hi: 1.7, si: 1.6, sp: [-5, 12, 9] });
  mesh(new THREE.PlaneGeometry(80, 80), toon(0x2e2c66), K.s, 0, 0, 0, false).rotation.x = -Math.PI / 2;
  const dez = Array.from({ length: 10 }, (_, i) => { const lin = i < 5 ? 0 : 1, col = i % 5, sim = i < 7; const x = (col - 2) * 1.16 + (lin ? .28 : -.28), z = lin ? 1.5 : -1.5;
    const p = gente(K, i, sim ? { casaco: [0x2fbf6a, 0x22a85a, 0x3ad07a][i % 3], cachecol: null } : { casaco: 0x77748c, cachecol: null, gorro: null, calcas: 0x3a3848 }); p.root.position.set(x, 0, z); p.root.scale.setScalar(.82);
    const d = disco(K, x, z, .55, sim ? 0x4aff90 : 0x8a86a0, sim ? .55 : .35); return { p, d, sim, i, x, z }; });

  const PLANOS = [
    // 1A: o puxão, desde o primeiro fotograma
    (t, u) => { const k = eOut(t / .6), sh = Math.exp(-t * 6) * .22; puxao(t, Math.sin(t * 7) * .8, .92 + .1 * Math.sin(t * 11)); rebenta(estacas, .2, .5, .7, clamp(.2 + t * .7));
      cam3([Math.sin(t * 60) * sh, 3.5 + Math.cos(t * 47) * sh, lerp(14.4, 15.4, k)], [0, 2.55, 0], 38, lerp(-.06, -.012, k)); render3d(A); },
    // 1B: a tenda sai do chão (de baixo)
    (t, u) => { const k = eOut(u * 1.3); puxao(t, 1.15, lerp(.95, 1.5, k), { humorM: 'susto' }); rebenta(estacas, .3, .3, .6, clamp(u * 1.05 + .08));
      cam3(mix3([-1.6, 1.7, 15.2], [-1.0, 1.5, 14.0], u), [.1, 2.55, 0], 40, .04); render3d(A); },
    // 1C: cara a cara, com a tenda no meio
    (t, u) => { puxao(t, Math.sin(t * 8) * .45, .85, { humorM: 'zangado', viraP: .28, viraM: -.28 }); mani2.root.visible = false;
      cam3(mix3([.5, 3.4, 15.2], [-.3, 3.3, 14.4], eIO(u)), [0, 2.75, 0], 36, .02); render3d(A); },
    // 2A: os cartazes
    (t, u) => { marcha.forEach(({ p, cz, x, z, n }) => { const sobe = Math.abs(Math.sin(t * 4.6 + n * 1.3)) * .22; p.root.position.set(x, 0, z + .12 * Math.sin(t * 2 + n));
        p.pose(t, { maoD: [.3, 2.75 + sobe, .5], maoE: n % 2 ? [-.72, 3.0 + sobe, .25] : [-.6, 1.3, .1], humor: n % 2 ? 'grito' : 'zangado', fala: true, anda: false });
        const s = salta((t - CORTES[3]) * 3 - n * .18); cz.scale.setScalar((n === 0 ? 1.08 : .9) * Math.max(.01, s)); cz.position.set(x + .34, 3.28 + sobe + (n > 2 ? .35 : 0), z + .55); cz.rotation.set(0, p.root.rotation.y * .5, .06 * Math.sin(t * 4 + n)); });
      cam3(mix3([2.2, 5.6, 17.4], [-.6, 5.2, 16.2], eIO(u)), [0, 4.0, -.4], 38); render3d(B); },
    // 2B: a renda sobe
    (t, u) => { const k = eIO(u); casaG.scale.setScalar(.95 + .1 * k); setas.forEach((s, i) => { const q = clamp(u * 1.8 - i * .22); s.position.set(-.35 + i * .95, 3.25 + i * .38 + .1 * Math.sin(t * 6 + i), -.9); s.scale.set(.5 + i * .05, Math.max(.01, salta(q) * (.48 + i * .11)), .5); s.visible = q > 0; });
      moedas.forEach(c => { const q = (t * .9 + c.f) % 1; c.m.position.set(-1.0 + q * 1.7, 1.7 + Math.sin(q * Math.PI) * 1.3, 1.2 - q * 1.8); c.m.scale.setScalar(.8); c.m.rotation.set(t * 6 + c.f * 9, t * 4, 0); });
      inq.pose(t, { maoE: [-.85, 1.75, .3], maoD: [.85, 1.75, .3], humor: 'triste', olha: -.12 });
      cam3(mix3([-.6, 4.2, 15.6], [.4, 4.0, 14.4], k), [0, 3.15, -.4], 38, -.02); render3d(C); },
    // 3A: o comerciante à porta, com as tendas à frente
    (t, u) => { lj.userData.pisca(t); lj2.userData.pisca(t + 1); lj3.userData.pisca(t + 2); barras.forEach(b => b.g_.visible = false); fantasma.visible = setaD.visible = false; placas.forEach(p => p.visible = false);
      tD[0].position.set(-2.3, 0, .2); tD[0].rotation.y = .35; tD[0].scale.setScalar(.72); tD[1].position.set(2.35, 0, -.2); tD[1].rotation.y = -.4; tD[1].scale.setScalar(.72); tD.forEach(o => o.visible = true);
      dono.root.position.set(.1, 0, -1.0); dono.root.rotation.y = 0; dono.pose(t, { maoE: [.22, 1.75, .45], maoD: [-.22, 1.92, .5], humor: 'triste', olha: .08, vira: -.22 + .3 * Math.sin(t * 1.6) });
      cam3(mix3([1.4, 4.6, 17.0], [.2, 4.3, 15.4], eIO(u)), [0, 3.45, -.8], 38); render3d(D); },
    // 3B: as vendas a cair
    (t, u) => { lj.userData.pisca(t); lj2.userData.pisca(t + 1); lj3.userData.pisca(t + 2); tD.forEach(o => o.visible = false);
      dono.root.position.set(-1.75, 0, .5); dono.root.rotation.y = .45; dono.pose(t, { maoE: [-.4, 3.0, .42], maoD: [.4, 3.0, .42], humor: 'susto' });
      barras.forEach((b, i) => { const q = clamp(u * 3 - i * .7); b.g_.visible = q > 0; b.g_.position.set(-.1 + i * 1.45, 0, .9); b.g_.scale.set(1, Math.max(.02, salta(q) * b.h), 1);
        const p = placas[i]; p.visible = q > .6; p.position.set(-.1 + i * 1.45, i ? 3.45 : 3.4, 1.3); p.scale.setScalar(Math.max(.01, salta(clamp((q - .6) * 2.5)))); });
      const d = clamp(u * 2.6 - .9); fantasma.visible = d > 0; fantasma.material.opacity = .5 * d; setaD.visible = false;
      cam3(mix3([.2, 3.9, 14.6], [.4, 3.6, 13.8], u), [0, 2.75, 0], 38, .015); render3d(D); },
    // 4A: 1 de novembro
    (t, u) => { const k = salta((t - CORTES[7]) * 2.6); bloco.position.set(0, .1, lerp(-9, 0, clamp(k, 0, 1.05))); bloco.scale.setScalar(Math.max(.05, k)); bloco.rotation.set(-.05, -.18 + .12 * Math.sin(t * 2), .04 * Math.sin(t * 3));
      const d = clamp((t - CORTES[7] - .42) * 2.4); rodaG.setDrawRange(0, Math.floor(rodaN * d / 60) * 60); roda.rotation.z = 2.2;
      brasas.forEach(b => b.sp.position.set(b.x, -4 + (b.y + t * .8) % 9, b.z)); cam3([0, .3, lerp(17.5, 15.6, u)], [0, .25, 0], 32); render3d(E); },
    // 4B: o relatório, com a lupa
    (t, u) => { const k = eIO(u); const p = V3(lerp(-.9, .75, k), 1.0, lerp(-1.2, .9, k) + .25 * Math.sin(k * 6)); lp.position.copy(p); lp.rotation.set(-1.2, 0, 0); luzF.position.set(p.x, 2.0, p.z); doss.rotation.y = -.1 + .04 * k;
      cam3(mix3([.6, 12.6, 7.4], [-.2, 11.0, 6.2], k), [0, .2, -1.25], 38, -.04); render3d(F); },
    // 4C: bastonadas em quem se afastava (sombra; ninguém é atingido)
    (t, u) => { bracoS.rotation.z = lerp(.3, -.2, eIO((Math.sin((t - CORTES[9]) * 5.2 - 1.57) + 1) / 2)); vulto.position.x = -2.35; vulto.scale.setScalar(.76);
      fogem.forEach(({ p, k }) => { const x = -1.35 + k * 1.3 + u * .8; p.root.position.set(x, 0, 2.2 + (k % 2) * .8); p.root.rotation.y = 1.5; p.root.scale.setScalar(1.08);
        p.pose(t, { anda: true, inclina: .22, maoE: [-.55, 1.6, .5 * Math.sin(t * 7 + k)], maoD: [.55, 1.6, -.5 * Math.sin(t * 7 + k)], humor: 'susto', vira: -.85 }); });
      cam3(mix3([.1, 4.1, 17.6], [.6, 4.0, 16.4], u), [0, 3.75, -1.4], 38, .025); render3d(G); },
    // 5A: a mesma noite, no Porto
    (t, u) => { pols.forEach((p, i) => p.pose(t, { maoE: i === 0 ? [-.2, 3.05, .45] : [-.62, 1.25, .1], maoD: i === 2 ? [.45, 2.2, .4] : [.62, 1.25, .1], humor: 'zangado', vira: (i - 1) * -.12, olha: .03 }));
      cam3(mix3([-3.2, 4.6, 16.4], [-.4, 3.7, 14.2], eIO(u)), [0, 2.75, -1], 38); render3d(H_); },
    // 5B: 13 capacetes, um a um
    (t, u) => { elmos.forEach(({ p, d, i }) => { const q = clamp(u * 3.2 * 13 - i + 3); p.root.visible = d.visible = q > 0; p.root.scale.setScalar(.72 * Math.max(.01, salta(q))); p.pose(t, { humor: 'zangado' }); });
      cam3(mix3([.4, 16.6, 19.0], [-.2, 15.6, 17.8], eIO(u)), [0, 1.2, -2.7], 36); render3d(I); },
    // 6A: o país
    (t, u) => { ib.upd(t, clamp(u * 1.6)); duvidas.forEach((d, i) => { const q = clamp(u * 2.6 - i * .4); d.visible = q > 0; d.scale.setScalar(Math.max(.01, salta(q)) * .55); d.position.y = 1.5 + .12 * Math.sin(t * 4 + i); d.lookAt(cam.position); }); cam3(mix3([-3.6, 15.5, 10.5], [-2.0, 9.6, 6.2], eIO(u)), mix3([-1.2, 0, 0], [-1.85, 0, -.1], u), 36); render3d(J); },
    // 6B: sete em dez
    (t, u) => { dez.forEach(({ p, d, sim, i }) => { const q = sim ? clamp(u * 2.6 - i * .18) : 0; p.root.position.y = sim ? Math.abs(Math.sin(Math.max(0, t * 6 - i * .7))) * .3 * q : 0; d.material.opacity = sim ? .15 + .55 * q : .35;
        p.pose(t, sim && q > .25 ? { maoE: [-.7, 3.35, .2], maoD: [.7, 3.35, .2], humor: 'feliz' } : { humor: 'neutro' }); });
      cam3(mix3([.8, 11.8, 19.0], [-.3, 10.4, 17.4], eIO(u)), [0, 1.2, 0], 36); render3d(K); },
    // 7A: ficam ou saem?
    (t, u) => { limpa(); [tA, mani.root, mani2.root, com.root, extra[0].root, dEsq, dDir].forEach(o => o.visible = true); const k = salta(u * 3);
      tA.position.set(0, .04 * Math.abs(Math.sin(t * 5)), .2); tA.rotation.y = .05 * Math.sin(t * 3); tA.scale.setScalar(.9 * Math.max(.4, k));
      mani.root.position.set(-1.7, 0, .9); mani.root.rotation.y = .42; mani.pose(t, { maoE: [-.75, 3.3, .2], maoD: [.75, 3.3, .2], humor: 'grito', fala: true });
      mani2.root.position.set(-2.05, 0, -1.1); mani2.root.rotation.y = .35; mani2.pose(t, { maoD: [.6, 3.4 + .15 * Math.sin(t * 8), .25], humor: 'feliz' });
      extra[0].root.position.set(1.7, 0, .9); extra[0].root.rotation.y = -.42; extra[0].pose(t, { maoE: [-.75, 3.3, .2], maoD: [.75, 3.3, .2], humor: 'grito', fala: true });
      com.root.position.set(2.05, 0, -1.1); com.root.rotation.y = -.35; com.pose(t, { maoE: [-.6, 3.0 + .12 * Math.sin(t * 7), .4], humor: 'zangado', fala: true });
      cam3(mix3([0, 5.0, 18.2], [0, 4.6, 16.8], eIO(u)), [0, 2.7, 0], 38); render3d(A); },
    // 7B: comentar e enviar a quem discorda
    (t, u) => { limpa(); [tA, mani.root, com.root, aviao, dEsq, dDir].forEach(o => o.visible = true); tA.position.set(0, 0, -1.6); tA.scale.setScalar(.72);
      mani.root.position.set(-1.85, 0, .5); mani.root.rotation.y = .7; mani.pose(t, { maoD: [.45, 2.6, .85], humor: 'feliz' });
      com.root.position.set(1.85, 0, .5); com.root.rotation.y = -.7; com.pose(t, { maoE: [-.35, 2.3, .85], humor: 'susto' });
      baloes.forEach((b, i) => { const q = clamp((t - CORTES[15] - .62) * 3.2 - i * .28); b.g.visible = q > 0; const s = Math.max(.01, salta(q)); b.g.scale.setScalar(s * (i < 2 ? .92 : .68));
        const P = [[-1.75, 4.4, .5], [1.75, 4.15, .5], [-2.25, 5.55, -.3], [2.25, 5.4, -.3], [-1.15, 6.85, -.4], [.75, 6.95, -.4]][i]; b.g.position.set(P[0], P[1] + .1 * Math.sin(t * 4 + i), P[2]); b.g.rotation.z = .08 * Math.sin(t * 3 + i * 2); });
      const va = eIO(clamp(u * 1.15)); const pa = va_ => V3(lerp(-.9, 1.1, va_), 1.75 + Math.sin(va_ * Math.PI) * 1.7 + va_ * .45, 1.7); const p = pa(va), p2 = pa(Math.min(1, va + .02)); aviao.position.copy(p); aviao.rotation.set(.45, -.1, Math.atan2(p2.y - p.y, Math.max(.001, p2.x - p.x))); aviao.scale.setScalar(.72);
      rasto.forEach((s, i) => { const q = va - (i + 1) * .045; s.visible = q > 0; if (q > 0) { s.position.copy(pa(q)); s.material.opacity = .6 * (1 - i / 14); } });
      cam3(mix3([0, 4.4, 16.2], [0, 4.2, 15.4], u), [0, 3.1, 0], 38, -.015); render3d(A); },
    // 8A: os dois lados olham para quem vê
    (t, u) => { limpa(); [tA, mani.root, mani2.root, pol.root, com.root, ...extra.map(e => e.root)].forEach(o => o.visible = true); tA.position.set(0, 0, .3); tA.scale.setScalar(.85);
      [[mani, -1.75, .9, .25], [mani2, -2.5, -.8, .25], [pol, 1.75, .9, -.25], [com, 2.5, -.8, -.25], [extra[0], -1.0, -1.7, .1], [extra[1], 1.0, -1.7, -.1], [extra[2], 0, -2.8, 0]].forEach(([p, x, z, ry], i) => { p.root.position.set(x, 0, z); p.root.rotation.y = ry; p.pose(t, { humor: i % 3 ? 'neutro' : 'feliz', maoD: i === 0 ? [.55, 3.0 + .2 * Math.sin(t * 9), .35] : undefined, olha: -.08 }); });
      cam3(mix3([0, 4.2, 14.2], [0, 6.2, 18.0], eIO(u)), [0, 2.3, -.6], 38); render3d(A); },
    // 8B: de volta ao segundo zero (ciclo)
    (t, u) => { const k = eIO(u); puxao(t, Math.sin(t * 7) * .8 * k, .92 * k + .1 * Math.sin(t * 11) * k); rebenta(estacas, .2, .5, .7, .2 * k); cam3(mix3([0, 3.8, 17.0], [0, 3.5, 14.4], k), [0, 2.55, 0], 38, lerp(0, -.06, k)); render3d(A); }
  ];
  shot = t => { let i = CORTES.length - 1; while (i > 0 && t < CORTES[i] - 1e-6) i--; const t0 = CORTES[i], t1 = i + 1 < CORTES.length ? CORTES[i + 1] : DUR; PLANOS[i](t, clamp((t - t0) / (t1 - t0))); };
}
window.drawFrame = f => { shot(f / FPS); g.drawImage(gl.domElement, 0, 0, W, H); };
document.fonts.load('100px Anton').then(() => logo.decode()).then(() => { montar(); window.READY = true; });
