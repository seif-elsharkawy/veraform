import { chromium } from 'playwright';
const b = await chromium.launch();
const out = [];
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://127.0.0.1:8857/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  const r = await p.evaluate(() => {
    const ff = document.getElementById('ffilter');
    const rows = Array.from(document.querySelectorAll('.idxrow')).length;
    const statusPills = Array.from(document.querySelectorAll('#lfilter .lf')).map(b => b.textContent.replace(/\s+/g, ' ').trim());
    const sidebarText = (document.querySelector('.paneL') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 400);
    const leftHasFormRow = /All records/.test(sidebarText);
    return { ffilter: !!ff, rows, statusPills, leftHasFormRow, sidebarText };
  });
  await p.screenshot({ path: '/downloads/nofilter-' + vp.width + '.png' });
  // search still works by API name
  await p.fill('#q', 'metfor').catch(() => {});
  await p.waitForTimeout(700);
  const afterSearch = await p.evaluate(() => Array.from(document.querySelectorAll('.idxrow')).map(e => (e.querySelector('.idxnme') || {}).textContent));
  // open a record and check the picker lists only forms with data first
  await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.click('#formCtl > summary').catch(() => {});
  await p.waitForTimeout(400);
  const picker = await p.evaluate(() => {
    const f = document.getElementById('formCtl');
    const main = Array.from(f.querySelectorAll('#formGrid .fbtn')).map(x => x.textContent.trim());
    const more = f.querySelector('.formmore');
    return { main, moreSummary: more ? more.querySelector('summary').textContent.trim() : null, count: (f.querySelector('.small') || {}).textContent };
  });
  out.push({ vp: vp.width, ...r, afterSearch, picker, errs });
  await c.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
