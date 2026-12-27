import { chromium } from 'playwright';
const b = await chromium.launch();
const out = [];
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  // the reported case: a form the record does not have, carried in the link
  await p.goto('http://127.0.0.1:8857/index.html#api=berberine-300&form=tablet_er', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  const r = await p.evaluate(() => ({
    picker: (document.querySelector('#formCtl summary b') || {}).textContent,
    refusal: /No data yet for/.test(document.body.innerText),
    table: document.querySelectorAll('table.mbt').length
  }));
  // deliberate pick of a form the record lacks still refuses
  await p.goto('http://127.0.0.1:8857/index.html#api=berberine-300', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.click('#formCtl > summary').catch(() => {});
  await p.waitForTimeout(400);
  await p.click('.formmore summary').catch(() => {});
  await p.waitForTimeout(300);
  const offBtn = await p.$('#formCtl .formmore .fbtn.off');
  let deliberate = null;
  if (offBtn) {
    await offBtn.click();
    await p.waitForTimeout(1200);
    deliberate = await p.evaluate(() => ({
      picker: (document.querySelector('#formCtl summary b') || {}).textContent,
      refusal: /No data yet for/.test(document.body.innerText)
    }));
  }
  out.push({ vp: vp.width, linkCase: r, deliberatePick: deliberate, errs });
  await c.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
