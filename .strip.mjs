import { chromium } from 'playwright';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await c.newPage();
for (const id of ['atorvastatin', 'metformin', 'berberine-500']) {
  await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2200);
  const r = await p.evaluate(() => {
    const s = document.getElementById('sstrip');
    return s ? Array.from(s.querySelectorAll('.sbtn')).map(x => ({ t: x.textContent.trim(), on: x.className.includes('on') })) : null;
  });
  console.log(id, JSON.stringify(r));
}
await c.close();
await b.close();
