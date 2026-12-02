#!/usr/bin/env node
// LK Designer · render: exporta cada prancheta de um HTML como PNG/JPG no tamanho exato.
// Uso: node render.js <arquivo.html> [--out <pasta>] [--sel ".art"] [--scale 1|2] [--jpg] [--only id1,id2]
// Prancheta = elemento que casa com --sel (padrão ".art") e tem id. Nome do arquivo: data-name ou id.
// Espera fontes carregadas e, se existir, body[data-ready="1"] (para cenas geradas por JS).
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const a = process.argv.slice(2); if (!a[0]) { console.error('uso: node render.js arquivo.html [--out pasta] [--sel .art] [--scale 2] [--jpg] [--only a,b]'); process.exit(1); }
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const file = path.resolve(a[0]), out = path.resolve(opt('--out', path.join(path.dirname(file), '..', 'export')));
const sel = opt('--sel', '.art'), scale = +opt('--scale', 1), jpg = a.includes('--jpg'), only = (opt('--only', '') || '').split(',').filter(Boolean);
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 2400 }, deviceScaleFactor: scale });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => errs.push('falhou carregar: ' + r.url()));
  await p.goto(pathToFileURL(file).href); await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => !document.body.hasAttribute('data-wait') || document.body.dataset.ready === '1', null, { timeout: 15000 }).catch(() => errs.push('timeout aguardando body[data-ready]'));
  await p.waitForTimeout(150);
  const ids = await p.$$eval(sel, els => els.map(e => ({ id: e.id, name: e.dataset.name || e.id, w: e.offsetWidth, h: e.offsetHeight })));
  const res = [];
  for (const it of ids) { if (!it.id || (only.length && !only.includes(it.id))) continue;
    const f = path.join(out, it.name + (scale !== 1 ? `@${scale}x` : '') + (jpg ? '.jpg' : '.png'));
    await p.locator('#' + it.id).screenshot(jpg ? { path: f, type: 'jpeg', quality: 95 } : { path: f });
    res.push(`${f}  ${it.w * scale}×${it.h * scale}`); }
  await b.close();
  console.log(res.join('\n')); if (errs.length) { console.error('AVISOS:\n' + errs.join('\n')); process.exitCode = 2; }
})();
