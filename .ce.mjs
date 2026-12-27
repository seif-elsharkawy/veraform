import { chromium } from 'playwright';
const NEEDLES = ['Checked elsewhere','Orange Book zero rows','emc search','MHRA THR list','EMA centrally authorised','human pharmaceutical register'];
const b = await chromium.launch();
const out = [];
for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  for (const id of ['berberine-500', 'berberine-300']) {
    await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2400);
    const res = await p.evaluate((needles) => {
      const txt = document.body.innerText;
      const box = document.querySelector('.ceblock');
      const det = box ? box.closest('details') : null;
      const r = box ? box.getBoundingClientRect() : null;
      return {
        found: needles.map(n => ({ n, hit: txt.includes(n) })),
        sectionOpen: det ? det.open : null,
        topPx: r ? Math.round(r.top + window.scrollY) : null,
        inInnerText: !!box && txt.includes('Checked elsewhere'),
        rows: box ? Array.from(box.querySelectorAll('.rbrow')).map(x => x.textContent.replace(/\s+/g,' ').trim().slice(0,60)) : []
      };
    }, NEEDLES);
    const shot = `/downloads/ce-${id}-${vp.width}.png`;
    await p.evaluate(() => { const el = document.querySelector('.ceblock'); if (el) el.scrollIntoView({ block: 'center' }); });
    await p.waitForTimeout(300);
    await p.screenshot({ path: shot });
    out.push({ width: vp.width, id, ...res, errors: errs, shot });
  }
  await c.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
