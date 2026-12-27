import { chromium } from 'playwright';
import fs from 'fs';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await c.newPage();
await p.goto('http://127.0.0.1:8857/index.html', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(2600);
const rows = await p.evaluate(() => Array.from(document.querySelectorAll('.idxrow')).map(e => ({
  id: e.getAttribute('data-id'),
  name: (e.querySelector('.idxnme') || {}).textContent,
  str: (e.querySelector('.idxstr') || {}).textContent
})));
fs.writeFileSync('/tmp/rows.json', JSON.stringify(rows, null, 1));
console.log('rows', rows.length);
await c.close(); await b.close();
