import { chromium } from 'playwright';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const p = await c.newPage();
await p.goto('http://127.0.0.1:8857/index.html#api=metformin', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(2400);
const r = await p.evaluate(() => {
  const el = document.getElementById('mdPrint');
  const par = el.parentElement;
  const cs = getComputedStyle(el), ps = getComputedStyle(par);
  return {
    parent: { tag: par.tagName, cls: String(par.className), display: ps.display, flexWrap: ps.flexWrap, width: Math.round(par.getBoundingClientRect().width) },
    btn: { marginLeft: cs.marginLeft, alignSelf: cs.alignSelf, display: cs.display, width: Math.round(el.getBoundingClientRect().width), left: Math.round(el.getBoundingClientRect().left) },
    siblings: Array.from(par.children).map(x => ({ tag: x.tagName, cls: String(x.className).slice(0, 18), w: Math.round(x.getBoundingClientRect().width) }))
  };
});
console.log(JSON.stringify(r, null, 1));
await c.close(); await b.close();
