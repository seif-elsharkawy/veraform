/* ================= drafts =================
   A draft is what the lookup found: a real paper, a real page, and no numbers
   read out of it yet. It is not one of the 35 records, it is not counted
   anywhere, and no calculation reads it. The only way a draft becomes a record
   is a person approving it outside this file, after which it is rebuilt in as
   a record with its source.

   The rule this file enforces: a draft carries status "draft" and
   counts_as_published false. Anything else is refused, not displayed. */

var DRAFTS=[];
var DRAFTS_REFUSED=0;
(function(){
  var el=document.getElementById('drafts');
  if(!el) return;
  var raw=[];
  try{ raw=JSON.parse(el.textContent||'[]'); }catch(e){ raw=[]; }
  if(!Array.isArray(raw)) raw=[];
  raw.forEach(function(d){
    if(!d || d.status!=='draft' || d.counts_as_published!==false){ DRAFTS_REFUSED++; return; }
    DRAFTS.push(d);
  });
})();

function draftSlugSafe(s){ return String(s==null?'':s); }

function draftSourceRows(d){
  var s=d.source||{}, p=d.page||{};
  var rows=[
    ['Document', s.title],
    ['Journal', s.journal],
    ['Publisher', s.publisher],
    ['Year', s.year],
    ['DOI', s.doi],
    ['Open-access status', s.oa_status],
    ['Licence', s.license ? s.license : 'not stated by the open-access record'],
    ['Found via', (s.found_via||[]).join(', ')],
    ['Page', p.number ? ('page '+p.number+' of '+p.of_pages) : null],
    ['Table on that page', p.table_caption]
  ];
  var h='<table class="provt"><tbody>';
  rows.forEach(function(r){
    if(r[1]==null || r[1]==='') return;
    h+='<tr><th>'+esc(String(r[0]))+'</th><td>'+esc(String(r[1]))+'</td></tr>';
  });
  h+='</tbody></table>';
  return h;
}

function draftHtml(d){
  var s=d.source||{}, p=d.page||{}, x=d.extraction||{}, e=d.evidence||{};
  var h='<div class="draftrec">';
  h+='<div><b style="font-size:15px">'+esc(draftSlugSafe(d.api))+'</b> <i class="pmk draft">Draft</i></div>';
  h+='<div class="draftbanner"><b>This is not a record.</b> No person has approved it, it is not one of the 35, it is not counted as published anywhere in this tool, and no calculation reads it. It becomes a record only when the paper on this page is checked and the numbers are read out of it.</div>';
  if(s.title) h+='<div class="iidp" style="margin-top:6px"><b>'+esc(s.title)+'</b></div>';
  h+='<div class="sec">Source</div>'+draftSourceRows(d);
  if(p.image_data){
    h+='<div class="sec">The page it rests on</div>';
    if(p.why_this_page && p.why_this_page.length) h+='<div class="iidp">Chosen because it carries: '+esc(p.why_this_page.join(', '))+'.</div>';
    h+='<img class="draftimg" alt="Page '+esc(String(p.number))+' of the source document" src="'+p.image_data+'">';
    h+='<div class="iidp" style="font-size:11.5px;color:var(--muted)">Page '+esc(String(p.number))+' of '+esc(String(p.of_pages))+' from the open-access PDF'+(s.doi?', '+esc(s.doi):'')+'. The image is the paper\u2019s own page, not a reconstruction.</div>';
  } else if(p.image){
    h+='<div class="sec">The page it rests on</div><div class="iidp">Page '+esc(String(p.number))+' of '+esc(String(p.of_pages))+'. The image is stored with the draft as '+esc(p.image)+'.</div>';
  } else {
    h+='<div class="sec">The page it rests on</div>';
    h+='<div class="draftbanner">'+(p.image_withheld_reason ? esc(String(p.image_withheld_reason)) : 'Page '+esc(String(p.number))+' of '+esc(String(p.of_pages))+'. No image is kept for this draft.')+'</div>';
  }
  h+='<div class="sec">What was read</div>';
  if(x.state==='pending-model'){
    h+='<div class="msg warn" style="border-color:#f0dca6;background:#fffaef;color:#6b4c00"><b>No numbers were read from this page yet.</b> Reading the table needs a model call and a key. Until then this draft holds the paper, the page and the passage below, and nothing else.</div>';
  } else if(x.state==='extracted'){
    h+='<div class="iidp">The table on this page was read, and every number in it carries a quote. It is still a draft: a person has to check it against the page above before it can become a record.</div>';
  } else {
    h+='<div class="iidp">Extraction state: '+esc(String(x.state||'unknown'))+'.</div>';
  }
  if(e.excerpt){
    h+='<div class="sec">The passage around the API name</div>';
    h+='<div class="iidp" style="white-space:pre-wrap;font-size:12px;background:#faf9f8;border:1px solid var(--line);border-radius:8px;padding:8px 10px">'+esc(e.excerpt)+'</div>';
  }
  h+='<div class="iidp" style="margin-top:8px;font-size:11.5px;color:var(--muted)">Found '+esc(String(d.generated_at||''))+' by the lookup, from an open-access document only. Licence above is what the open-access record states; if it says not stated, check the document before anything of it is published.</div>';
  h+='</div>';
  return h;
}

function openDrafts(){
  var h='';
  if(!DRAFTS.length){
    h+='<div class="iidp">No drafts. A draft appears here when the lookup finds an open-access paper about an API that is not in the 35.</div>';
  } else {
    h+='<div class="iidp">'+DRAFTS.length+' draft'+(DRAFTS.length===1?'':'s')+' waiting. A draft is what the lookup found, not what the tool knows: it is not in the 35, it is not counted as published, and no calculation reads it.</div>';
    DRAFTS.forEach(function(d){ h+=draftHtml(d); });
  }
  if(DRAFTS_REFUSED) h+='<div class="msg" style="border-color:#ed313e;color:#8a1017">'+DRAFTS_REFUSED+' draft file(s) were refused: a draft that claims to count as published is not shown at all.</div>';
  openSheet('Drafts \u2014 not published', h);
}

(function(){
  var b=document.getElementById('btnDrafts');
  if(!b) return;
  var n=document.getElementById('draftsN');
  if(n) n.textContent=String(DRAFTS.length);
  b.hidden = DRAFTS.length===0;
  b.onclick=openDrafts;
})();
