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
import { GoogleAuth } from 'google-auth-library';

const id = process.argv[2];
if (!id) {
  console.error('usage: record-to-firestore.mjs <record-id>');
  process.exit(2);
}

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) {
  console.error('FIREBASE_SERVICE_ACCOUNT is not set: the record was NOT written to the store');
  process.exit(1);
}
const creds = JSON.parse(raw);
const projectId = creds.project_id || 'veraform-5dc23';

const snapshot = JSON.parse(readFileSync(new URL('../build/formulas-snapshot.json', import.meta.url), 'utf8'));
const record = snapshot.find(r => r.id === id);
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

// Read it back: a write that reported success and stored something else is the
// same loss with a green tick on it.
const check = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
if (!check.ok) {
  console.error(`WRITE UNVERIFIED: ${id} was written but could not be read back (${check.status})`);
  process.exit(1);
}
const back = await check.json();
const rowCount = ((((back.fields || {}).formula || {}).mapValue || {}).fields || {})._vfa;
const rows = rowCount && rowCount.arrayValue ? (rowCount.arrayValue.values || []).length : 0;
console.log(`wrote record ${id} to formulas: ${rows} formula row(s) read back, ${Object.keys(back.fields || {}).length} field(s)`);
