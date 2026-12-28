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

/* What came back has to be what was sent, decoded by the shared module and
   compared with the record the page carries, field by field. A write that reports
   success and stores something else is the same loss with a green tick on it. */
function compare(record, back) {
  const r = compareRecord(record, back);
  const decoded = decodeDocument(back) || {};
  return {
    problems: r.state === 'same' ? [] : [r.state === 'missing' ? 'the store returned no document' : 'differs in ' + r.fields.join(', ')],
    rows: (decoded.formula || []).length,
    layers: (decoded.layers || []).length,
    fields: Object.keys(back.fields || {}).length
  };
}

if (SELFTEST) {
  /* the same functions the live path uses, run against a read-back built from the
     record by the same wrap/typed pair the write uses: no network, no key */
  const back = { name: 'projects/x/databases/(default)/documents/formulas/' + record.id, fields: documentFields(record) };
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

/* The values go to the store through the one module that encodes and decodes
   Firestore values: tools/firestore-values.mjs, which the store heal reads with.
   A second copy here is how the heal came to compare typed documents with plain
   records and call every field different. */
import { documentFields, compareRecord, decodeDocument } from './firestore-values.mjs';


const fields = documentFields(record);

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
