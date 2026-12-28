// Heal the Firestore formulas collection from build/formulas-snapshot.json.
//
//   FIREBASE_SERVICE_ACCOUNT="$(cat key.json)" node tools/store-heal.mjs
//   node tools/store-heal.mjs --selftest        # offline, no key, no network
//
// Run after a push to main, once the guards have passed. It reads the collection
// once, compares every record in the snapshot with the document that carries the
// same id, and writes only the ones that are missing or whose content differs.
//
// It compares the whole record, not the id. The store can hold every id and still
// be wrong: on 2026-12-28 it held every record and four of them carried stale
// references (omeprazole, ciprofloxacin, amlodipine, aescin-deas-gel), so a job
// that checked ids would have reported the store healthy while the page and the
// store disagreed.
//
// It never deletes. A document the snapshot does not hold is named in the log and
// left alone: the snapshot is one view of the collection, and a job that removed
// what it did not recognise would destroy a record the moment an export went
// wrong.
//
// The values are decoded and encoded by tools/firestore-values.mjs, the same
// module the export reads documents with. The first version of this file carried
// its own decoder, never decoded the typed REST values, found every field of every
// record different, rewrote 54 documents and then called all 54 of its own writes
// wrong. The selftest below now runs against a document in the REST shape, which
// is the shape that broke it.

import { readFileSync } from 'node:fs';
import { typed, wrap, canon, decodeDocument, compareRecord } from './firestore-values.mjs';

const SELFTEST = process.argv.includes('--selftest');

const snapshotRaw = JSON.parse(readFileSync(new URL('../build/formulas-snapshot.json', import.meta.url), 'utf8'));
const snapshot = Array.isArray(snapshotRaw) ? snapshotRaw : (snapshotRaw.records || snapshotRaw.formulas || []);
if (!Array.isArray(snapshot)) {
  console.error('build/formulas-snapshot.json holds no list of records, so there is nothing to compare');
  process.exit(1);
}

/* A document exactly as the REST API returns one: every value typed, every list
   in the {_vfa} wrapper the store's own convention uses. Built by hand rather than
   by the encoder under test, so a wrong encoder cannot make a wrong decoder look
   right. */
function restDocument(fields) {
  return { name: 'projects/x/databases/(default)/documents/formulas/test', fields };
}
function restValue(v) {
  if (v === null) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(restValue) } };
  const f = {};
  for (const k of Object.keys(v)) f[k] = restValue(v[k]);
  return { mapValue: { fields: f } };
}
function restFields(record) {
  const f = {};
  for (const k of Object.keys(record)) f[k] = restValue(wrap(record[k]));
  return f;
}

if (SELFTEST) {
  const problems = [];
  const base = snapshot.find(r => r && r.id && Array.isArray(r.formula) && r.formula.length);
  if (!base) { console.error('selftest: the snapshot holds no record with a formula to test with'); process.exit(1); }

  const record = JSON.parse(JSON.stringify(base));

  /* 1. a real typed document decodes back to the record */
  const doc = restDocument(restFields(record));
  const decoded = decodeDocument(doc);
  if (canon(decoded) !== canon(record)) {
    const keys = Object.keys(record).filter(k => canon(decoded[k]) !== canon(record[k]));
    problems.push(`decoding a typed document did not give the record back (differs in ${keys.slice(0, 8).join(', ') || 'no named field'})`);
  }

  /* 2. one changed field is one difference, not thirty */
  const changed = JSON.parse(JSON.stringify(record));
  const key = Object.keys(changed).find(k => k !== 'id') || 'id';
  const before = changed[key];
  changed[key] = Array.isArray(before) ? [] : (typeof before === 'number' ? before + 1 : 'a different value');
  const doc2 = restDocument(restFields(changed));
  const cmp = compareRecord(record, doc2);
  if (cmp.state !== 'differs') problems.push(`a document whose ${key} was changed compared as ${cmp.state}, not differs`);
  else if (cmp.fields.length !== 1 || cmp.fields[0] !== key) problems.push(`a document whose ${key} was changed reported ${cmp.fields.length} difference(s) (${cmp.fields.slice(0, 8).join(', ')}), not one`);

  /* 3. the record against its own document is the same */
  const same = compareRecord(record, doc);
  if (same.state !== 'same') problems.push(`the record against its own typed document compared as ${same.state} (${same.fields.slice(0, 8).join(', ')})`);

  /* 4. a missing document reads as missing */
  const missing = compareRecord(record, null);
  if (missing.state !== 'missing') problems.push('a record with no document compared as ' + missing.state);

  /* 5. a field the store holds and the record does not is named */
  const extra = JSON.parse(JSON.stringify(record));
  extra.__selftest_extra = 'only in the store';
  const cmpExtra = compareRecord(record, restDocument(restFields(extra)));
  if (!cmpExtra.fields.some(f => f.indexOf('__selftest_extra') === 0)) problems.push('a field held only by the store was not named');

  if (problems.length) {
    console.error('selftest FAILED: ' + problems.join('; '));
    process.exit(1);
  }
  console.log(`selftest ok: ${record.id} decodes from a typed document, one changed field (${key}) is one difference, its own document compares same, no document compares missing, and a store-only field is named`);
  process.exit(0);
}

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) {
  console.error('FIREBASE_SERVICE_ACCOUNT is not set: the store was NOT read or written');
  process.exit(1);
}
const creds = JSON.parse(raw);
const projectId = creds.project_id || 'veraform-5dc23';
const { GoogleAuth } = await import('google-auth-library');
const auth = new GoogleAuth({ credentials: creds, scopes: ['https://www.googleapis.com/auth/datastore'] });
const token = (await (await auth.getClient()).getAccessToken()).token;
const base = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;

/* one read of the collection */
const stored = new Map();
let pageToken = '';
do {
  const q = new URLSearchParams({ pageSize: '300' });
  if (pageToken) q.set('pageToken', pageToken);
  const res = await fetch(`${base}/formulas?${q}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    console.error(`READ FAILED: the collection could not be read (${res.status} ${(await res.text()).slice(0, 300)}). Nothing was written.`);
    process.exit(1);
  }
  const body = await res.json();
  for (const doc of body.documents || []) {
    const id = decodeURIComponent(String(doc.name || '').split('/').pop() || '');
    if (id) stored.set(id, doc);
  }
  pageToken = body.nextPageToken || '';
} while (pageToken);

const missing = [], differs = [], same = [];
for (const record of snapshot) {
  const id = String((record && record.id) || '');
  if (!id) { console.error('a record in the snapshot has no id, so it cannot be compared or written'); process.exit(1); }
  const r = compareRecord(record, stored.get(id));
  if (r.state === 'missing') missing.push({ record, id });
  else if (r.state === 'differs') differs.push({ record, id, fields: r.fields });
  else same.push(id);
}
const inStoreOnly = [...stored.keys()].filter(id => !snapshot.some(r => String((r && r.id) || '') === id)).sort();

for (const id of same) console.log(`same     ${id}`);
for (const x of missing) console.log(`missing  ${x.id} - not in the store, writing it`);
for (const x of differs) console.log(`differs  ${x.id} - ${x.fields.length} field(s) differ (${x.fields.slice(0, 6).join(', ')}${x.fields.length > 6 ? ', ...' : ''}), writing it`);
for (const id of inStoreOnly) console.log(`in the store, not in the snapshot: ${id} - left alone, nothing deleted`);

let written = 0, failed = 0;
for (const x of [...missing, ...differs]) {
  const fields = {};
  for (const k of Object.keys(x.record)) fields[k] = typed(wrap(x.record[k]));
  const url = `${base}/formulas/${encodeURIComponent(x.id)}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields })
  });
  if (!res.ok) {
    failed++;
    console.error(`WRITE FAILED: ${x.id} - ${res.status} ${(await res.text()).slice(0, 300)}`);
    continue;
  }
  /* read it back and decode it, the same way the comparison does: a write that
     reports success and stores something else is a loss with a green tick on it */
  const check = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!check.ok) { failed++; console.error(`WRITE UNVERIFIED: ${x.id} was written but could not be read back (${check.status})`); continue; }
  const back = await check.json();
  const after = compareRecord(x.record, back);
  if (after.state !== 'same') {
    failed++;
    console.error(`WRITE VERIFIED AS WRONG: ${x.id} does not round-trip (${after.state}${after.fields.length ? ': ' + after.fields.join(', ') : ''})`);
    continue;
  }
  written++;
  console.log(`written  ${x.id} - read back, decoded, and identical to the record on the page`);
}

console.log(`\n${snapshot.length} record(s) in the snapshot: ${written} written (${missing.length} missing, ${differs.length} differing), ${same.length} already identical, ${inStoreOnly.length} in the store and not in the snapshot (left alone). Nothing was deleted.`);
if (failed) {
  console.error(`${failed} write(s) failed. The page and the store still disagree.`);
  process.exit(1);
}
