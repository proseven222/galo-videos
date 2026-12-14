// node kit3d/cenas/v920/imagens.js PASTA_SAIDA  → uma imagem 1080x1920 por cena
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const D = __dirname, R = path.resolve(D, '../../..'), out = path.resolve(process.argv[2]); fs.mkdirSync(out, { recursive: true });
const b64 = f => fs.readFileSync(f).toString('base64');
const three = fs.readFileSync('/home/claude/work3d/node_modules/three/build/three.min.js', 'utf8');
const html = `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Anton;src:url(data:font/ttf;base64,${b64('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf')})}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000}canvas,svg,div{position:absolute;left:0;top:0;width:1080px;height:1920px}
#v{background:radial-gradient(ellipse at 50% 48%,transparent 45%,rgba(4,6,24,.72) 100%)}</style>
<canvas id="c" width="1080" height="1920"></canvas><div id="v"></div><svg id="s" viewBox="0 0 1080 1920"></svg>
<script>${three}</script><script>${fs.readFileSync(D + '/estadio.js', 'utf8')}\n${fs.readFileSync(D + '/bonecos.js', 'utf8')}\n${fs.readFileSync(D + '/cenas.js', 'utf8')}
const E3 = estadio(document.getElementById('c')), LOGO = 'data:image/webp;base64,${b64(R + '/tools/edit/galo_logo.webp')}';
window.mostrar = async (n, t) => { const q = CENAS[n]; let r; const v = { '1_gancho': 'bancada', '2_ponte': 'bancada', '3_pontos': 'alto', '4_queixa': 'lado', '5_agua': 'baliza', '6_samu': 'bancada', '7_vermelhos': 'centro', '8_pergunta': 'bancada' }[n];
  E3.draw(v); r = q(E3, t); document.getElementById('c').style.transform = 'scale(' + (r.zoom3d || (t === undefined ? 1 : 1 + .025 * t)) + ')'; document.getElementById('c').style.filter = r.blur ? 'blur(' + r.blur + 'px)' : 'none';
  document.getElementById('s').innerHTML = r.svg + '<image href="' + LOGO + '" x="866" y="40" width="170" opacity=".55"/>'; await document.fonts.ready; };
window.NOMES = Object.keys(CENAS); document.fonts.load('100px Anton').then(() => window.READY = true);</script>`;
(async () => {
  const br = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('ERRO', e.message));
  const f = path.join(out, 'cena.html'); fs.writeFileSync(f, html); await p.goto('file://' + f); await p.waitForFunction('window.READY===true', null, { timeout: 60000 });
  const anim = process.argv[3];
  if (anim) { const dur = +process.argv[4] || 3.4; for (let i = 0; i < Math.round(dur * 30); i++) { await p.evaluate(([n, t]) => window.mostrar(n, t), [anim, i / 30]); await p.screenshot({ path: path.join(out, 'q' + String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92 }); } await br.close(); return; }
  for (const n of await p.evaluate(() => window.NOMES)) { await p.evaluate(n => window.mostrar(n), n); await p.screenshot({ path: path.join(out, n + '.jpg'), type: 'jpeg', quality: 92 }); console.log(n); }
  await br.close();
})();
