// Which record did this merge add?
//
//   node tools/new-record-id.mjs [<from> <to>]      # default: HEAD~1 HEAD
//
// Prints the id of the record the merge brought in, and nothing else, so a
// workflow can read it. The answer comes from the data: build/formulas-snapshot.json
// at the merge commit minus the same file at its parent is exactly what the
// pull request added.
//
// It is not read from the branch name. A promotion branch is named for the
// draft's slug, and a record is named for the drug: promote/pregabalin-dddt.s222505
// merged a record whose id is "pregabalin", and a lookup by the branch name found
// nothing, wrote nothing, and reported that the record was on the page and not in
// the store. A slug is not an id.
//
// Exit codes: 0 with one id printed; 1 when the diff holds no new record, or more
// than one, or the file cannot be read at either end. A run that cannot name the
// record must fail rather than write nothing quietly.

import { execFileSync } from 'node:child_process';

const from = process.argv[2] || 'HEAD~1';
const to = process.argv[3] || 'HEAD';

function snapshotAt(rev) {
  let text;
  try {
    text = execFileSync('git', ['show', `${rev}:build/formulas-snapshot.json`], {
      encoding: 'utf8', maxBuffer: 64 * 1024 * 1024
    });
  } catch (e) {
    console.error(`could not read build/formulas-snapshot.json at ${rev}: ${String(e.message || e).split('\n')[0]}`);
    process.exit(1);
  }
  const data = JSON.parse(text);
  const recs = Array.isArray(data) ? data : (data.records || data.formulas || []);
  if (!Array.isArray(recs)) {
    console.error(`build/formulas-snapshot.json at ${rev} holds no list of records`);
    process.exit(1);
  }
  return recs;
}

const before = new Map(snapshotAt(from).map(r => [String((r && r.id) || ''), r]));
const after = snapshotAt(to);

const added = after.filter(r => {
  const id = String((r && r.id) || '');
  return id && !before.has(id);
});

if (!added.length) {
  console.error(`no new record between ${from} and ${to}: build/formulas-snapshot.json holds the same ${after.length} record(s) at both ends, so this merge added none. Nothing was written to the store.`);
  process.exit(1);
}
if (added.length > 1) {
  console.error(`the merge added ${added.length} records (${added.map(r => r.id).join(', ')}), so this job cannot say which one to store. Nothing was written.`);
  process.exit(1);
}

const rec = added[0];
if (!String(rec.id || '')) {
  console.error('the record this merge added has no id, so it cannot be stored under one. Nothing was written.');
  process.exit(1);
}
process.stdout.write(String(rec.id));
