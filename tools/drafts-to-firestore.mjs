// Store the drafts the lookup wrote where only the owner can read them.
//
// Run by .github/workflows/draft-lookup.yml after tools/lookup.py, and by hand
// with:
//   FIREBASE_SERVICE_ACCOUNT="$(cat key.json)" node tools/drafts-to-firestore.mjs drafts
//
// What it writes, and what it does not:
//   drafts/<slug>        {slug, record, has_image, updated_at, visibility}
//   draft_pages/<slug>   {slug, image}   the page image, a second document so a
//                        big image can never push a draft over a document limit
//
// It writes nothing else, and no browser can write either: firestore.rules
// allows a client to read these two collections only for the owner's verified
// address, and to write them never. This script uses the service account, which
// is not a client.
//
// The service account needs roles/datastore.user on the project. roles/datastore.viewer,
// which the daily export uses, is not enough: it reads and cannot write.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { GoogleAuth } from 'google-auth-library';

const DIR = process.argv[2] || 'drafts';
const PROJECT = 'veraform-5dc23';
const OWNER_UID = 'lk3FDH4cuWfVkdPDWSKG9TY9G4q2';

const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) {
  console.error('FIREBASE_SERVICE_ACCOUNT is not set: no draft was stored, and nothing was committed instead');
  process.exit(1);
}
const creds = JSON.parse(raw);

const auth = new GoogleAuth({ credentials: creds, scopes: ['https://www.googleapis.com/auth/datastore'] });
const token = (await auth.getClient()).getAccessToken().then(t => t.token);
const accessToken = await token;

function docUrl(collection, id) {
  return `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/${collection}/${encodeURIComponent(id)}`;
}

async function put(collection, id, fields) {
  const res = await fetch(docUrl(collection, id), {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields })
  });
  if (!res.ok) {
    const body = (await res.text()).slice(0, 400);
    throw new Error(`writing ${collection}/${id} failed: ${res.status} ${body}`);
  }
}

/* The page image goes in as a JPEG no wider than 1000 px, made here rather than
   trusted from the folder: a 5 MB PNG turned into base64 is a document Firestore
   refuses, and a refusal mid-run is worse than a smaller image. */
function pageImage(path) {
  const out = path.replace(/\.(png|jpg|jpeg|tif|tiff)$/i, '') + '.store.jpg';
  try {
    execFileSync('python3', [new URL('./page-for-store.py', import.meta.url).pathname, path, out], { stdio: 'pipe' });
    return 'data:image/jpeg;base64,' + readFileSync(out).toString('base64');
  } catch (e) {
    const msg = String((e && (e.stderr || e.message)) || e).slice(0, 200);
    console.log(`  page image not shrunk (${msg}); storing it as it is`);
    return 'data:image/png;base64,' + readFileSync(path).toString('base64');
  }
}

if (!existsSync(DIR)) {
  console.log(`nothing to store: ${DIR} does not exist`);
  process.exit(0);
}

const slugs = readdirSync(DIR, { withFileTypes: true })
  .filter(d => d.isDirectory() && existsSync(join(DIR, d.name, 'record.json')))
  .map(d => d.name);

if (!slugs.length) {
  console.log(`nothing to store: no draft folders in ${DIR}`);
  process.exit(0);
}

let stored = 0;
for (const slug of slugs) {
  const record = JSON.parse(readFileSync(join(DIR, slug, 'record.json'), 'utf8'));
  if (record.status !== 'draft' || record.counts_as_published !== false) {
    console.log(`  refused ${slug}: it does not say status "draft" and counts_as_published false`);
    continue;
  }
  const imageName = (record.page || {}).image;
  let image = null;
  if (imageName && existsSync(join(DIR, slug, imageName))) image = pageImage(join(DIR, slug, imageName));

  await put('drafts', slug, {
    slug: { stringValue: slug },
    record: { stringValue: JSON.stringify(record) },
    has_image: { booleanValue: !!image },
    updated_at: { timestampValue: new Date().toISOString() },
    owner: { stringValue: OWNER_UID },
    visibility: { stringValue: 'owner only: Firestore rules allow read for the owner\'s verified address and write from no client' }
  });

  if (image) {
    await put('draft_pages', slug, {
      slug: { stringValue: slug },
      image: { stringValue: image },
      updated_at: { timestampValue: new Date().toISOString() }
    });
  }
  const kb = Math.round(Buffer.byteLength(image || '') / 1024);
  console.log(`  stored ${slug}${image ? ` with its page image (${kb} KB)` : ' with no page image'}`);
  stored++;
}

console.log(`${stored} draft(s) stored in Firestore for ${OWNER_UID}; nothing was written to the repository`);
