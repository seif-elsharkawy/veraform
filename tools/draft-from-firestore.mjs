// Read one draft out of the owner-only store, for the promotion workflow.
//
//   FIREBASE_SERVICE_ACCOUNT="$(cat key.json)" node tools/draft-from-firestore.mjs <slug> <out.json>
//
// The workflow needs the draft the owner just approved, and the only copy that
// matters is the one in the store: the issue he opened names the slug, and
// nothing else in it is trusted. If the draft is not there, this exits non-zero
// rather than promoting something it did not read.

import { writeFileSync } from 'node:fs';
import { GoogleAuth } from 'google-auth-library';

const [slug, out] = process.argv.slice(2);
if (!slug || !out) {
  console.error('usage: draft-from-firestore.mjs <slug> <out.json>');
  process.exit(2);
}

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) {
  console.error('FIREBASE_SERVICE_ACCOUNT is not set: the draft cannot be read, so nothing is promoted');
  process.exit(1);
}
const creds = JSON.parse(raw);
const projectId = creds.project_id || 'veraform-5dc23';

const auth = new GoogleAuth({ credentials: creds, scopes: ['https://www.googleapis.com/auth/datastore'] });
const token = (await (await auth.getClient()).getAccessToken()).token;

const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/drafts/${encodeURIComponent(slug)}`;
const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
if (!res.ok) {
  console.error(`draft ${slug} could not be read: ${res.status} ${(await res.text()).slice(0, 300)}`);
  process.exit(1);
}
const doc = await res.json();
const record = doc.fields && doc.fields.record && doc.fields.record.stringValue;
if (!record) {
  console.error(`draft ${slug} carries no record field`);
  process.exit(1);
}
const parsed = JSON.parse(record);
if (!parsed.slug) parsed.slug = slug;
writeFileSync(out, JSON.stringify(parsed, null, 1));
console.log(`read draft ${slug} (${(record.length / 1024).toFixed(1)} KB) into ${out}`);
