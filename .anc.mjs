import { chromium } from 'playwright';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await c.newPage();
await p.goto('http://127.0.0.1:8857/index.html#api=berberine-500', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(2400);
const res = await p.evaluate(() => {
  const box = Array.from(document.querySelectorAll('.rbsec')).find(e => /Checked elsewhere/.test(e.textContent));
  if (!box) return { none: true };
  const chain = [];
  let el = box;
  while (el && el !== document.body) {
    const cs = getComputedStyle(el);
    chain.push({ tag: el.tagName, cls: String(el.className || '').slice(0, 40), id: el.id, disp: cs.display, h: Math.round(el.getBoundingClientRect().height) });
    el = el.parentElement;
  }
  const det = box.closest('details');
  return { chain, inDetails: det ? { open: det.open, summary: (det.querySelector('summary') || {}).textContent } : null, refwrap: !!box.closest('.refwrap') };
});
console.log(JSON.stringify(res, null, 1));
await c.close(); await b.close();
