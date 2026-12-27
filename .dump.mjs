import { chromium } from 'playwright';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const out = process.argv[2];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.route('**', r => r.request().url().startsWith('http://127.0.0.1:8857') ? r.continue() : r.abort());
await p.goto('http://127.0.0.1:8857/index.html', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(2500);
const data = await p.evaluate(() => {
  const o = {};
  DATA.forEach(a => {
    if (a.user) return;
    const res = ENG.tablet(engTabletInput(a, a.refDose, []));
    if (!res.ok || !res.rows) { o[a.id] = 'refused'; return; }
    o[a.id] = res.rows.map(r => [r.name, r.dispPct, r.dispMg]);
  });
  return o;
});
require('fs').writeFileSync(out, JSON.stringify(data));
await b.close();
