import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  await p.screenshot({ path: '/downloads/namefirst-closed-' + vp.width + '.png' });
  await p.goto('http://127.0.0.1:8857/index.html#api=atorvastatin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.screenshot({ path: '/downloads/namefirst-sib-' + vp.width + '.png' });
  await c.close();
}
await b.close();
console.log('captured');
