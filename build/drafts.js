/* ================= drafts =================
   A draft is what the lookup found: a real paper, a real page, and the numbers
   read out of that page. It is the owner's working material, not a publication.

   Three rules this file keeps, and one it does not enforce on its own:

   1. A draft is never in this page's bytes. build/assemble.py does not fold
      drafts in, the repository does not carry them, and no build artifact
      contains one. If you are reading the page source, there is nothing here.
   2. The page asks Firestore for drafts only after the signed-in account is
      the owner's, and it drops the answer for any other account.
   3. A draft that does not say status "draft" and counts_as_published false is
      refused rather than displayed.

   The enforcement is not this file. It is the Firestore rule on the drafts and
   draft_pages collections: read only for the owner's verified address, write
   from no client at all. A browser that is not the owner is refused by the
   server before a draft is sent, so rules 1 and 2 are about what the page does
   with an answer it is allowed to have. */

var DRAFTS=[];
var DRAFTS_REFUSED=0;
var DRAFTS_UID='lk3FDH4cuWfVkdPDWSKG9TY9G4q2';
/* signed-out | signing-in | loading | ready | not-owner | error */
var DRAFTS_STATE='signed-out';
var DRAFTS_ERROR='';
var DRAFTS_EMAIL='';

/* The web config is public by design: it names the project, and the rules are
   what decide who reads what. No service account, no key, nothing secret. */
var VF_FB={apiKey:"AIzaSyDuOuwNd2pd2f27wMavPYIt2WNy5nm7oGA",
           authDomain:"veraform-5dc23.firebaseapp.com",
           projectId:"veraform-5dc23"};
var VF_SDK='https://www.gstatic.com/firebasejs/12.7.0/';

/* The page's own config, published by the loader. The draft app is the same web
   app as the page (same project, same app id) under a different instance name,
   so it takes the page's config rather than a second copy of it. Without the
   app id the App Check token exchange asks for apps/undefined and is refused,
   and every read here hangs waiting for a token that never comes. */
function draftsConfig(){
  var pub=(typeof window!=='undefined'&&window.__vfAppConfig)||null;
  return pub||VF_FB;
}

/* One accepted draft, or null. The shape check is the guard the old embedded
   block had, kept because the store is now a network answer rather than a
   build step. */
function draftAccept(d){
  if(!d || d.status!=='draft' || d.counts_as_published!==false){ DRAFTS_REFUSED++; return null; }
  d.page=d.page||{};
  return d;
}

var _draftsFB=null;
function draftsFirebase(){
  if(_draftsFB) return _draftsFB;
  _draftsFB=Promise.all([
    import(VF_SDK+'firebase-app.js'),
    import(VF_SDK+'firebase-app-check.js'),
    import(VF_SDK+'firebase-auth.js'),
    import(VF_SDK+'firebase-firestore.js')
  ]).then(function(m){
    var app=m[0].initializeApp(draftsConfig(),'drafts');
    /* App Check is per app instance, and the page's instance covers the page's
       own app only. Without one of its own, every read from this app goes out
       with a sign-in token and no App Check token, and the store refuses it.
       The key is the page's, published by the loader, so it is not written out
       twice. */
    try{
      var key=(typeof window!=='undefined'&&window.__vfAppCheckSiteKey)||'';
      if(key && m[1].initializeAppCheck && m[1].ReCaptchaEnterpriseProvider){
        m[1].initializeAppCheck(app,{provider:new m[1].ReCaptchaEnterpriseProvider(key),
                                    isTokenAutoRefreshEnabled:true});
      }
    }catch(e){}
    return {app:app, auth:m[2].getAuth(app), db:m[3].getFirestore(app), api:m[2], fs:m[3]};
  });
  return _draftsFB;
}

function draftsIsOwner(u){
  return !!(u && String(u.uid||'')===DRAFTS_UID);
}

/* Read the store. Every document is {slug, record, has_image}. The record is
   the draft as the lookup wrote it; the page image, when there is one, is a
   second document, so one big image cannot push a draft over a document limit. */
function draftsFetch(f){
  var fs=f.fs, db=f.db;
  return fs.getDocs(fs.collection(db,'drafts')).then(function(snap){
    var rows=[];
    snap.forEach(function(doc){
      var data=doc.data()||{};
      /* the document id is the draft's slug; keep it, because the record inside
         the document does not carry one */
      rows.push({id:String(doc.id||data.slug||''), slug:data.slug, record:data.record, has_image:data.has_image});
    });
    return Promise.all(rows.map(function(row){
      /* the record in the store has no slug of its own: draftFromStoreDoc puts
         the document's id back on it before anything reads it */
      var d=draftAccept(draftFromStoreDoc(row));
      if(!d) return null;
      if(d.page) delete d.page.image_data;
      if(row.has_image){
        return fs.getDoc(fs.doc(db,'draft_pages',String(row.slug||''))).then(function(ps){
          if(ps.exists()) d.page.image_data=(ps.data()||{}).image||null;
          return d;
        }).catch(function(){ return d; });
      }
      return d;
    }));
  }).then(function(list){
    DRAFTS=list.filter(Boolean);
    DRAFTS_STATE='ready';
    draftSyncButton();
    openDrafts('drafts');
  });
}

function draftsSignIn(){
  DRAFTS_STATE='signing-in'; DRAFTS_ERROR='';
  openDrafts('drafts');
  draftsFirebase().then(function(f){
    var provider=new f.api.GoogleAuthProvider();
    return f.api.signInWithPopup(f.auth,provider).then(function(res){
      var u=res&&res.user;
      DRAFTS_EMAIL=String((u&&u.email)||'');
      if(!draftsIsOwner(u)){
        DRAFTS_STATE='not-owner';
        openDrafts('drafts');
        return f.api.signOut(f.auth);
      }
      DRAFTS_STATE='loading';
      openDrafts('drafts');
      return draftsFetch(f);
    });
  }).catch(function(e){
    DRAFTS_STATE='error';
    DRAFTS_ERROR=String((e&&(e.code||e.message))||e);
    openDrafts('drafts');
  });
}

/* Called when the sheet is opened and nothing is known yet: a session that is
   still alive (or a redirect coming back) settles here, so he does not sign in
   twice in one browser. */
function draftsResume(){
  draftsFirebase().then(function(f){
    return f.api.onAuthStateChanged(f.auth,function(u){
      if(draftsIsOwner(u) && DRAFTS_STATE!=='ready' && DRAFTS_STATE!=='loading'){
        DRAFTS_STATE='loading';
        openDrafts('drafts');
        draftsFetch(f);
      }
    });
  }).catch(function(){});
}

function draftSyncButton(){
  var b=document.getElementById('btnDrafts');
  var n=document.getElementById('draftsN');
  if(!b) return;
  b.hidden=false;
  /* the count is shown at zero like My saved APIs': a control that carries its
     zero tells the reader the list is empty, and one that drops its number
     reads as a control with nothing behind it */
  if(n){ n.textContent=String(DRAFTS.length); n.hidden=false; }
}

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

/* The read itself: the composition the reader took off the page, with the
   page's own words beside every number. A layer is a row of its own, because a
   layered tablet prints the same ingredient once per layer and flattening them
   would put three actives in one formula. */
function draftReadBlock(x){
  var r=x.result;
  if(!r||!r.rows||!r.rows.length){
    return '<div class="iidp">The reader ran and returned no rows'
      +(r&&r.note?(': '+esc(String(r.note))):'')+'.</div>';
  }
  var h='';
  if(r.state==='extracted-total-mismatch'){
    h+='<div class="msg" style="border-color:#ed313e;color:#8a1017"><b>The rows do not add up to the total the page prints.</b> Both numbers are below, as printed. Nothing was adjusted, and this draft cannot become a record until a person resolves the difference.</div>';
  }
  var cols=(r.columns||[]);
  h+='<div class="iidp">Read from the page\u2019s text layer. Column <b>'+esc(String(r.selected))+'</b> of '+esc(String(cols.length))+' printed formulation'+(cols.length===1?'':'s')
    +(cols.length>1?(' ('+cols.map(function(c){return esc(String(c.label))+' '+esc(String(c.strength_mg))+' mg';}).join(' \u00b7 ')+')'):'')
    +'. '+(r.selected_because?(esc(String(r.selected_because)).charAt(0).toUpperCase()+esc(String(r.selected_because)).slice(1)):'')
    +'. Each row\u2019s quote is the whole printed line; the number in the mg column is the one that sits under '+esc(String(r.selected))+' on that line.</div>';

  var order=[], by={};
  (r.rows||[]).forEach(function(row){ var k=row.layer||''; if(!by[k]){by[k]=[];order.push(k);} by[k].push(row); });
  var multi = order.length>1 || (order[0]||'')!=='';
  order.forEach(function(k){
    if(k) h+='<div class="sec">'+esc(k)+'</div>';
    h+='<table class="mbt fmt"><thead><tr><th style="width:20%">Component</th><th style="width:15%">Role*</th><th class="num" style="width:8%">% w/w</th><th class="num" style="width:9%">mg / tablet</th><th style="width:40%">Quote from the page</th></tr></thead><tbody>';
    by[k].forEach(function(row){
      h+='<tr><td class="nm">'+esc(String(row.name))+'</td><td>'+esc(String(row.role||''))+'</td>'
        +'<td class="num">'+(row.percent_ww==null?'-':esc(String(row.percent_ww)))+'</td>'
        +'<td class="num">'+esc(String(row.mg_per_tablet))+'</td>'
        +'<td style="font-size:11px;color:var(--muted);white-space:normal;word-break:break-word">'+esc(String(row.quote||''))+'</td></tr>';
    });
    h+='</tbody></table>';
  });

  var t=r.totals||{}, q=r.quote_check||{}, st=r.strength||{};
  h+='<table class="provt"><tbody>';
  h+='<tr><th>Rows add up to</th><td>'+esc(String(t.computed))+' mg</td></tr>';
  h+='<tr><th>Total the page prints</th><td>'+(t.printed==null?'none printed':esc(String(t.printed))+' mg')+'</td></tr>';
  h+='<tr><th>Check</th><td>'+(t.match===true?'the rows add up to the printed total':(t.match===false?'<b>they do not add up</b>':'nothing to check against'))+'</td></tr>';
  var sel=(r.formulations||[]).filter(function(f){return f.label===r.selected;})[0]||{};
  h+='<tr><th>Strength on the page</th><td>'+(st.printed==null?'not printed':esc(String(st.printed))+' mg'+(sel.strength_from?(' \u00b7 '+esc(String(sel.strength_from))):''))+'</td></tr>';
  h+='<tr><th>Every number quoted</th><td>'+esc(String(q.verbatim||0))+' of '+esc(String(q.rows||0))+' rows found verbatim in the page\u2019s text layer</td></tr>';
  h+='<tr><th>What the read cost</th><td>'+esc(String(((r.cost||{}).model_calls)||0))+' model call(s)'+(r.reader?(' \u00b7 '+esc(String(r.reader))):'')+'</td></tr>';
  h+='</tbody></table>';
  h+='<div class="iidp" style="font-size:11.5px;color:var(--muted)">% w/w is this tool\u2019s arithmetic on the printed mg and the printed total weight, not a figure the page prints. Every mg and every quote above is the page\u2019s own. * Role is this tool\u2019s label for an ingredient name, not a word the page prints; a name it does not know gets no label. '+(multi?'Layers are kept as the page prints them, one row each. ':'')+'It is still a draft: a person checks it against the page above before it can become a record.</div>';
  (r.warnings||[]).forEach(function(w){
    h+='<div class="msg warn" style="border-color:#f0dca6;background:#fffaef;color:#6b4c00">'+esc(String(w))+'</div>';
  });
  return h;
}


/* Approving is a request, not a write. The page cannot write to the store - the
   rules close every collection to clients - and it cannot open a pull request
   either. What it can do is carry his decision to the one place that can: a
   GitHub issue with a label the promotion workflow listens for. That workflow
   re-reads this draft from the store, runs every check again, and opens the
   pull request; he merges it. Nothing here publishes anything, and nothing
   here is trusted as evidence: the issue is a request, and the draft itself is
   the evidence. */
var VF_REPO='seif-elsharkawy/veraform';
function draftIssueUrl(d, kind){
  var s=d.source||{}, p=d.page||{}, x=d.extraction||{}, r=x.result||{}, t=r.totals||{}, q=r.quote_check||{};
  var slug=String(d.slug||'');
  var body=[
    'Draft: '+slug,
    '',
    'API: '+String(d.api||''),
    'Paper: '+String(s.title||'')+' ('+String(s.doi||'no DOI')+')',
    'Page: '+String(p.number||'?')+' of '+String(p.of_pages||'?')+', table "'+String(p.table_caption||'')+'"',
    'Rows: '+String((r.rows||[]).length)+', totals '+String(t.computed)+' mg against '+String(t.printed)+' mg printed, quotes '+String(q.verbatim||0)+' of '+String(q.rows||0)+' verbatim',
    '',
    kind==='reject'
      ? 'I looked at this draft and do not want it promoted.'
      : 'I read the page and the rows on this card and accept them as the record.',
    '',
    'Opened from the draft card.'
  ].join('\n');
  var title=(kind==='reject'?'Reject draft: ':'Approve draft: ')+slug;
  return 'https://github.com/'+VF_REPO+'/issues/new?labels='+(kind==='reject'?'reject-draft':'approve-draft')
    +'&title='+encodeURIComponent(title)+'&body='+encodeURIComponent(body);
}
function draftApproveBlock(d){
  var h='';
  h+='<div class="sec">Accept or reject</div>';
  h+='<div class="iidp">Approving publishes nothing by itself. It opens a request that runs every check on this card again and prepares a pull request with the record in it. The record reaches the tool when you merge that pull request, and not before.</div>';
  h+='<div class="verbar" style="display:flex;gap:8px;flex-wrap:wrap">';
  h+='<a class="btn" target="_blank" rel="noopener" style="background:#12313f;color:#ffffff;border:1px solid #12313f;padding:9px 16px;border-radius:8px;font:600 13px/1.2 inherit;text-decoration:none" href="'+esc(draftIssueUrl(d,'approve'))+'">Approve and prepare the pull request</a>';
  h+='<a class="btn ghost" target="_blank" rel="noopener" style="color:#12313f;background:#ffffff;border:1px solid #c9d6e2;padding:9px 16px;border-radius:8px;font:600 13px/1.2 inherit;text-decoration:none" href="'+esc(draftIssueUrl(d,'reject'))+'">Reject this draft</a>';
  h+='</div>';
  return h;
}

function draftHtml(d){
  var s=d.source||{}, p=d.page||{}, x=d.extraction||{}, e=d.evidence||{};
  var h='<div class="draftrec">';
  h+='<div><b style="font-size:15px">'+esc(draftSlugSafe(d.api))+'</b> <i class="pmk draft">Draft</i></div>';
  h+='<div class="draftbanner"><b>This is not a record.</b> No person has approved it, it is not one of the '+_recTotal()+' records the tool ships, it is not counted as published anywhere in this tool, and no calculation reads it. It becomes a record only when the paper on this page is checked and the numbers are read out of it.</div>';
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
  } else if(x.state==='extracted'||x.state==='extracted-total-mismatch'){
    h+=draftReadBlock(x);
  } else if(x.state==='needs-model'){
    h+='<div class="msg warn" style="border-color:#f0dca6;background:#fffaef;color:#6b4c00"><b>No numbers were read from this page.</b> '+esc(String(x.note||'This page needs a model call and no key is configured.'))+'</div>';
  } else {
    h+='<div class="iidp">Extraction state: '+esc(String(x.state||'unknown'))+'.</div>';
  }
  if(e.excerpt){
    h+='<div class="sec">The passage around the API name</div>';
    h+='<div class="iidp" style="white-space:pre;overflow-x:auto;font-size:12px;background:#faf9f8;border:1px solid var(--line);border-radius:8px;padding:8px 10px">'+esc(e.excerpt)+'</div>';
  }
  h+=draftApproveBlock(d);
  h+='<div class="iidp" style="margin-top:8px;font-size:11.5px;color:var(--muted)">Found '+esc(String(d.generated_at||''))+' by the lookup, from an open-access document only. Licence above is what the open-access record states; if it says not stated, check the document before anything of it is published.</div>';
  h+='</div>';
  return h;
}

/* Drafts and the searches that found nothing are two outcomes of the same
   lookup, so they are two views of one sheet rather than two rows in the Tools
   list. */
/* the record count is one number in this tool: the pills, the note, the empty
   pane, the empty-search line and this copy all read the same list */
function _recTotal(){ try{ return (typeof DATA!=='undefined'&&DATA)?DATA.length:0; }catch(e){ return 0; } }
/* THE TAB BAR IS BOUND WHEREVER THE SHEET IS WRITTEN. It used to be bound only
   after the searches view was written, so from the view a reader actually
   arrives in - the drafts view - both tabs were inert: pressing "Searches that
   found nothing" changed nothing at all. */
function bindDraftTabs(){
  /* ONE DELEGATED LISTENER, REGISTERED ONCE. Binding the tab bar per branch
     missed the branch that matters most: the signed-in owner with the drafts
     read, which ends the function without a bind, so the searches tab was
     inert for the owner while it worked for a signed-out reader. A single
     listener on the document cannot be missed by a branch, present or future. */
  if(bindDraftTabs.done) return;
  bindDraftTabs.done=true;
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('[data-dv]'):null;
    if(b&&b.closest&&b.closest('#draftTabs')){ openDrafts(b.getAttribute('data-dv')); }
  },true);
}
/* registered at load, not on first use: the signed-in owner's first open lands
   in the branch that ends without a bind, so a listener registered lazily would
   never be there for exactly the reader who needs it. */
bindDraftTabs();
function openDrafts(view){
  view=view||'drafts';
  var tabs='<div class="seg" id="draftTabs" style="margin:0 0 10px">'+
    '<button type="button" class="sbtn'+(view==='drafts'?' on':'')+'" data-dv="drafts">Drafts</button>'+
    '<button type="button" class="sbtn'+(view==='searches'?' on':'')+'" data-dv="searches">Searches that found nothing</button></div>';
  if(view==='searches'){
    var list=demandRanked(), h2='';
    h2+='<div class="iidp">Searches on this device that found nothing, most searched first. A name is written here only when you press Enter on it, never while you type. Only the words and a timestamp are kept, on this device alone. Any row can be deleted.</div>';
    if(!list.length) h2+='<div class="iidp">Nothing recorded yet.</div>';
    else {
      h2+='<div class="verbar"><button type="button" class="btn ghost" data-demclear="1">Clear all</button></div>';
      h2+='<table class="mbt fmt"><thead><tr><th>Search</th><th class="num">Times</th><th>Last</th><th></th></tr></thead><tbody>';
      list.forEach(function(x){ h2+='<tr><td class="nm">'+esc(x.q)+'</td><td class="num">'+esc(x.n||1)+'</td><td>'+esc(String(x.last||'').slice(0,16).replace('T',' '))+'</td><td class="num"><button type="button" class="btn ghost" data-demdel="'+esc(x.k)+'">Delete</button></td></tr>'; });
      h2+='</tbody></table>';
    }
    var asks=asksAll();
    h2+='<h3 style="margin-top:14px">Questions sent to the owner</h3>';
    if(!asks.length) h2+='<div class="iidp">None yet.</div>';
    else asks.slice().reverse().forEach(function(a){
      h2+='<div class="refsub" style="margin-top:6px"><b>'+esc(a.text)+'</b><div class="tcite">'+esc(a.at||'')+
        (a.contact?(' &middot; contact left: '+esc(a.contact)):' &middot; no contact left')+
        (a.sent?' &middot; sent':(' &middot; '+(a.queued?'queued, will retry':'kept on this device')))+'</div></div>';
    });
    openSheet('Drafts \u2014 not published', tabs+h2);
    bindDraftTabs();
    Array.prototype.forEach.call(document.querySelectorAll('[data-demdel]'),function(b){
      b.onclick=function(){ demandDelete(b.getAttribute('data-demdel')); openDrafts('searches'); };
    });
    var c=document.querySelector('[data-demclear]');
    if(c) c.onclick=function(){ demandClear(); openDrafts('searches'); };
    return;
  }
  var h=tabs;
  if(DRAFTS_STATE==='signed-out' || DRAFTS_STATE==='signing-in'){
    h+='<div class="iidp">Drafts are the owner\u2019s working material: papers the lookup found and the numbers read off their pages, before any person has approved them. They are not in this page, not in the repository, and not in any build. Signing in as the owner is the only way to see them, and any other account is refused by the store itself rather than by this page.</div>';
    h+='<div class="verbar"><button type="button" class="btn" style="background:#12313f;color:#ffffff;border:1px solid #12313f;padding:9px 16px;border-radius:8px;font:600 13px/1.2 inherit" id="draftSignIn"'+(DRAFTS_STATE==='signing-in'?' disabled':'')+'>'+(DRAFTS_STATE==='signing-in'?'Signing in\u2026':'Sign in as the owner')+'</button></div>';
    openSheet('Drafts \u2014 the owner\u2019s', h);
    bindDraftTabs();
    var sb=document.getElementById('draftSignIn');
    if(sb && DRAFTS_STATE!=='signing-in') sb.onclick=draftsSignIn;
    return;
  }
  if(DRAFTS_STATE==='loading'){
    h+='<div class="iidp">Reading the drafts the workflow stored for this account\u2026</div>';
    openSheet('Drafts \u2014 the owner\u2019s', h);
    bindDraftTabs();
    return;
  }
  if(DRAFTS_STATE==='not-owner'){
    h+='<div class="iidp">Signed in as <b>'+esc(DRAFTS_EMAIL||'another account')+'</b>. This account does not see drafts: they are kept for the owner account only.</div>';
    openSheet('Drafts \u2014 the owner\u2019s', h);
    bindDraftTabs();
    return;
  }
  if(DRAFTS_STATE==='error'){
    h+='<div class="msg" style="border-color:#ed313e;color:#8a1017"><b>The drafts could not be read.</b> '+esc(DRAFTS_ERROR||'The store did not answer.')+'</div>';
    h+='<div class="verbar"><button type="button" class="btn ghost" style="color:#12313f;background:#ffffff;border:1px solid #c9d6e2;padding:9px 16px;border-radius:8px;font:600 13px/1.2 inherit" id="draftSignIn">Try again</button></div>';
    openSheet('Drafts \u2014 the owner\u2019s', h);
    bindDraftTabs();
    var rb=document.getElementById('draftSignIn');
    if(rb) rb.onclick=draftsSignIn;
    return;
  }
  if(!DRAFTS.length){
    h+='<div class="iidp">No drafts stored for this account. A draft appears here when the workflow\u2019s lookup finds an open-access paper about an API that is not in the '+_recTotal()+'.</div>';
  } else {
    h+='<div class="iidp">'+DRAFTS.length+' draft'+(DRAFTS.length===1?'':'s')+' waiting. A draft is what the lookup found, not what the tool knows: it is not one of the '+_recTotal()+' records, it is not counted as published, and no calculation reads it.</div>';
    DRAFTS.forEach(function(d){ h+=draftHtml(d); });
  }
  if(DRAFTS_REFUSED) h+='<div class="msg" style="border-color:#ed313e;color:#8a1017">'+DRAFTS_REFUSED+' draft file(s) were refused: a draft that claims to count as published is not shown at all.</div>';
  openSheet('Drafts \u2014 the owner\u2019s', h);
}

/* The button is the way in for the owner and says nothing to anyone else: it
   carries no count until a draft has actually been read for this account. */
(function(){
  var b=document.getElementById('btnDrafts');
  if(!b) return;
  draftSyncButton();
  b.onclick=function(){
    if(DRAFTS_STATE==='signed-out'){ openDrafts('drafts'); draftsResume(); return; }
    openDrafts('drafts');
  };
})();
