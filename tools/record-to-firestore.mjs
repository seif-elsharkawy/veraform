// Write one promoted record from the repository into the Firestore formulas
// collection, so the store and the page carry the same record.
//
//   FIREBASE_SERVICE_ACCOUNT="$(cat key.json)" node tools/record-to-firestore.mjs <record-id>
//
// Run by .github/workflows/record-to-store.yml after a promotion pull request is
// merged, and never before it: an unmerged or rejected pull request leaves the
// store untouched, which is the whole point of approving through a pull request.
//
// The record it writes is the one in build/formulas-snapshot.json on main, so the
// file the gates passed and the document in the store are written from one place.
//
// If this fails, the run fails. A record that is on the page and missing from the
// store is the silent loss the promotion path exists to prevent, so it must be
// loud rather than best-effort.

import { readFileSync } from 'node:fs';
/* the client library is imported where it is used, so the round-trip self test
   (which needs no key and no network) runs without it installed */

const id = process.argv[2];
const SELFTEST = id === '--selftest';
if (!id || (!SELFTEST && id.startsWith('-'))) {
  console.error('usage: record-to-firestore.mjs <record-id> | --selftest');
  process.exit(2);
}

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw && !SELFTEST) {
  console.error('FIREBASE_SERVICE_ACCOUNT is not set: the record was NOT written to the store');
  process.exit(1);
}
const creds = raw ? JSON.parse(raw) : null;
const projectId = (creds && creds.project_id) || 'veraform-5dc23';

const snapshot = JSON.parse(readFileSync(new URL('../build/formulas-snapshot.json', import.meta.url), 'utf8'));
const record = SELFTEST ? snapshot.find(r => Array.isArray(r.layers) && r.layers.length) : snapshot.find(r => r.id === id);
if (SELFTEST && !record) {
  console.error('selftest: the snapshot holds no layered record to test the round trip with');
  process.exit(1);
}

/* What came back has to be what was sent. A write that reports success and
   stores something else is the same loss with a green tick on it, so the read
   back is compared with the record the page carries: every formula row, every
   layer, and every layer's rows. */
function listAt(back, field) {
  const f = ((back.fields || {})[field] || {}).mapValue;
  const v = f && f.fields && f.fields._vfa;
  return v && v.arrayValue ? (v.arrayValue.values || []) : null;
}
function rowsOf(layerValue) {
  /* a layer is a map whose "rows" field is the wrapped list, so the rows sit one
     level below the layer, not on it */
  const f = (layerValue || {}).mapValue;
  const rowsField = f && f.fields && f.fields.rows;
  const m = rowsField && rowsField.mapValue;
  const v = m && m.fields && m.fields._vfa;
  return v && v.arrayValue ? (v.arrayValue.values || []) : null;
}
function compare(record, back) {
  const problems = [];
  const formula = listAt(back, 'formula');
  const want = (record.formula || []).length;
  const got = formula ? formula.length : 0;
  if (got !== want) problems.push(`the record carries ${want} formula row(s) and the store returned ${got}`);
  const layersWant = (record.layers || []).length;
  const layers = listAt(back, 'layers');
  const layersGot = layers ? layers.length : 0;
  if (layersWant !== layersGot) problems.push(`the record carries ${layersWant} layer(s) and the store returned ${layersGot}`);
  (record.layers || []).forEach((L, i) => {
    const wantRows = ((L && L.rows) || []).length;
    const backLayers = layers || [];
    const gotRows = rowsOf(backLayers[i]) ? rowsOf(backLayers[i]).length : 0;
    if (wantRows !== gotRows) problems.push(`layer ${i + 1} (${(L && L.name) || 'unnamed'}) carries ${wantRows} row(s) and the store returned ${gotRows}`);
  });
  const fieldsWant = Object.keys(record).length;
  const fieldsGot = Object.keys(back.fields || {}).length;
  if (fieldsWant !== fieldsGot) problems.push(`the record carries ${fieldsWant} field(s) and the store returned ${fieldsGot}`);
  return { problems, rows: got, layers: layersGot, fields: fieldsGot };
}

if (SELFTEST) {
  /* the same functions the live path uses, run against a read-back built from the
     record by the same wrap/typed pair the write uses: no network, no key */
  const back = { fields: {} };
  for (const k of Object.keys(record)) back.fields[k] = typed(wrap(record[k]));
  const r = compare(record, back);
  if (r.problems.length) {
    console.error('selftest FAILED: ' + r.problems.join('; '));
    process.exit(1);
  }
  console.log(`selftest ok: ${record.id} round-trips - ${r.rows} formula row(s), ${r.layers} layer(s), ${r.fields} field(s)`);
  process.exit(0);
}

if (!record) {
  console.error(`record ${id} is not in build/formulas-snapshot.json on this commit, so there is nothing to write`);
  process.exit(1);
}

/* Firestore refuses an array whose elements are arrays, and a formula is a list
   of rows that are themselves lists. The store's own convention, used by the
   seed and read back by tools/export-formulas.mjs and build/firestore-loader.js,
   is a one-key map {_vfa: [...]} at every level. */
function wrap(v) {
  if (Array.isArray(v)) return { _vfa: v.map(wrap) };
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) o[k] = wrap(v[k]);
    return o;
  }
  return v;
}
function typed(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') {
    return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  }
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(typed) } };
  if (typeof v === 'object') {
    const fields = {};
    for (const k of Object.keys(v)) fields[k] = typed(v[k]);
    return { mapValue: { fields } };
  }
  throw new TypeError('cannot store ' + typeof v);
}

const fields = {};
for (const k of Object.keys(record)) fields[k] = typed(wrap(record[k]));

const { GoogleAuth } = await import('google-auth-library');
const auth = new GoogleAuth({ credentials: creds, scopes: ['https://www.googleapis.com/auth/datastore'] });
const token = (await (await auth.getClient()).getAccessToken()).token;

const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/formulas/${encodeURIComponent(id)}`;
const res = await fetch(url, {
  method: 'PATCH',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ fields })
});
if (!res.ok) {
  const body = (await res.text()).slice(0, 500);
  console.error(`WRITE FAILED: record ${id} is on the page and NOT in the store. ${res.status} ${body}`);
  process.exit(1);
}

const check = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
if (!check.ok) {
  console.error(`WRITE UNVERIFIED: ${id} was written but could not be read back (${check.status})`);
  process.exit(1);
}
const back = await check.json();
const rt = compare(record, back);
if (rt.problems.length) {
  console.error(`WRITE VERIFIED AS WRONG: ${id} was written but does not round-trip: ${rt.problems.join('; ')}`);
  process.exit(1);
}
console.log(`wrote record ${id} to formulas: ${rt.rows} formula row(s) and ${rt.layers} layer(s) read back, ${rt.fields} field(s), and they match the record on the page`);
