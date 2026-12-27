import { chromium } from 'playwright';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await c.newPage();
const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 300)));
await p.goto('http://127.0.0.1:8857/index.html#api=paracetamol', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(3000);
const r = await p.evaluate(() => ({
  tables: document.querySelectorAll('table.mbt').length,
  ce: document.querySelectorAll('.ceblock').length,
  bodyLen: document.body.innerText.length
}));
console.log(JSON.stringify({ r, errs }, null, 1));
await c.close(); await b.close();
