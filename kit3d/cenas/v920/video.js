// node kit3d/cenas/v920/video.js PASTA_DADOS PASTA_SAIDA [de ate | t=1.2,3.4]  → fotogramas 1080x1920 a 30 fps
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const D = __dirname, R = path.resolve(D, '../../..'), dados = path.resolve(process.argv[2]), out = path.resolve(process.argv[3]); fs.mkdirSync(out, { recursive: true });
const b64 = f => fs.readFileSync(f).toString('base64'), ler = f => fs.readFileSync(f, 'utf8');
const three = ler('/home/claude/work3d/node_modules/three/build/three.min.js');
const html = `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Anton;src:url(data:font/ttf;base64,${b64('/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf')})}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000}canvas,svg,div,img{position:absolute;left:0;top:0;width:1080px;height:1920px}canvas{display:none}
#v{background:radial-gradient(ellipse at 50% 48%,transparent 45%,rgba(4,6,24,.72) 100%)}</style>
<canvas id="c" width="1080" height="1920"></canvas><img id="bg"><div id="v"></div><svg id="s" viewBox="0 0 1080 1920"></svg>
<script>${three}</script><script>const W=${ler(dados + '/palavras.json')};\n${ler(D + '/estadio.js')}\n${ler(D + '/bonecos.js')}\n${ler(D + '/timeline.js')}
const LOGO = 'data:image/webp;base64,${b64(R + '/tools/edit/galo_logo.webp')}', FUNDOS = {}; let PROJ;
async function preparar() {
  const c = document.getElementById('c'), E3 = estadio(c), k = document.createElement('canvas'); k.width = 1080; k.height = 1920; const x = k.getContext('2d');
  for (const [v, blurs] of Object.entries({ bancada: [4, 5, 6, 8], alto: [8], lado: [6, 7], baliza: [0, 2], centro: [6, 8] })) {
    E3.draw(v); if (v === 'baliza') PROJ = { a: E3.projetar(-2.8, 2.1, -14), b: E3.projetar(2.6, 1.8, -14), c: E3.projetar(.4, 2.7, -14) };
    for (const b of blurs) { x.filter = b ? 'blur(' + b + 'px)' : 'none'; x.drawImage(c, -20, -36, 1120, 1992); FUNDOS[v + b] = k.toDataURL('image/jpeg', .93); }
  }
  await document.fonts.load('100px Anton'); await document.fonts.ready;
}
let atual = '';
window.mostrar = async t => { const r = fotograma(t), img = document.getElementById('bg'), id = r.vista + r.blur;
  if (id !== atual) { atual = id; img.src = FUNDOS[id]; await img.decode(); }
  img.style.transform = 'translate(' + r.dx + 'px,' + r.dy + 'px) scale(' + r.zoom3d + ')';
  document.getElementById('s').innerHTML = r.svg + '<image href="' + LOGO + '" x="866" y="40" width="170" opacity=".55"/>'; };
preparar().then(() => window.READY = true);</script>`;
(async () => {
  const br = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => { console.log('ERRO', e.message); process.exit(1); });
  const f = path.join(out, `cena_${process.pid}.html`); fs.writeFileSync(f, html); await p.goto('file://' + f); await p.waitForFunction('window.READY===true', null, { timeout: 120000 });
  const arg = process.argv[4] || '0';
  const tempos = arg.startsWith('t=') ? arg.slice(2).split(',').map((s, i) => [+s, 't' + String(i).padStart(3, '0')]) :
    Array.from({ length: +process.argv[5] - +arg }, (_, i) => [(+arg + i) / 30, 'f' + String(+arg + i).padStart(5, '0')]);
  for (const [t, nome] of tempos) { await p.evaluate(t => window.mostrar(t), t); await p.screenshot({ path: path.join(out, nome + '.jpg'), type: 'jpeg', quality: 93 }); }
  await br.close(); fs.unlinkSync(f);
})();
