// QC: verifica se todo texto visível está dentro da área segura, a cada 0,25 s.
// node safecheck.js <timeline.json> [--feed]
// 9:16 → y ∈ [250, 1250] e x ∈ [40, 1040] · 4:5 → y ∈ [40, 1310] (sem interface sobreposta no feed)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const a = process.argv.slice(2), feed = a.includes('--feed');
(async () => {
  const tl = JSON.parse(fs.readFileSync(a[0], 'utf8'));
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: feed ? 1350 : 1920 } });
  await p.goto('file://' + path.join(__dirname, process.env.LK_ENGINE || 'engine.html'));
  if (feed) await p.evaluate(() => document.body.classList.add('feed'));
  await p.evaluate(() => document.fonts.ready); await p.evaluate(tl => window.LK.build(tl), tl);
  const lim = feed ? { y0: 40, y1: 1310, x0: 40, x1: 1040 } : { y0: 250, y1: 1250, x0: 40, x1: 1040 };
  const bad = {};
  for (let t = 0; t < tl.dur; t += .25) {
    const v = await p.evaluate(({ t, lim }) => {
      window.LK.renderAt(t); const out = [];
      const vis = el => { let o = 1; for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; const m = /blur\(([\d.]+)px\)/.exec(cs.filter || ''); if (e !== el && m && +m[1] > 1.5) return 0; /* em transição (desfoque de movimento) */ if (e.classList && e.classList.contains('scene')) { const tx = /translateX\((-?[\d.]+)px\)/.exec(e.style.transform || ''); if (tx && Math.abs(+tx[1]) > 20) return 0; } } return o; };
      document.querySelectorAll('#scenes *, #cap .ln').forEach(el => {
        const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || el.tagName === 'IMG';
        if (!own) return; if (vis(el) < .5) return;
        // ignora o "?" decorativo gigante (fundo intencionalmente sangrado)
        if (el.id === 'q') return;
        const r = el.getBoundingClientRect(); if (r.width < 2) return;
        if (r.top < lim.y0 || r.bottom > lim.y1 || r.left < lim.x0 || r.right > lim.x1)
          out.push(`${(el.textContent || el.tagName).trim().slice(0, 24)} [${Math.round(r.left)},${Math.round(r.top)}–${Math.round(r.right)},${Math.round(r.bottom)}]`);
      }); return out;
    }, { t, lim });
    v.forEach(s => { (bad[s.split(' [')[0]] ||= []).push(`${t.toFixed(2)}s ${s.split(' ')[s.split(' ').length - 1]}`); });
  }
  await b.close();
  const keys = Object.keys(bad);
  console.log(JSON.stringify({ versao: tl.version, formato: feed ? '4x5' : '9x16', violacoes: keys.length, detalhes: Object.fromEntries(keys.map(k => [k, bad[k].slice(0, 3).concat(bad[k].length > 3 ? [`… +${bad[k].length - 3}`] : [])])) }, null, 1));
})();
