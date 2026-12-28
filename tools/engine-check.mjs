// Can the page print this record?
//
//   node tools/engine-check.mjs /tmp/record.json
//   node tools/engine-check.mjs --fixtures build/engine-check.fixtures.json
//
// Exits 0 when the page's own engine produces at least one row for the record at
// its own dose, and 1 with the engine's own words when it does not. A record the
// page cannot print is a record that shows the reader nothing, which is worse
// than a refusal: the draft stays a draft and says why.
//
// It runs the page's code, not a copy of it. build/engine.js is loaded as it is,
// and build/studio.js is loaded inside a small DOM stub so the one function that
// turns a record into engine input - engTabletInput - is the page's own. If
// either cannot be loaded, this exits 1: a check that cannot run must not pass.
//
// The fixtures are the contract between this check and the page: each holds a
// record and what the page must do with it. They are records, not drafts, so
// they exercise the same path a promoted record takes.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const build = join(here, '..', 'build');

function stubEl() {
  return { style: {}, classList: { add() {}, remove() {}, toggle() {} },
    addEventListener() {}, appendChild() {}, querySelector() { return null; },
    querySelectorAll() { return []; }, setAttribute() {}, getAttribute() { return null; },
    insertBefore() {}, removeChild() {}, focus() {}, click() {} };
}
const doc = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
  addEventListener() {}, createElement: () => stubEl(), body: stubEl(), head: stubEl(),
  documentElement: stubEl(), readyState: 'complete' };
const win = { addEventListener() {}, location: { search: '', hash: '' },
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  localStorage: { getItem: () => null, setItem() {} }, document: doc };

let ENG = null;
try {
  const mod = { exports: {} };
  new Function('module', 'exports', readFileSync(join(build, 'engine.js'), 'utf8'))(mod, mod.exports);
  ENG = mod.exports;
} catch (e) {
  console.error('the page engine could not be loaded (' + e.message + '), so nothing shows this record prints');
  process.exit(1);
}

let page = null;
try {
  page = new Function('window', 'document', 'localStorage', 'navigator', 'location',
    readFileSync(join(build, 'studio.js'), 'utf8') + '\nreturn { engTabletInput: engTabletInput };')(
    win, doc, win.localStorage, {}, win.location);
} catch (e) {
  console.error('the page code that turns a record into engine input could not be loaded (' + e.message + '), so nothing shows this record prints');
  process.exit(1);
}

function verdict(record) {
  const dose = record.refDose;
  let res = null;
  try {
    res = ENG.tablet(page.engTabletInput(record, dose, [], {}));
  } catch (e) {
    return { prints: false, lines: ['the engine threw on this record: ' + e.message] };
  }
  const rows = (res && res.rows) || [];
  const errors = (res && res.errors) || [];
  if (!rows.length) {
    const lines = ['NO ROWS: the page prints nothing for this record at ' + dose + ' mg.'];
    for (const e of errors) {
      lines.push('  ' + (e.code ? e.code + ': ' : '') + (e.title || '') + (e.detail ? ' - ' + e.detail : ''));
    }
    if (!errors.length) lines.push('  the engine returned no rows and no error to explain it');
    return { prints: false, lines: lines };
  }
  const mg = rows.reduce((n, r) => n + (Number(r.mg) || Number(r[3]) || 0), 0);
  return { prints: true,
    lines: ['PRINTS: ' + rows.length + ' row(s) at ' + dose + ' mg'
      + (mg ? (', ' + Math.round(mg * 100) / 100 + ' mg in the rows') : '')] };
}

const args = process.argv.slice(2);

if (args[0] === '--fixtures') {
  const file = args[1];
  if (!file) {
    console.error('usage: engine-check.mjs --fixtures <fixtures.json>');
    process.exit(2);
  }
  const cases = JSON.parse(readFileSync(file, 'utf8'));
  let bad = 0;
  for (const c of cases) {
    const v = verdict(c.record);
    const want = !!(c.expect && c.expect.prints);
    const ok = v.prints === want;
    if (!ok) bad++;
    console.log((ok ? 'ok   ' : 'FAIL ') + c.name + ' - expected '
      + (want ? 'the page to print it' : 'a refusal') + ', got ' + v.lines[0]);
    if (!ok) for (const l of v.lines) console.log('       ' + l);
  }
  console.log('\n' + cases.length + ' case(s): ' + (cases.length - bad) + ' ok, ' + bad + ' failed');
  process.exit(bad ? 1 : 0);
}

const path = args[0];
if (!path) {
  console.error('usage: engine-check.mjs <record.json> | --fixtures <fixtures.json>');
  process.exit(2);
}
const v = verdict(JSON.parse(readFileSync(path, 'utf8')));
for (const l of v.lines) console.log(l);
process.exit(v.prints ? 0 : 1);
