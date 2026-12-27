import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  await p.goto('http://127.0.0.1:8857/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  await p.screenshot({ path: '/downloads/formfacet-gone-' + vp.width + '.png' });
  await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.click('#formCtl > summary').catch(() => {});
  await p.waitForTimeout(500);
  await p.screenshot({ path: '/downloads/formpicker-' + vp.width + '.png' });
  const txt = await p.evaluate(() => {
    const f = document.getElementById('formCtl');
    return { count: (f.querySelector('.small') || {}).textContent, more: (f.querySelector('.formmore summary') || {}).textContent, main: Array.from(f.querySelectorAll('#formGrid .fbtn')).map(x => x.textContent.trim()) };
  });
  console.log(vp.width, JSON.stringify(txt));
  await c.close();
}
await b.close();
