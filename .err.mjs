import { chromium } from 'playwright';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const p = await c.newPage();
const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
for (const id of ['berberine-500', 'metformin']) {
  await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  const r = await p.evaluate(() => ({
    h2: (document.querySelector('#card .mdid h2') || {}).textContent || null,
    cards: document.querySelectorAll('#card .card').length,
    band: document.querySelectorAll('.ctlband').length,
    ctlKids: (document.getElementById('controls') || {}).childElementCount,
    bodyLen: document.body.innerText.length
  }));
  console.log(id, JSON.stringify(r));
}
console.log('errors', JSON.stringify(errs));
await c.close(); await b.close();
