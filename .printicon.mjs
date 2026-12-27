import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  const r = await p.evaluate(() => {
    const el = document.getElementById('mdPrint');
    if (!el) return { none: true };
    const rect = el.getBoundingClientRect();
    return {
      label: el.getAttribute('aria-label'),
      title: el.getAttribute('title'),
      text: el.textContent.trim(),
      svg: !!el.querySelector('svg'),
      box: { w: Math.round(rect.width), h: Math.round(rect.height), top: Math.round(rect.top + window.scrollY) },
      nameTop: Math.round(document.querySelector('#card .mdid h2').getBoundingClientRect().top + window.scrollY)
    };
  });
  await p.screenshot({ path: '/downloads/printicon-' + vp.width + '.png' });
  console.log(vp.width, JSON.stringify({ ...r, errs }));
  await c.close();
}
await b.close();
