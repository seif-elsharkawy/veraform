/* The seven menu documents as real pages.
   One source of truth: the same builders that fill the sheet in index.html fill
   these pages. The build opens the built page, calls each builder, and writes
   what the sheet shows into its own .html file. No document text lives here, so
   a change to a document changes the sheet and the page alike. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'index.html');
const html = fs.readFileSync(SRC, 'utf8');
const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');

const DOCS = [
  { fn: 'openChecklist',  slug: 'what-to-gather-first' },
  { fn: 'openExcRef',     slug: 'excipients' },
  { fn: 'openSources',    slug: 'sources-and-quality' },
  { fn: 'openSrcRec',     slug: 'how-a-record-is-built' },
  { fn: 'openTests',      slug: 'self-checks' },
  { fn: 'aboutSheet',     slug: 'about-this-tool' },
  { fn: 'askOpen',        slug: 'help-and-feedback' }
];

const PAGE_CSS = `
.docpage{background:#f6f8fa;color:#12202b;margin:0}
.docbar{position:sticky;top:0;z-index:20;background:#152633;color:#fff;display:flex;align-items:center;gap:12px;padding:11px 18px;flex-wrap:wrap}
.docbar a{color:#cfe0ea;text-decoration:none;font:600 13px/1.2 system-ui,sans-serif}
.docbar a:hover{color:#fff;text-decoration:underline}
.docbar .dbbrand{color:#fff;font-weight:800;font-size:15px}
.docbar .dbsep{color:#5d7488}
.docbar .dbhere{color:#fff;font-weight:700;font-size:13px}
.docbar .dbback{margin-left:auto;border:1px solid rgba(255,255,255,.35);border-radius:8px;padding:7px 11px}
.docwrap{max-width:900px;margin:0 auto;padding:26px 18px 40px}
.docwrap h1{font-size:27px;line-height:1.15;letter-spacing:-.02em;margin:0 0 6px;font-weight:800;color:#12202b}
.doclede{color:#5a6b78;font-size:13.5px;margin:0 0 20px}
.doctoc{border:1px solid #dde5ea;background:#fff;border-radius:10px;padding:12px 16px;margin:0 0 22px}
.doctoc b{display:block;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:#5a6b78;margin:0 0 7px}
.doctoc ol{margin:0;padding-left:20px;font-size:13.5px;line-height:1.65}
.doctoc.doctoc-long ol{max-height:330px;overflow:auto;padding-right:8px}
.doctoc a{color:#0b62d6;text-decoration:none}
.doctoc a:hover{text-decoration:underline}
.docmain{background:#fff;border:1px solid #dde5ea;border-radius:12px;padding:22px 24px 26px;overflow-x:auto}
.docmain h2{font-size:19px;margin:26px 0 8px;letter-spacing:-.01em}
.docmain h2:first-child{margin-top:0}
.docmain h3{font-size:16px;margin:22px 0 7px}
.docmain h4{font-size:14px;margin:18px 0 6px}
.docmain p,.docmain li{font-size:13.8px;line-height:1.6;color:#243642}
.docfoot{max-width:900px;margin:0 auto;padding:0 18px 40px;color:#5a6b78;font-size:12px;line-height:1.6}
.docfoot a{color:#0b62d6}
.docnone{color:#5a6b78;font-size:13.5px;margin:10px 0 0}
.docmain [hidden]{display:none!important}
@media (max-width:520px){.docwrap{padding:18px 12px 40px}.docmain{padding:14px 12px 18px}.docmain h2{font-size:17px}.docbar{padding:10px 12px;gap:9px}.docwrap h1{font-size:22px}}
`;

fs.writeFileSync(path.join(ROOT, 'docs.css'), styles + '\n' + PAGE_CSS);

const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1000, height: 900 } });
await page.route('**', r => r.request().url().startsWith('file://') ? r.continue() : r.abort());
await page.goto('file://' + SRC, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(2500);

const written = [];
for (const d of DOCS) {
  const ok = await page.evaluate(fn => {
    try {
      if (fn === 'askOpen') { window.askOpen('', null); return true; }
      if (fn === 'openSrcRec') { window.SRCREC.open(null); return true; }
      if (typeof window[fn] === 'function') { window[fn](); return true; }
      return false;
    } catch (e) { return false; }
  }, d.fn);
  await page.waitForTimeout(900);
  if (d.fn === 'aboutSheet') {
    /* the owner sign-in only means anything inside the app; on its own page the
       form would be a dead control, so it is replaced by a sentence that says
       where the owner view lives. Nothing else on the page changes. */
    await page.evaluate(() => {
      const bd = document.getElementById('sheetBody'); if (!bd) return;
      const form = bd.querySelector('.askform'); if (form) form.remove();
      const note = document.createElement('div');
      note.className = 'iidp';
      note.textContent = 'The owner view lives inside the app: signing in there reads the questions people leave and the log of searches that found nothing, and nothing else. ';
      const door = document.createElement('a');
      door.href = 'index.html#owner=1';
      door.textContent = 'Open the maintainer sign-in';
      door.style.fontWeight = '700';
      note.appendChild(door);
      bd.appendChild(note);
    });
    await page.waitForTimeout(200);
  }
  const got = await page.evaluate(() => {
    const t = document.getElementById('sheetTitle'), bd = document.getElementById('sheetBody'), sh = document.getElementById('sheet');
    return { title: t ? t.textContent.trim() : '', body: bd ? bd.innerHTML : '', open: sh ? !sh.hidden : false };
  });
  await page.evaluate(() => { try { window.closeSheet(); } catch (e) {} });
  await page.waitForTimeout(200);
  if (!ok || !got.body) { console.error('EMPTY', d.slug, ok, got.open); continue; }

  /* headings and section markers get ids so the contents list can point at them */
  let n = 0;
  const seen = [];
  let body = got.body.replace(/<(h[2-4])([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (!text || text.length > 90) return m;
    const own = /id="([^"]+)"/.exec(attrs);
    n++;
    const id = own ? own[1] : 's' + n;
    seen.push({ id, text });
    /* a heading that already has an id keeps it: adding a second id attribute
       leaves the first in force and the contents link pointing at nothing */
    return own ? `<${tag}${attrs}>${inner}</${tag}>` : `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
  });
  if (seen.length < 4) {
    body = body.replace(/<div class="sec"([^>]*)>/g, (m, attrs) => {
      n++; seen.push({ id: 's' + n, text: '' });
      return `<div class="sec"${attrs} id="s${n}">`;
    });
    /* a section marker's own label is its first short line of text */
    const labels = [...body.matchAll(/<div class="sec"[^>]*id="(s\d+)"[^>]*>\s*(?:<b>)?([^<]{3,70})/g)];
    for (const m of labels) { const hit = seen.find(x => x.id === m[1]); if (hit && !hit.text) hit.text = m[2].replace(/\s+/g, ' ').trim().replace(/[:.]$/, ''); }
  }
  const tocItems = seen.filter(x => x.text).slice(0, 22);
  /* the record-standard page brings its own jump list with its own anchors, so it
     does not also get this one: two contents lists with the same four labels, one
     of them pointing nowhere, is worse than none */
  const hasOwnJump = /class="srjump"/.test(body);
  const toc = (!hasOwnJump && tocItems.length >= 4)
    ? '<nav class="doctoc' + (tocItems.length > 12 ? ' doctoc-long' : '') + '" aria-label="Contents"><b>On this page</b><ol>' + tocItems.map(h => `<li><a href="#${h.id}">${h.text}</a></li>`).join('') + '</ol></nav>'
    : '';

  const title = got.title || d.slug;
  let out = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} - Veraform</title>
<link rel="stylesheet" href="docs.css">
</head>
<body class="docpage">
<header class="docbar">
  <a class="dbbrand" href="index.html">Veraform</a>
  <span class="dbsep">/</span>
  <span class="dbhere">${title}</span>
  <a class="dbback" id="backRecord" href="index.html" hidden>Back to the record</a>
</header>
<main class="docwrap">
  <h1>${title}</h1>
  <p class="doclede">Part of the Veraform formulation workspace. The text here is the tool's own; it does not change a value, a source or a proposal label in any record.</p>
  ${toc}
  <div class="docmain">${body}</div>
</main>
<footer class="docfoot">
  <p>A personal decision-support tool. Not validated software, not a regulatory document, and every formula it prints is a starting point for a trial.</p>
</footer>
<script>
(function(){
  try{
    var f=new URLSearchParams(location.search).get('from');
    if(f){ var a=document.getElementById('backRecord'); a.href='index.html'+f; a.hidden=false; }
  }catch(e){}
})();
/* The sheets carried their own filters, which ran inside the app. On a page they
   are wired here, against the same markup, so a reader can still narrow the
   list. Nothing in the document text changes; the filter only hides rows. */
(function(){
  var main=document.querySelector('.docmain'); if(!main) return;
  function norm(s){ return (s||'').toLowerCase(); }
  var exq=main.querySelector('#exq'), items=main.querySelectorAll('.exitem');
  if(exq&&items.length){
    var none=document.createElement('p'); none.className='docnone'; none.textContent='Nothing matches that filter.'; none.hidden=true;
    if(items[0].parentNode) items[0].parentNode.insertBefore(none,items[0]);
    var applyEx=function(){
      var q=norm(exq.value).trim(), n=0;
      Array.prototype.forEach.call(items,function(it){ var hit=!q||norm(it.textContent).indexOf(q)>=0; it.hidden=!hit; if(hit) n++; });
      none.hidden=!!n;
    };
    exq.addEventListener('input',applyEx); applyEx();
  }
  var sr=main.querySelectorAll('.srec'), find=main.querySelector('#srFind'), btns=main.querySelectorAll('[data-sf]');
  if(sr.length&&(find||btns.length)){
    var f='all';
    var applySr=function(){
      var q=norm(find&&find.value).trim(), n=0;
      Array.prototype.forEach.call(sr,function(c){
        var badge=((c.querySelector('.sbadge')||{}).textContent||'');
        var okB=f==='all'||(f==='pub'&&/published/i.test(badge))||(f==='start'&&/starting/i.test(badge));
        var okQ=!q||norm(c.textContent).indexOf(q)>=0;
        c.hidden=!(okB&&okQ); if(okB&&okQ) n++;
      });
      var nEl=document.getElementById('srNone'); if(nEl) nEl.hidden=!!n;
    };
    if(find) find.addEventListener('input',applySr);
    Array.prototype.forEach.call(btns,function(b){ b.addEventListener('click',function(){
      f=b.getAttribute('data-sf')||'all';
      Array.prototype.forEach.call(btns,function(x){ x.classList.toggle('on',x===b); });
      applySr();
    }); });
    applySr();
  }
})();
</script>
</body>
</html>`;
  /* The Help and feedback page is the only route from the site to the person
     who maintains it, so its Send button has to send. The sending code lives in
     the app, where the sheet, the rules and the account are; this page hands
     the words over to that same sheet instead of growing a second sender that
     could drift from it. */
  let extra = '';
  if (d.slug === 'help-and-feedback') {
    extra = `<script>
(function(){
  var btn=document.getElementById('ask_send');
  if(!btn) return;
  btn.className='btn btn-primary';
  btn.addEventListener('click',function(ev){
    ev.preventDefault();
    var t=document.getElementById('ask_text'), c=document.getElementById('ask_contact'), out=document.getElementById('ask_out');
    var text=t?String(t.value||'').trim():'';
    if(text.length<3){ if(out) out.innerHTML='<div class="tcite">Write a few words first.</div>'; return; }
    var u='index.html#ask='+encodeURIComponent(text);
    if(c&&String(c.value||'').trim()) u+='&contact='+encodeURIComponent(String(c.value).trim());
    window.location.href=u;
  });
})();
</script>`;
  }
  if (extra) out = out.replace('</body>', extra + '\n</body>');
  /* the excipients page is static: it cannot host the records view, so its control
     is a link to the one renderer, carrying the excipient to open on. */
  if (d.slug === 'excipients') {
    out = out.replace(/<button[^>]*id="exToRecs"[^>]*>[^<]*<\/button>/,
      '<a class="btn" id="exToRecs" href="index.html#exc=' + encodeURIComponent('magnesium stearate') + '">Records that use an excipient</a>');
  }
  fs.writeFileSync(path.join(ROOT, d.slug + '.html'), out);
  written.push({ slug: d.slug, title, kb: Math.round(out.length / 1024), toc: tocItems.length });
}
await b.close();
console.log(JSON.stringify(written, null, 1));
