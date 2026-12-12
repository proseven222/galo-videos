// pelo: malhas lisas (SDF + surface nets), pelo fio a fio, olhos vivos e renderPelo(sc, {foco, dof}) com máscara
// (sem contornos a tinta por cima do pelo) e desfoque de fundo. Objetos peludos vão na camada 1: peludo(obj).
const sdEl = (x, y, z, cx, cy, cz, rx, ry, rz) => { const px = (x - cx) / rx, py = (y - cy) / ry, pz = (z - cz) / rz; const k0 = Math.sqrt(px * px + py * py + pz * pz), qx = px / rx, qy = py / ry, qz = pz / rz, k1 = Math.sqrt(qx * qx + qy * qy + qz * qz); return k1 > 1e-9 ? k0 * (k0 - 1) / k1 : -Math.min(rx, ry, rz); };
function sdCap(x, y, z, a, b, r1, r2) { const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2], apx = x - a[0], apy = y - a[1], apz = z - a[2]; let t = (apx * abx + apy * aby + apz * abz) / (abx * abx + aby * aby + abz * abz || 1); t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = apx - abx * t, dy = apy - aby * t, dz = apz - abz * t; return Math.sqrt(dx * dx + dy * dy + dz * dz) - (r1 + (r2 - r1) * t); }
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const smax = (a, b, k) => -smin(-a, -b, k);
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mixC = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const ruido = (x, y, z) => { const s = (i, j, k) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); }; const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = sstep(0, 1, x - i), v = sstep(0, 1, y - j), w = sstep(0, 1, z - k);
  return lerp(lerp(lerp(s(i, j, k), s(i + 1, j, k), u), lerp(s(i, j + 1, k), s(i + 1, j + 1, k), u), v), lerp(lerp(s(i, j, k + 1), s(i + 1, j, k + 1), u), lerp(s(i, j + 1, k + 1), s(i + 1, j + 1, k + 1), u), v), w); };

// surface nets: devolve BufferGeometry com position/normal/color a partir de sdf(x,y,z) e cor(x,y,z,nx,ny,nz)
function malhaSDF(sdf, mn, mx, h, cor) {
  const nx = Math.ceil((mx[0] - mn[0]) / h) + 1, ny = Math.ceil((mx[1] - mn[1]) / h) + 1, nz = Math.ceil((mx[2] - mn[2]) / h) + 1;
  const F = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, k)] = sdf(mn[0] + i * h, mn[1] + j * h, mn[2] + k * h);
  const V = new Int32Array(nx * ny * nz).fill(-1), pos = [], nor = [], col = [], ind = [];
  const CO = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], val = new Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let neg = 0; for (let c = 0; c < 8; c++) { val[c] = F[id(i + CO[c][0], j + CO[c][1], k + CO[c][2])]; if (val[c] < 0) neg++; }
    if (!neg || neg === 8) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of ED) if ((val[a] < 0) !== (val[b] < 0)) { const t = val[a] / (val[a] - val[b]); sx += CO[a][0] + (CO[b][0] - CO[a][0]) * t; sy += CO[a][1] + (CO[b][1] - CO[a][1]) * t; sz += CO[a][2] + (CO[b][2] - CO[a][2]) * t; n++; }
    const x = mn[0] + (i + sx / n) * h, y = mn[1] + (j + sy / n) * h, z = mn[2] + (k + sz / n) * h, e = h * .5;
    let gx = sdf(x + e, y, z) - sdf(x - e, y, z), gy = sdf(x, y + e, z) - sdf(x, y - e, z), gz = sdf(x, y, z + e) - sdf(x, y, z - e); const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
    V[id(i, j, k)] = pos.length / 3; pos.push(x, y, z); nor.push(gx, gy, gz); const c = cor(x, y, z, gx, gy, gz); col.push(c[0], c[1], c[2]);
  }
  const quadI = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) ind.push(a, c, b, a, d, c); else ind.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = F[id(i, j, k)] < 0;
    if (a !== (F[id(i + 1, j, k)] < 0)) quadI(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], !a);
    if (a !== (F[id(i, j + 1, k)] < 0)) quadI(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], !a);
    if (a !== (F[id(i, j, k + 1)] < 0)) quadI(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], !a);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(ind); return geo;
}

// material macio com luz de recorte (rim) para o pelo se destacar do fundo
const RIM = { value: new THREE.Color(0x3a4660) };
function macio(o = {}) {
  const m = new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, o));
  m.onBeforeCompile = sh => { sh.uniforms.uRim = RIM; sh.fragmentShader = 'uniform vec3 uRim;\n' + sh.fragmentShader
    .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'))
    .replace('#include <opaque_fragment>', 'outgoingLight += uRim * pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.6) * (0.45 + diffuseColor.rgb);\n#include <opaque_fragment>'); };
  return m;
}
const MATPELE = macio(), MATFIO = macio({ side: THREE.DoubleSide });

// fios de pelo sobre uma geometria; regra(x,y,z,nx,ny,nz) -> {c, L, w, lift, flow:[x,y,z], grav} ou null
function fios(geo, regra, dens, seed = 3) {
  const P = geo.attributes.position.array, N = geo.attributes.normal.array, I = geo.index.array, r = R(seed * 977 + 13), pos = [], nor = [], col = [], ind = [];
  const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; v[0] /= l; v[1] /= l; v[2] /= l; return v; };
  const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
    const e1 = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], e2 = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]], x = cr(e1, e2), area = Math.hypot(x[0], x[1], x[2]) / 2;
    let n = area * dens; n = Math.floor(n) + (r() < n % 1 ? 1 : 0);
    for (let q = 0; q < n; q++) {
      let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const w0 = 1 - u - v;
      const p = [0, 1, 2].map(k => P[a + k] * w0 + P[b + k] * u + P[c + k] * v), nn = nrm([0, 1, 2].map(k => N[a + k] * w0 + N[b + k] * u + N[c + k] * v));
      const f = regra(p[0], p[1], p[2], nn[0], nn[1], nn[2]); if (!f) continue;
      const fl = f.flow || [0, -1, 0], dot = fl[0] * nn[0] + fl[1] * nn[1] + fl[2] * nn[2], tg = nrm([fl[0] - nn[0] * dot, fl[1] - nn[1] * dot, fl[2] - nn[2] * dot]), lf = f.lift ?? .4, jit = f.jit ?? .5;
      const d = nrm([0, 1, 2].map(k => nn[k] * lf + tg[k] * (1 - lf) + (r() - .5) * jit));
      let s = cr(d, nn); if (Math.hypot(s[0], s[1], s[2]) < 1e-4) s = cr(d, [1, 0, 0]); nrm(s); const s2 = cr(d, s), ang = (r() - .5) * 2.4; s = nrm([0, 1, 2].map(k => s[k] * Math.cos(ang) + s2[k] * Math.sin(ang)));
      const L = f.L * (.65 + r() * .7), w = f.w || .016, gv = f.grav ?? .35;
      const d2 = nrm([d[0] + (r() - .5) * jit, d[1] - gv + (r() - .5) * jit, d[2] + (r() - .5) * jit]);
      const mid = [0, 1, 2].map(k => p[k] + d[k] * L * .55), tip = [0, 1, 2].map(k => mid[k] + d2[k] * L * .45), base = pos.length / 3, tom = .84 + r() * .32;
      for (const [pt, side, ww, br, add] of [[p, -1, .5, .86, 0], [p, 1, .5, .86, 0], [mid, -1, .34, 1.02, .005], [mid, 1, .34, 1.02, .005], [tip, 0, 0, 1.2, .035]]) {
        pos.push(pt[0] + s[0] * w * ww * side, pt[1] + s[1] * w * ww * side, pt[2] + s[2] * w * ww * side); nor.push(nn[0], nn[1], nn[2]);
        col.push(f.c[0] * br * tom + add, f.c[1] * br * tom + add, f.c[2] * br * tom + add);
      }
      ind.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 4);
    }
  }
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g2.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g2.setIndex(ind);
  const m = new THREE.Mesh(g2, MATFIO); m.castShadow = false; m.receiveShadow = true; return m;
}
const peludo = o => { o.traverse(c => c.layers.set(1)); return o; };
function malhaLisa(geo, parent, mat = MATPELE) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
function pintar(geo, c, var_ = 0, esc = 14) { const p = geo.attributes.position.array, col = []; for (let i = 0; i < p.length; i += 3) { const k = 1 + (ruido(p[i] * esc, p[i + 1] * esc, p[i + 2] * esc) - .5) * var_; col.push(c[0] * k, c[1] * k, c[2] * k); } geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return geo; }
const rgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
// peça lisa de uma cor (feltro, pele, unhas): esfera achatada
function bolha(parent, c, x, y, z, sx, sy, sz, var_ = .08, seg = 32) { const m = malhaLisa(pintar(new THREE.SphereGeometry(1, seg, Math.round(seg * .7)), rgb(c), var_), parent); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; }
function fita(parent, pontos, raio, c, seg = 32) { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pontos.map(p => V3(p[0], p[1], p[2]))), seg, raio, 6, false); return malhaLisa(pintar(g, rgb(c)), parent); }

// olho brilhante: íris pintada no shader, dois reflexos fixos; olha para +z
function olhoMat(o = {}) {
  const c = Object.assign({ esclera: 0x6d4a3c, iris: 0xc07a26, borda: 0x4a2408, raio: .66, pupila: .34 }, o);
  return new THREE.ShaderMaterial({ uniforms: { a: { value: new THREE.Color(c.esclera) }, b: { value: new THREE.Color(c.iris) }, e: { value: new THREE.Color(c.borda) }, ri: { value: c.raio }, rp: { value: c.pupila }, luz: { value: 1 } },
    vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `varying vec3 p; uniform vec3 a,b,e; uniform float ri,rp,luz;
    void main(){ vec3 n=normalize(p); float an=acos(clamp(n.z,-1.0,1.0)), th=atan(n.y,n.x);
      vec3 col=a*(1.0-0.35*smoothstep(ri,1.4,an));
      float q=an/ri; vec3 ir=mix(b*1.25,b*0.8,smoothstep(0.45,0.9,q)); ir*=1.0+0.13*sin(th*37.0)*sin(th*11.0+q*9.0); ir+=b*0.45*smoothstep(0.1,-0.9,n.y/ri)*(1.0-q);
      ir=mix(ir,e,smoothstep(0.78,0.98,q));
      col=mix(ir,col,smoothstep(ri-0.025,ri+0.025,an));
      col=mix(vec3(0.035,0.015,0.01),col,smoothstep(rp-0.03,rp+0.03,an));
      col*=1.0-0.5*smoothstep(0.05,0.75,n.y);
      col*=luz;
      col+=vec3(1.0)*smoothstep(0.978,0.988,dot(n,normalize(vec3(-0.30,0.33,0.89))));
      col+=vec3(0.85,0.92,1.0)*0.8*smoothstep(0.9955,0.998,dot(n,normalize(vec3(0.24,-0.18,0.95))));
      gl_FragColor=vec4(col,1.0); }` });
}

// ── render com máscara do pelo + desfoque de fundo ──
const rtM = new THREE.WebGLRenderTarget(RW, RH);
const MPRETO = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, fog: false }), MBRANCO = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, fog: false });
const post2 = new THREE.ShaderMaterial({ uniforms: { c: { value: rtC.texture }, n: { value: rtN.texture }, d: { value: rtN.depthTexture }, m: { value: rtM.texture }, px: { value: new THREE.Vector2(1 / RW, 1 / RH) }, near: { value: .1 }, far: { value: 900 }, foco: { value: 8 }, dof: { value: 0 }, vig: { value: .28 } },
  vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
  fragmentShader: `varying vec2 v; uniform sampler2D c,n,d,m; uniform vec2 px; uniform float near,far,foco,dof,vig;
  float z(vec2 p){ float k=texture2D(d,p).x; return (near*far)/(far-k*(far-near)); }
  float coc(float zz, float mk){ return dof*clamp((abs(zz-foco)-foco*0.22)/(foco*0.7),0.0,1.0)*(mk>0.5 && zz<foco*1.35 ? 0.0 : 1.0); }
  void main(){ float z0=z(v); vec3 n0=texture2D(n,v).xyz; float en=0.0, zs=0.0, mk=texture2D(m,v).r;
    vec2 o[4]; o[0]=vec2(px.x*1.5,0.0); o[1]=vec2(-px.x*1.5,0.0); o[2]=vec2(0.0,px.y*1.5); o[3]=vec2(0.0,-px.y*1.5);
    float mm=mk; for(int i=0;i<4;i++){ zs+=z(v+o[i]); en+=length(texture2D(n,v+o[i]).xyz-n0); mm=max(mm,texture2D(m,v+o[i]*1.6).r); }
    float ed=abs(zs-4.0*z0)/z0; float e=max(smoothstep(0.02,0.07,ed), smoothstep(0.8,1.6,en)); e*=1.0-smoothstep(20.0,45.0,z0); e*=1.0-step(0.3,mm);
    vec3 col=texture2D(c,v).rgb;
    float r0=coc(z0,mk); e*=1.0-clamp(r0/3.0,0.0,1.0);
    col=mix(col,vec3(0.07,0.04,0.09),e*0.7);
    if(r0>0.6){ vec3 ac=col; float w=1.0; for(int i=1;i<=40;i++){ float fi=float(i); float rr=sqrt(fi/40.0)*r0, a=fi*2.39996; vec2 q=v+vec2(cos(a),sin(a))*rr*px; float zq=z(q), mq=texture2D(m,q).r; float wq=coc(zq,mq)>rr*0.5?1.0:0.0; ac+=texture2D(c,q).rgb*wq; w+=wq; } col=ac/w; }
    float l=dot(col,vec3(.299,.587,.114)); col=mix(vec3(l),col,1.12);
    vec2 q=v-0.5; col*=1.0-vig*smoothstep(0.25,0.75,length(q*vec2(1.0,1.15)));
    gl_FragColor=vec4(col,1.0); }` });
const quad2 = new THREE.Scene(); quad2.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post2));
function renderPelo(sc, o = {}) {
  const s = sc.s; cam.layers.enable(1); gl.setRenderTarget(rtC); gl.render(s, cam);
  const sk = []; s.traverse(x => { if (x.material && x.material.isShaderMaterial) sk.push(x); });
  const hide = sc.noEdge.concat(sk), vis = hide.map(x => x.visible); hide.forEach(x => x.visible = false); gl.shadowMap.autoUpdate = false;
  s.overrideMaterial = NMAT; gl.setRenderTarget(rtN); gl.setClearColor(0x8080ff, 1); gl.render(s, cam); gl.setClearColor(0x000000, 1);
  gl.setRenderTarget(rtM); s.overrideMaterial = MPRETO; cam.layers.set(0); gl.render(s, cam); gl.autoClear = false; s.overrideMaterial = MBRANCO; cam.layers.set(1); gl.render(s, cam); gl.autoClear = true; cam.layers.set(0); cam.layers.enable(1);
  s.overrideMaterial = null; hide.forEach((x, i) => x.visible = vis[i]); gl.shadowMap.autoUpdate = true;
  post2.uniforms.foco.value = o.foco || 8; post2.uniforms.dof.value = o.dof || 0; post2.uniforms.vig.value = o.vig ?? .28;
  gl.setRenderTarget(null); gl.render(quad2, qcam);
}
