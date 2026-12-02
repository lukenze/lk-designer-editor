#!/usr/bin/env node
// LK Designer · QC automático das pranchetas de um HTML (antes/depois do render).
// Uso: node qc.js <arquivo.html> [--sel ".art"] [--minfont 22]
// Verifica, por prancheta: área segura do formato (formats.json + áreas a evitar), texto estourando a caixa,
// texto saindo da prancheta, fonte menor que o mínimo, imagem não carregada, fonte web não carregada, erros de JS.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const a = process.argv.slice(2); const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const FMT = JSON.parse(fs.readFileSync(path.join(__dirname, '../../social-formats/formats.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 2400 } }); const errs = [];
  p.on('pageerror', e => errs.push('JS: ' + e.message)); p.on('requestfailed', r => errs.push('não carregou: ' + r.url()));
  await p.goto(pathToFileURL(path.resolve(a[0])).href); await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => !document.body.hasAttribute('data-wait') || document.body.dataset.ready === '1', null, { timeout: 15000 }).catch(() => {});
  const rep = await p.evaluate(({ sel, FMT, minfont }) => {
    const fontsBad = [...document.fonts].filter(f => f.status === 'error').map(f => f.family);
    return [...document.querySelectorAll(sel)].map(art => {
      const A = art.getBoundingClientRect(), f = FMT[art.dataset.format] || null, out = [];
      const safe = f ? f.safe : [60, 60, A.width - 60, A.height - 60];
      const vis = el => { for (let e = el; e && e !== art; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return false } return true };
      art.querySelectorAll('*').forEach(el => {
        const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!vis(el)) return;
        if (el.tagName === 'IMG' && (!el.complete || el.naturalWidth === 0)) out.push(`imagem não carregada: ${el.getAttribute('src')}`);
        if (!own) return;
        const r = document.createRange(); r.selectNodeContents(el); const R = r.getBoundingClientRect(); if (R.width < 2) return;
        const x0 = R.left - A.left, y0 = R.top - A.top, x1 = R.right - A.left, y1 = R.bottom - A.top, t = el.textContent.trim().slice(0, 40);
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (x0 < 0 || y0 < 0 || x1 > A.width || y1 > A.height) out.push(`CORTADO pela borda: "${t}" [${x0|0},${y0|0}–${x1|0},${y1|0}]`);
        else if (x0 < safe[0] || y0 < safe[1] || x1 > safe[2] || y1 > safe[3]) out.push(`fora da área segura: "${t}" [${x0|0},${y0|0}–${x1|0},${y1|0}]`);
        if (fs < minfont) out.push(`fonte pequena (${fs}px): "${t}"`);
        if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') out.push(`texto estourando a caixa: "${t}"`);
        (f && f.avoid || []).forEach(av => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
          if (av.circle) { const [X, Y, Rr] = av.circle; const dx = Math.max(Math.abs(cx - X) - (x1 - x0) / 2, 0), dy = Math.max(Math.abs(cy - Y) - (y1 - y0) / 2, 0); if (Math.hypot(dx, dy) < Rr) out.push(`em área bloqueada (círculo): "${t}"`) }
          if (av.rect) { const [a0, b0, a1, b1] = av.rect; if (x0 < a1 && x1 > a0 && y0 < b1 && y1 > b0) out.push(`em área bloqueada (retângulo): "${t}"`) } });
      });
      return { id: art.id, formato: art.dataset.format || '(sem data-format: margem 60px)', tamanho: `${A.width}×${A.height}`,
        tamanho_ok: f ? (A.width === f.w && A.height === f.h) : null, problemas: out, fontes_com_erro: fontsBad };
    });
  }, { sel: opt('--sel', '.art'), FMT, minfont: +opt('--minfont', 22) });
  await b.close();
  const n = rep.reduce((s, r) => s + r.problemas.length + (r.tamanho_ok === false ? 1 : 0), 0) + errs.length;
  console.log(JSON.stringify({ pranchetas: rep, erros_pagina: errs, total_problemas: n }, null, 1)); process.exitCode = n ? 1 : 0;
})();
