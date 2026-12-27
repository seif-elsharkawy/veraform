import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  for (const id of ['atorvastatin', 'metformin', 'aescin-deas-gel']) {
    await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2300);
    const r = await p.evaluate(() => {
      const card = document.querySelector('#card .card') || document.querySelector('.card');
      const items = [];
      const walk = (el, d) => {
        Array.from(el.children).forEach(ch => {
          if (getComputedStyle(ch).display === 'none') return;
          const rect = ch.getBoundingClientRect();
          items.push({ d, tag: ch.tagName, cls: String(ch.className || '').slice(0, 24), top: Math.round(rect.top + window.scrollY), txt: (ch.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 46) });
          if (d < 1 && /^(DIV|HEADER|SECTION)$/.test(ch.tagName)) walk(ch, d + 1);
        });
      };
      if (card) walk(card, 0);
      return items.filter(x => x.d === 0 || /mdid|formctl|dose|strip|strength|sumout|headmeta|mdprint/i.test(x.cls));
    });
    console.log('=== ' + vp.width + ' ' + id + ' ===');
    r.forEach(x => console.log('  d' + x.d + ' ' + x.tag.padEnd(8) + ' ' + x.cls.padEnd(24) + ' top=' + x.top + ' ' + x.txt));
  }
  await c.close();
}
await b.close();
