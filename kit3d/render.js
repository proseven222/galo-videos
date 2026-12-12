// Uso: node kit3d/render.js PASTA stills 0 30 60 ...   (fotogramas para rever)
//      node kit3d/render.js PASTA video SEGUNDOS        (gera PASTA/v3d.mp4, sem som)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path');
(async () => {
  const [dir, mode, ...rest] = process.argv.slice(2); const W = path.resolve(dir);
  const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CERR', m.text().slice(0, 500)); });
  await p.goto('file://' + W + '/scene.html'); await p.waitForFunction('window.READY===true', null, { timeout: 90000 });
  const shot = async f => { const d = await p.evaluate(f => { window.drawFrame(f); return document.getElementById('c').toDataURL('image/jpeg', .94); }, f); return Buffer.from(d.split(',')[1], 'base64'); };
  const t0 = Date.now();
  if (mode === 'stills') { for (const f of rest) fs.writeFileSync(`${W}/st_${f}.jpg`, await shot(+f)); }
  else { const n = Math.round(+rest[0] * 30);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', W + '/v3d.mp4'], { stdio: ['pipe', 'ignore', 'inherit'] });
    for (let f = 0; f < n; f++) { if (!ff.stdin.write(await shot(f))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
  console.log('done', (Date.now() - t0) / 1000, 's'); await b.close();
})();
