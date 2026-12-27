import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
  const c = await b.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const p = await c.newPage();
  for (const id of ['berberine-500', 'metformin']) {
    await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(2200);
    const r = await p.evaluate(() => {
      const host = document.querySelector('#card');
      const name = document.querySelector('#card .mdid h2, #card h2');
      const nameTop = name ? Math.round(name.getBoundingClientRect().top + window.scrollY) : null;
      const kids = host ? Array.from(host.children).map(el => ({ tag: el.tagName, cls: String(el.className || '').slice(0, 22), top: Math.round(el.getBoundingClientRect().top + window.scrollY), h: Math.round(el.getBoundingClientRect().height), txt: (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 44) })) : [];
      return { nameTop, kids, twbars: document.querySelectorAll('.twbar').length };
    });
    console.log('=== ' + vp.width + ' ' + id + ' nameTop=' + r.nameTop + ' twbars=' + r.twbars);
    r.kids.forEach(k => console.log('   ' + k.tag + ' ' + k.cls.padEnd(22) + ' top=' + k.top + ' h=' + k.h + ' ' + k.txt));
  }
  await c.close();
}
await b.close();
