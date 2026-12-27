import { chromium } from 'playwright';
const b = await chromium.launch();
for (const w of [1280, 1440, 1920]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await c.newPage();
  await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2200);
  const r = await p.evaluate(() => ({
    card: Math.round(document.querySelector('#card .card').getBoundingClientRect().width),
    wrap: Math.round(document.querySelector('.wrap').getBoundingClientRect().width),
    left: Math.round(document.querySelector('.paneL').getBoundingClientRect().width)
  }));
  console.log(w, JSON.stringify(r));
  await p.screenshot({ path: '/downloads/wide-' + w + '.png' });
  await c.close();
}
await b.close();
