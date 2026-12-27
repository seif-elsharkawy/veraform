import { chromium } from 'playwright';
import fs from 'fs';
const ids = fs.readFileSync('/tmp/ids.txt', 'utf8').trim().split(',');
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const p = await c.newPage();
const bad = [];
for (const id of ids) {
  await p.goto('http://127.0.0.1:8857/index.html#api=' + id, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(900);
  const r = await p.evaluate(() => {
    const name = document.querySelector('#card .mdid h2, #card h2');
    const nameTop = name ? Math.round(name.getBoundingClientRect().top + window.scrollY) : null;
    const before = [];
    const card = document.querySelector('#card .card');
    if (card && name) {
      Array.from(card.querySelectorAll('button, details, .sumout, .headmeta, .twbar')).forEach(el => {
        const t = Math.round(el.getBoundingClientRect().top + window.scrollY);
        if (t < nameTop && el.getBoundingClientRect().height > 0) before.push({ cls: String(el.className || el.tagName).slice(0, 20), top: t, txt: (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 40) });
      });
    }
    return { nameTop, before };
  });
  if (r.before.length) bad.push({ id, ...r });
}
console.log(JSON.stringify({ checked: ids.length, recordsWithControlsAboveName: bad.length, sample: bad.slice(0, 4) }, null, 1));
await c.close(); await b.close();
