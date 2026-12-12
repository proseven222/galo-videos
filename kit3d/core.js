// Base do kit 3D: render, materiais, céu, estrelas, contornos, câmara e texto.
THREE.ColorManagement.enabled = false;
const W = 1080, H = 1920, RW = 810, RH = 1440, FPS = 30;
const out = document.getElementById('c'), g = out.getContext('2d');
const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.setSize(RW, RH, false);
gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eOut = t => 1 - Math.pow(1 - clamp(t), 3);
const eIO = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const R = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

const GRAD = (() => { const d = new Uint8Array([110, 110, 110, 255, 170, 170, 170, 255, 225, 225, 225, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 4, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const MATS = {};
const toon = c => MATS[c] || (MATS[c] = new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD }));
const flat = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c, fog: false }, o));
function mesh(geo, mat, parent, x = 0, y = 0, z = 0, cast = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; }
const BOX = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const CYL = (a, b, h, n = 14) => new THREE.CylinderGeometry(a, b, h, n);
const SPH = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
function bone(parent, r1, r2, mat) { const m = mesh(CYL(r2, r1, 1, 12), mat, parent); const j = mesh(SPH(r1, 12, 8), mat, parent); const k = mesh(SPH(r2, 12, 8), mat, parent);
  return (a, b) => { const d = b.clone().sub(a); m.position.copy(a).addScaledVector(d, .5); m.scale.y = d.length(); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); j.position.copy(a); k.position.copy(b); }; }

const DOT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), gr = q.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
function glow(parent, color, size, opacity, noEdge) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOT, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity, fog: false })); s.scale.set(size, size, 1); parent.add(s); noEdge.push(s); return s; }

function sky(scene, top, mid, bot) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(top) }, b: { value: new THREE.Color(mid) }, c: { value: new THREE.Color(bot) } },
    vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'varying vec3 p; uniform vec3 a,b,c; void main(){ float y=normalize(p).y; vec3 col=mix(c,b,smoothstep(-0.02,0.14,y)); col=mix(col,a,smoothstep(0.1,0.5,y)); gl_FragColor=vec4(col,1.0); }' });
  scene.add(new THREE.Mesh(SPH(300, 32, 16), m));
}
function stars(scene, noEdge) { const r = R(77); for (let i = 0; i < 260; i++) { const a = r() * Math.PI * 2, h = .08 + r() * .8, d = 200; const s = glow(scene, 0xdfe8ff, .7 + r() * 1.7, .5 + r() * .5, noEdge); s.position.set(Math.cos(a) * d * Math.cos(h), Math.sin(h) * d, Math.sin(a) * d * Math.cos(h)); } }
// ── contornos a tinta ──
const cam = new THREE.PerspectiveCamera(44, 9 / 16, .1, 900);
const rtC = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 }), rtN = new THREE.WebGLRenderTarget(RW, RH); rtN.depthTexture = new THREE.DepthTexture(RW, RH);
const NMAT = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide });
const post = new THREE.ShaderMaterial({ uniforms: { c: { value: rtC.texture }, n: { value: rtN.texture }, d: { value: rtN.depthTexture }, px: { value: new THREE.Vector2(1.5 / RW, 1.5 / RH) }, near: { value: .1 }, far: { value: 900 } },
  vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
  fragmentShader: `varying vec2 v; uniform sampler2D c,n,d; uniform vec2 px; uniform float near,far;
  float z(vec2 p){ float k=texture2D(d,p).x; return (near*far)/(far-k*(far-near)); }
  void main(){ float z0=z(v); vec3 n0=texture2D(n,v).xyz; float en=0.0, zs=0.0;
    vec2 o[4]; o[0]=vec2(px.x,0.0); o[1]=vec2(-px.x,0.0); o[2]=vec2(0.0,px.y); o[3]=vec2(0.0,-px.y);
    for(int i=0;i<4;i++){ zs+=z(v+o[i]); en+=length(texture2D(n,v+o[i]).xyz-n0); }
    float ed=abs(zs-4.0*z0)/z0; float e=max(smoothstep(0.02,0.07,ed), smoothstep(0.8,1.6,en)); e*=1.0-smoothstep(20.0,45.0,z0);
    vec3 col=texture2D(c,v).rgb;
    float l=dot(col,vec3(.299,.587,.114)); col=mix(vec3(l),col,1.16);
    gl_FragColor=vec4(mix(col,vec3(0.07,0.03,0.12),e*0.85),1.0); }` });
const quad = new THREE.Scene(); quad.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post)); const qcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
function render3d(sc) {
  const s = sc.s; gl.setRenderTarget(rtC); gl.render(s, cam);
  const fog = s.fog, sk = []; s.traverse(o => { if (o.material && o.material.isShaderMaterial) sk.push(o); });
  const hide = sc.noEdge.concat(sk), vis = hide.map(o => o.visible); hide.forEach(o => o.visible = false); s.overrideMaterial = NMAT; gl.shadowMap.autoUpdate = false;
  gl.setRenderTarget(rtN); gl.setClearColor(0x8080ff, 1); gl.render(s, cam); gl.setClearColor(0x000000, 1);
  s.overrideMaterial = null; hide.forEach((o, i) => o.visible = vis[i]); gl.shadowMap.autoUpdate = true;
  gl.setRenderTarget(null); gl.render(quad, qcam);
}
function look(pos, tgt, fov, roll = 0) { cam.fov = fov; cam.updateProjectionMatrix(); cam.position.copy(pos); cam.lookAt(tgt); cam.rotateZ(roll); }
const lv = (a, b, t) => a.clone().lerp(b, t);

// ── texto e acabamento ──
function txt(str, x, y, size, fill, stroke = 14) { g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 0; g.shadowOffsetY = 9; g.lineWidth = stroke; g.strokeStyle = '#140a14'; g.strokeText(str, x, y); g.restore(); g.fillStyle = fill; g.fillText(str, x, y); }
function caption(words, idx, colors, scale) { g.save(); g.translate(540, 1300); g.scale(scale, scale); g.font = '92px Anton'; g.textBaseline = 'middle';
  const sp = 24, ws = words.map(w => g.measureText(w).width), total = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1); let x = -total / 2;
  words.forEach((w, i) => { txt(w, x + ws[i] / 2, 0, 92, i === idx ? (colors || '#ffc400') : '#fff', 13); x += ws[i] + sp; }); g.restore(); }
const logo = new Image(); logo.src = window.LOGO;
