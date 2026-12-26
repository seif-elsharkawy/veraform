// Measure the reference-product conflict blocks on the built page.
// Usage: node build/measure-conflicts.mjs [--out /tmp/conflicts.json] [--shots /tmp/shots] [--ids a,b,c]
import { chromium } from 'playwright';
import http from 'http';
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const args = process.argv.slice(2);
function arg(name, def) { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; }
const OUT = arg('--out', '/tmp/conflicts.json');
const SHOTS = arg('--shots', '');
const ONLY = arg('--ids', '');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0].split('#')[0]));
  if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end('no'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
const PORT = Number(arg('--port', '0'));
await new Promise(r => server.listen(PORT, '127.0.0.1', r));
const port = server.address().port;

const ids = JSON.parse(fs.readFileSync('build/formulas-snapshot.json', 'utf8')).map(r => r.id);
const wanted = ONLY ? ONLY.split(',') : ids;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await ctx.newPage();
const results = [];

for (const id of wanted) {
  const url = `http://127.0.0.1:${port}/index.html#api=${encodeURIComponent(id)}&open=1`;
  await page.goto(url, { waitUntil: 'load' });
  try {
    await page.waitForSelector('#card .card', { timeout: 8000 });
  } catch (e) {
    results.push({ id, url, card: false });
    continue;
  }
  // open everything a reader can open: every tab, every details, every row
  await page.evaluate(() => {
    document.querySelectorAll('[data-tab]').forEach(b => { try { b.click(); } catch (e) {} });
    document.querySelectorAll('details').forEach(d => { d.open = true; });
    document.querySelectorAll('#card table.mbt tbody tr.main').forEach(tr => { try { tr.click(); } catch (e) {} });
    document.querySelectorAll('#card .rbopen').forEach(b => { try { b.click(); } catch (e) {} });
  });
  await page.waitForTimeout(150);
  const m = await page.evaluate(() => {
    const card = document.querySelector('#card .card');
    const rb = card && card.querySelector('.refblock');
    const conf = card ? card.querySelectorAll('[data-cstate]') : [];
    const blocks = Array.from(conf).map(el => ({
      state: el.getAttribute('data-cstate'),
      head: (el.querySelector('.rbk2') || {}).textContent || '',
      items: Array.from(el.querySelectorAll('li')).map(li => li.textContent.trim())
    }));
    // where is the conflict block inside the card: tab panel and nesting
    let where = null;
    if (conf.length) {
      const panel = conf[0].closest('.mdpanel');
      where = { panel: panel ? panel.getAttribute('data-tab') : null,
                inDetails: !!conf[0].closest('details'),
                detailsOpen: conf[0].closest('details') ? conf[0].closest('details').open : null };
    }
    const rbText = rb ? rb.textContent.replace(/\s+/g, ' ').trim() : null;
    return { card: !!card, ref: rb ? rb.getAttribute('data-ref') : null, blocks, where, rbText };
  });
  const row = { id, url, ...m };
  results.push(row);
  if (SHOTS && m.card) {
    fs.mkdirSync(SHOTS, { recursive: true });
    // leave the Composition panel in front, the panel the reference block lives in
    await page.evaluate(() => {
      const t = Array.from(document.querySelectorAll('[data-tab]')).find(b => /composition/i.test(b.textContent || ''));
      if (t) t.click();
    });
    await page.waitForTimeout(150);
    const cf = await page.$('#card .rbconf');
    if (cf) {
      await cf.scrollIntoViewIfNeeded().catch(() => {});
      await cf.screenshot({ path: path.join(SHOTS, `${id}-conflict.png`) }).catch(() => {});
    }
    const rb = await page.$('#card .refblock');
    if (rb) {
      await rb.scrollIntoViewIfNeeded().catch(() => {});
      await rb.screenshot({ path: path.join(SHOTS, `${id}-ref.png`) }).catch(() => {});
    }
    await page.screenshot({ path: path.join(SHOTS, `${id}-full.png`), fullPage: false }).catch(() => {});
  }
}

await browser.close();
server.close();
fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
const withRef = results.filter(r => r.ref);
const withBlock = results.filter(r => r.blocks && r.blocks.length);
console.log(`records ${results.length}; card rendered ${results.filter(r => r.card).length}; refblock ${withRef.length}; conflict block rendered ${withBlock.length}`);
const missing = results.filter(r => r.blocks && r.blocks.length === 0);
console.log('no conflict block on card:');
for (const r of missing) console.log(' ', r.id, 'ref=' + r.ref);
