import { chromium } from 'playwright';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await c.newPage();
await p.goto('http://127.0.0.1:8857/index.html', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(2000);
await p.locator('button.idxrow[data-id="paracetamol"]').click();
await p.waitForTimeout(2500);
const r = await p.evaluate(() => ({
  panels: Array.from(document.querySelectorAll('.mdpanel')).map(e => ({ tab: e.getAttribute('data-tab'), tables: e.querySelectorAll('table.mbt').length })),
  anyMbt: document.querySelectorAll('table.mbt').length,
  csects: Array.from(document.querySelectorAll('.mdpanel[data-tab="Composition"] .csect')).map(d => ({ name: d.getAttribute('data-csect'), open: d.open, h: Math.round(d.getBoundingClientRect().height) }))
}));
console.log(JSON.stringify(r, null, 1));
await c.close(); await b.close();
