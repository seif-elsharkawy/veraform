import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  for (const id of ['valsartan-hctz', 'berberine-combo', 'atorvastatin']) {
    await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2200);
    const s = await p.evaluate(() => Array.from(document.querySelectorAll('details summary')).map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(t => /formula|comparison/i.test(t)));
    console.log(vp.width, id, JSON.stringify(s));
  }
  await c.close();
}
await b.close();
