#!/usr/bin/env node
/* check-usp-dissolution.mjs - does every card print its dissolution criterion
 * beside the test it belongs to?
 *
 * WHAT THIS ASSERTS, per record on the built page:
 *
 *   1. a record whose entry has tests[] prints one row per test, and the Q in
 *      that row is the Q of the test named in that row - not the first Q of the
 *      entry, not a number moved up to the block header;
 *   2. a record whose entry is a profile prints the time points and no Q
 *      column, because a profile is not a Q with a hole in it;
 *   3. a record whose entry has no criterion prints the reason, with the
 *      criterion_status carried in data-uspstatus, so a deliberate absence
 *      cannot render as an empty field;
 *   5. no card prints a Q the compilation does not hold for that record.
 *
 * It reads the rendered DOM of the built page, so it fails on the page a
 * reader gets, not on the source.
 *
 * USAGE
 *   node build/check-usp-dissolution.mjs [--page URL] [--json] [--shots DIR]
 *   default page: file://<cwd>/index.html?firestore=off&debug=1
 *
 * REQUIRES playwright (the repo's own devDependency) and a chrome binary
 * (CHROME=/path/to/chrome to override /usr/bin/google-chrome). Exits non-zero on any failed assertion, and
 * also when it finds no records at all, so a silent zero cannot pass.
 */
import fs from 'fs';
import path from 'path';
let chromium;
try { ({ chromium } = await import('@playwright/test')); }
catch (e) { ({ chromium } = await import('playwright-core')); }

const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const PAGE = arg('--page', 'file://' + path.join(process.cwd(), 'index.html') + '?firestore=off&debug=1');
const JSON_OUT = args.includes('--json');
const SHOTS = arg('--shots', '');
const CHROME = process.env.CHROME || '/usr/bin/google-chrome';

const browser = await chromium.launch({ executablePath: CHROME, args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
const fails = [];
const gaps = [];
const rows = [];

await page.goto(PAGE, { waitUntil: 'load' });
await page.waitForSelector('.idxrow', { timeout: 20000 });

const ids = await page.evaluate(() => [...document.querySelectorAll('.idxrow')].map(b => b.getAttribute('data-id')).filter(Boolean));
if (!ids.length) { console.error('no records found in the list - the page did not render'); process.exit(3); }

for (const id of ids) {
  await page.evaluate((rid) => {
    const b = document.querySelector('.idxrow[data-id="' + rid + '"]');
    if (b) b.click();
  }, id);
  await page.waitForTimeout(120);

  const got = await page.evaluate((rid) => {
    const one = (window.uspEntry ? window.uspEntry({ id: rid }) : null);
    const entries = one ? [one] : [];
    const box = document.querySelector('#card .uspbox');
    const out = { entries: entries.length, box: !!box, parts: [] };
    if (!box) return out;
    out.text = box.innerText.replace(/\s+\n/g, '\n').trim();
    const tables = [...box.querySelectorAll('table.uspt')];
    out.tables = tables.map(t => ({
      head: [...t.querySelectorAll('thead th')].map(h => h.innerText.trim()),
      rows: [...t.querySelectorAll('tbody tr')].map(tr => {
        const tds = [...tr.querySelectorAll('td')];
        return {
          test: (tds[0] ? ((tds[0].querySelector('b') || tds[0]).innerText || '') : '').trim(),
          q: tds.length ? tds[tds.length - 1].innerText.trim() : ''
        };
      })
    }));
    out.states = [...box.querySelectorAll('.uspstate')].map(s => ({ status: s.getAttribute('data-uspstatus'), text: s.innerText.trim() }));
    out.monographs = [...box.querySelectorAll('.uspmon')].map(m => m.innerText.trim());
    return out;
  }, id);

  if (!got.entries) { continue; }               // no entry speaks for this record: nothing to assert
  if (!got.box) {
    /* A card with no summary cell renders no dissolution block at all. That is
       a card-layout gap, not a data one, so it is reported separately - and it
       only escapes being a failure when the entry carries no Q, because a Q
       that never reaches the card is a promise the data makes and the page
       breaks. */
    const st = await page.evaluate((rid) => { const e = window.uspEntry({ id: rid }); return e ? [e.criterion_status || 'q_from_monograph'] : []; }, id);
    if (st.every(x => x !== 'q_from_monograph')) gaps.push({ id, why: 'card renders no summary cell, so no dissolution block: ' + st.join(',') });
    else fails.push({ id, why: 'entry carries a Q but the card prints no dissolution block' });
    continue;
  }

  // expectations straight from the data the page itself is holding
  const want = await page.evaluate((rid) => {
    const one = window.uspEntry({ id: rid });
    const es = one ? [one] : [];
    return es.map(e => ({
      key: e.__key, exact: e.__exact, pending: !!e.__pending, form: e.dosage_form || null,
      status: e.criterion_status || 'q_from_monograph',
      display: e.display_line || null,
      tests: (e.tests || []).map(t => ({ test: t.test || '', q: window.uspQ(t.q_percent) })),
      profile: (e.profile || []).map(p => p.test || '')
    }));
  }, id);

  const withQ = want.filter(w => w.tests.length);
  const profiles = want.filter(w => !w.tests.length && w.profile.length);
  const absents = want.filter(w => !w.tests.length && !w.profile.length);

  // 1 + 4: one row per test, Q inside its own row
  let ti = 0;
  for (const w of withQ) {
    const t = got.tables[ti++];
    if (!t) { fails.push({ id, why: 'no test table for entry ' + w.key }); continue; }
    if (t.rows.length !== w.tests.length) fails.push({ id, why: `entry ${w.key}: ${t.rows.length} rows for ${w.tests.length} tests` });
    for (const wt of w.tests) {
      const row = t.rows.find(r => r.test === wt.test);
      if (!row) { fails.push({ id, why: `entry ${w.key}: no row named "${wt.test}"` }); continue; }
      if (row.q !== wt.q) fails.push({ id, why: `entry ${w.key}: test "${wt.test}" prints Q "${row.q}", data holds "${wt.q}"` });
    }
  }
  // 2: profile prints time points, not a Q column
  for (const w of profiles) {
    const t = got.tables[ti++];
    if (!t) { fails.push({ id, why: 'profile entry printed no table' }); continue; }
    if (!t.head.some(h => /limit/i.test(h))) fails.push({ id, why: `profile ${w.key}: no Limit column` });
    if (t.head.some(h => /^Q$/i.test(h))) fails.push({ id, why: `profile ${w.key}: prints a Q column` });
  }
  // 3: an absence prints its reason
  for (const w of absents) {
    const s = got.states.find(x => x.status === w.status);
    if (!s) { fails.push({ id, why: `status ${w.status} printed no reason line` }); continue; }
    if (!s.text) fails.push({ id, why: `status ${w.status} printed an empty reason line` });
    if (w.display && s.text !== w.display) fails.push({ id, why: `reason text differs: page "${s.text}" vs data "${w.display}"` });
  }
  if (absents.length && got.tables.length > ti) fails.push({ id, why: 'an entry with no criterion printed a test table' });

  rows.push({ id, entries: want.length, tests: withQ.reduce((n, w) => n + w.tests.length, 0), profiles: profiles.length, absent: absents.map(a => a.status) });

  if (SHOTS && id === arg('--shot-id', 'metformin')) {
    fs.mkdirSync(SHOTS, { recursive: true });
    const el = await page.$('#card .uspbox');
    if (el) await el.screenshot({ path: path.join(SHOTS, id + '-usp.png') });
    await page.screenshot({ path: path.join(SHOTS, id + '-card.png'), fullPage: false });
  }
}

await browser.close();

if (JSON_OUT) {
  console.log(JSON.stringify({ page: PAGE, records: ids.length, checked: rows.length, gaps, fails }, null, 1));
} else {
  console.log(`${ids.length} records on the page, ${rows.length} with a dissolution entry`);
  rows.forEach(r => console.log(`  ${r.id}: ${r.tests} test(s)${r.profiles ? ', profile' : ''}${r.absent.length ? ', no criterion (' + r.absent.join(',') + ')' : ''}`));
  if (gaps.length) {
    console.log(`\nGAPS ${gaps.length} (no Q claimed, so not a failure)`);
    gaps.forEach(g => console.log(`  ${g.id}: ${g.why}`));
  }
  if (fails.length) {
    console.log(`\nFAIL ${fails.length}`);
    fails.forEach(f => console.log(`  ${f.id}: ${f.why}`));
  } else {
    console.log('\nPASS: every Q sits in the row of the test it belongs to, every profile prints its time points, and every absence prints its reason');
  }
}
process.exit(fails.length ? 1 : 0);
