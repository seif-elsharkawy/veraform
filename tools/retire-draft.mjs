// Retire the draft a promotion came from.
//
//   FIREBASE_SERVICE_ACCOUNT="$(cat key.json)" \
//     node tools/retire-draft.mjs <draft-slug> <record-id> [--merge-commit <sha>]
//
// Run by .github/workflows/record-to-store.yml, and only after the record has
// been written to the store AND read back. A draft is what is waiting for him;
// once the record exists, the draft is finished work, and leaving it in the
// sheet made him open a card that was already published.
//
// What is kept, and why it is not the draft: the page image is the one thing
// about a draft that cannot be re-derived. The record carries every row's quote,
// the column it was read from and the citation, so the reading survives in the
// record; but the image is the page as it looked when the numbers were read, and
// a DOI leads to a paper, not to that page. So the image moves to
// record_pages/<record id> first, and only then are drafts/<slug> and
// draft_pages/<slug> deleted. The Drafts sheet reads the drafts collection, so
// record_pages is never listed there.
//
// Order matters and is the whole safety argument: copy, then delete. If the copy
// fails, nothing is deleted and the run fails; a draft that outlives its record
// is visible and fixable, a record whose page is gone is neither.
//
// Running it twice is safe: with no draft under that slug there is nothing to
// retire, and an existing record_pages document is never overwritten.

const args = process.argv.slice(2);
const SELFTEST = args.includes('--selftest');
const mi = args.indexOf('--merge-commit');
const mergeCommit = mi > -1 ? String(args[mi + 1] || '') : '';
const positional = args.filter((a, i) => !a.startsWith('--') && i !== mi + 1);
const [slug, recordId] = positional;

/* ---------- the one function that does the work ----------
   The store is passed in so the self test can run the same code with no network
   and no key, and hold the order still: a copy that happens after a delete is
   the bug this exists to prevent, and it would pass a test that only checked the
   end state. */
export async function retire(store, { slug, recordId, mergeCommit = '', at = new Date().toISOString() }) {
  const steps = [];
  if (!slug) throw new Error('no draft slug: cannot tell which draft this record came from');
  if (!recordId) throw new Error('no record id: cannot tell which record this draft became');

  const draft = await store.get('drafts', slug);
  if (!draft) {
    return { retired: false, moved: false, steps: [`no draft under ${slug}: nothing to retire`], problems: [] };
  }

  const page = await store.get('draft_pages', slug);
  const image = page && page.image ? String(page.image) : '';
  let moved = false;
  if (image) {
    const kept = await store.get('record_pages', recordId);
    if (kept) {
      steps.push(`record_pages/${recordId} already holds a page; left as it is`);
    } else {
      await store.set('record_pages', recordId, {
        image,
        record_id: recordId,
        draft_slug: slug,
        merge_commit: mergeCommit,
        retired_at: at,
        note:
          'The page this record was read from, kept after its draft was retired. ' +
          'It is the paper\u2019s own page image, not a reconstruction. The draft it came from ' +
          'was deleted when the record was published; its rows, quotes and citation live on the record.'
      });
      moved = true;
      steps.push(`copied the page image to record_pages/${recordId}`);
    }
  } else {
    steps.push('the draft carries no page image, so there was nothing to copy');
  }

  await store.remove('drafts', slug);
  steps.push(`deleted drafts/${slug}`);
  await store.remove('draft_pages', slug);
  steps.push(`deleted draft_pages/${slug}`);

  /* read back: a delete that reports success and leaves the document is the same
     loss with a green tick on it */
  const problems = [];
  if (await store.get('drafts', slug)) problems.push(`drafts/${slug} is still in the store`);
  if (await store.get('draft_pages', slug)) problems.push(`draft_pages/${slug} is still in the store`);
  if (image && !(await store.get('record_pages', recordId))) {
    problems.push(`the page image is in neither place: record_pages/${recordId} is missing`);
  }
  return { retired: problems.length === 0, moved, steps, problems };
}

/* ---------- Firestore over REST, in the shape the other tools use ---------- */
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
function plain(v) {
  if (!v || typeof v !== 'object') return null;
  if ('nullValue' in v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(plain);
  if ('mapValue' in v) {
    const o = {};
    const f = v.mapValue.fields || {};
    for (const k of Object.keys(f)) o[k] = plain(f[k]);
    return o;
  }
  return null;
}
function decode(fields) {
  const o = {};
  for (const k of Object.keys(fields || {})) o[k] = plain(fields[k]);
  return o;
}

function restStore(token, projectId) {
  const base = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
  const auth = { Authorization: `Bearer ${token}` };
  return {
    async get(col, id) {
      const res = await fetch(`${base}/${col}/${encodeURIComponent(id)}`, { headers: auth });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`read ${col}/${id} failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
      const doc = await res.json();
      return decode(doc.fields || {});
    },
    async set(col, id, obj) {
      const fields = {};
      for (const k of Object.keys(obj)) fields[k] = typed(obj[k]);
      const res = await fetch(`${base}/${col}/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { ...auth, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields })
      });
      if (!res.ok) {
        throw new Error(`write ${col}/${id} failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
      }
    },
    async remove(col, id) {
      const res = await fetch(`${base}/${col}/${encodeURIComponent(id)}`, { method: 'DELETE', headers: auth });
      if (!res.ok && res.status !== 404) {
        throw new Error(`delete ${col}/${id} failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
      }
    }
  };
}

/* ---------- the self test: the same code, a store in memory ---------- */
function fakeStore(seed, opts = {}) {
  const data = JSON.parse(JSON.stringify(seed));
  const log = [];
  const key = (c, i) => `${c}/${i}`;
  return {
    log,
    data,
    async get(c, i) { log.push('get ' + key(c, i)); return data[c] && data[c][i] ? data[c][i] : null; },
    async set(c, i, obj) {
      log.push('set ' + key(c, i));
      if (opts.failSet && opts.failSet === key(c, i)) throw new Error('deliberate break: the write failed');
      (data[c] = data[c] || {})[i] = obj;
    },
    async remove(c, i) {
      log.push('delete ' + key(c, i));
      if (opts.failDelete && opts.failDelete === key(c, i)) throw new Error('deliberate break: the delete failed');
      if (data[c]) delete data[c][i];
    }
  };
}

const cases = [];
function check(name, ok, detail) {
  cases.push({ name, ok, detail });
  console.log((ok ? 'ok   ' : 'FAIL ') + name + (detail ? ' - ' + detail : ''));
}

if (SELFTEST) {
  /* 1. the ordinary case: a draft with a page image, retired */
  {
    const store = fakeStore({
      drafts: { 'pregabalin-dddt.s222505': { slug: 'pregabalin-dddt.s222505', record: '{"slug":"pregabalin-dddt.s222505"}' } },
      draft_pages: { 'pregabalin-dddt.s222505': { image: 'data:image/png;base64,AAAA' } }
    });
    const r = await retire(store, { slug: 'pregabalin-dddt.s222505', recordId: 'pregabalin', mergeCommit: 'abc1234', at: '2026-12-28T00:00:00Z' });
    check('a draft with a page is retired', r.retired && r.moved && !r.problems.length, r.steps.join('; '));
    check('the page moved to the record', !!(store.data.record_pages || {}).pregabalin &&
      store.data.record_pages.pregabalin.image === 'data:image/png;base64,AAAA' &&
      store.data.record_pages.pregabalin.merge_commit === 'abc1234');
    check('the draft and its page are gone', !(store.data.drafts || {})['pregabalin-dddt.s222505'] &&
      !(store.data.draft_pages || {})['pregabalin-dddt.s222505']);
    /* the order, from the store's own log: the copy comes before either delete */
    const at = store.log.findIndex(l => l.startsWith('set record_pages/'));
    const del1 = store.log.findIndex(l => l.startsWith('delete drafts/'));
    const del2 = store.log.findIndex(l => l.startsWith('delete draft_pages/'));
    check('the copy is written before anything is deleted', at > -1 && at < del1 && del1 < del2, store.log.join(' | '));
  }

  /* 2. a second run: nothing to retire, and the kept page is not overwritten */
  {
    const store = fakeStore({
      drafts: {},
      draft_pages: {},
      record_pages: { pregabalin: { image: 'first', record_id: 'pregabalin' } }
    });
    const r = await retire(store, { slug: 'pregabalin-dddt.s222505', recordId: 'pregabalin' });
    check('a second run finds nothing to retire', !r.retired && !r.problems.length, r.steps.join('; '));
    check('the kept page is untouched', store.data.record_pages.pregabalin.image === 'first');
  }

  /* 3. a draft with no page image: the draft goes, nothing is invented */
  {
    const store = fakeStore({ drafts: { 'x-1': { slug: 'x-1' } }, draft_pages: {} });
    const r = await retire(store, { slug: 'x-1', recordId: 'x' });
    check('a draft with no page is retired without a page record', r.retired && !r.moved &&
      !(store.data.record_pages || {}).x && !(store.data.drafts || {})['x-1']);
  }

  /* 4. the break that matters: if the copy fails, nothing is deleted */
  {
    const store = fakeStore({
      drafts: { 'y-1': { slug: 'y-1' } },
      draft_pages: { 'y-1': { image: 'data:image/png;base64,BBBB' } }
    }, { failSet: 'record_pages/y' });
    let threw = '';
    try { await retire(store, { slug: 'y-1', recordId: 'y' }); } catch (e) { threw = String(e.message || e); }
    check('a failed copy stops before any delete', /deliberate break/.test(threw) &&
      !!(store.data.drafts || {})['y-1'] && !!(store.data.draft_pages || {})['y-1'], threw);
  }

  /* 5. a failed delete is reported, not swallowed */
  {
    const store = fakeStore({
      drafts: { 'z-1': { slug: 'z-1' } },
      draft_pages: { 'z-1': { image: 'data:image/png;base64,CCCC' } }
    }, { failDelete: 'drafts/z-1' });
    let threw = '';
    try { await retire(store, { slug: 'z-1', recordId: 'z' }); } catch (e) { threw = String(e.message || e); }
    check('a failed delete fails the run', /deliberate break/.test(threw), threw);
  }

  const bad = cases.filter(c => !c.ok);
  if (bad.length) {
    console.error(`selftest FAILED: ${bad.length} of ${cases.length} case(s)`);
    process.exit(1);
  }
  console.log(`selftest ok: ${cases.length} case(s)`);
  process.exit(0);
}

/* ---------- the live run ---------- */
if (!slug || !recordId) {
  console.error('usage: retire-draft.mjs <draft-slug> <record-id> [--merge-commit <sha>] | --selftest');
  process.exit(2);
}
const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) {
  console.error('FIREBASE_SERVICE_ACCOUNT is not set: the draft was NOT retired');
  process.exit(1);
}
const creds = JSON.parse(raw);
const projectId = creds.project_id || 'veraform-5dc23';

const { GoogleAuth } = await import('google-auth-library');
const authClient = new GoogleAuth({ credentials: creds, scopes: ['https://www.googleapis.com/auth/datastore'] });
const token = (await (await authClient.getClient()).getAccessToken()).token;

let result;
try {
  result = await retire(restStore(token, projectId), { slug, recordId, mergeCommit });
} catch (e) {
  console.error(`RETIRE FAILED: the record is stored, and the draft is still in the store: ${e.message || e}`);
  process.exit(1);
}
result.steps.forEach(s => console.log('- ' + s));
if (result.problems.length) {
  console.error('RETIRE INCOMPLETE: ' + result.problems.join('; '));
  process.exit(1);
}
console.log(
  result.retired
    ? `retired draft ${slug}: ${result.moved ? 'its page is kept at record_pages/' + recordId + ', ' : ''}and it no longer appears in the Drafts sheet`
    : `nothing to retire for ${slug}`
);
