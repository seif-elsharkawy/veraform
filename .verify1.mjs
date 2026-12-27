import { chromium } from 'playwright';
const b = await chromium.launch();
const out = [];
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const order = [];
  for (const id of ['metformin', 'atorvastatin', 'paracetamol']) {
    await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2400);
    const r = await p.evaluate(() => {
      const t = e => (e ? Math.round(e.getBoundingClientRect().top + window.scrollY) : null);
      const name = document.querySelector('#card .mdid h2');
      const band = document.querySelector('.ctlband');
      const sum = document.querySelector('.sumout');
      const above = [];
      if (name) {
        const nt = t(name);
        document.querySelectorAll('#card button, #card details, #card .sstrip, #card .twbar, #controls > *').forEach(el => {
          const et = t(el);
          if (et !== null && et < nt && el.getBoundingClientRect().height > 0 && !el.contains(name)) {
            above.push({ cls: String(el.className || el.tagName).slice(0, 16), top: et });
          }
        });
      }
      return { name: t(name), band: t(band), sum: t(sum), above, bandKids: band ? band.children.length : 0 };
    });
    order.push({ id, ...r });
  }
  // two-fill refusal case, at this width
  await p.goto('http://127.0.0.1:8857/index.html#api=paracetamol', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.click('#twToggle');
  await p.waitForTimeout(400);
  await p.fill('#dose', '800');
  await p.waitForTimeout(900);
  const refused = await p.evaluate(() => ({
    refusal: !!document.querySelector('.nodata, .refusal, [data-refusal]'),
    tables: document.querySelectorAll('table.mbt').length,
    doseHere: !!document.querySelector('#dose')
  }));
  await p.fill('#dose', '500');
  await p.waitForTimeout(1200);
  const back = await p.evaluate(() => ({
    tables: document.querySelectorAll('table.mbt').length,
    rows: (document.querySelector('table.mbt') || { querySelectorAll: () => [] }).querySelectorAll('tr').length
  }));
  await p.screenshot({ path: '/downloads/namefirst2-' + vp.width + '.png' });
  out.push({ vp: vp.width, order, refused, back, errs });
  await c.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
