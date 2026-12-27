import { chromium } from 'playwright';
const b = await chromium.launch();
const out = [];
for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  for (const id of ['metformin', 'atorvastatin', 'berberine-500']) {
    await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2600);
    const r = await p.evaluate(() => {
      const t = e => (e ? Math.round(e.getBoundingClientRect().top + window.scrollY) : null);
      const name = document.querySelector('#card .mdid h2');
      const band = document.querySelector('.ctlband');
      const sum = document.querySelector('.sumout');
      const above = [];
      if (name) {
        const nt = t(name);
        document.querySelectorAll('#card button, #card details, #card .sstrip, #card .twbar, #controls *').forEach(el => {
          const et = t(el);
          if (et !== null && et < nt && el.getBoundingClientRect().height > 0 && !el.contains(name)) {
            above.push({ cls: String(el.className || el.tagName).slice(0, 18), top: et });
          }
        });
      }
      return { name: t(name), band: t(band), sum: t(sum), above: above.slice(0, 4), bandKids: band ? band.children.length : 0 };
    });
    out.push({ vp: vp.width, id, ...r, errs });
  }
  await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  const before = await p.evaluate(() => !!document.querySelector('#dose'));
  await p.click('#twToggle').catch(() => {});
  await p.waitForTimeout(700);
  const after = await p.evaluate(() => {
    const d = document.querySelector('#dose');
    const band = document.querySelector('.ctlband');
    const name = document.querySelector('#card .mdid h2');
    return {
      dose: !!d,
      doseInBand: !!(d && band && band.contains(d)),
      doseBelowName: !!(d && name && d.getBoundingClientRect().top >= name.getBoundingClientRect().top),
      label: d ? d.closest('.ctl').innerText.replace(/\s+/g, ' ').slice(0, 40) : null
    };
  });
  await p.screenshot({ path: '/downloads/namefirst-' + vp.width + '.png' });
  await p.click('#formCtl > summary').catch(() => {});
  await p.waitForTimeout(500);
  const pick = await p.evaluate(() => {
    const f = document.getElementById('formCtl');
    return { open: !!f && f.open, rows: f ? f.querySelectorAll('button,.fbtn').length : 0 };
  });
  out.push({ vp: vp.width, interactions: { doseBefore: before, ...after, picker: pick } });
  await c.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
