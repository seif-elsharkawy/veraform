#!/usr/bin/env node
/* measure-bands.mjs - the rule-5 band-claim count, runnable by anyone.
 *
 * UNIT, written down so a number cannot drift from its meaning:
 *   band claim = one rendered band chip that carries at least one reference
 *                number AND whose band attribute contains a numeric range
 *                (lo-hi). The attribute is the chip's own band when it prints
 *                one (data-altrange) and the row's source sentence when it does
 *                not (data-rangesrc), so a chip whose attribute is a sentence
 *                counts on the first range found in that sentence. A chip with
 *                no number is not a claim: there is no citation to test.
 *   carried    = at least one of the numbers on that chip points at an entry
 *                whose text states that band as a range (both endpoints, not
 *                just the digits).
 *   failing    = no number on that chip points at such an entry. Reported as
 *                merged (the chip carries two or more numbers) or single.
 *
 * HARNESS: opens the page, clicks every record in the list, opens every
 * <details> and every row detail (tr.det, which is display:none until the row's
 * expander is used), then reads the DOM. It reads the DOM, not the visible
 * paint: a chip inside a collapsed detail row is counted here and is invisible
 * on the plain card.
 *
 * USAGE
 *   node measure-bands.mjs [--page URL] [--json]
 *   default page: file://<cwd>/index.html?firestore=off&debug=1
 *
 * REQUIRES playwright with a chrome binary. Exits non-zero if the page renders
 * no record list, so a silent zero cannot be mistaken for a clean pass.
 */
import { chromium } from 'playwright';
import path from 'path';

const args = process.argv.slice(2);
const argOf = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const pageUrl = argOf('--page', 'file://' + path.resolve('index.html') + '?firestore=off&debug=1');
const asJson = args.includes('--json');
const chrome = process.env.CHROME_PATH || '/usr/bin/google-chrome';

function bandOf(s) {
  /* a page range is not a band: "pp.323-324" and "(pp.1-28)" are locators. A
     range whose two ends are both 3+ digits and sit right after p./pp. is a
     locator, not a concentration. */
  const t = String(s || '');
  const re = /(\d+(?:\.\d+)?)\s*[-\u2013]\s*(\d+(?:\.\d+)?)/g;
  let m;
  while ((m = re.exec(t))) {
    const before = t.slice(Math.max(0, m.index - 6), m.index);
    if (/p\.?\s*$/i.test(before)) continue;
    const a = parseFloat(m[1]), b = parseFloat(m[2]);
    if (!isFinite(a) || !isFinite(b) || b < a) continue;
    return [m[1], m[2]];
  }
  return null;
}
function entryStates(entry, a, b) {
  /* compare numbers, not spelling: a band of 1-5 and an entry that states
     "1.0-5.0%" are the same band, and a string test calls that a failure. */
  const want = [parseFloat(a), parseFloat(b)];
  const re = /(\d+(?:\.\d+)?)\s*[-\u2013]\s*(\d+(?:\.\d+)?)/g;
  let m;
  while ((m = re.exec(String(entry || '')))) {
    const x = parseFloat(m[1]), y = parseFloat(m[2]);
    if (Math.abs(x - want[0]) < 1e-9 && Math.abs(y - want[1]) < 1e-9) return true;
  }
  return false;
}

const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
await page.goto(pageUrl, { waitUntil: 'load' });
await page.waitForTimeout(1500);

const ids = await page.evaluate(() => [...document.querySelectorAll('[data-id]')].map(e => e.getAttribute('data-id')));
if (!ids.length) {
  console.error('no record list on ' + pageUrl + ' - nothing measured, not a clean pass');
  await browser.close();
  process.exit(2);
}

const perCard = [];
for (const id of ids) {
  await page.evaluate(id => { const el = document.querySelector('[data-id="' + id + '"]'); if (el) el.click(); }, id);
  await page.waitForTimeout(550);
  const rec = await page.evaluate(() => {
    const card = document.getElementById('card');
    card.querySelectorAll('details').forEach(d => { d.open = true; });
    card.querySelectorAll('tr.det').forEach(tr => { tr.style.display = 'table-row'; });
    const refs = [...card.querySelectorAll('ol.reflist > li')].map((li, i) => ({ n: i + 1, text: li.innerText.trim() }));
    const rows = []; let cur = null;
    card.querySelectorAll('table.mbt tbody tr').forEach(tr => {
      const nm = tr.querySelector('td.nm');
      if (nm) { cur = { name: nm.innerText.replace(/\s+/g, ' ').slice(0, 70), chips: [] }; rows.push(cur); return; }
      const chips = [...tr.querySelectorAll('[data-rangesrc],[data-altrange]')];
      if (!chips.length) return;
      if (!cur) { cur = { name: '(before any row)', chips: [] }; rows.push(cur); }
      for (const el of chips) {
        cur.chips.push({
          type: el.hasAttribute('data-altrange') ? 'alt' : 'primary',
          band: el.getAttribute('data-altrange') || el.getAttribute('data-rangesrc') || '',
          text: el.innerText.replace(/\s+/g, ' ').slice(0, 200),
          refs: [...el.querySelectorAll('sup.rn')].map(s => s.getAttribute('data-ref'))
        });
      }
    });
    return { refs, rows };
  });
  perCard.push({ id, ...rec });
}
await browser.close();

let claims = 0, carried = 0, merged = 0, single = 0;
const failingCards = new Set();
const failures = [];
for (const card of perCard) {
  const refs = new Map(card.refs.map(r => [String(r.n), r.text]));
  for (const row of card.rows) {
    for (const ch of row.chips) {
      if (!ch.refs.length) continue;
      const band = bandOf(ch.band);
      if (!band) continue;                       // a chip with no numeric band is not a band claim
      claims++;
      const ents = ch.refs.map(n => refs.get(String(n)) || '');
      if (ents.some(e => entryStates(e, band[0], band[1]))) { carried++; continue; }
      failingCards.add(card.id);
      if (ch.refs.length > 1) merged++; else single++;
      failures.push({ card: card.id, row: row.name, band: band.join('-'), refs: ch.refs, cited: ents.map(e => e.slice(0, 110)) });
    }
  }
}

const out = {
  unit: 'band claim = a rendered chip that carries at least one reference number and whose band attribute contains a numeric range (lo-hi); the attribute is the chip\'s own band when it prints one, otherwise the row\'s source sentence, and a sentence counts on the first range in it',
  page: pageUrl,
  cards: perCard.length,
  claims, carried, failing: merged + single,
  cards_failing: failingCards.size,
  merged, single,
  failures
};
if (asJson) console.log(JSON.stringify(out, null, 1));
else {
  console.log('page          ' + pageUrl);
  console.log('unit          ' + out.unit);
  console.log('cards         ' + out.cards);
  console.log('band claims   ' + claims);
  console.log('carried       ' + carried);
  console.log('failing       ' + (merged + single) + '  (merged ' + merged + ', single ' + single + ')');
  console.log('cards failing ' + failingCards.size);
  for (const f of failures) console.log('  ' + f.card.padEnd(22) + ' ' + f.row.padEnd(28) + ' ' + f.band.padEnd(8) + ' [' + f.refs.join('][') + '] ' + (f.cited[0] || '').slice(0, 80));
}
process.exit(0);
