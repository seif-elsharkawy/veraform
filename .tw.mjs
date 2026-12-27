import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  for (const id of ['berberine-500', 'metformin', 'atorvastatin', 'metronidazole-400']) {
    await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(1800);
    const r = await p.evaluate(() => {
      const name = document.querySelector('#card .mdid h2, #card h2');
      const tw = document.querySelector('.twbar');
      const hm = document.querySelector('.headmeta');
      const top = e => e ? Math.round(e.getBoundingClientRect().top + window.scrollY) : null;
      return { name: top(name), tw: top(tw), headmeta: top(hm), twTxt: tw ? tw.innerText.replace(/\s+/g, ' ').slice(0, 70) : null };
    });
    console.log(vp.width, id, JSON.stringify(r));
  }
  await c.close();
}
await b.close();
