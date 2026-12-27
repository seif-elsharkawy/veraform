import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  await p.goto('http://127.0.0.1:8857/index.html#api=berberine-500', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2600);
  const r = await p.evaluate(() => {
    const card = document.querySelector('#card .card') || document.querySelector('.card');
    const out = [];
    const walk = (el, depth) => {
      if (depth > 3) return;
      Array.from(el.children).forEach(ch => {
        const cs = getComputedStyle(ch);
        if (cs.display === 'none') return;
        const rect = ch.getBoundingClientRect();
        const txt = (ch.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60);
        out.push({ d: depth, tag: ch.tagName, cls: String(ch.className || '').slice(0, 28), id: ch.id, top: Math.round(rect.top + window.scrollY), h: Math.round(rect.height), txt });
        if (/^(DIV|SECTION|HEADER|DETAILS)$/.test(ch.tagName) && depth < 2) walk(ch, depth + 1);
      });
    };
    if (card) walk(card, 0);
    return { scroll: window.scrollY, items: out.slice(0, 40) };
  });
  console.log('=== ' + vp.width + ' ===');
  console.log(JSON.stringify(r.items, null, 0).replace(/},/g, '},\n'));
  await p.screenshot({ path: `/downloads/face-${vp.width}.png` });
  await c.close();
}
await b.close();
