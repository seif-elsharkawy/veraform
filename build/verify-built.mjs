/* Post-build gate: the page that ships must be the minified one.

   A stray `assemble.py` run after the minify step leaves index.html at roughly
   3.87 MB over ~29,400 lines instead of ~3.01 MB over ~160. Nothing downstream
   complained, so an unminified page reached a bundle and was caught at the
   pusher instead. This script runs last in the build and exits non-zero, loudly,
   if the page is not the minified build.

   Two limits, both measured from the built page, not from a target:
     bytes  - a minified page is about 3.01 MB; the unminified one about 3.87 MB,
              so the 3.4 MB limit sits between the two
     lines  - a minified page is a few hundred lines; the unminified one ~29,400

   Usage: node build/verify-built.mjs [path]                                   */
import { readFileSync } from 'fs';
import { execSync } from 'child_process';

const path = process.argv[2] || 'index.html';
const html = readFileSync(path, 'utf8');
const bytes = Buffer.byteLength(html, 'utf8');
const lines = html.split('\n').length;

const MAX_BYTES = 3_400_000;
const MAX_LINES = 800;

let prev = null;
try {
  const prevHtml = execSync(`git show HEAD:${path}`, { encoding: 'utf8', maxBuffer: 16_000_000, stdio: ['ignore', 'pipe', 'ignore'] });
  prev = { bytes: Buffer.byteLength(prevHtml, 'utf8'), lines: prevHtml.split('\n').length };
} catch (e) { /* no previous build to compare against */ }

const problems = [];
if (bytes > MAX_BYTES) problems.push(`size ${bytes} bytes is over the ${MAX_BYTES} limit for a minified page`);
if (lines > MAX_LINES) problems.push(`${lines} lines is over the ${MAX_LINES} limit for a minified page`);

const summary = {
  path, bytes, lines,
  previous: prev,
  verdict: problems.length ? 'FAIL' : 'ok'
};
console.log(JSON.stringify(summary, null, 1));

if (problems.length) {
  console.error('\nBUILD FAILED: the built page is not the minified build.');
  for (const p of problems) console.error('  - ' + p);
  console.error('\nThis is what a skipped minify step looks like: build/minify.mjs did not run after');
  console.error('build/assemble.py, so index.html still carries the readable source. Run the whole build:');
  console.error('  npm run build');
  process.exit(1);
}
