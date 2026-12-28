// Copy every record in the Firestore "formulas" collection into
// build/formulas-snapshot.json, the file the page falls back to.
//
// Run by .github/workflows/formulas-export.yml once a day, and by hand with:
//   FIREBASE_SERVICE_ACCOUNT="$(cat key.json)" node tools/export-formulas.mjs
//
// The service account needs only roles/datastore.viewer on the project. The
// output keeps the shape the page and the seed script use: the record exactly as
// it was, plus a _meta block (schema, order, source, revision).

import { readFileSync, writeFileSync } from 'node:fs';
import { GoogleAuth } from 'google-auth-library';

const OUT = new URL('../build/formulas-snapshot.json', import.meta.url);
const COLLECTION = 'formulas';

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) {
  console.error('FIREBASE_SERVICE_ACCOUNT is not set: nothing exported, the snapshot is unchanged');
  process.exit(1);
}
const creds = JSON.parse(raw);
const projectId = creds.project_id;

/* Firestore REST values to plain JSON. {_vfa: [...]} is the wrapper the seed uses
   for rows of cells, because Firestore refuses an array whose elements are arrays. */
function value(v) {
  if (!v || typeof v !== 'object') return null;
  if ('stringValue' in v) return v.stringValue;
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('integerValue' in v) return Number(v.integerValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(value);
  if ('mapValue' in v) return fields(v.mapValue.fields || {});
  return null;
}
function fields(f) {
  const o = {};
  for (const k of Object.keys(f)) o[k] = value(f[k]);
  return o;
}
function unwrap(v) {
  if (Array.isArray(v)) return v.map(unwrap);
  if (v && typeof v === 'object') {
    const k = Object.keys(v);
    if (k.length === 1 && k[0] === '_vfa' && Array.isArray(v._vfa)) return v._vfa.map(unwrap);
    const o = {};
    for (const key of k) o[key] = unwrap(v[key]);
    return o;
  }
  return v;
}

const auth = new GoogleAuth({
  credentials: creds,
  scopes: ['https://www.googleapis.com/auth/datastore']
});
const client = await auth.getClient();
const token = (await client.getAccessToken()).token;

let pageToken = '';
const records = [];
do {
  const url = new URL(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${COLLECTION}`);
  url.searchParams.set('pageSize', '300');
  if (pageToken) url.searchParams.set('pageToken', pageToken);
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    console.error('Firestore read failed: ' + res.status + ' ' + (await res.text()).slice(0, 300));
    process.exit(1);
  }
  const body = await res.json();
  for (const doc of body.documents || []) records.push(unwrap(fields(doc.fields || {})));
  pageToken = body.nextPageToken || '';
} while (pageToken);

records.sort((a, b) => ((a._meta || {}).order ?? 1e9) - ((b._meta || {}).order ?? 1e9));

/* Write only when a record actually changed. The page's own writer
   (build/export-snapshot.py) and this one lay a record out differently - Python
   prints 500.0 where JSON.stringify prints 500, and Firestore returns a
   document's fields in its own order - so rewriting an unchanged set of records
   produced a formatting-only commit every night, which buries the commit that
   matters. Comparing the parsed content ignores both: if the snapshot already
   holds exactly these records, the file is left byte-for-byte alone. */
function canonical(v) {
  if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
  }
  return JSON.stringify(v === undefined ? null : v);
}

let before = null;
try { before = JSON.parse(readFileSync(OUT, 'utf8')); } catch { before = null; }
if (before && canonical(before) === canonical(records)) {
  console.log(`${records.length} records exported; no change - the snapshot already holds these records, file left as it is`);
} else {
  writeFileSync(OUT, JSON.stringify(records, null, 1) + '\n');
  console.log(`${records.length} records exported; snapshot updated`);
}
