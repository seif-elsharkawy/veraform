import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 1440, height: 900 }, { width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  const r = await p.evaluate(() => {
    const el = document.getElementById('mdPrint');
    const rect = el.getBoundingClientRect();
    const head = document.querySelector('.rhead').getBoundingClientRect();
    const card = document.querySelector('#card .card').getBoundingClientRect();
    return {
      btn: { left: Math.round(rect.left), right: Math.round(rect.right), top: Math.round(rect.top), w: Math.round(rect.width) },
      headRight: Math.round(head.right), cardWidth: Math.round(card.width), win: window.innerWidth
    };
  });
  await p.screenshot({ path: '/downloads/print-' + vp.width + '.png' });
  console.log(vp.width, JSON.stringify(r));
  await c.close();
}
await b.close();
