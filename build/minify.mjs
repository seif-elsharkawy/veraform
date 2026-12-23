import { readFileSync, writeFileSync } from 'fs';
import { minify } from 'terser';

// post-build: minify the inline JS and CSS of the built page. The source in
// build/ stays readable and commented; only the served file is minified.
const path = process.argv[2] || 'index.html';
let html = readFileSync(path, 'utf8');
const before = html.length;
let jsBefore = 0, jsAfter = 0, blocks = 0, failed = [];

// inline <script> blocks without src, skipping application/json data blocks
const scriptRe = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;
const jobs = [];
html = html.replace(scriptRe, (m, attrs, body) => {
  if (/type\s*=\s*["']application\/json/i.test(attrs)) return m;
  if (!body.trim()) return m;
  const tok = `@@SCRIPT_${jobs.length}@@`;
  jsBefore += body.length; blocks++;
  jobs.push({ tok, body });
  return `<script${attrs}>${tok}</script>`;
});

for (const j of jobs) {
  try {
    const out = await minify(j.body, {
      compress: { passes: 2, drop_console: false },
      mangle: true,          // cross-block globals keep their names
      toplevel: false,
      format: { comments: false }
    });
    jsAfter += out.code.length;
    html = html.replace(j.tok, () => out.code);
  } catch (e) {
    failed.push(e.message.slice(0, 120));
    html = html.replace(j.tok, () => j.body);
  }
}

// CSS: comments, then collapse whitespace around punctuation
html = html.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (m, attrs, css) => {
  const min = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
  return `<style${attrs}>${min}</style>`;
});

writeFileSync(path, html);
console.log(JSON.stringify({
  htmlKB_before: Math.round(before / 1024), htmlKB_after: Math.round(html.length / 1024),
  jsKB_before: Math.round(jsBefore / 1024), jsKB_after: Math.round(jsAfter / 1024),
  blocks, failed
}));
