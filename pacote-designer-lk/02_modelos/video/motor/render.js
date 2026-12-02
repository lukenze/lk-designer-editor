// LK · render de vídeo (silencioso) a partir de uma timeline JSON.
// node render.js <timeline.json> <saida.mp4> [--feed] [--nocap] [--from s] [--to s] [--still t:arquivo.png]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const a = process.argv.slice(2);
const tlPath = a[0], out = a[1];
const feed = a.includes('--feed'), nocap = a.includes('--nocap');
const opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
const MB = a.includes('--mb');           // motion blur: 60 fps internos → 30 fps (média de 2 subquadros)
const FPS = MB ? 60 : 30;
(async () => {
  const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
  const W = 1080, H = feed ? 1350 : 1920;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.error('[pageerror]', e.message));
  p.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') console.error('[page]', m.text()); });
  await p.goto('file://' + path.join(__dirname, process.env.LK_ENGINE || 'engine.html'));
  await p.evaluate(({ feed, nocap }) => { if (feed) document.body.classList.add('feed'); if (nocap) document.body.classList.add('nocap'); }, { feed, nocap });
  await p.evaluate(() => document.fonts.ready);
  const info = await p.evaluate(tl => window.LK.build(tl), tl);
  fs.writeFileSync(out.replace(/\.(mp4|png)$/, '') + '.cues.json', JSON.stringify(info, null, 1));
  // quadros estáticos de inspeção
  const still = opt('--still');
  if (still) {
    for (const s of still.split(',')) { const t = +s; await p.evaluate(t => window.LK.renderAt(t), t);
      await p.screenshot({ path: out.replace(/\.png$/, '') + `_t${t.toFixed(2)}.png` }); }
    await b.close(); return;
  }
  const t0 = +(opt('--from') || 0), t1 = +(opt('--to') || tl.dur);
  const n = Math.round((t1 - t0) * FPS);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    ...(MB ? ['-vf', 'tmix=frames=2:weights=1 1,fps=30'] : []), '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const st = Date.now();
  for (let i = 0; i < n; i++) {
    const t = t0 + i / FPS;
    await p.evaluate(t => window.LK.renderAt(t), t);
    const buf = await p.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.error(`${out}: ${i}/${n} (${((Date.now() - st) / 1000).toFixed(0)}s)`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await b.close();
  console.error('ok', out, n, 'quadros em', ((Date.now() - st) / 1000).toFixed(0), 's');
})();
