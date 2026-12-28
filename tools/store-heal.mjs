// Heal the Firestore formulas collection from build/formulas-snapshot.json.
//
//   FIREBASE_SERVICE_ACCOUNT="$(cat key.json)" node tools/store-heal.mjs
//   node tools/store-heal.mjs --selftest        # offline, no key, no network
//
// Run after a push to main, once the gates have passed. It reads the collection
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
// left alone: the snapshot is one view of the collection, and a job that removes
// what it does not recognise would destroy a record the moment an export went
// wrong.
//
// The nightly export stays exactly as it is - red when the two disagree. A witness
// that repairs is no witness, and this job exists so the export has nothing to
// report.

import { readFileSync } from 'node:fs';

const SELFTEST = process.argv.includes('--selftest');

/* Firestore stores a list as a one-key map {_vfa: [...]} at every level (the
   store refuses an array whose elements are arrays, and a formula is a list of
   rows that are lists). These two turn a record into that shape and back. */
function wrap(v) {
  if (Array.isArray(v)) return { _vfa: v.map(wrap) };
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) o[k] = wrap(v[k]);
    return o;
  }
  return v;
}
function unwrap(v) {
  if (v === null || v === undefined) return v;
  if (Array.isArray(v)) return v.map(unwrap);
  if (typeof v === 'object') {
    const keys = Object.keys(v);
    if (keys.length === 1 && keys[0] === '_vfa' && Array.isArray(v._vfa)) return v._vfa.map(unwrap);
    const o = {};
    for (const k of keys) o[k] = unwrap(v[k]);
    return o;
  }
  return v;
}
function typed(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(typed) } };
  if (typeof v === 'object') {
    const fields = {};
    for (const k of Object.keys(v)) fields[k] = typed(v[k]);
    return { mapValue: { fields } };
  }
  throw new TypeError('cannot store ' + typeof v);
}
/* a canonical string for a value, so two structures compare by content and not by
   the order their keys happen to be in */
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  }
  return JSON.stringify(v === undefined ? null : v);
}

/* What differs between the record on the page and the document in the store.
   Returns {state:'missing'} or {state:'same'} or {state:'differs', fields:[...]}. */
function compare(record, storedDoc) {
  if (!storedDoc) return { state: 'missing', fields: [] };
  const got = unwrap(storedDoc);
  const wantKeys = Object.keys(record);
  const gotKeys = Object.keys(got || {});
  const fields = [];
  for (const k of wantKeys) {
    if (canon(record[k]) !== canon(got ? got[k] : undefined)) fields.push(k);
  }
  for (const k of gotKeys) {
    if (!wantKeys.includes(k)) fields.push(k + ' (only in the store)');
  }
  return fields.length ? { state: 'differs', fields } : { state: 'same', fields: [] };
}

const snapshotPath = new URL('../build/formulas-snapshot.json', import.meta.url);
const snapshotRaw = JSON.parse(readFileSync(snapshotPath, 'utf8'));
const snapshot = Array.isArray(snapshotRaw) ? snapshotRaw : (snapshotRaw.records || snapshotRaw.formulas || []);
if (!Array.isArray(snapshot)) {
  console.error('build/formulas-snapshot.json holds no list of records, so there is nothing to compare');
  process.exit(1);
}

if (SELFTEST) {
  /* the three outcomes this job can reach, run offline against the snapshot's own
     records: a record that matches, a record that differs in one field, and a
     document the snapshot does not hold */
  const base = snapshot.find(r => r && r.id && r.refs) || snapshot[0];
  if (!base) { console.error('selftest: the snapshot holds no record to test with'); process.exit(1); }
  const stored = wrap(JSON.parse(JSON.stringify(base)));
  const same = compare(base, stored);
  const mutated = JSON.parse(JSON.stringify(base));
  const key = Object.keys(mutated).find(k => k !== 'id') || 'id';
  mutated[key] = 'a different value';
  const differs = compare(base, wrap(mutated));
  const missing = compare(base, null);
  const problems = [];
  if (same.state !== 'same') problems.push('a record identical to its stored document did not compare as same');
  if (differs.state !== 'differs' || !differs.fields.includes(key)) problems.push(`a record with ${key} changed did not compare as differing in ${key} (got ${differs.state} ${JSON.stringify(differs.fields)})`);
  if (missing.state !== 'missing') problems.push('a record with no stored document did not compare as missing');
  if (problems.length) { console.error('selftest FAILED: ' + problems.join('; ')); process.exit(1); }
  console.log(`selftest ok: ${base.id} compares same against its own document, differs when ${key} changes, and missing when the store has none`);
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
    if (id) stored.set(id, doc.fields || {});
  }
  pageToken = body.nextPageToken || '';
} while (pageToken);

const missing = [], differs = [], same = [];
for (const record of snapshot) {
  const id = String((record && record.id) || '');
  if (!id) { console.error('a record in the snapshot has no id, so it cannot be compared or written'); process.exit(1); }
  const r = compare(record, stored.get(id));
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
  /* read it back and compare, the same way the promotion job does: a write that
     reports success and stores something else is a loss with a green tick on it */
  const check = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!check.ok) { failed++; console.error(`WRITE UNVERIFIED: ${x.id} was written but could not be read back (${check.status})`); continue; }
  const back = unwrap(((await check.json()).fields) || {});
  const after = compare(x.record, back);
  if (after.state !== 'same') {
    failed++;
    console.error(`WRITE VERIFIED AS WRONG: ${x.id} does not round-trip (${after.state}${after.fields.length ? ': ' + after.fields.join(', ') : ''})`);
    continue;
  }
  written++;
  console.log(`written  ${x.id} - read back and identical to the record on the page`);
}

console.log(`\n${snapshot.length} record(s) in the snapshot: ${written} written (${missing.length} missing, ${differs.length} differing), ${same.length} already identical, ${inStoreOnly.length} in the store and not in the snapshot (left alone). Nothing was deleted.`);
if (failed) {
  console.error(`${failed} write(s) failed. The page and the store still disagree.`);
  process.exit(1);
}
