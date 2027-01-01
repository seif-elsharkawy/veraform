/* ==========================================================================
   API Formulation Tool v10 - scientific layer for the screens
   Adapters from the stored rows to the engine, the mass-balance and audit
   rendering, the provenance system, formula versions and the studio.
   Loaded after engine.js and prov.js, before app.js.
   ========================================================================== */

/* ---------------- origin labels ---------------- */
var ORIGIN_CLASS={reference:'ref',literature:'lit',user:'usr',theoretical:'theo'};
function originBadge(o,extra){
  var lbl=(ENG.ORIGIN[o]||ENG.ORIGIN.theoretical);
  return '<span class="obadge '+ORIGIN_CLASS[o]+'">'+esc(lbl)+(extra?' \u00b7 '+esc(extra):'')+'</span>';
}
function f2(x){ return (x==null||!isFinite(x))?'-':(Math.round(x*100)/100).toFixed(2); }

/* ---------- one copy of the markup every record shape shares ----------
   The card is drawn by three renderers - the formula renderer in app.js, the
   documented-composition renderer and the topical-gel renderer here - and each
   of them used to write its own copy of the card's head, of a summary cell, of
   the cautions list and of the trial form. The same fix then had to be found and
   made in every copy. These four builders are the one copy: a shape supplies
   only the part that actually differs, which is the list of chips it carries,
   the words in a summary cell, or the readings it asks for. Everything below
   returns exactly the bytes the three renderers used to write, so the page is
   unchanged; what changes is that a change to any of them is made once. */
function vfSumCell(v,lab){ return '<div class="sumcell"><b>'+v+'</b><span>'+lab+'</span></div>'; }
/* ---------- one row of a composition table ----------
   Both composition tables - the tablet's and the gel's - print a row the same
   way: a name cell that carries the row's role and the arithmetic that reached
   its figures, two figure cells, and a trailing cell that says where the figure
   came from and whether it sits inside the band its source states. What differs
   between a tablet and a gel is the basis the figures are taken over and what
   the trailing cell has to prove, so that is all a caller supplies: the columns
   are the shape's own and they stay the shape's own.

   vfCalcLine is the one place that says, for one row, how its number was
   reached: the input, the basis, the arithmetic, any conversion, and the
   result. A gel states it over a batch; a tablet states it over the tablet
   weight. The sentence for each basis is written once here, so a change to how
   a figure is explained is made once and reaches every record of that form. */
function vfCalcLine(o){
  o=o||{};
  var line;
  if(o.basis==='batch'){
    if(o.isWater){
      /* the remainder row reads in the same order as every other row: the
         input, the basis, the arithmetic, the result - and the result in both
         columns the row prints, so the sentence and the cells beside it agree */
      line='q.s.: '+fmt(o.batch)+' g minus the other rows ('+f2(o.others)+' g) = '+f2(o.amount)+' g, which is '+f2(o.pct)+'% of the batch \u00b7 basis: the remainder of the batch, computed from the rows above it, not typed';
    } else {
      line=f2(o.pct)+'% \u00d7 '+fmt(o.batch)+' g \u00f7 100 = '+f2(o.amount)+' g';
      if(o.isActive) line+=' = '+f2(o.pct*10)+' mg/g';
      line+=' \u00b7 basis: weight percentage of the batch'+(o.isActive?' \u00b7 conversion: % w/w \u2192 mg/g (\u00d710), the same figure in another unit':' \u00b7 conversion: none');
    }
  } else if(o.basis==='tablet'){
    /* A tablet's figures are taken over the tablet weight, and the two columns
       do not always come from the same place: the mass may be the document's
       while the percentage is this tool's division of it. The line says which,
       because a reader who cannot tell a document's figure from the tool's is
       the reader this card exists to protect. Where the document prints both
       and they disagree, the line does not say it again in its own words: it
       points at the Check column, which carries the two figures and the gap
       between them. */
    var _w=(o.weightLabel||'tablet weight');
    var _tw=fmt(o.tw)+' mg';
    /* A weight this tool summed from the quantified rows is not a tablet weight
       the document prints, and a row must not call it one: the phrase says what
       the number is, so the basis line and the card's own statement that the
       tablet weight is unknown cannot disagree. */
    var _over=o.twPhrase||('its '+_tw+' '+_w);
    if(o.isRemainder){
      line='q.s.: the difference to the '+_tw+' '+_w+' = '+fmt(o.amount)+' mg \u00b7 basis: the remainder, computed from the rows above it, not typed';
    } else if(o.mismatch){
      line=f2(o.pct)+'% and '+fmt(o.amount)+' mg, as the document prints both \u00b7 basis: the document\u2019s two figures at its '+_tw+' '+_w+' \u00b7 the Check column says how far apart they are';
    } else if(o.owner==='arith'){
      line=fmt(o.amount)+' mg \u00f7 '+_tw+' \u00d7 100 = '+f2(o.pct)+'% \u00b7 basis: the record\u2019s mass over '+_over+', divided here \u00b7 conversion: none';
    } else {
      /* the product is shown at two decimals and the figure the row prints is
         named beside it when the two differ: the columns are printed at the
         precision the document states them, and an equation that rounded its
         own answer would read as an arithmetic error on a card whose whole job
         is that a reader can check it. Rounding is not an error here, and the
         line says which number is the printed one. */
      /* the product is printed at the precision the row prints its mass, so the
         line reproduces the column beside it rather than a second figure a
         reader would have to reconcile. A row whose two printed figures really
         disagree is not this branch: it is the mismatch branch above, which
         points at the Check column where the gap is stated. */
      line=f2(o.pct)+'% \u00d7 '+_tw+' \u00f7 100 = '+fmt(o.amount)+' mg \u00b7 basis: the percentage '+(o.owner==='user'?'you entered':'the document prints')+', over '+_over+' \u00b7 conversion: none';
    }
  } else return '';
  return '<div class="refsub calc" data-calc="1">'+esc(line)+'</div>';
}
function vfCompRow(o){
  o=o||{};
  var name=(o.nameHtml!=null)?o.nameHtml:(esc(o.name)+(o.role?'<div class="refsub">'+o.role+'</div>':''));
  if(o.calc) name+=o.calc;
  var tds='';
  (o.cells||[]).forEach(function(c){ tds+='<td class="'+c.cls+'">'+c.html+'</td>'; });
  return '<tr'+(o.attrs?(' '+o.attrs):'')+'><td class="nm">'+name+'</td>'+tds+
    '<td'+(o.tailCls?(' class="'+o.tailCls+'"'):'')+'>'+(o.tail||'')+'</td></tr>';
}
/* the head of a card: the wrapper, the name, and the line under it. A record
   with a second API prints it beside the name, a reader's own entry says so, and
   a documented composition carries neither. */
function vfCardHead(a,o){
  o=o||{};
  var h='<div class="card'+(o.extraClass?(' '+o.extraClass):'')+'">';
  h+='<h2>'+esc(a.name)+(o.own?' <span class="ownbadge">your entry</span>':'')+(o.plus||'')+'</h2>';
  h+='<p class="sub">'+esc(a.cls)+(o.subExtra||'')+'</p>';
  return h;
}
/* the cautions, as list items. The formula card names each caution's source in
   the sentence (evCautionHtml), the gel card prints the record's own HTML where
   it has one and the plain sentence where it has not. */
function vfCautionsItems(a,o){
  o=o||{};
  var out='', html=a.cautionsHTML||null;
  if(html&&html.length){ html.forEach(function(t){ out+='<li>'+String(t)+'</li>'; }); return out; }
  (a.cautions||[]).forEach(function(c,i){
    if(o.cite){
      var _c=null; try{ _c=(typeof evCautionHtml==='function')?evCautionHtml(a,i,c):null; }catch(e){ _c=null; }
      out+='<li>'+(_c||esc(c))+'</li>';
    } else out+='<li>'+esc(c)+'</li>';
  });
  return out;
}
/* the trial form: the head and the foot are the same on every form. A gel asks
   for its own readings in between, and states its own confirmation sentence;
   that is all the two forms differ by. */
/* THE SENTENCE AND THE CONTROL THAT DECIDES IT.
   The trial goes to the tool's database by default, and the person saving it
   can keep it on their device instead. The sentence above the form says which
   of the two is about to happen, and it follows the control: a notice that says
   a copy is sent while the box says nothing is sent is the page contradicting
   itself on the one question the reader has to get right. */
/* HIS §15, THE SECOND HALF: a reading is a reading of one batch. The sentence
   prints wherever a trial result is displayed - the live verdict under the form,
   every saved trial in the manager, the two-trial comparison, and the printed
   trial sheet - and it is one string so the four cannot drift apart. */
var TRIAL_BATCH_LINE='These are measurements of this batch, not a prediction for another one.';
function trialBatchLineHTML(){ return '<div class="tcite" data-batchline="1">'+TRIAL_BATCH_LINE+'</div>'; }
var TRIAL_SHARE_SENT='This trial is saved in this browser, and a copy goes to this tool\u2019s database in Google Cloud: the record, the batch, your readings and the verdict, without your name, your email or your notes.';
var TRIAL_SHARE_LOCAL='This trial is saved in this browser only, and nothing is sent to this tool\u2019s database: no copy leaves this device.';
/* ---- the kind each pre-filled trial row carries -------------------------
   The trial table pre-fills the batch from the formula, and the reader's
   question at that moment is the one Composition answers row by row: is this
   number a document's, or this tool's proposal? The answer is taken from the
   composition table as it stands in the page, not recomputed from the formula:
   a gel's composition table is built from the record's stored formula and a
   tablet's from the engine's own rows, in a different order and with rows the
   other does not carry, so a second computation would be a second thing to
   disagree with the card. Components are matched by the name a reader reads,
   never by position. Two rules:
     - a component the composition table does not carry, or carries with no
       kind, gets nothing under its input. A fallback ("No source", "No band for
       this row") is not a kind and is never printed here;
     - the chip is the composition row's own element, class and word, so the two
       tables cannot be styled or worded apart, and it prints the way that chip
       already prints. */
/* The one word each kind is printed with, wherever a kind chip is drawn from a
   record's own table. Finer words win where a record carries them (SPC, Monograph,
   Guideline, Manufacturer, Patent, Paper), because a formulator reading the trial
   sheet needs to know what kind of document the number came from; DOCUMENT and
   DERIVED stand only where the record carries nothing finer, and the derived word
   does not name a document type at all: the card's own source-naming pass rewrites
   the word "document" to the record's noun ("derived from the patent" on a patent
   record), so a label that named one would print differently on every record.
   Sentence case here,
   and the chip's own CSS uppercases it, so the screen and the print sheet read
   the same. */
var KIND_ONE_WORD={
  leaflet:'SPC', monograph:'Monograph', guideline:'Guideline', manufacturer:'Manufacturer',
  patent:'Patent', paper:'Paper', proposal:'This tool\u2019s proposal', remainder:'Remainder',
  document:'Document', derived:'Derived'
};
/* the word a composition marker prints, mapped back to the kind it names. The
   marker's data attribute is coarser than its word - a tablet's row read from a
   patent carries data-rowstate="document" and prints PATENT - so the word is read
   first and the attribute is only the fallback. */
var KIND_FROM_WORD={
  document:'document', proposal:'proposal', derived:'derived', patent:'patent', paper:'paper',
  spc:'leaflet', monograph:'monograph', 'handbook monograph':'monograph', guideline:'guideline',
  manufacturer:'manufacturer', remainder:'remainder'
};
function trialKindFill(){
  try{
    var card=document.querySelector('#card .card')||document.querySelector('#card');
    if(!card) return 0;
    var tbl=card.querySelector('[data-trialentry] table.tbt');
    if(!tbl) return 0;
    var norm=function(s){
      return String(s==null?'':s).replace(/\s+/g,' ').trim().toLowerCase()
        .replace(/\s*\([^)]*\)$/,'').trim();
    };
    /* the component's name is the first text the cell prints, before any tag,
       trace button, marker or note: a cell also carries "this tool's arithmetic",
       a calculation line and a band note, and a name assembled by stripping
       classes picked up those words and stopped matching the trial row. */
    var nameOf=function(td){
      var out='';
      Array.prototype.forEach.call(td.childNodes,function(n){
        if(out) return;
        if(n.nodeType===3){ var t=String(n.nodeValue||'').replace(/\s+/g,' ').trim(); if(t) out=t; }
      });
      if(!out) out=td.textContent.replace(/\s+/g,' ').trim();
      return out;
    };
    /* one entry per component: the marker the composition row prints for it */
    var map={};
    Array.prototype.forEach.call(card.querySelectorAll('table.mbt tbody tr'),function(tr){
      var td=tr.querySelector('td.nm')||tr.querySelector('td');
      if(!td) return;
      var pm=td.querySelector('.pmk[data-rowstate]');
      var rk=tr.querySelector('.rkind[data-kind]');
      var el=pm||rk;
      if(!el) return;
      var word=String(el.textContent||'').replace(/\s+/g,' ').trim();
      var kind=KIND_FROM_WORD[word.toLowerCase()]||
               String(el.getAttribute('data-kind')||el.getAttribute('data-rowstate')||'').toLowerCase();
      if(!kind||/^(none|noband|named|label)$/.test(kind)) return;
      var label=KIND_ONE_WORD[kind];
      if(!label) return;
      var nm=norm(nameOf(td));
      if(!nm||map[nm]) return;
      map[nm]={kind:kind,label:label};
    });
    var filled=0;
    Array.prototype.forEach.call(tbl.querySelectorAll('tbody tr'),function(tr){
      var inp=tr.querySelector('input.pct[data-name]');
      var slot=tr.querySelector('[data-tkslot]');
      if(!inp||!slot) return;
      slot.innerHTML='';
      slot.removeAttribute('data-tkind');
      var hit=map[norm(inp.getAttribute('data-name'))];
      if(!hit) return;
      var s=document.createElement('span');
      /* one class, so one text-transform: the chip CSS uppercases every kind on
         screen and the print sheet keeps the chip's border and word, whichever
         table the kind came from */
      s.className='rkind '+hit.kind;
      s.setAttribute('data-kind',hit.kind);
      s.textContent=hit.label;
      slot.appendChild(s);
      slot.setAttribute('data-tkind',hit.kind);
      filled++;
    });
    return filled;
  }catch(e){ return 0; }
}
window.trialKindFill=trialKindFill;
function vfTrialFormHead(a,list){
  var h='<div class="trialentry" data-trialentry="1">';
  h+='<p class="tshare" data-sharenotice="1">'+TRIAL_SHARE_SENT+'</p>';
  h+='<label class="tkeep"><input type="checkbox" id="t_localonly" data-tlocalonly="1"> Keep this trial on this device only: nothing is sent to the tool\u2019s database.</label>';
  h+='<h3>Record your trial</h3>';
  h+='<p class="tintro">The batch as made, pre-filled from the composition above. Change only what you changed at the bench: one variable per trial, so the result can be attributed.</p>';
  h+='<div class="trow"><b>Trial number</b> <input id="t_num" class="tin num" value="'+(list.length+1)+'"></div>';
  /* the pre-filled number is only half of what a reader needs: Composition
     marks every row with the kind of source its level is, and this table was
     showing the same levels with no kind at all, so a reader could not tell a
     document's figure from this tool's proposal in the one place they are about
     to be copied onto a batch sheet. The slot below each input is filled after
     the card is in the page, from the composition table's own row for that
     component (trialKindFill): the two tables are built from different data on
     different shapes - a gel from its stored formula, a tablet from the
     engine's own rows - so recomputing here would be a second thing to be
     wrong. A component the composition table does not carry, or carries with no
     kind, gets nothing under its input. */
  /* a capsule record keeps its formula in the capsule block, not in a.formula:
     this table read only a.formula, so the three records whose formula lives
     there opened a trial form with an empty batch and nothing to work from.
     Same rows, same columns (name, role, percentage). */
  var rows=(a.formula&&a.formula.length)?a.formula:((a.capsule&&a.capsule.formula)||[]);
  h+='<table class="tbt"><thead><tr><th>Component</th><th class="num">% w/w as made</th></tr></thead><tbody>';
  rows.forEach(function(r,i){
    h+='<tr><td class="nm">'+esc(r[0])+'<div class="refsub">'+esc(r[1]||'')+'</div></td>'+
       '<td class="num"><input class="tin pct" data-i="'+i+'" data-name="'+esc(r[0])+'" value="'+f2(r[2])+'">'+
       '<div class="refsub" data-tkslot="1" style="margin-top:3px"></div></td></tr>';
  });
  h+='</tbody></table>';
  return h;
}
function vfTrialFormFoot(a,list,confirmText,entriesHtml){
  var h='';
  /* THE BATCH, AND WHO RAN IT. Three things a trial is compared on and the
     engine never reads: how big the batch was, who made it, and what the
     person who made it concluded. They are recorded with the trial, printed
     with it in the manager, and written to the export; they are not in the
     copy sent to the database, because firestore.rules caps that document at
     the nineteen keys cfPayload sends and none of these is one of them. The
     trial cannot be edited after it is saved, so this is where they are said. */
  var _defBatch=(a&&a.gel&&a.gel.batch!=null)?String(a.gel.batch):'';
  h+='<div class="tsub">The batch, and who ran it</div><div class="tgrid">';
  h+='<label>Batch size<input id="t_batchqty" class="tin" value="'+esc(_defBatch)+'" placeholder="e.g. 500"></label>';
  h+='<label>Batch size unit<select id="t_batchunit"><option value="">-</option><option value="g">g</option><option value="kg">kg</option><option value="tablets">tablets</option><option value="capsules">capsules</option><option value="mL">mL</option><option value="L">L</option></select></label>';
  h+='<label class="wide">Operator<input id="t_operator" class="tin" placeholder="who ran the batch"></label>';
  h+='<label class="wide">Your conclusion<input id="t_conclusion" class="tin" placeholder="what you concluded from this batch, in your own words"></label>';
  h+='</div>';
  h+='<div class="tcite">The batch size, the operator and your conclusion are kept on this device and written to the export. They are not in the copy sent to the database, and they are not read by the engine: the verdict is the engine\u2019s, the conclusion is yours.</div>';
  h+='<label class="tnotes">Notes<input id="t_notes" placeholder="what you saw at the bench"><div class="tcite">Stored and printed with the entry. The engine does not read this field: nothing here is interpreted as a cause.</div></label>';
  /* HIS POINT SEVEN NAMES MANUFACTURING OBSERVATIONS SEPARATELY FROM NOTES.
     Notes holds what the reader thinks; this holds what the batch did while it
     was being made - the order things went in, what the mixing looked like, what
     changed at which step - which is what a second person needs to repeat the
     batch or to explain a difference between two of them. Recorded and printed,
     never read by the engine, and not in the copy sent to the database. */
  h+='<label class="tnotes">Manufacturing observations<input id="t_mfgobs" placeholder="what the batch did while it was being made: the order of addition, the mixing, what it looked like at each step"><div class="tcite">Stored and printed with the entry, like Notes. The engine does not read this field, and it is not in the copy sent to the database.</div></label>';
  /* the confirmation carries the cloud clause in its own span: with the box
     ticked nothing is sent, so the clause is not true of that trial and goes */
  /* the sentence is one span: the label is a flex row for the box, and a bare
     span beside the text became a second column and split the sentence in two */
  h+='<label class="tconfirm"><input type="checkbox" id="t_confirm" data-tconfirm="1"> <span class="tclabel">'+confirmText+
     ' A saved trial cannot be edited or deleted from this page<span data-tcloudclause="1">, and the copy sent to the maintainer cannot be recalled</span>.</span></label>';
  h+='<div class="tbtns"><button type="button" class="btn" data-trialsave="1" disabled>Save this trial</button><button type="button" class="btn ghost" data-trialexport="1">Export trial history</button></div><div class="small" data-twhy="1" style="margin:6px 0 0">Save this trial stays disabled until you tick the box above: a saved trial cannot be edited or deleted from this page.</div><div id="t_result"></div>';
  if(list.length){
    h+='<div class="thist"><b>'+list.length+' trial'+(list.length>1?'s':'')+' recorded on this record</b>';
    if(entriesHtml) h+=entriesHtml+'</div>';
  }
  return h;
}
function originOfApi(a){ return a&&a.user?'user':'reference'; }

/* ==========================================================================
   WHAT KIND OF FORMULA A RECORD CARRIES
   Every built-in record states its own basis in one sentence, and that
   sentence is printed with the classification so a reader can check the class
   against the record's own words. The class is not inferred from a source's
   name and no source is invented here. Each entry quotes the phrase in the
   record that puts it in its class; a test fails if the phrase is no longer in
   the record's basis sentence.
   ========================================================================== */
var BASIS_CLASS={
  published:{key:'published',label:'Published formula, used as stated',cls:'pub',
    what:'The percentages in this row are the published formula\'s own figures, for the product and the tablet weight the sentence names.'},
  adapted:{key:'adapted',label:'Published formula, adapted by this tool',cls:'ada',
    what:'The formula comes from the document the sentence names, and this tool changed it in the way that sentence describes. The figures are not that document\'s figures as printed.'},
  starting:{key:'starting',label:'Typical starting range, not a published formula',cls:'start',
    what:'These percentages are a typical starting range written by this tool around the excipient list of the document the record cites. No document states these numbers as a quantitative formula.'},
  unclassified:{key:'unclassified',label:'Formula basis not stated',cls:'un',
    what:'The record does not say what kind of formula this is, and this tool will not guess.'},
  incomplete:{key:'incomplete',label:'Citation incomplete',cls:'inc',
    what:'The source record behind this row is missing a field it needs: a document, an edition, a page, a table or a link. The record cannot claim a published formula until that field is filled, so it does not.'},
  docgap:{key:'docgap',label:'Documented composition, gap published',cls:'dg',
    what:'The document lists the excipients, publishes amounts for the peptide and for the enhancer only, publishes no quantitative composition for the product, and this tool proposes none.'},
  user:{key:'user',label:'Your own entry',cls:'usr',
    what:'These figures were entered by you, with the source you gave.'}
};
var BASIS_TABLE={
  paracetamol:{cls:'published',quote:'used as printed'},
  metformin:{cls:'adapted',quote:'the percentages in the first column are this tool\u2019s arithmetic on the paper\u2019s masses'},
  ibuprofen:{cls:'published',quote:'exactly as reported for a 200 mg / 360 mg tablet'},
  diclofenac:{cls:'published',quote:'coating levels as tested in that study'},
  metronidazole:{cls:'starting',quote:'percentages are a typical starting range'},
  omeprazole:{cls:'starting',quote:'typical starting range'},
  atorvastatin:{cls:'starting',quote:'percentages are a typical starting range'},
  losartan:{cls:'published',quote:'exactly as declared per tablet'},
  hctz:{cls:'starting',quote:'formula is a typical starting range'},
  ciprofloxacin:{cls:'starting',quote:'percentages are a typical starting range'},
  amoxicillin:{cls:'starting',quote:'percentages are a typical starting range'},
  azithromycin:{cls:'starting',quote:'percentages are a typical starting range'},
  berberine:{cls:'published',quote:'exactly as claimed for a 100 mg tablet'},
  vitamind3:{cls:'published',quote:'Published direct-compression formula'},
  amlodipine:{cls:'starting',quote:'percentages are a typical starting range'},
  cefixime:{cls:'starting',quote:'not a published quantitative formula'},
  cefuroxime:{cls:'starting',quote:'not a published quantitative formula'},
  levofloxacin:{cls:'starting',quote:'not a published quantitative formula'},
  clarithromycin:{cls:'starting',quote:'not a published quantitative formula'},
  doxycycline:{cls:'starting',quote:'not a published quantitative one'},
  bisoprolol:{cls:'starting',quote:'not a published quantitative formula'},
  carvedilol:{cls:'starting',quote:'not a published quantitative formula'},
  enalapril:{cls:'starting',quote:'not a published quantitative formula'},
  valsartan:{cls:'starting',quote:'not a published quantitative formula'},
  glimepiride:{cls:'starting',quote:'not a published quantitative formula'},
  sitagliptin:{cls:'starting',quote:'not a published quantitative formula'},
  empagliflozin:{cls:'starting',quote:'not a published quantitative formula'},
  ketoprofen:{cls:'starting',quote:'not a published quantitative formula'},
  celecoxib:{cls:'starting',quote:'not a published quantitative formula'},
  'celecoxib-200-tablet':{cls:'starting',quote:'the levels are typical starting levels for a 200 mg tablet'},
  esomeprazole:{cls:'starting',quote:'not a published quantitative formula'},
  pantoprazole:{cls:'starting',quote:'not a published quantitative formula'},
  rosuvastatin:{cls:'starting',quote:'not a published quantitative formula'},
  simvastatin:{cls:'starting',quote:'not a published quantitative formula'},
  cetirizine:{cls:'starting',quote:'not a published quantitative formula'},
  desloratadine:{cls:'starting',quote:'not a published quantitative formula'}
};
/* a basis sentence used to be able to point at a reference by number
   ("ref 3"), which meant a position in the registry. No record in this build
   writes one, and a position written into prose is exactly what this change
   removes, so the parser is gone rather than left as a fourth way to point at
   a source that nothing uses. A sentence that has to point at a document now
   cites it by name and lets numberReferences number it. */
function citedRefs(a){
  var out=[];
  ((a&&a.refs)||[]).forEach(function(ref){
    var meta=(typeof PROV!=='undefined')?PROV.source(ref):null;
    if(meta) out.push({id:ref,name:meta.name,url:meta.url,status:meta.status,patentNote:meta.patentNote||''});
  });
  return out;
}
/* every row of a record must carry a band that names a published source
   before the record may be called a proposal. A band with no source is not
   a band, and a proposal cannot stand on one. */
/* WHICH KINDS OF BAND SOURCE ARE A PUBLISHED DOCUMENT.
   A handbook monograph is one: the band is printed in a book with an edition and
a page, and a reader can look it up. The kind stays named "monograph", because
naming it anything else would send a reader to a guideline that does not exist;
what was wrong was that the proposal check kept its own list of acceptable kinds
and left this one out, so a card claimed that five cited bands had no published
source behind them. The answer now lives here, once, and every caller reads it
rather than keeping a list of its own. */
var PUBLISHED_BAND_KIND={guideline:1,patent:1,manufacturer:1,derived:1,paper:1,monograph:1,leaflet:1};
function bandKindIsPublished(kind){ return !!PUBLISHED_BAND_KIND[kind]; }
function unsourcedRows(a){
  var out=[];
  ((a&&a.formula)||[]).forEach(function(r){
    if(r[1]==='Active') return;
    var k=srcKind(r[8]);
    var claims=(r[5]!=null&&r[6]!=null);
    /* a band that names a published document is a band */
    if(bandKindIsPublished(k)) return;
    /* no band, and the row says why it has none: a filler's share is what the
       formula leaves, or the source does not cover this row. That is not an
       unsourced band, so it does not stop a proposal. */
    if((k==='remainder'||k==='noband')&&!claims) return;
    out.push(r[0]);
  });
  return out;
}
function proposalState(a){
  var u=unsourcedRows(a||{});
  return {allowed:u.length===0, rows:u};
}
/* Is the dose on screen different from the dose this record was written for?
   Only ever asked of the record that is open: another record's refDose has no
   bearing on the one being displayed. */
function doseAdapted(a){
  try{
    if(!a||!window.S||S.id!==a.id) return false;
    if(a.user) return false;
    if(a.doseMode==='fixed') return false;
    var ref=(typeof formDefaultDose==='function')?formDefaultDose(a,S.form||'tablet'):a.refDose;
    var d=(S.dose==null?null:Number(S.dose));
    if(ref==null||d==null||!isFinite(d)) return false;
    return Math.abs(d-Number(ref))>1e-6;
  }catch(e){ return false; }
}
/* Has the person set a tablet weight other than the record's own? The
   composition is then this tool's refit at their target, not the record's. */
function weightAdapted(a){
  try{
    if(!a||!window.S||S.id!==a.id) return false;
    if(a.user||a.kind==='docgap') return false;
    if(S.tw==null||a.tw==null) return false;
    return Math.abs(Number(S.tw)-Number(a.tw))>1e-6;
  }catch(e){ return false; }
}
/* Do the record's own stored figures stand for this request?

   They do at the record's own dose: the card prints what the record holds, and a
   record whose figures are a document's is refused at any other dose rather than
   print a refit over the document's table. They do not when the record carries
   no document's figures of its own - a starting range, a proposal - and the
   reader has asked for another dose: there is no document figure to print, the
   caption under the controls promises the formula is recomputed, and the rows
   are the allocation the engine has just computed. Every surface that prints a
   row's figure asks this one function, because a rule applied on the table and
   not on the tile above it is a card carrying two numbers for one quantity. */
function storedFiguresApply(a){
  try{
    if(!a) return true;
    /* a capsule record whose figures are a document's keeps its own column at
       every dose: allocating it would move the document's printed figures */
    if(typeof compFiguresAreDocumented==='function'&&compFiguresAreDocumented(a)) return true;
    var b=(typeof basisInfo==='function')?basisInfo(a):null;
    var cls=(b&&(b.rawCls||b.cls))||'';
    /* only a record whose figures are this tool's own starting figures moves.
       A document's are refused (tablet) or adapted (capsule) under their own
       rules, and a reader's own entry is theirs to keep. */
    if(cls!=='starting') return true;
    return !doseAdapted(a);
  }catch(e){ return true; }
}
window.storedFiguresApply=storedFiguresApply;
/* The record's own stored figure for row i of the rows this card prints, or null
   where this request prints something else. Position is the pairing: calcTablet
   puts the engine's rows back in the record's order before anything is drawn. */
function storedPairAt(a,rows,i){
  if(!storedFiguresApply(a)) return null;
  var f=(rows||[])[i];
  return (f&&(f[2]!=null||f[3]!=null))?[f[2],f[3]]:null;
}
window.storedPairAt=storedPairAt;
var ADAPTED_META={key:'adapted',label:'Published formula, adapted by this tool',cls:'ada',
  what:'The dose on screen is not the dose this record was written for, so the excipient percentages below are this tool\'s proportional refit inside the bands the document states. They are not the document\'s own figures. The document still names the bands, and the tablet weight is the recorded one.'};
function basisInfo(a){
  if(a&&a.user) return {cls:'user',rawCls:'user',meta:BASIS_CLASS.user,text:String(a.basis||''),docs:[],cited:[],quote:''};
  /* a documented composition is its own class, not an unclassified record: its
     card already says "Documented composition, gap published", and every surface
     that reads this function has to say the same thing or the census counts it
     under a name the card contradicts */
  if(a&&a.kind==='docgap') return {cls:'docgap',rawCls:'docgap',meta:BASIS_CLASS.docgap,text:String(a.basis||''),docs:[],cited:[],quote:''};
  var e=(a&&BASIS_TABLE[a.id])?BASIS_TABLE[a.id]:null;
  var cls=e?e.cls:'unclassified';
  /* the badge comes from the source record, not from this table: BASIS_TABLE
     now only supplies the record's own words for the quote */
  /* A promoted record carries its own source record: the registry in the build
     is written for the built-in records, and a record added from a reviewed draft
     is not in it, so without this the card said "formal basis not stated" about a
     record whose basis sentence names its document, its page and its table. */
  var _rec=(a&&a.srcRec)?a.srcRec:((window.SRCREC&&a)?window.SRCREC.get(a.id):null);
  /* the badge is derived by the registry's own rules, and only when the registry
     is loaded: a page without it (the engine check runs the page's code with no
     DOM) keeps the unclassified class instead of throwing */
  if(_rec&&window.SRCREC&&typeof window.SRCREC.derive==='function'){
    var _dv=window.SRCREC.derive(_rec);
    cls = _dv.badge==='Published'?'published':(_dv.badge==='Starting range'?'starting':'incomplete');
  }
  /* A published badge may only claim the document's figures while the numbers
     beside it are the document's figures. At any other dose the percentages
     have been refitted, so the badge says so. */
  var _dose=doseAdapted(a), _wt=weightAdapted(a);
  /* the record's own class, before the badge is adapted. A dose that is not the
     record's own is exactly what turns 'published' into 'adapted' below, so any
     caller that needs to know what the record *is* - not what the badge says at
     this moment - has to read this, or it can never see a published record at
     another dose. */
  var _recCls=cls;
  var _adapted=(cls==='published'&&(_dose||_wt));
  if(_adapted) cls='adapted';
  /* A record can print a document's own percentages while computing the masses
     itself at a different strength. Then the percentages are the document's and
     the masses are not, and the badge says adapted for the same reason it does
     when a dose is refitted: the numbers beside the badge are not all the
     document's. */
  /* a field written to hold a sentence must not reach the card as a boolean:
     a record that sets this flag true prints the badge, not the word 'true' */
  var _mtRaw=(_rec&&_rec.massesFromTool!=null)?_rec.massesFromTool:null;
  var _massTool=(typeof _mtRaw==='string'&&_mtRaw)?_mtRaw:'';
  if(cls==='published'&&_mtRaw) cls='adapted-mass';
  var _meta=(BASIS_CLASS[cls]||BASIS_CLASS.unclassified);
  if(_mtRaw){
    _meta={key:'adapted-mass',label:'Published formula, adapted by this tool',cls:'ada',
      what:'The percentages below are the document\'s own figures, printed unchanged. The masses are this tool\'s arithmetic at the strength on screen, not the document\'s own tablet weight.'+(_massTool?(' '+_massTool):'')+' The tablet has not been tested.'};
  }
  if(_adapted){
    _meta={key:'adapted',label:'Published formula, adapted by this tool',cls:'ada',
      what:(_wt&&!_dose
        ? 'The tablet weight on screen is not the weight this record was written for, so the excipient percentages below are this tool\'s proportional refit inside the bands the document states. They are not the document\'s own figures. The document still names the bands.'
        : (_wt&&_dose
          ? 'Neither the dose nor the tablet weight on screen is the one this record was written for, so the excipient percentages below are this tool\'s proportional refit inside the bands the document states. They are not the document\'s own figures. The document still names the bands.'
          : 'The dose on screen is not the dose this record was written for, so the excipient percentages below are this tool\'s proportional refit inside the bands the document states. They are not the document\'s own figures. The document still names the bands, and the tablet weight is the recorded one.'))};
  }
  return {cls:cls,rawCls:_recCls,meta:_meta,text:String((a&&a.basis)||''),
          docs:[],cited:citedRefs(a||{}),quote:e?e.quote:'',adapted:_adapted,doseAdapted:!!_adapted,weightAdapted:!!_wt};
}
document.addEventListener('click',function(e){
  var t=e.target;
  if(t&&t.classList&&t.classList.contains('srgo')&&window.SRCREC){
    var id=t.getAttribute('data-srid');
    if(id){
      /* the link carries the page as its href, for a reader without this script.
         With the script, the sheet is the answer: without preventDefault the
         browser navigated away in the same click, so the sheet opened and the
         page it opened on was gone before anyone saw it. */
      if(e&&e.preventDefault) e.preventDefault();
      window.SRCREC.open(id);
    }
  }
});
function basisBadge(a){
  var b=basisInfo(a);
  var ps=proposalState(a);
  if(b.cls==='start'&&/proposed/i.test(b.meta.label)&&!ps.allowed){
    return '<span class="obadge inc" data-basis="refused" data-proposal="refused">Proposal refused</span>';
  }
  /* the badge must say why it changed. When the weight on screen is not the
     record's, the percentages below have been refitted and the reader is
     entitled to see that where the claim is made, not only in the panel. */
  var _lbl=b.meta.label;
  if(b.weightAdapted) _lbl+=' \u00b7 the weight on screen was changed, so the percentages are refitted';
  return '<span class="obadge '+b.meta.cls+'" data-basis="'+esc(b.cls)+'">'+esc(_lbl)+'</span>';
}
/* the panel that stands next to the formula, where the number is */
function basisBlock(a){
  var b=basisInfo(a);
  var h='<div class="basisbox" data-basis="'+esc(b.cls)+'">'+basisBadge(a);
  h+='<div class="bt">'+esc(b.meta.what)+'</div>';
  if(b.text) h+='<div class="bq">The record\'s own words: \u201c'+esc(b.text)+'\u201d</div>';
  if(a&&a.changeNote) h+='<div class="bd" data-changenote="1" style="margin-top:4px"><b>What changed in this record, and why:</b> '+esc(a.changeNote)+'</div>';
  var _kinds={};((a&&a.formula)||[]).forEach(function(r){ if(r[1]!=='Active') { var k=srcKind(r[8]); _kinds[k]=(_kinds[k]||0)+1; } });
  function _kindPhrase(k,n){
    if(k==='noband') return n===1?'1 row with no band':n+' rows with no band';
    if(k==='none') return n===1?'1 row with no source':n+' rows with no source';
    if(k==='derived') return n===1?'1 row derived from the document':n+' rows derived from the document';
    if(k==='remainder') return n===1?'1 remainder':n+' remainders';
    var L=KIND_LABEL[k].toLowerCase();
    return n===1?(n+' '+L):(n+' '+L+'s');
  }
  var _kt=[];['guideline','monograph','manufacturer','patent','paper','derived','remainder','noband','none'].forEach(function(k){ if(_kinds[k]) _kt.push(_kindPhrase(k,_kinds[k])); });
  if(_kt.length) h+='<div class="bd" data-kinds="1" style="margin-top:4px"><b>Where this record\'s bands come from:</b> '+esc(_kt.join(', '))+'. Each row says which kind its own band is, and the kinds are not added together or treated as equivalent.</div>';
  var _ps=proposalState(a||{});
  if(!_ps.allowed){
    h+='<div class="bd" data-proposal="refused" style="margin-top:4px"><b>No proposal can be made from this record.</b> '+(_ps.rows.length===1?'1 of its rows carries':(_ps.rows.length+' of its rows carry'))+' a band with no published source behind it ('+esc(_ps.rows.slice(0,6).join(', '))+(_ps.rows.length>6?', and '+(_ps.rows.length-6)+' more':'')+'), so the record cannot carry a Proposed badge. The bands would have to name a guideline first.</div>';
  } else {
    /* a record with no band on any row has nothing for this sentence to say:
       "every band names a published source" is true and empty on it, so the
       line is not printed at all */
    var _banded=((a&&a.formula)||[]).filter(function(r){ return r[5]!=null&&r[6]!=null; }).length;
    if(_banded) h+='<div class="bd" data-proposal="allowed" style="margin-top:4px"><span class="small">Every band on this record names a published source, so a proposal can be made from it.</span></div>';
  }
  if(b.docs.length){
    h+='<div class="bd"><b>'+(b.cls==='starting'?'Excipient list from':'Document named')+':</b> ';
    h+=b.docs.map(function(d){ return (d.url?'<a href="'+esc(d.url)+'" target="_blank" rel="noopener">'+esc(d.name)+'</a>':esc(d.name))+(d.status?' <span class="small">('+esc(d.status)+')</span>':''); }).join('; ');
    h+='</div>';
  } else if(b.cited&&b.cited.length){
    /* each document is wrapped so the sentence can be put in number order once
       the numbers exist: the record's own reference list is not the order the
       card numbers them in, and a reader met [2], [3], [4] and only then [1] */
    h+='<div class="bd" data-citedrefs="1"><b>References this record cites:</b> ';
    h+=b.cited.map(function(d){ return '<span data-citeditem="1">'+(d.url?'<a href="'+esc(d.url)+'" target="_blank" rel="noopener">'+esc(d.name)+'</a>':esc(d.name))+(d.status?' <span class="small">('+esc(d.status)+(d.patentNote?' - '+esc(d.patentNote):'')+')</span>':'')+'</span>'; }).join('; ');
    h+='</div><div class="bd"><span class="small">The basis sentence names its document in words; the whole list of references is shown rather than one picked from it.</span></div>';
  } else if(!a.user){
    h+='<div class="bd"><span class="small">No document is named in the record\'s basis sentence.</span></div>';
  }
  /* a cited document that disagrees with itself: both figures printed, the
     contradiction named, and nothing picked or averaged */

/* ---- an example list as a table ------------------------------------------------
   One conflict in the records is not two figures that disagree: it is three
   example formulations printed as one paragraph, nine amounts per example. The
   numbers exist nowhere else, and a paragraph is not where a reader can compare
   them. This turns such a list into a table of the same numbers, one column per
   example, with a cell that says "not stated" where the document gives no value
   for that example - a blank cell in a table of amounts reads as zero. If the
   text does not parse cleanly the caller keeps the paragraph, so nothing is lost
   and nothing is invented. */
function exAmounts(txt, firstLabel){
  var t=String(txt||'').trim();
  if(!t) return null;
  var parts=[], m, re=/Example\s+(\d+)\s*:/g, marks=[];
  while((m=re.exec(t))) marks.push({n:m[1], i:m.index, end:re.lastIndex});
  if(marks.length){
    for(var i=0;i<marks.length;i++){
      parts.push({label:'Example '+marks[i].n, body:t.slice(marks[i].end, i+1<marks.length?marks[i+1].i:undefined)});
    }
  } else {
    parts.push({label:firstLabel||'This example', body:t});
  }
  var out=[], keys=[], display={};
  for(var k=0;k<parts.length;k++){
    var p=parts[k], b=p.body;
    var mc=/core\s*([\d.]+)/i.exec(b), mt=/coated\s*([\d.]+)/i.exec(b);
    var core=mc?mc[1]:null, coated=mt?mt[1]:null;
    /* the parenthetical that carries the core and coated weights is a note, not
       an ingredient: it comes out whole, whether or not it prints mg */
    b=b.replace(/\([^)]*\b(core|coated)\b[^)]*\)/gi,' ');
    b=b.replace(/\b(core|coated)\s*[\d.]+\s*(mg)?/gi,' ');
    var items={}, ok=true;
    b.split(',').forEach(function(seg){
      var q=seg.replace(/\s+/g,' ').replace(/^[\s;.]+|[\s;.]+$/g,'');
      if(!q) return;
      var mm=/^(.*?)\s+([\d.]+)\s*(?:mg)?$/.exec(q);
      if(!mm){ ok=false; return; }
      var name=mm[1].replace(/\s+/g,' ').trim();
      /* no merging of near-names: Example 2 prints "berberine hydrochloride" and
         Examples 3 and 4 print "berberine", so the table shows two rows rather
         than putting one document's word in the other's cell */
      var key=name.toLowerCase();
      if(!(key in display)){ display[key]=name; keys.push(key); }
      items[key]=mm[2];
    });
    if(!ok||!Object.keys(items).length) return null;
    out.push({label:p.label, items:items, core:core, coated:coated});
  }
  return {parts:out, keys:keys, display:display};
}
function exTable(parsed){
  var h='<div class="tblwrap"><table class="mbt exptab"><thead><tr><th>Ingredient (mg)</th>';
  parsed.parts.forEach(function(p){ h+='<th class="num">'+esc(p.label||'This example')+'</th>'; });
  h+='</tr></thead><tbody>';
  parsed.keys.forEach(function(k){
    h+='<tr><td class="nm">'+esc((parsed.display&&parsed.display[k])||k)+'</td>';
    parsed.parts.forEach(function(p){
      var v=p.items[k];
      h+='<td class="num">'+(v==null?'<span class="muted">not stated</span>':esc(v))+'</td>';
    });
    h+='</tr>';
  });
  h+='<tr class="totrow"><td class="nm">Core</td>';
  parsed.parts.forEach(function(p){ h+='<td class="num">'+(p.core==null?'<span class="muted">not stated</span>':esc(p.core))+'</td>'; });
  h+='</tr><tr class="totrow"><td class="nm">Coated tablet</td>';
  parsed.parts.forEach(function(p){ h+='<td class="num">'+(p.coated==null?'<span class="muted">not stated</span>':esc(p.coated))+'</td>'; });
  h+='</tr></tbody></table></div>';
  return h;
}

  var _srec=(window.SRCREC&&window.SRCREC.get&&a)?(window.SRCREC.get(a.id)||{}):{};
  var _dc=_srec.docConflicts||[];
  if(_dc.length){
    var _head=_srec.docConflictHead||'The cited document disagrees with itself.';
    var _tail=_srec.docConflictTail||'Both figures are printed; nothing is averaged and neither is picked.';
    h+='<div class="bd" data-docconflict="1" style="margin-top:4px"><b>'+esc(_head)+'</b> '+esc(_tail);
    h+='<ul class="cau" style="margin:4px 0 0">';
    _dc.forEach(function(c){
      var body;
      var _ex=null;
      if(c.a_label){
        /* if both sides parse as lists of amounts, print them as a table of the
           same numbers; otherwise the paragraph stays exactly as it was */
        var _p1=exAmounts(c.a||'', c.a_label), _p2=exAmounts(c.b||'', c.b_label);
        if(_p1&&_p2){
          _ex={parts:_p1.parts.concat(_p2.parts), keys:[], display:{}};
          [_p1,_p2].forEach(function(pp){
            Object.keys(pp.display||{}).forEach(function(k){ if(!(k in _ex.display)) _ex.display[k]=pp.display[k]; });
            pp.keys.forEach(function(k){ if(_ex.keys.indexOf(k)<0) _ex.keys.push(k); });
          });
        }
        body=esc(c.a_label)+': '+esc(c.a||'')+(c.b_label?'; '+esc(c.b_label)+': '+esc(c.b||''):'');
      } else {
        body='table: '+esc(c.table||'')+' Text: '+esc(c.text||'');
      }
      var _ef=String(c.effect||'');
      var _b=String(body).replace(/[\s,;]+$/,'');
      if(_ex){
        h+='<li><b>'+esc(c.what||'')+'</b>'+(c.a_label?(' &mdash; '+esc(c.a_label)+', '+esc(c.b_label||'')):'')+exTable(_ex)+(_ef?('<div class="small">'+esc(_ef)+'</div>'):'')+'</li>';
      } else {
        h+='<li><b>'+esc(c.what||'')+'</b> &mdash; '+_b+(_ef?((/[.!?]$/.test(_b)?' ':'. ')+esc(_ef)):'')+'</li>';
      }
    });
    h+='</ul></div>';
  }
  /* the salt convention, in the same place on every card that has one */
  if(a&&a.saltBasis){
    h+='<div class="bd" data-saltbasis="1" style="margin-top:4px"><b>Salt basis:</b> '+esc(a.saltBasis)+'</div>';
  }
  if(b.cls==='starting'){
    h+='<div class="bd"><span class="small">A document that lists which excipients a product contains is not a formula: it does not state how much of each. The amounts here are this tool\'s starting figures; each row says where its band comes from, and a row with no band from any document says that in so many words.</span></div>';
  } else if(b.cls==='adapted'){
    h+='<div class="bd"><span class="small">The percentages are therefore this tool\'s adaptation, not the source\'s printed formula. Where the source\'s own figures are available, the sentence says how they were changed.</span></div>';
  } else if(b.cls==='adapted-mass'){
    h+='<div class="bd"><span class="small">The percentages are the source\'s printed formula, unchanged; only the masses are this tool\'s arithmetic, because the record is shown at a strength the document does not itself print. The document\'s own strength and tablet weight are named in the sentence above.</span></div>';
  }
  if(b.doseAdapted){
    h+='<div class="bd" data-dose-adapted="1" style="margin-top:4px"><b>At this '+(b.weightAdapted?'dose and weight':'dose')+':</b> the excipient system is the reference one, refitted to a different drug share. The tablet has not been tested.</div>';
  } else if(b.cls==='incomplete'){
    h+='<div class="bd"><span class="small">A required field is empty on this record. It is shown with the gap rather than filled in to look finished.</span></div>';
  }
  if(window.SRCREC && window.SRCREC.get(a.id)){
    var _r=window.SRCREC.get(a.id), _d=window.SRCREC.derive(_r);
    h+='<div class="bd"><a class="mini srgo" href="how-a-record-is-built.html" data-srid="'+esc(a.id)+'">How a record is built</a>'
      /* The separate "Calculation trace" button is gone: it opened the same
         sheet as the row's own "i" buttons, which sit beside every step and are
         the more discoverable of the two. */
      +' <span class="small">'+esc(_d.badge)+' \u00b7 '+_d.checks.filter(function(c){return c.ok;}).length+' of '+_d.checks.length+' required fields present'
      +(window.SRCREC.get(a.id).verification?' \u00b7 '+(window.SRCREC.get(a.id).verification==='self-checked'?'self-checked':'not reviewed'):'')+'</span></div>';
  } else {
    /* A RECORD WITH NO SOURCE RECORD SAYS SO IN THE SAME PLACE. The line above
       is computed from the record's source record, and one published record
       (pregabalin) has none, so the block was simply absent there while every
       other published record printed its field count and self-check. Nothing is
       invented to fill the gap: the sentence states which check is not
       computed and why, and the record's own mark stays the record's. */
    h+='<div class="bd" data-nosrcrec="1"><a class="mini srgo" href="how-a-record-is-built.html">How a record is built</a>'
      +' <span class="small">No source record is held for this record, so the required-field count and the self-check line that the other published records print are not computed for it.</span></div>';
  }
  h+='</div>';
  return h;
}
/* a stored value that sits outside the range recorded for its own row, found
   from the record itself so it can be shown even when the formula is refused */
function storedRangeMismatch(a){
  var tw=(a&&a.tw)||0, out=[], bu=((a&&a.bandUnits)||{});
  ((a&&a.formula)||[]).slice(1).forEach(function(r){
    var ref=(r[3]!=null&&tw>0)?(r[3]/tw*100):r[2];
    var lo=r[5], hi=r[6];
    if(lo==null||hi==null) return;
    var _u=bu[r[0]]||null;
    if(_u==='mg'){ if(tw>0){ lo=lo/tw*100; hi=hi/tw*100; } else return; }
    else if(_u!=='%') return;
    if(ref<lo-1e-9||ref>hi+1e-9){
      var alts=r[11]||[];
      var inAlt=alts.some(function(al){ return ref>=al.lo-1e-9&&ref<=al.hi+1e-9; });
      if(inAlt) return;   /* inside a second published band: shown as a fact, not a breach */
      out.push({name:r[0],ref:ref,lo:lo,hi:hi});
    }
  });
  return out;
}
function outOfRangeBlock(a){
  var m=storedRangeMismatch(a);
  if(!m.length) return '';
  var h='<div class="wg bad"><div class="wgh">Stored value outside the range recorded for its own row</div>';
  m.forEach(function(x){
    h+='<div class="wgi" data-analysis="1"><div class="wgt">'+esc(x.name)+': stored '+f2(x.ref)+'% against a cited range of '+fmt(x.lo)+'-'+fmt(x.hi)+'%</div>'+
       '<div class="wgd">The value sits outside its own cited range, so this row needs checking against its source: either the stored value or the range is wrong. Nothing has been adjusted to make the row fit.</div></div>';
  });
  h+='</div>';
  return h;
}
/* A compact mark next to a record's name, wherever records are listed. Two
   visual weights only: filled for a published formula, muted for a starting
   range. It says where the formula comes from; it is not a certification and
   nothing here was verified by this tool. */
function markChip(a){
  if(a&&a.kind==='docgap') return '<i class="pmk dg">Documented, gap</i>';
  var b=basisInfo(a);
  if(b.cls==='user') return '<i class="pmk usr">Your entry</i>';
  if(b.cls==='published') return '<i class="pmk pub">Published</i>';
  if(b.cls==='adapted'||b.cls==='adapted-mass') return '<i class="pmk pub">Published (adapted)</i>';
  if(b.cls==='starting') return '<i class="pmk start">Starting range</i>';
  return '<i class="pmk none">Basis not stated</i>';
}
function markText(a){
  if(a&&a.kind==='docgap') return 'documented composition, not built here';
  var b=basisInfo(a);
  if(b.cls==='user') return 'your entry';
  if(b.cls==='published') return 'published formula';
  if(b.cls==='adapted') return 'published formula, adapted';
  if(b.cls==='starting') return 'starting range';
  return 'basis not stated';
}
function isPublished(a){ var c=basisInfo(a).cls; /* every adapted class is a published formula with something changed, and the
     badge says so on the card; testing for the one class name left adapted-mass
     records listed as proposals while their own badge read Published, adapted */
  return c==='published'||c.indexOf('adapted')===0; }
/* Two different claims live on one row and they must not be read as one:
   the VALUE chip says where the percentage came from, and the RANGE line says
   where the band came from. A starting-range row can carry a numbered band -
   a guideline's page - while its value is still this tool's own figure. That
   is two true statements about two different things, not a contradiction. An
   audit that flags "numbered row, starting figure" as a stale sentence is
   wrong, and the chip is about the value. */
/* the status of one stored percentage and its range, stated at the row */
function rowSource(a,row){
  var b=basisInfo(a);
  var rsrc=(row&&row.rsrc)?String(row.rsrc):'';
  function range(){ return rsrc?{range:rsrc,rangeCls:'src'}:{range:'no source recorded',rangeCls:'none'}; }
  /* an adapted-mass record prints the document's own percentages and only the
     masses are this tool's: the value chip is the document's, not a starting
     figure */
  if(b.cls==='published'||b.cls==='adapted-mass'){ var p=range(); p.value='published formula'; p.valueCls='src'; return p; }
  if(b.cls==='adapted'){
    /* at an adapted dose the row's own range is a band, not a level the
       document states: the document is still named, the claim about what it
       says is not the same claim */
    var d=range();
    if(d.rangeCls==='src'){ d.range='the document\'s band, '+d.range; }
    d.value='this tool\'s proportional refit inside the document\'s band'; d.valueCls='src'; d.adapted=true; return d; }
  if(b.cls==='user') return {value:'entered by you',valueCls:'src',range:'as entered',rangeCls:'none'};
  var t=range();
  /* the source named on this row is the record's own source, named by its type:
     built here rather than left to the render pass, so the first paint and every
     later paint say the same thing */
  var _sw=(typeof srcWord==='function')?srcWord(a):'document';
  t.value='this tool\'s starting figure, no '+_sw+' states it'; t.valueCls='none'; return t;
}

/* ---------------- adapters: stored row -> engine input ---------------- */
/* the weight a table's percentages are over, for the form being shown: a
   capsule's rows are shares of the mass the capsule holds, a tablet's are
   shares of the tablet. A record can carry both forms, and each keeps its own
   denominator; nothing is shared between them. */
function recordPctWeight(a,form){
  if(!a) return 0;
  var isCap=(form==='capsule')||(form==null&&a.capsule&&a.capsule.state==='full'&&!(Number(a.tw)>0));
  if(isCap&&a.capsule&&a.capsule.fill!=null&&Number(a.capsule.fill)>0) return Number(a.capsule.fill);
  if(a.tw!=null&&Number(a.tw)>0) return Number(a.tw);
  if(a.capsule&&a.capsule.fill!=null&&Number(a.capsule.fill)>0) return Number(a.capsule.fill);
  return 0;
}
window.recordPctWeight=recordPctWeight;
function refExcipients(a){
  var tw=a.tw||0, out=[], bu=(a.bandUnits||{});
  (a.formula||[]).slice(1).forEach(function(r){
    /* the reference percentage is derived from the milligram amount, because
       the stored percentages are rounded. The stored range is passed through
       exactly as recorded and is never widened to admit the reference value. */
    var ref=(r[3]!=null&&tw>0)?(r[3]/tw*100):r[2];
    var lo=(r[5]==null?null:r[5]), hi=(r[6]==null?null:r[6]);
    /* A band carries its own unit in the stored data. A band written in
       milligrams (a paper's table gives mg per tablet) is converted to a share
       of the record's own tablet weight before anything is compared with it;
       the milligram figure is kept, and shown, as the document wrote it. A band
       whose unit is not recorded, or a milligram band on a record with no
       tablet weight, is not compared at all: the row says why instead of
       printing a verdict. */
    var unit=bu[r[0]]||null, bandMgLo=null, bandMgHi=null, unitIssue=null;
    if(lo!=null&&hi!=null){
      if(unit==='mg'){
        bandMgLo=lo; bandMgHi=hi;
        if(tw>0){ lo=lo/tw*100; hi=hi/tw*100; }
        else unitIssue='band recorded in mg and this record has no tablet weight, so the row cannot be compared';
      } else if(unit!=='%'){
        unitIssue='band unit not recorded, so the row cannot be compared';
      }
    }
    var hold=(lo!=null&&hi!=null&&!unitIssue&&(ref<lo-1e-9||ref>hi+1e-9));
    var _k=srcKind(r[8]);
    out.push({name:r[0],role:r[1],ref:ref,lo:lo,hi:hi,hold:hold,record:true,coat:r[7]||0,rsrc:r[8]||'',refBand:r[9]||'',levelFrom:r[10]||'',note:r[4]||'',stored:!a.user,
              alts:(r[11]||null),noBand:(_k==='remainder'||_k==='noband'),
              bandUnit:unit,bandMgLo:bandMgLo,bandMgHi:bandMgHi,unitIssue:unitIssue,tw:tw});
  });
  return out;
}
function processOf(a){
  var t=String(a.process||'').split(/[;.]/)[0].toLowerCase();
  if(/roller|dry granul|compaction/.test(t)) return 'rc';
  if(/granul/.test(t)) return 'wg';
  if(/direct compression|\bdc\b|compression/.test(t)) return 'dc';
  return 'other';
}
function apiFactor(a){ return (a&&a.factor!=null&&isFinite(a.factor)&&a.factor>0)?a.factor:1; }

/* An API's name as the rows may spell it: "Paracetamol (acetaminophen)" and
   "Paracetamol" are one API, and so are "Pregabalin" and "pregabalin". Used to
   tell a layer's row of the active from an excipient row. */
function apiNameKey(s){
  return String(s==null?'':s).toLowerCase().split(/[(\[,;]/)[0].replace(/[^a-z0-9]+/g,'');
}

function engTabletInput(a,dose,list,over){
  over=over||{};
  var apis=[{name:(a.formula&&a.formula[0]?a.formula[0][0]:a.name),dose:dose,unit:a.doseUnit||'mg',factor:apiFactor(a)}];
  (list||[]).forEach(function(o){
    apis.push({name:o.name,dose:o.dose,unit:o.unit||'mg',factor:apiFactor(o.api)});
  });
  /* A record that carries more than one active row is a fixed-dose combination,
     and the arithmetic has to cover all of it. The engine was handed the first
     active only, so the drug-loading step divided one API's mass by the whole
     tablet weight: 53.333% on valsartan-HCTZ, where the record's own balance
     says 92.5 mg of API and 61.60%, and 35.556% on the four-active berberine
     combination against 72.83%. The extra actives are held at the mass the
     record states, because a combination's ratio is the product, not a
     variable: the dose field moves the first API and nothing else. */
  /* A layered tablet prints its active once per layer: 60 + 30 + 60 mg of
     pregabalin over three layers is one API of 150 mg, not three actives and
     not two excipients. Those rows are matched to the first API by name and are
     neither promoted nor counted as excipient. Counting them as excipient is
     what refused a 530 mg trilayer tablet at 150 mg: the two pregabalin rows
     went in with the excipients (470 mg, 88.68% w/w) while the dose still
     demanded 28.3%, so no weight could satisfy both. */
  var _apiKey=apiNameKey(apis[0].name||(a&&a.name));
  var _sameApi=function(row){
    if(!_apiKey) return false;
    var nm=(row&&row.name!=null)?row.name:(row?row[0]:'');
    return apiNameKey(nm)===_apiKey;
  };
  /* A layered tablet prints its active once per layer, and those rows are the
     API split across the layers, not a second active and not excipient. They are
     handed to the engine as one API row per layer, so the API mass is their sum
     (60 + 30 + 60 = 150 mg) and the table keeps every row the record prints.
     Folding them into a single API row kept the arithmetic right and lost the
     two rows, which left the table short of the record and the layer blocks
     unable to place their rows. The card's dose still sets the API mass, so the
     layer rows scale with it. */
  var _splitRows=[];
  if(!(list||[]).length&&a&&a.formula){
    for(var _s=1;_s<a.formula.length;_s++){
      var _sr=a.formula[_s];
      if(!/^active$/i.test(String((_sr&&_sr[1])||''))) continue;
      if(!_sameApi(_sr)) continue;
      var _smg=Number(_sr&&_sr[3]);
      if(isFinite(_smg)&&_smg>0) _splitRows.push(_sr);
    }
  }
  if(_splitRows.length){
    var _mgs=[Number((a.formula[0]||[])[3])||0].concat(_splitRows.map(function(r){ return Number(r[3])||0; }));
    var _sum=_mgs.reduce(function(x,y){ return x+y; },0);
    var _k=(_sum>0&&Number(dose)>0)?(Number(dose)/_sum):1;
    apis=_mgs.map(function(m,i){
      return {name:String((i===0?(a.formula[0]||[])[0]:_splitRows[i-1][0])||apis[0].name),
              dose:m*_k, unit:a.doseUnit||'mg', factor:apiFactor(a), fromRecord:i>0};
    });
  }
  var _promoted=0;
  if(!(list||[]).length){
    var _acts=((a&&a.formula)||[]).filter(function(r){ return /^active$/i.test(String((r&&r[1])||'')); });
    for(var _i=1;_i<_acts.length;_i++){
      var _row=_acts[_i];
      if(_sameApi(_row)) continue;
      var _mg=Number(_row&&_row[3]);
      if(!isFinite(_mg)||_mg<=0) continue;
      apis.push({name:String(_row[0]||''),dose:_mg,unit:'mg',factor:1,fromRecord:true});
      _promoted++;
    }
  }
  var combo=(list||[]).length>0;
  /* A record whose formula is a document's own composition is not a proposal:
     its bands are checks beside the rows, not gates the card must pass. Every
     row's own figure is held, so the solver cannot move a document's number to
     satisfy a band, and the interval cannot refuse the card. */
  var _cls=(typeof basisInfo==='function')?(basisInfo(a||{}).cls||''):'';
  var documented=/(published|adapted-mass)/.test(_cls)||!!(a&&a.printedRows);
  var basis=over.basis||(combo?'min':'weight');
  var target=(over.targetWeight!=null?over.targetWeight:(combo?null:a.tw));
  return {
    apis:apis,
    /* an active row promoted into the API list must not also arrive as an
       excipient row: it was counted twice, and the four-active berberine
       combination went from a formula to a negative excipient mass */
    excipients:(over.excipients||refExcipients(a)).filter(function(x){
      if(_sameApi(x)) return false;
      return !(_promoted&&/^active$/i.test(String((x&&x.role)||'')));
    }).map(function(x){ if(documented) x.hold=true; return x; }),
    documented:documented,
    basis:basis,
    targetWeight:target,
    targetLoad:(over.targetLoad!=null?over.targetLoad:null),
    loadMin:(over.loadMin!=null?over.loadMin:null),
    loadMax:(over.loadMax!=null?over.loadMax:null),
    process:over.process||processOf(a),
    practical:{min:100,max:1300,comfortMax:1000},
    ref:{dose:a.refDose,unit:a.doseUnit||'mg',factor:apiFactor(a),tw:a.tw},
    origin:over.origin||'theoretical',
    form:'tablet'
  };
}

/* capsule densities the user measured, kept per API in this browser */
var DENS_KEY='apiform.v10.density';
var DENS={};
try{ DENS=JSON.parse(localStorage.getItem(DENS_KEY)||'{}')||{}; }catch(e){ DENS={}; }
function densSave(){ try{ localStorage.setItem(DENS_KEY,JSON.stringify(DENS)); }catch(e){} }
function densOf(id){ return DENS[id]||{bulk:'',tapped:'',trueD:'',carr:'',hausner:'',aor:'',confirmed:null}; }

function engCapsuleInput(a,dose,over){
  over=over||{};
  var c=a.capsule||{};
  var d=densOf(a.id);
  var fac=(c.factor!=null&&isFinite(c.factor)&&c.factor>0)?c.factor:apiFactor(a);
  var apis=[{name:(c.formula&&c.formula[0]?c.formula[0][0]:a.name),dose:dose,unit:a.doseUnit||'mg',factor:fac}];
  var refLoad=(c.refDose&&c.fill)?((c.refDose*fac)/c.fill):null;
  var fill=null;
  if(over.fillWeight!=null&&over.fillWeight!=='') fill=parseFloat(over.fillWeight);
  else if(refLoad) fill=(dose*fac)/refLoad;
  var formula=null;
  if(c.formula&&c.formula.length){
    formula=c.formula.map(function(r){ var _k=srcKind(r[8]); return {name:r[0],role:r[1],pct:r[2],mg:r[3],lo:r[5],hi:r[6],rsrc:r[8],
      alts:(r[11]||null),noBand:(_k==='remainder'||_k==='noband')}; });
  }
  return {
    apis:apis,
    fillWeight:(fill==null||!isFinite(fill)?null:fill),
    formula:formula,
    bulk:numOr(over.bulk,d.bulk), tapped:numOr(over.tapped,d.tapped), trueD:numOr(over.trueD,d.trueD),
    carr:numOr(over.carr,d.carr), hausner:numOr(over.hausner,d.hausner), aor:numOr(over.aor,d.aor),
    size:over.size||'auto',
    confirmed:(over.confirmed!==undefined?over.confirmed:(d.confirmed||null)),
    ref:{dose:c.refDose,unit:a.doseUnit||'mg',factor:fac,fill:c.fill,size:c.size},
    origin:over.origin||'theoretical'
  };
}
function numOr(v,fallback){
  if(v!==undefined&&v!==null&&v!==''){ var x=parseFloat(v); return isFinite(x)?x:null; }
  if(fallback!==undefined&&fallback!==null&&fallback!==''){ var y=parseFloat(fallback); return isFinite(y)?y:null; }
  return null;
}

/* ---------------- shared result blocks ---------------- */
function warnGroups(res){
  var h='';
  /* an input that cannot be used is not a mathematical impossibility: it is
     shown under its own heading, before the arithmetic findings */
  var inputErrs=(res.errors||[]).filter(function(e){ return e.code==='dose'||e.code==='api'; });
  var mathErrs=(res.errors||[]).filter(function(e){ return e.code!=='dose'&&e.code!=='api'; });
  if(inputErrs.length){
    h+='<div class="wg bad"><div class="wgh">Input not usable</div>';
    inputErrs.forEach(function(e){
      h+='<div class="wgi" data-analysis="1"><div class="wgt">'+esc(e.title)+'</div><div class="wgd">'+esc(e.detail)+'</div>'+(e.math?'<div class="wgm">'+esc(e.math)+'</div>':'')+'</div>';
    });
    h+='</div>';
  }
  mathErrs.forEach(function(e){
    h+='<div class="wg bad"><div class="wgh">Mathematically impossible</div><div class="wgt">'+esc(e.title)+'</div><div class="wgd">'+esc(e.detail)+'</div>'+(e.math?'<div class="wgm">'+esc(e.math)+'</div>':'')+'</div>';
  });
  if((res.concerns||[]).length){
    h+='<div class="wg q"><div class="wgh">Mathematically possible, scientifically questionable</div>';
    res.concerns.forEach(function(c){
      h+='<div class="wgi" data-analysis="1"><div class="wgt">'+esc(c.title)+'</div><div class="wgd">'+esc(c.detail)+'</div>'+(c.math?'<div class="wgm">'+esc(c.math)+'</div>':'')+'</div>';
    });
    h+='</div>';
  }
  if((res.needs||[]).length){
    h+='<div class="wg need"><div class="wgh">Needs experimental data</div>';
    res.needs.forEach(function(c){
      h+='<div class="wgi" data-analysis="1"><div class="wgt">'+esc(c.title)+'</div><div class="wgd">'+esc(c.detail)+'</div></div>';
    });
    h+='</div>';
  }
  if((res.notes||[]).length){
    h+='<div class="wg note"><div class="wgh">Notes on this result</div>';
    res.notes.forEach(function(c){
      h+='<div class="wgi" data-analysis="1"><div class="wgt">'+esc(c.title)+'</div><div class="wgd">'+esc(c.detail)+'</div></div>';
    });
    h+='</div>';
  }
  return h;
}
function fmtMg(x,dec){ if(x==null||!isFinite(x)) return '-'; if(!dec||dec<=1) return fmt(x); var p=Math.pow(10,dec); return String(Math.round(x*p)/p); }

/* --- computed markers and role tags ---------------------------------------
   Every number the tool calculates rather than receives carries a lock, and
   every formula row carries its role as a tag. The lock is not decoration: it
   is how a reader knows, without trying, that the field cannot be typed into. */
function lockMark(what){
  return '<span class="lockmark" title="'+esc(what||'Computed by this tool from the inputs above. Not an input: you cannot type here.')+'">'
    +'<svg viewBox="0 0 12 14" width="9" height="11" role="img" aria-label="computed"><path d="M3.1 6.2V4.3a2.9 2.9 0 0 1 5.8 0v1.9" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="1.1" y="6.1" width="9.8" height="6.9" rx="1.7" fill="currentColor"/></svg>'
    +'</span>';
}
function roleTag(fn,kind){
  if(kind==='api') return '<span class="rtag r-api">Active</span>';
  var t=String(fn||'').toLowerCase(), out;
  if(/diluent|filler/.test(t)) out=['r-dil','Diluent'];
  else if(/disintegrant/.test(t)) out=['r-dis','Disintegrant'];
  else if(/binder/.test(t)) out=['r-bin','Binder'];
  else if(/lubricant/.test(t)) out=['r-lub','Lubricant'];
  else if(/glidant|anti-tack|antiadhe/.test(t)) out=['r-gli','Glidant'];
  else if(/plasticis/.test(t)) out=['r-coa','Plasticiser'];
  else if(/enteric/.test(t)) out=['r-coa','Enteric polymer'];
  else if(/coat|film/.test(t)) out=['r-coa','Coating'];
  else if(/alkalin/.test(t)) out=['r-exc','Alkaliniser'];
  else if(/wetting/.test(t)) out=['r-exc','Wetting agent'];
  else if(/pellet/.test(t)) out=['r-exc','Pellet core'];
  else if(/antioxid/.test(t)) out=['r-exc','Antioxidant'];
  else out=['r-exc','Excipient'];
  return '<span class="rtag '+out[0]+'">'+out[1]+'</span>';
}
function rowTrace(a,step){
  if(!a||!a.id) return '';
  return '<button type="button" class="rowtrace" data-trid="'+esc(a.id)+'" data-tstep="'+esc(step)+'" title="Open the calculation trace at this step" aria-label="Open the calculation trace at this step">i</button>';
}
/* whose number is the tablet weight: the document's printed figure, or this
   tool's target. A published record whose document prints no weight is a third
   case, worded separately, because "no document states it" would be misleading
   where the document exists and is silent on this one point. */
function twWho(a){
  /* the document states the mass it compresses into a tablet without ever using
     the words "tablet weight": that is its own case, worded with its own words */
  if(a&&a.twCompressed) return 'compressed';
  if(a&&a.twDoc!=null) return 'rowsum-doc';
  if(a&&a.twSource==='document') return 'document';
  var rec=(window.SRCREC&&window.SRCREC.get&&a)?window.SRCREC.get(a.id):null;
  return (rec&&rec.sourceType==='published')?'tool-silent':'tool-nostated';
}
/* the precision the record's masses print to: the last decimal place a gap
   could plausibly come from rounding */
function _decOf(a){
  var rows=(a&&a.formula&&a.formula.length)?a.formula:((a&&a.capsule&&a.capsule.formula)||[]);
  var dec=0;
  rows.forEach(function(r){
    var m=r&&r[3];
    if(m==null||!isFinite(Number(m))) return;
    var s=String(m), i=s.indexOf('.');
    if(i>=0) dec=Math.max(dec, Math.min(2, s.length-i-1));
  });
  return dec;
}
/* A gap between a column of rounded figures and the exact total it stands for
   is a sum of per-row half-units, not one row's half-unit: a column is a sum of
   rows, so the allowance is half of the last printed decimal counted once for
   every row added. Six rows printed to whole milligrams can differ from their
   true total by 3 mg; six at one decimal by 0.3 mg; six at two by 0.03 mg.
   Calling a gap larger than that "rounding" is a claim the figures do not
   support. */
function _decOfMass(m){
  var s=String(m==null?'':m), i=s.indexOf('.');
  return i<0?0:Math.min(2, s.length-i-1);
}
function _rowsOf(a){ return ((a&&a.formula&&a.formula.length)?a.formula:((a&&a.capsule&&a.capsule.formula)||[])); }
function _allowance(a){
  /* half of each row's own last printed decimal, added up over the rows being
     compared. A column of eight whole-milligram rows and one row at a tenth of
     a milligram allows 4 x 1 + 0.05, not the tenth applied nine times: the
     allowance belongs to the sum, and each row contributes its own half-unit. */
  var u=0;
  _rowsOf(a).forEach(function(r){
    var m=r&&r[3];
    if(m==null||!isFinite(Number(m))) return;
    u+=0.5*Math.pow(10,-_decOfMass(m));
  });
  return Math.round(u*1e6)/1e6;
}
function _allowTxt(a){
  var rows=_rowsOf(a), u=_allowance(a), parts=[];
  var whole=0, one=0, two=0;
  rows.forEach(function(r){
    var m=r&&r[3]; if(m==null||!isFinite(Number(m))) return;
    var d=_decOfMass(m);
    if(d===0) whole++; else if(d===1) one++; else two++;
  });
  if(whole) parts.push(whole+' row'+(whole===1?'':'s')+' at whole milligrams');
  if(one) parts.push(one+' at one decimal');
  if(two) parts.push(two+' at two decimals');
  return 'the allowance is '+_num(u)+' mg, half of each row\u2019s last printed decimal added up over the '+rows.length+' rows compared ('+parts.join(', ')+')';
}
function _num(x){ return (x<0.01)?Number(x).toFixed(3):String(Math.round(x*1000)/1000); }
/* the sum of the record's own row masses: the figure a document's printed
   tablet weight has to be compared with, not the weight this tool solved for */
function _rowSum(a){
  var rows=(a&&a.formula&&a.formula.length)?a.formula:((a&&a.capsule&&a.capsule.formula)||[]);
  var s=0;
  rows.forEach(function(r){ var m=r&&r[3]; if(m!=null&&isFinite(Number(m))) s+=Number(m); });
  return Math.round(s*1000)/1000;
}
function twPhrase(a,label){
  var k=twWho(a);
  if(k==='compressed') return 'the mass the document compresses into each tablet (\u201c'+String(a.twCompressed)+'\u201d), which is also this record\u2019s row sum; the document does not call it a tablet weight';
  if(k==='document'){
    /* the document states the weight in words: carry the words, so the claim can
       show its work instead of asserting a document prints something */
    if(a&&a.twSentence) return 'the '+label+' the document states in its own words (\u201c'+String(a.twSentence)+'\u201d)';
    return 'the '+label+' the document prints';
  }
  if(k==='rowsum-doc'){
    var _d=Math.abs(_rowSum(a)-Number(a.twDoc));
    if(!(_d>0.005)) return 'which is this record\u2019s row sum and the document\u2019s printed total of '+fmt(a.twDoc)+' mg; the document does not call that total a tablet weight';
    /* a gap may be called rounding only within half of the last printed decimal
       of the masses involved: whole-milligram rows cannot round by a whole
       milligram, and a one-decimal column cannot round by a tenth. Beyond that
       the two figures differ and the card says so without naming a cause it
       cannot support. */
    var _u=_allowance(a);
    if(_d<=_u+1e-9) return 'which is this record\u2019s row sum; the document prints '+fmt(a.twDoc)+' mg, and the '+fmt(_d)+' mg difference is within rounding ('+_allowTxt(a)+')';
    return 'which is this record\u2019s row sum; the document prints '+fmt(a.twDoc)+' mg, a difference of '+fmt(_d)+' mg that rounding cannot account for ('+_allowTxt(a)+')';
  }
  if(k==='tool-silent') return 'this tool\u2019s target '+label+', which the document does not print';
  return 'this tool\u2019s target '+label+', which no document states';
}
/* the mass balance, on the main view, before anything is opened */
function mbStrip(res,label,a){
  var mb=res.mb; if(!mb) return '';
  /* the strip prints the same figures the table prints: the record's stored
     percentages and masses, not a second set recomputed from the masses. One
     row, one displayed number, on every surface of the card. */
  var _stS={}; try{ _stS=storedRowMap(a||{})||{}; }catch(e){ _stS={}; }
  function _dp(r){ var t=_stS[String(r.name)]; return (t&&t[0]!=null)?Number(t[0]):Number(r.dispPct!=null?r.dispPct:r.pct); }
  function _dm(r){ var t=_stS[String(r.name)]; return (t&&t[1]!=null)?Number(t[1]):Number(r.dispMg!=null?r.dispMg:r.mg); }
  var api=0,exc=0,tot=0,pApi=0,pExc=0,pTot=0;
  (res.rows||[]).forEach(function(r){
    var m=_dm(r)||0, p=_dp(r); if(!isFinite(p)) p=0;
    tot+=m; pTot+=p;
    if(r.kind==='api'){ api+=m; pApi+=p; } else { exc+=m; pExc+=p; }
  });
  pTot=Math.round(pTot*100)/100; pApi=Math.round(pApi*100)/100; pExc=Math.round(pExc*100)/100;
  var d=(res.mgDec==null?1:res.mgDec);
  var h='<div class="mbstrip '+(mb.ok?'ok':'bad')+'">';
  h+='<div class="mbc"><span class="mbl">API</span><span class="mbv">'+fmtMg(api,d)+' mg'+lockMark('Computed: the API mass in this formula.')+'</span><span class="mbp">'+f2(pApi)+'% of the '+label+'</span></div>';
  h+='<div class="mbc"><span class="mbl">Excipients</span><span class="mbv">'+fmtMg(exc,d)+' mg'+lockMark('Computed: what is left of the '+label+' after the API.')+'</span><span class="mbp">'+f2(pExc)+'% \u00b7 diluents take the remainder</span></div>';
  h+='<div class="mbc"><span class="mbl">Total</span><span class="mbv">'+fmtMg(mb.tw,d)+' mg'+lockMark('Computed: '+twPhrase(a,label)+'.')+'</span><span class="mbp">'+(mb.ok?((twWho(a)==='compressed')?'closes to the mass the document compresses into each tablet, which is this record\u2019s row sum':((twWho(a)==='document')?'closes to the document\u2019s printed '+label:((twWho(a)==='rowsum-doc')?((function(){var _rs=_rowSum(a),_g=Math.abs(_rs-Number(a.twDoc));return (_g<1e-6)?('closes to this record\u2019s row sum and the document prints the same figure, '+fmt(Number(a.twDoc))+' mg; the document does not call that total a tablet weight'):((_g<=_allowance(a)+1e-9)?('closes to this record\u2019s row sum; the document prints '+fmt(a.twDoc)+' mg, and the '+fmt(_g)+' mg difference is within rounding ('+_allowTxt(a)+')'):('this record\u2019s rows add to '+fmt(_rs)+' mg and the document prints '+fmt(a.twDoc)+' mg, a difference of '+fmt(_g)+' mg that rounding cannot account for ('+_allowTxt(a)+')'));})()):((twWho(a)==='tool-silent')?'closes to this tool\u2019s target '+label+'; the document prints none':'closes to this tool\u2019s target '+label)))):'does not close: '+fmt(mb.unallocated)+' mg unallocated')+'</span></div>';
  /* red is for something the reader can act on. A record whose own percentages
     add up to 99.90 has nothing to act on: the card prints what the record
     holds and does not close the gap by arithmetic, so the line says that
     plainly instead of colouring it as a fault. */
  var _mgGap=Math.round((mb.tw-tot)*100)/100;
  /* the same allowance the sentence beside this badge uses: half of each row's
     last printed decimal, added up. A 0.5 mg gap on a column of whole-milligram
     rows is rounding, and the badge is not allowed to call it a fault while the
     sentence on the same card calls it rounding */
  var _mgBad=Math.abs(_mgGap)>_allowance(a)+1e-9;
  var _pctOff=Math.abs(pTot-100)>=0.005;
  var _line;
  if(_mgBad) _line='<span class="badmark">'+fmt(Math.abs(_mgGap))+' mg '+(_mgGap>0?'short':'over')+(_pctOff?(' and '+f2(pTot)+'% against 100%'):'')+'</span>';
  else if(_pctOff) _line='<span class="muted">the record\u2019s own percentages add up to '+f2(pTot)+'%; that is what the record holds, and nothing has been added to make it 100</span>';
  else _line='<span class="okmark">adds up</span>';
  h+='<div class="mbs">'+_line+rowTrace(a,'balance')+'</div>';
  h+='</div>';
  if(!mb.ok){
    /* a documented record whose own rows do not close is printed as the record
       holds it, so this line must not claim no formula is printed while one is
       on the screen above it */
    var _docRec=false;
    try{ _docRec=((basisInfo(a)||{}).cls==='published'); }catch(e){ _docRec=false; }
    h+='<div class="msg '+(_docRec?'warn':'bad')+'"><b>The mass balance does not close.</b> The components add up to '+fmtMg(tot,d)+' mg against '+twPhrase(a,label)+' of '+fmtMg(mb.tw,d)+' mg, so '+fmt(mb.unallocated)+' mg is unaccounted for. '+
      (_docRec?'The table is printed as the record holds it, and the gap is shown rather than closed by arithmetic.':'No formula is printed from a table that does not add up.')+'</div>';
  }
  return h;
}

function mbBlock(res,label,a){
  var mb=res.mb; if(!mb) return '';
  var sp=0,sm=0,_moved=0;
  /* the record's figure for row i is its row i: calcTablet puts the engine's rows
     in the record's order, so the sum reads the record by position. Summing
     through a map keyed by name counted the last Pregabalin row (60 mg) once for
     each of the three, and the tablet's 530 mg was reported as 561. */
  var _mbForm=(label==='fill weight')?(((a||{}).capsule||{}).formula||[]):((a||{}).formula||[]);
  (res.rows||[]).forEach(function(r,i){
    var st=storedPairAt(a,_mbForm,i);
    var _dp=(st&&st[0]!=null)?st[0]:(r.dispPct!=null?r.dispPct:r.pct);
    var _dm=(st&&st[1]!=null)?st[1]:(r.dispMg!=null?r.dispMg:r.mg);
    var _pc=rowPctCol(_dp,_dm,(r.tw!=null?Number(r.tw):(mb.tw!=null?Number(mb.tw):0)),r.note);
    if(_pc.moved) _moved++;
    sp+=Math.round(_pc.col*100)/100;
    sm+=Math.round(_dm*Math.pow(10,res.mgDec||2))/Math.pow(10,res.mgDec||2); });
  sp=Math.round(sp*100)/100; sm=Math.round(sm*Math.pow(10,res.mgDec||1))/Math.pow(10,res.mgDec||1);
  var h;
  if(mb.ok && twWho(a)==='rowsum-doc'){
    /* the record carries its own row sum and the document prints a different
       weight: both numbers are printed and the difference is named as rounding */
    /* the same magnitude rule as twPhrase: a gap is rounding only within half
       the last printed decimal, and where it is not, the card reports the gap
       and leaves the cause open instead of naming rounding */
    var _g=Math.abs(sm-Number(a.twDoc)), _u2=_allowance(a);
    var _gtxt=(_g<=_u2+1e-9)
      ? ((_g<1e-9)?', and the two agree':(', and the '+fmt(_g)+' mg difference is within rounding ('+_allowTxt(a)+')'))
      : (', a difference of '+fmt(_g)+' mg that rounding cannot account for ('+_allowTxt(a)+'); both figures are printed and neither is corrected to the other');
    h='<div class="mbline ok"><b>Mass balance check:</b> the rounded component masses in the table add up to '+fmtMg(sm,res.mgDec)+' mg, which is this record\u2019s row sum; the document prints '+fmtMg(a.twDoc,res.mgDec)+' mg'+_gtxt+'. The displayed percentages add up to '+f2(sp)+'%. This checks that the arithmetic in this table is self-consistent. It says nothing about whether the formulation is sound.</div>';
  } else if(mb.ok){
    /* the row sum and the target weight are two different numbers: the sum is
       what the printed column adds up to, the weight is the record's own. The
       difference is named only when there is one, its reason is rounding only
       when it is within half a hundredth per row, and anything larger is
       reported as a finding rather than explained away. */
    var tw=mb.tw, nRows=(res.rows||[]).length, allow=_allowance(a);
    var diff=Math.round(Math.abs(sm-tw)*Math.pow(10,res.mgDec||2))/Math.pow(10,res.mgDec||2);
    var sent;
    if(diff<=allow+1e-9){
      sent=(diff<1e-9)
        ? ('the rounded component masses in the table add up to '+fmtMg(sm,res.mgDec)+' mg, which is '+((a&&a.totalExcludes)?('the sum of the quantified rows and not a tablet weight the document prints'):('the tablet weight of '+fmtMg(tw,res.mgDec)+' mg'))+', and the displayed percentages add up to '+f2(sp)+'%.')
        : ('the rounded component masses in the table add up to '+fmtMg(sm,res.mgDec)+' mg against a tablet weight of '+fmtMg(tw,res.mgDec)+' mg, a difference of '+fmtMg(diff,res.mgDec)+' mg that is within rounding ('+_allowTxt(a)+'), and the displayed percentages add up to '+f2(sp)+'%.');
    } else {
      sent=('<span class="badmark">the rounded component masses in the table add up to '+fmtMg(sm,res.mgDec)+' mg against a tablet weight of '+fmtMg(tw,res.mgDec)+' mg, a difference of '+fmtMg(diff,res.mgDec)+' mg that rounding cannot account for ('+_allowTxt(a)+'). That difference is reported here as a finding, not explained away.</span> and the displayed percentages add up to '+f2(sp)+'%.');
    }
    if(Math.abs(sp-100)>0.005){
      sent+=_moved
        ? (' The column as displayed adds up to '+f2(sp)+'% rather than 100: each row is its printed mass over this record\u2019s tablet weight rounded to two places, and the masses add to '+fmtMg(sm,res.mgDec)+' mg. Nothing has been rounded to make the column close.')
        : (' The stored percentages add up to '+f2(sp)+'% rather than 100: that is what this record holds, and nothing has been added to make it 100.');
    }
    h='<div class="mbline ok"><b>Mass balance check:</b> '+sent+' This checks that the arithmetic in this table is self-consistent. It says nothing about whether the formulation is sound.';
  } else {
    h='<div class="mbline bad"><b>Mass balance check fails:</b> the rounded component masses add up to '+fmtMg(sm,res.mgDec)+' mg against '+twPhrase(a,label)+' of '+fmtMg(mb.tw,res.mgDec)+' mg ('+fmt(mb.unallocated)+' mg unallocated), and the displayed percentages add up to '+f2(sp)+'%. A table that does not add up is not shown as a result.</div>';
  }
  return h;
}
/* A Maillard risk needs a reducing sugar and a primary or secondary amine, so
   it is tied to the API's own chemistry as well as to the lactose on the card.
   Lactose with an API that has no such amine raises nothing, and this is a risk
   to test, never a finding that the pair is incompatible. */
var AMINE_API={
  amoxicillin:'a primary aliphatic amine (the alpha-amino group on the side chain)',
  carvedilol:'a secondary amine (the aryloxypropanolamine nitrogen)',
  enalapril:'a secondary amine (the proline nitrogen)',
  desloratadine:'a secondary amine (the piperidine N-H in the tricyclic ring)'
};
function maillardBlock(a){
  if(!a) return '';
  var lac=false;
  function scan(rows){ ((rows)||[]).forEach(function(r){ if(/^Lactose monohydrate$/i.test(String(r[0]))) lac=true; }); }
  scan(a.formula);
  if(a.capsule&&a.capsule.formula) scan(a.capsule.formula);
  var amine=AMINE_API[a.id];
  if(!lac||!amine) return '';
  return '<div class="wg" data-maillard="1"><div class="wgh">A compatibility risk to check: possible Maillard reaction</div>'+
    '<div class="wgi" data-analysis="1"><div class="wgt">This formula contains lactose monohydrate, and '+esc(a.name)+' carries '+esc(amine)+'</div>'+
    '<div class="wgd">A reducing sugar such as lactose can react with a primary or secondary amine: the product browns and the assay falls. This is a risk to check, not a finding that the pair is incompatible, and a binary compatibility study of the API with lactose alone, with and without heat and water activity, is what settles it. Nothing in this record has been changed because of it: no stored figure, no band and no badge.</div></div></div>';
}
/* ---------------- the gel form ----------------
   A gel is a weight-based system: every row is a percentage of the batch, and
   the batch is a separate input. The card computes only what can be computed
   from the rows and the constants that carry a source. It does not model
   viscosity, clarity, shelf life or a degradation rate, and it says so. */
function gelCard(a){
  var g=a.gel||{}, rows=a.formula||[], batch=(g.batch||100);
  var h='';
  /* the two blocks that say what this record does not settle are drawn by
     renderCard, which every form path now reaches, so the gel does not draw
     them here: drawing them twice would put the same sentences in the tab
     twice. */
  h+='<div class="basisbox" data-basis="gel">';
  h+='<span class="obadge start">Starting range</span>';
  /* the two active levels are a document's numbers; the excipient levels are
     this tool's proposal. Saying "written by this tool" over both was false on
     a card whose own paragraph below separated them. */
  h+='<div class="bt">A gel in % w/w. The two active levels are a published document\u2019s numbers; every excipient level is this tool\u2019s proposal.</div>';
  if(a.basisHTML&&a.basisHTML.length) h+='<ul class="blist">'+a.basisHTML.map(function(t){return '<li>'+t+'</li>';}).join('')+'</ul>';
  else if(a.basis) h+='<div class="bq">'+esc(a.basis)+'</div>';
  h+=trial1Block(a);
  h+=briefBar(a);
  h+='</div>';
  h+=phTargetBlock(a);
  /* the head strip: the same four numbers the tablet card opens with, on the
     record's own basis. A gel has no tablet weight, so the second cell is the
     batch the percentages are taken over, and the third is the actives' mass in
     that batch. This record prints a composition that totals 100.00 and had no
     strip at all, which made it the one card a reader could not size up without
     reading the table. */
  var _actPct=0,_actG=0,_nAct=0,_allPct=0,_actNames={};
  rows.forEach(function(r){
    var p=Number(r[2]); if(!isFinite(p)) return;
    _allPct+=p;
    if(/^active$/i.test(String(r[1]||''))){
      _actPct+=p; _actG+=p*batch/100; _nAct++;
      /* a layered tablet prints its one active once per layer: the cell counts
         substances, so three rows of one API do not read as three actives */
      var _k=String(r[0]||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
      if(_k) _actNames[_k]=1;
    }
  });
  var _nSub=Object.keys(_actNames).length||_nAct;
  if(rows.length){
    var _nExc=rows.length-_nAct;
    /* how many of the excipient levels are this tool's proposal, read the same
       way the row chips read it, so the cell and the rows cannot disagree */
    var _propExc=0;
    rows.forEach(function(r){
      if(/^active$/i.test(String(r[1]||''))) return;
      try{ var _k=srcKind(r[8]); if(/proposal/i.test(kindLabel(_k,String(r[8]||''),a))) _propExc++; }catch(e){}
    });
    h+='<div class="sum" data-summary="1">'+
      vfSumCell(fmt(batch)+' g','batch basis')+
      vfSumCell(f2(_actPct)+'%',(_nSub>1?(_nSub+' actives'):(_nAct>1?('one active, in '+_nAct+' rows'):'total actives'))+' (the record\u2019s own figure)')+
      vfSumCell(f2(_allPct)+'%','rows add up to')+
      vfSumCell(_nExc+(_nExc?(_propExc===_nExc?', all proposed':(_propExc?(', '+_propExc+' proposed'):', none proposed')):''),'excipient levels')+
      /* on a 100 g batch the active mass is the percentage with the decimal
         point moved: the same fact twice. It prints only when the batch makes
         it a different number, and the composition table's total row always
         carries the grams. */
      (Math.abs(batch-100)>1e-9?vfSumCell(f2(_actG)+' g','active mass'+(_nAct>1?(', '+_nAct+' actives'):'')+' in the batch'):'')+
      /* three figures, the same three a tablet card opens with: the total of the
         rows is not a decision, so it does not spend a headline slot. The gel
         renderer was the one card that gave it a fourth, and a reader comparing
         a gel with a tablet saw a different headline for no reason in the
         record. The number is still printed, in the composition table's own
         footer, which is where a formula that does not add up is caught. */
      '</div>'+
      '<p class="small" data-sum="1">The '+_nAct+' active level'+(_nAct===1?' is':'s are')+' the document\u2019s own; the other '+_nExc+' row'+(_nExc===1?' is':'s are')+' this tool\u2019s proposal. The '+rows.length+' rows add to '+f2(_allPct)+'%, which the composition table\u2019s own footer prints.</p>';
  }
  /* composition */
  var sum=0, sumg=0;
  /* five rows carried the same paragraph, word for word but for the name.
     The rule is stated once above the table; each of those rows keeps a chip
     naming its source, and the full sentence stays on the row as a title so
     no citation is lost. A row with a published band is untouched: it still
     prints the band and the citation that gives it. */
  var _noAmt=/one of the eight excipients named in section 6\.1/i;
  /* six rows carried the same sentence after their own description: "One of the
     marketed product's own excipients; the level is this tool's proposal." Each
     of those rows already carries the THIS TOOL'S PROPOSAL badge, so the sentence
     is said once, in the table's caption, and the rows keep their description. */
  var _propRe=/One of the marketed product[\u2019']s own excipients; the level is this tool[\u2019']s proposal\.?/;
  var _propN=rows.filter(function(r){return _propRe.test(String(r[4]||''));}).length;
  var _noAmtN=rows.filter(function(r){return _noAmt.test(String(r[8]||''));}).length;
  /* the strip above this table already carries the batch basis as its own cell
     ("100 g / batch basis"), so the heading does not state it a second time.
     The table's column head still reads g / 100 g, so the unit is on the table
     itself and no reader has to go back up to find it. */
  /* the batch total is fixed before the rows are drawn: the water row is the
     remainder, and it can only say what it is a remainder of if the other rows
     are already added up */
  var totAll=0; rows.forEach(function(r){ var p=Number(r[2]); if(isFinite(p)) totAll+=p; });
  h+='<h3 data-comphead="1">Composition</h3>';
  /* the line and the table ship inside one wrapper: the table gets wrapped for
     its own sideways scroll, and anything left outside that wrapper is left
     behind when the card is sectioned. The wrapper keeps the line directly
     above the rows it counts. */
  h+='<div class="tblwrap">';
  /* what the table below is made of, counted from the same basis kinds the
     Basis column prints: how many rows a named document carries, how many are
     this tool's proposal, and how many are the remainder of the batch. Nothing
     here is prose about the formula and nothing is stored per record: the line
     is counted at render time, so it cannot drift from the rows under it. */
  h+=rowSumSentence(rows.map(function(r){ return srcKind(r[8]); }));
  /* the legend is the table's own caption, so it cannot be separated from the
     rows it governs at any width */
  var _propCap=_propN?('<caption class="complegend" data-propcaption="1">'+_propN+' of these rows are the marketed product\u2019s own excipients, at levels this tool proposes: each of them carries the THIS TOOL\u2019S PROPOSAL badge, and the level is this tool\u2019s, not the leaflet\u2019s.</caption>'):'';
  h+='<table class="mbt" data-batch="'+fmt(batch)+'">'+_propCap+( _noAmtN?('<caption class="complegend" data-nolegend="1">'+_noAmtN+' of these rows carry no amount in the source: the EDA-approved Reparil-Gel N leaflet names them in section 6.1 and prints no level for any of them (read 25 December 2026). On those rows the level is this tool\u2019s proposal, no band is claimed, and the row says so in a word. Every other row prints the band and the citation that gives it.</caption>'):'' )+'<thead><tr><th>Component</th><th class="num">% w/w</th><th class="num lc">g / '+fmt(batch)+' g</th><th class="basis">Basis</th></tr></thead><tbody>';
  rows.forEach(function(r,_rowI){
    var pct=r[2]||0, grams=pct*batch/100;
    sum+=pct; sumg+=grams;
    var k=srcKind(r[8]);
    var _chip=kindLabel(k,(r&&(r[8]||r.rsrc||r.src))||'',a);
    var stat='<div class="refsub" style="margin-top:3px"><span class="rkind '+k+'" data-kind="'+k+'">'+esc(_chip)+'</span>'+
      (_noAmt.test(String(r[8]||''))
        /* the reason is the table's, not the row's: the caption above says once
           that the leaflet names these excipients and prints no level for any of
           them. The row keeps its own word for its own level. */
        ? '<span class="rstat none" data-noamt="1" title="'+esc(String(r[8]||''))+' \u00b7 EDA-approved Reparil-Gel N leaflet, section 6.1, read 25 December 2026">no band claimed</span>'
        : (function(){
            /* A published citation belongs on the References tab, which carries it
               in full. Reprinting the whole sentence under a composition row puts
               the same citation twice in one card, so the row keeps the name of
               the source and points at the tab, and the full sentence stays on
               the row as its title: nothing is lost. Only a sentence that names
               a document is shortened; a proposal note or a remainder note is
               not a citation and is printed whole. */
            var _full=String(r[8]||'');
            /* A document is recognised by the marks a document carries: its
               kind, its number, its retrieval date, the year it was published.
               The list is read, not guessed: a row note that is a proposal or a
               remainder names no document and stays printed whole. */
            var _isCite=/summary of product characteristics|handbook of pharmaceutical excipients|\bmonograph\b|retrieved \d{4}-\d{2}-\d{2}|document \d{3,}|\bTDS-?\d+|\btechnical (guide|data sheet)\b|\bproduct page\b|\bCosIng\b/i.test(_full);
            if(_isCite&&_full.length>100){
              /* the note names the source and stops at its first comma: the
                 chip already carries the kind of document ("SPC"), so the note
                 does not spell the kind out again in words ("Reparil-Gel N,
                 summary of product characteristics") */
              var _name=citeLabel(_full)||_full.slice(0,60);
              /* THE NOTE SAYS ONLY WHAT THE CHIP DOES NOT. The chip beside it
                 already names the kind of source, so a note that repeats the
                 chip's own words ("THIS TOOL'S PROPOSAL" over "this tool's
                 proposal [5]") said one thing twice and pushed the column wide.
                 Where the short label is the chip's label, the note keeps the
                 pointer and drops the words: the numbered entry in References
                 is still there and still resolves. A label that names the
                 document ("Reparil-Gel N") is not the chip's words and stays. */
              var _mn=function(t){ return String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim(); };
              if(_name&&_mn(_name)===_mn(_chip)) _name='';
              /* The row's source takes a number where it is cited and the full
                 entry lives in the Sources tab, like every other reference on the
                 card. The words "full citation in References" said where the
                 entry was without saying which one it was; the number is the same
                 pointer and it resolves to that entry. The row keeps the
                 document's name, which is not the citation itself. */
              return '<span class="rstat src"><span class="cite" data-cite="'+esc(_full)+'">'+esc(_name)+'</span></span>';
            }
            return '<span class="rstat none">'+esc(_full+neutraliserNoteExtra(a,r))+'</span>';
          })())+'</div>';
    /* THE VERDICT ON THIS ROW'S LEVEL IS SAID ONCE, NOT ONCE PER SOURCE. It used
       to hang off each band in turn, so a row with three cited bands printed
       "this row's level is inside it" three times in one cell. The count is made
       here and printed once, under the sources it is about, by the block after
       the alternative bands. Nothing is dropped: every band keeps its chip, its
       range and its citation. */
    var _insideN=0, _bandN=1, _hasCeil=false;
    if(r[5]!=null&&r[6]!=null&&pct>=r[5]-1e-9&&pct<=r[6]+1e-9) _insideN++;
    /* a second published band for the same row: its own kind, its own citation,
       and its own comparison. One reference never stands in for the other. */
    var _ins=0,_nAll=1;
    (r[11]||[]).forEach(function(al){
      var ak=srcKind(al.src);
      var inA=(pct>=al.lo-1e-9&&pct<=al.hi+1e-9); if(inA) _ins++;
      _nAll++;
      stat+='<div class="refsub" style="margin-top:3px" data-alt="1"><span class="rkind '+ak+'" data-kind="'+ak+'">'+esc(kindLabel(ak,(al&&al.src)||'',a))+'</span>'+
        '<span class="rstat src" data-altrange="'+esc(fmt(al.lo)+'-'+fmt(al.hi))+'">range: '+((String(al.src||'').length>90)?('<span class="cite" data-cite="'+esc(al.src)+'">'+esc(citeLabel(al.src))+'</span>'):esc(al.src))+'</span></div>';
      _bandN++;
      /* a cited figure with no floor is a maximum, not a band: there is no band
         for this proposal to sit inside or outside of, so the row prints the
         figure and passes no verdict on it */
      if(al.lo==null) _hasCeil=true;
      else if(pct>=al.lo-1e-9&&pct<=al.hi+1e-9) _insideN++;
    });
    /* a cited ceiling is not a range: counting a level "inside N of them" while
       one of the N is a maximum treats the ceiling as a band with a floor, so a
       row that carries a floor-less figure prints its bands and no count */
    var _hasCeil=(r[11]||[]).some(function(al){return al.lo==null;});
    if((r[11]||[]).length && r[5]!=null){
      var _inP=(pct>=r[5]-1e-9&&pct<=r[6]+1e-9);
      var _insTot=(_inP?1:0)+_ins;
      if(_hasCeil){
        /* one of the cited figures is a ceiling, not a band, so the row cannot
           be counted in or out of "all of them": the primary band's verdict is
           printed once and no count is claimed */
        stat+='<div class="refsub" data-rowband="'+( _inP?'inside':'outside')+'" style="margin-top:3px">this row\u2019s level is '+(_inP?'inside':'outside')+' its cited band</div>';
      } else if(_insTot>0 && _insTot<_nAll){
        stat+='<div class="refsub" data-twobands="1" style="margin-top:3px">The '+_nAll+' cited bands for this excipient do not agree about this row\'s level, and it is inside '+
          _insTot+' of them. That is a fact to read, not a defect: none of the bands has been merged into another, none has been widened, and nothing has been corrected.</div>';
      } else if(_insTot===_nAll){
        /* one sentence for the row, under every source it is about */
        stat+='<div class="refsub" data-rowband="inside" style="margin-top:3px">this row\u2019s level is inside all '+_nAll+' cited bands</div>';
      } else if(_insTot===0){
        stat+='<div class="refsub" data-rowband="outside" style="margin-top:3px">this row\u2019s level is outside all '+_nAll+' cited bands</div>';
      }
    }
    /* what this row's quantity is and how it was reached: the input, the basis,
       the arithmetic, any conversion, and the result, on the row that carries
       them rather than in a second table */
    var _isAct=/^active$/i.test(String(r[1]||''));
    var _isWater=/water/i.test(String(r[0]||''));
    var calcLine=vfCalcLine({basis:'batch',batch:batch,pct:pct,amount:grams,others:totAll-pct,isActive:_isAct,isWater:_isWater});
    /* the row states its own provenance in its own column: the kind of source,
       the band when the record carries one, and the citation's own words */
    var _n4=String(r[4]==null?'':r[4]).replace(_propRe,'').replace(/\s+/g,' ').trim();
  /* EVERY STATED LEVEL CAN BE TRIED AT ANOTHER VALUE, AND THE REMAINDER FOLLOWS.
     The percentage of a stated row is an input on the screen; changing it moves
     the remainder row and the total row and nothing else. A document's own
     figures are never recomputed: the rows the document states keep the figure
     they print, and the two rows it does not state as figures - the remainder
     and the total - are computed here and carry a marker saying whose
     arithmetic they are. Nothing is written back to the record: the change
     lives on this screen until the card is redrawn. */
  var _cellPct=_isWater?{cls:'num',html:f2(pct)}:{cls:'num',html:'<input class="tin pct compedit" data-i="'+_rowI+'" data-name="'+esc(r[0])+'" value="'+f2(pct)+'" aria-label="'+esc(r[0])+' percentage">'};
  /* the remainder row's name cell is built here, not passed through the
     escaping name path, so its marker is markup and not printed as text */
  var _nameCell=esc(r[0])+'<div class="refsub">'+esc(r[1])+(_n4?' &middot; '+esc(_n4):'')+'</div>'+
    (_isWater?'<span class="computedmark" data-computed="water">this tool\u2019s arithmetic</span>':'');
  /* A reader on the neutraliser row cannot see the reasoning behind its level:
     it lives in Scientific Rationale, and that section is shut until it is
     opened. The row points at it, and the pointer opens the section, because a
     sentence nobody meets is a sentence that is not on the card. */
  if(/trometamol/i.test(String(r[0]||''))&&(a.formula||[]).some(function(x){ return /carbomer/i.test(String(x[0]||'')); })){
    _nameCell+='<div class="refsub"><a class="jump" href="#neutraliser" data-jump="neutraliser">The ratio behind this level, the arithmetic, and what stoichiometry says: Scientific Rationale, \u201cThe neutraliser\u201d</a></div>';
  }
  h+=vfCompRow({nameHtml:_nameCell,calc:'<span class="calcline">'+calcLine+'</span>',
      cells:[_cellPct,{cls:'num',html:'<span data-grams="'+_rowI+'">'+f2(grams)+'</span>'}],tailCls:'basis',tail:stat,
      attrs:_isWater?'data-water="1"':''});
  });
  h+='<tr class="totrow"><td class="nm">Total<div class="refsub">'+((Math.abs(sum-100)<1e-6)?'<span class="okmark">column adds up</span>':('<span class="'+(Math.abs(sum-100)<=0.11?'okmark':'badmark')+'">'+(Math.abs(sum-100)<=0.11?('column adds up &middot; the '+f2(Math.abs(sum-100))+' is rounding in the stored percentages'):('the column is '+f2(sum)+'%'))+'</span>'))+'</div><span class="computedmark" data-computed="total">this tool\u2019s arithmetic</span></td><td class="num" data-totpct="1">'+f2(sum)+'</td><td class="num" data-totg="1">'+f2(sumg)+'</td><td class="basis"></td></tr>';
  h+='</tbody></table></div>';
  h+='<p class="small" data-compnote="1">'+(Math.abs(sum-100)<1e-6?'<span class="okmark">the percentages close on 100.00</span>':'<span class="badmark">the percentages do not close: '+f2(sum)+'</span>')+
    '. Every row is a weight percentage of the batch, so its grams are that percentage of the batch and nothing else: grams = % w/w &times; '+fmt(batch)+' g &divide; 100. The actives\u2019 rows also print the same level in mg/g, which is that one number converted, not a second figure. Water is the remainder: it is what the other rows leave of 100.00%, so it is computed and never typed.</p>';
  /* HIS §2, THE UNIT THAT IS NOT PRINTED. The table states % w/w and, on the
     actives' rows, mg/g - two units that need no density, because both are
     ratios of masses. % w/v is a mass per volume and cannot be computed from
     either without the density of the finished gel, which no document this
     record holds states. So the column is not drawn and the parameter is named
     here, at the foot of the table, with the arithmetic a reader would use once
     the density is measured: nothing is printed in a unit the record cannot
     support, and the gap is named rather than left for the reader to notice. */
  h+='<p class="small" data-wvnote="1"><b>% w/v is not printed here, and this is why.</b> % w/w and mg/g are both ratios of masses and need no density. % w/v is a mass per volume, so it needs the density of the finished gel, and no document this record holds states one (the micelle check above uses about 1 g/mL as a stated assumption, not a measurement). Once a density is measured, the conversion is one multiplication: % w/v = % w/w \u00d7 density in g/mL, so at 1.00 g/mL a row at 1.00% w/w is 1.00% w/v and at 1.05 g/mL it is 1.05% w/v. The batch table above states every figure as a weight percentage of the batch, and no active mass is mixed with a solution volume anywhere on this card.</p>';
  h+=neutraliserBlock(a);
  /* checks */
  var apis=(g.apis||[]).map(function(x){
    /* the strength a check prints is the row's, not a stored copy of it: editing
       the composition row must move the check with it */
    var key=String(x.name||'').toLowerCase().split(' ')[0];
    var r=rows.filter(function(rr){return String(rr[0]||'').toLowerCase().indexOf(key)===0;})[0];
    if(!r) return x;
    var o={}; for(var k in x) o[k]=x[k]; o.strength=r[2]; return o;
  });
  /* the pH the checks use is the record's own sentence, so the card cannot print
     a target in one place and a different one in a check */
  var pH=(function(){ var m=/pH\s*([0-9]+(?:\.[0-9]+)?)/i.exec(String(a.ph||'')); return m?parseFloat(m[1]):(g.ph!=null?g.ph:7); })();
  /* The alcohol is whatever the formula carries. This check used to look for a
     row named "ethanol" and print its level, so a gel thickened with isopropyl
     alcohol read "ethanol 0.00%" while the table beside it carried 10.00% of an
     alcohol. It now collects every alcohol row by name and prints those names. */
  var water=0, alcohols=[];
  rows.forEach(function(r){
    var nm=String(r[0]||'');
    if(/water/i.test(nm)) water+=r[2]||0;
    if(/alcohol/i.test(nm)) alcohols.push({n:nm.replace(/\s*\(.*\)\s*$/,''),p:r[2]||0});
  });
  var alcoholSay=alcohols.length?alcohols.map(function(x){return x.n.toLowerCase()+' '+f2(x.p)+'%';}).join(' and '):'';
  var apiPct=apis.reduce(function(s,x){return s+(x.strength||0)},0);
  h+='<div class="wg" data-gelchecks="1"><div class="wgh">What this tool can check, and what it cannot</div>';
  /* a level this tool proposes is marked where its number prints, in a short
     form: a reader must not be able to take a proposed level for a published
     one, and a sentence at the top of the block saying so is the weaker version */
  var isProp=function(rr){ return !!(rr&&/^this tool.s proposal/i.test(String(rr[8]||''))); };
  var coRow=rows.filter(function(rr){return /co-solvent|solubilis|macrogol/i.test(String(rr[1]||'')+' '+String(rr[0]||''));})[0];
  /* the co-solvent is named and its level printed: a vehicle sentence that names
     it without a figure leaves the reader to look it up in the table */
  var coName=coRow?String(coRow[0]).replace(/\s*\(.*\)\s*$/,''):'';
  var vehParts=['Water '+f2(water)+'% (the remainder)'];
  if(alcoholSay) vehParts.push(alcoholSay+' (proposed)');
  else vehParts.push('no alcohol');
  if(coRow) vehParts.push('the co-solvent '+coName.toLowerCase()+' at '+f2(coRow[2])+'%'+(isProp(coRow)?' (proposed)':''));
  var vehSay=vehParts.length>2?(vehParts.slice(0,-1).join(', ')+' and '+vehParts[vehParts.length-1]):vehParts.join(' and ');
  h+='<div class="wgi" data-analysis="1"><div class="wgt">The vehicle is most of the formula</div><div class="wgd">'+vehSay+' of the batch, with the two APIs together at '+f2(apiPct)+'%. '+
     'In a gel the vehicle is the formulation: what the APIs are dissolved in is decided by the water, the co-solvent and the alcohol together, not by the thickener.</div></div>';
  /* electrolyte check */
  var el=g.electrolyte;
  if(el){
    /* every salt the formula carries is named, and each level is the row's: a
       check that named one electrolyte of two, and read a stored copy of its
       level, is the same fault the ethanol line had */
    var salts=rows.filter(function(rr){ return /salicylate|edetate|chloride|citrate|phosphate|sulfate/i.test(String(rr[0]||'')); })
      .map(function(rr){ return f2(rr[2])+'% '+String(rr[0]).replace(/\s*\(.*\)\s*$/,'')+(isProp(rr)?' (proposed)':''); });
    h+='<div class="wgi" data-check="electrolyte"><div class="wgt">The thickener is anionic and the formula carries '+(salts.length>1?'electrolytes':'an electrolyte')+': '+esc(salts.join(', ').replace(/, ([^,]*)$/,' and $1'))+'</div>'+
      '<div class="wgd"><span class="cite" data-cite="Manufacturer technical guide: Lubrizol Life Science Health, Excipient Formulation and Processing Guide for Oral Liquid and Topical Dosage Forms, document 20-237402, (c) 2020, Table 1 \'Typical Usage Levels for Carbopol Polymers\' (p.2): topical gels, lotions and creams 0.5-3.0%; and the section \'Electrolytes and Cationics\' (p.12): electrolytes or cationics used as co-ingredients with Carbopol polymers may lower viscosity, reduce clarity and contribute to the precipitation of a formulation, and the remedies it lists are more polymer, a different grade, less electrolyte, or adding the electrolyte after the pH is adjusted.">'+esc(el.src)+'</span> <b>This tool cannot compute whether that load is tolerable.</b> So the check stops at the statement: make the gel and measure viscosity and clarity, and if either falls, the guide\u2019s own remedies are more polymer, a different grade, less electrolyte, or adding the electrolyte after the pH is adjusted.</div>'+
      '<div class="refsub"><span class="rkind manufacturer" data-kind="manufacturer">Manufacturer</span><span class="rstat src" data-rangesrc="'+esc(el.doc)+'">the manufacturer\u2019s guide</span></div></div>';
  }
  /* micelle check */
  apis.forEach(function(x){
    if(!x.cmc_mM) return;
    h+='<div class="wgi" data-check="micelle"><div class="wgt">'+esc(x.name)+' is a saponin, and a saponin above its critical micelle concentration is a micellar solution, not a true solution</div>'+
      '<div class="wgd"><span class="cite" data-cite="Self-Assembly of the Bio-Surfactant Aescin in Solution, Colloids and Interfaces 2019, 3(2), 47">'+esc(x.cmc_src)+'</span> This formula carries '+f2(x.strength)+'% w/w, which is '+
      f2(x.strength*10)+' g/L in an aqueous gel at about 1 g/mL (the density is assumed, not measured here). This tool converts it, and names the assumption: beta-escin, the principal component of the mixture, is taken as 1131 g/mol, so '+
      f2(x.strength*10)+' g/L / 1131 g/mol = '+f2(x.strength*10/1131*1000)+' mM. That is this tool\u2019s arithmetic on a stated assumption, not a figure any document prints for this grade.\n      '+ '<b>Against the measured CMC of 0.32 to 0.38 mM the level is about '+
      Math.round(x.strength*10/1131*1000/0.38)+' to '+Math.round(x.strength*10/1131*1000/0.32)+' times above it, so the system is micellar, not a true solution.</b> The conclusion does not depend on the molecular weight: at 1100 g/mol the level is '+
      f2(x.strength*10/1100*1000)+' mM and at 1200 g/mol '+f2(x.strength*10/1200*1000)+' mM, both more than seventeen times the CMC on the upper bound the paper gives (0.47 mM), which is where the multiple is smallest. <b>What that does and does not tell you.</b> It tells you the aescin is dispersed as micelles rather than as single molecules, which is a fact about how the saponin behaves in the vehicle. <b>It does not tell you the gel is cloudy.</b> The paper’s micelles are tens of angstroms across (rods 25-35 A across and 70-150 A long at 10 C, ellipsoids with a 31-32 A equatorial radius at 40 C), far below the wavelength of light, so a micellar solution can be optically clear; opalescence and haze come from larger structures (vesicles, lamellae, undissolved particles), not from small monodisperse micelles. Whether this gel is clear depends on whether the aescin is fully dissolved and on the vehicle, and that is the bench question this tool does not answer. </div></div>';
  });
  /* ionisation */
  apis.forEach(function(x){
    if(x.pka==null) return;
    var f=1/(1+Math.pow(10,x.pka-pH));
    h+='<div class="wgi" data-check="ionisation"><div class="wgt">'+esc(x.name)+' at Veraform\u2019s starting target pH '+f2(pH)+': '+f2(100*f)+'% of the salicylate is ionised</div>'+
      '<div class="wgd"><span class="cite" data-cite="PubChem CID 338, salicylic acid: pKa 2.97, recorded without a temperature (a second entry in the same record gives 2.98 at 20 C)">'+esc(x.pka_src)+'</span> Fraction ionised = 1 / (1 + 10^(pKa - pH)) = 1 / (1 + 10^('+x.pka+' - '+pH+')) = '+f2(100*f)+'%. '+
      'That is arithmetic from a cited constant. It says the acid is in solution as the anion at this pH, which is what the salt form relies on; it says nothing about how the gel behaves over time.</div></div>';
  });
  /* volatile base */
  if(g.volatile){
    h+='<div class="wgi" data-check="volatile"><div class="wgt">'+esc(g.volatile.base)+' is a volatile base, and the formula also carries a weakly acidic API</div>'+
      '<div class="wgd"><span class="cite" data-cite="PubChem CID 8021, diethylamine, Boiling Point section: 55.5 C (recorded there from the Merck Index); 131.9 F at 760 mmHg is the NTP 1992 value in the same section. PubChem records the 55.5 C figure without a pressure of its own.">'+esc(g.volatile.src)+'</span> '+esc(g.volatile.note||'')+' If the base is lost, the pH falls and the salicylate moves towards its free acid form, which is far less soluble in water. '+
      '<b>The tool does not predict that, and does not claim it happens.</b> The instruction is: measure pH and assay at every stability point, including the accelerated condition, and let the measurements decide.</div></div>';
  }
  /* preservative */
  if(water>50){
    h+='<div class="wgi" data-check="preservative"><div class="wgt">A water-continuous gel is a microbial growth medium</div><div class="wgd">Water is '+f2(water)+'% of this batch and the pH is Veraform\u2019s starting target of '+f2(pH)+'. '+
      (alcohols.length?('The formula carries '+alcoholSay+' (proposed), which slows growth but is not a preservative system on its own at that level. '):'')+
      'Decide deliberately: either add a preservative and test its efficacy in this vehicle, or show that the alcohol level and the container close the risk. This tool does not choose for you and does not score preservative efficacy.</div></div>';
  }
  h+='</div>';
  /* the reader's own composition: the same checks, on his figures */
  /* what a person reports doing, kept apart from what a document states. It is
     a report, with its conditions and its outcome; it is not a procedure this
     tool recommends, and it makes no prediction about a repeat. */
  h+=reportedBlock(a);
  h+=cautionsBlock(a);
  h+=ownBlock(a);
  h+=proposalBlock(a);
  h+='<div class="wg" data-notmodelled="1"><div class="wgh">What this tool does not predict</div><div class="wgi"><div class="wgd">'+
    'No viscosity in mPa.s, no yield value, no clarity or haze, no micelle size, no shelf life, no degradation rate, and no prediction of how the gel behaves at 40 C or 75% RH. '+
    'What it does is put the arithmetic and the cited statements side by side so the bench work starts from a stated formula rather than an assumed one.</div></div></div>';
  h+=trialSheet(a);
  if(window.trialForm) h+=trialForm(a);
  return h;
}




/* ---- the printable brief ------------------------------------------------
   One page that leaves the building. It is built from the card itself, so it
   cannot drift from what the screen says, and it is designed for a monochrome
   printer first: the three markers differ in border and in label word, not only
   in colour. It carries the same scope statement the card does, because a brief
   that leaves without it would be the one page where the tool stops being
   honest. */
function briefBar(a){
  /* the record's own print: the tab bar's print takes the tab in front of the
     reader, and this one takes the record, so the two controls say which is
     which instead of both reading as "print" */
  return '<div class="studiobar" data-briefbar="1"><button type="button" class="btn" data-brief="1">Print the record brief</button>'+
    '<span class="small">The record on one A4 sheet, black and white: the formula with each level\u2019s basis, the checks, the cautions and the references, plus what this tool does not claim.</span></div>';
}
function sheetCSS(foot){
  var _q=function(t){ return '"'+String(t).replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"'; };
  return ''+
   /* 16 mm at the foot is the footer's band: the record's name and the print
      date on the left, the page number of the total on the right, in margin
      boxes because a page counter is not readable from an element */
   '@page{size:A4;margin:9mm 10mm 16mm;@bottom-left{content:'+_q(foot)+';font:7.5pt/1.2 Georgia,serif;color:#000;vertical-align:top;padding-top:2mm;border-top:0.4pt solid #999;width:100%}@bottom-right{content:"Page " counter(page) " of " counter(pages);font:7.5pt/1.2 Georgia,serif;color:#000;vertical-align:top;padding-top:2mm;border-top:0.4pt solid #999;width:100%;text-align:right}}'+
   'body{font:8.1pt/1.2 Georgia,serif;color:#000;margin:0}'+
   'h1{font-size:13pt;margin:0 0 0.8mm}'+
   '.dose{font-size:8.4pt;font-weight:400;line-height:1.3;margin:0 0 2.2mm}'+
   '.scope{border:1.5pt solid #000;padding:1.8mm 2.2mm;margin:0 0 2.4mm;font-size:8.2pt}'+
   /* a heading that ends a page alone is a heading the reader meets with
      nothing under it: the chemical data title sat at the foot of page one while
      its block began page two. Keep the heading with what follows it. */
   'h2{font-size:9pt;margin:1.9mm 0 0.7mm;border-bottom:0.8pt solid #000;padding-bottom:0.4mm;break-after:avoid;page-break-after:avoid}'+
   'h2.brk{break-before:page;page-break-before:always;margin-top:0}'+
   'table{width:100%;border-collapse:collapse;table-layout:fixed}'+
   'th,td{border-bottom:0.4pt solid #999;padding:0.5mm 0.9mm;text-align:left;vertical-align:top;overflow-wrap:anywhere;word-break:break-word}'+
   'th{border-bottom:1pt solid #000;font-size:8pt;white-space:nowrap}'+
   /* a header sits over the digits it labels: a right-aligned column gets a
      right-aligned header of the same width, or the eye has to travel to pair
      them across the column */
   'td.n{text-align:right;width:14mm}th.n{text-align:right;width:14mm}'+
   'td,th{padding-top:0.7mm;padding-bottom:0.7mm}'+
   /* the source column starts clear of the numbers: 3.5 mm of air between the
      last figure and the tag, so the two do not read as one block */
   'td.k{width:33mm;font-size:7.2pt;padding-left:3.5mm}th.k{width:33mm;padding-left:3.5mm}'+
   '.mk{display:inline-block;border:0.7pt solid #000;padding:0.5mm 0.9mm;font-size:6.6pt;line-height:1.3;letter-spacing:.02em;vertical-align:middle}'+
   '.mk.proposal{border-style:dashed}.mk.report{border-style:dotted;border-width:1.2pt}'+
   /* the per-row proposal tag is the record's provenance and it stays on every
      row; it was shouting, so on the rows alone it prints lighter: a 0.4 pt
      rule, smaller type and a tighter box. The top-of-page key keeps the full
      weight, and the border still differs in style and weight from every other
      marker, so the sheet survives a black-and-white printer. */
   'td.k .mk.proposal{border-width:0.4pt;font-size:5.9pt;padding:0.42mm 0.9mm;letter-spacing:0}'+
   /* the badges are short words except one: "DERIVED FROM THE MANUFACTURER'S
      GUIDE" is a sentence in a box, and with nowrap it ran out of its 33 mm
      column and printed across the row underneath. In the source column a badge
      wraps inside itself; the key at the top keeps its single line. */
   'td.k .mk{white-space:normal;max-width:100%;box-decoration-break:clone;-webkit-box-decoration-break:clone}'+
   '.mk.remainder,.mk.noband{border-style:dashed;border-width:0.4pt}'+
   '.mk.derived{border-style:double;border-width:1.6pt}'+
   '.covwrap{font-size:7.6pt;margin:0 0 2mm}'+
   'table.cov td,table.cov th{padding:0.35mm 0.9mm;font-size:7.4pt}'+
   /* four figures across one line ran their labels into each other: the card
      puts a qualifier inside the bold figure ("5, all from the paper", "8, 6
      proposed"), so the last cell read as one run-on line and the qualifier
      printed over the next cell's label. Each figure is its own block now, with
      the qualifier and then the label on their own lines, two to a row. */
   '.sumrow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.2mm 6mm;margin:0 0 1.8mm;font-size:7.4pt}'+
   '.sumrow .sumc{display:block;min-width:0;break-inside:avoid}'+
   '.sumrow .sumc b{display:block;font-size:8.4pt}'+
   '.sumrow .sumq{display:block;font-style:italic;font-size:7.2pt}'+
   '.sumrow .suml{display:block}'+
   'table tr.tot td{border-top:0.8pt solid #000;font-weight:600}'+
   '.foot.np{margin-top:1.6mm}'+
   'ul li b{font-weight:700}'+
   'table.cov .cvs{width:26mm}table.cov .cvt{width:28mm}'+
   'ul,ol{margin:0.5mm 0 0 4mm;padding:0}li{margin:0 0 0.35mm}'+
   '.refs li{font-size:7.2pt}'+
   '.key{font-size:7.4pt;margin:0 0 2mm;overflow-wrap:anywhere}'+
   '.chemblk{display:flex;gap:3.5mm;margin:0 0 2mm;break-inside:avoid}'+
   '.chemblk img{width:33mm;height:auto;flex:0 0 33mm}'+
   '.chemblk .structmeta{flex:1 1 auto;min-width:0}'+
   '.chemblk .small{font-size:7.4pt;margin:0.6mm 0 0}'+
   '.chemblk .code{font-family:"Courier New",monospace;font-size:6.6pt;line-height:1.25;overflow-wrap:anywhere;margin:0.4mm 0 1.6mm}'+
   'table.keytab{width:100%;table-layout:auto;margin:0 0 0.6mm}table.keytab td{border:0;padding:0.7mm 0.6mm 0.7mm 0;font-size:7.4pt;vertical-align:middle}table.keytab td.kc{width:32mm;white-space:nowrap}'+
   '.mk{white-space:nowrap}'+
   '.foot{margin-top:2mm;border-top:0.8pt solid #000;padding-top:1mm;font-size:7.4pt}'+
   /* nothing may print outside the page box: a long token in a caution list was
      escaping the left margin, so every text container breaks inside itself */
   'body{max-width:100%;overflow-wrap:anywhere}'+
   'ul,ol,li,div,p,h1,h2{overflow-wrap:anywhere;word-break:break-word;max-width:100%}'+
   'ul,ol{margin-left:4mm}'+
   /* the mark: one instance, centred, behind the content, monochrome. Its tone
      is set for paper, not for a screen: light enough not to fight the text,
      dark enough that a bad printer still shows it. */
   /* the mark is the same drawing the card prints, as an image: a fixed box so
      it sits on every page, sized to the sheet with even margins, never wider
      than the paper. It used to be a 186 pt word turned 33 degrees, which is
      about 280 mm across - the last letter ran past the page edge and printed
      cut. */
   '.wm{position:fixed;top:44mm;left:0;right:0;margin:0 auto;width:150mm;height:auto;opacity:.055;z-index:-1;pointer-events:none}'+
   'body{position:relative}'
}
function sheetScopeHTML(){
  return '<div class="scope"><b>What this page is, and what it is not.</b> A personal decision-support tool: not validated software, not a regulatory document, every formula a starting point. '+
   '<b>The checks say nothing about whether the formulation is sound.</b></div>';
}
function sheetKeyHTML(){
  return '<table class="keytab"><tbody>'+
     '<tr><td class="kc"><span class="mk">DOCUMENT</span></td><td>a published document\u2019s figure, numbered</td></tr>'+
     '<tr><td class="kc"><span class="mk derived">DERIVED</span></td><td>this tool\u2019s arithmetic on a documented figure, such as a percentage from a stated strength</td></tr>'+
     '<tr><td class="kc"><span class="mk proposal">PROPOSAL</span></td><td>this tool\u2019s own suggestion, with no document behind it</td></tr>'+
     '<tr><td class="kc"><span class="mk report">REPORT</span></td><td>what a person did and saw, with the date</td></tr>'+
   '</tbody></table>'+
   '<div class="key" style="margin-top:0.6mm">Borders differ as well as labels, so this survives a black-and-white printer.</div>';
}
function sheetHead(a,cov,kicker){
  var esc2=esc;
  return (kicker?('<div class="kicker">'+esc(kicker)+'</div>'):'')+
  /* the title is the record's name; the dose is a line under it. The dose used
     to ride on the h1, which was fine while it read "usually two to three times
     daily" and became the largest thing on the page once the record carried the
     full section 4.2 wording */
  '<h1>'+esc2(a.name||'')+'</h1>'+
    (a.dose?('<div class="dose">'+esc2(String(a.dose))+'</div>'):'')+
   sheetScopeHTML()+
   sheetKeyHTML()+
   (cov?('<h2>Coverage</h2><div class="covwrap">'+cov+'</div>'):'');
}
function recordSheetHTML(cfg){
  cfg=cfg||{};
  var card=document.getElementById('card');
  if(!card) return '';
  var id=(window.S&&window.S.id)||null;
  var a=id?((window.byId&&window.byId[id])||((window.DATA||[]).filter(function(x){return x.id===id;})[0])):null;
  if(!a) return '';
  var esc2=esc;
  /* rows: component, its stored percentage, its stored mass, and the kind of
     source behind its level, one line each so the page can hold the table */
  /* the numbers each row's cited bands took, read from the card so the brief
     cannot mint numbers of its own */
  var numMap={};
  Array.prototype.forEach.call(card.querySelectorAll('.mbt tbody tr:not(.det):not(.totrow)'),function(tr){
    var nm=(tr.querySelector('td')?tr.querySelector('td').innerText.split('\n')[0]:'').replace(/^[A-Z]+/,'').trim();
    var det=tr.nextElementSibling; if(!det) return;
    var ns=Array.prototype.map.call(det.querySelectorAll('sup.rn'),function(x){return x.textContent;});
    if(nm&&ns.length) numMap[nm]=ns.join(' ');
  });
  /* the reference list as the card numbers it, so a row can carry the number of
     the entry that states its band: matched on the band's own text, never guessed */
  var refItems=[];
  Array.prototype.forEach.call(card.querySelectorAll('.refnumlist li'),function(li){ refItems.push(li.innerText.replace(/\s+/g,' ')); });
  function refNumFor(txt){
    var t=String(txt||'').replace(/\s+/g,' ').trim(); if(t.length<12) return '';
    var head=t.slice(0,40).toLowerCase();
    for(var i=0;i<refItems.length;i++){ if(refItems[i].toLowerCase().indexOf(head)>=0) return '['+(i+1)+']'; }
    var head2=t.split(/[:(]/)[0].toLowerCase();
    if(head2.length>=12){ for(var j=0;j<refItems.length;j++){ if(refItems[j].toLowerCase().indexOf(head2)>=0) return '['+(j+1)+']'; } }
    return '';
  }
  /* the kind word each row carries on the card, read from the card's own chip
     (data-kind) rather than recomputed here: the card calls a handbook entry a
     Monograph and the sheet used to call the same row a PROPOSAL, which is a
     different claim about where the number came from */
  /* one entry per document behind a row, not one per row: a row whose level
     comes from a handbook monograph and a manufacturer's guide carries two kind
     words on the card, each with its own number, and the sheet printed the first
     kind word over both numbers ("MONOGRAPH [13] [2]"). The map keeps each kind
     with the number printed beside it on the card, so the sheet cannot pair a
     kind with a number it did not come with. */
  var _kindMap={};
  Array.prototype.forEach.call(card.querySelectorAll('.mbt tbody tr'),function(tr){
    var td=tr.querySelector('td'); if(!td) return;
    var nm='';
    for(var i=0;i<td.childNodes.length;i++){
      var n=td.childNodes[i];
      if(n.nodeType===3){ nm+=n.textContent; }
      else if(n.nodeType===1 && !/refsub/.test(String(n.className||''))){ break; }
    }
    nm=nm.replace(/\s+/g,' ').trim();
    if(!nm) return;
    var list=[];
    Array.prototype.forEach.call(tr.querySelectorAll('.refsub'),function(blk){
      var k=blk.querySelector('[data-kind]'); if(!k) return;
      var nums=[].map.call(blk.querySelectorAll('sup.rn'),function(x){return String(x.textContent||'').trim();}).filter(function(x){return x;}).join(' ');
      list.push({text:String(k.textContent||'').replace(/\s+/g,' ').trim(), attr:String(k.getAttribute('data-kind')||''), nums:nums});
    });
    if(!list.length){
      var k2=tr.querySelector('[data-kind]');
      if(k2) list.push({text:String(k2.textContent||'').replace(/\s+/g,' ').trim(), attr:String(k2.getAttribute('data-kind')||''), nums:''});
    }
    if(list.length) _kindMap[nm]=list;
  });
  var rowsHtml='';
  /* one entry per record row, in the record's order, so a layered record can be
     grouped the way the card groups it */
  var rowParts=[];
  /* the rows the card prints, not the tablet field: a capsule record keeps its
     rows in capsule.formula and carries an empty formula, so the sheet printed
     a composition table with no rows on every capsule record */
  (_rowsOf(a)||[]).forEach(function(r){
    if(!r) return;
    var nm=esc2(String(r[0]||''));
    var pct=(r[2]!=null?f2(r[2]):'');
    var mg=(r[3]!=null?(Math.round(r[3]*100)/100).toFixed(2):'');
    var kind=(function(){ try{ return srcKind(r[8]); }catch(e){ return ''; } })();
    /* one function, so the brief and the page cannot badge the same row differently */
    var tag=rowStateTag(r,a);
    var _kws=_kindMap[String(r[0]||'').trim()]||[];
    var _kw=_kws[0]||null;
    /* a row the card badges with a document kind carries its reference number on
       the sheet, the same way a DOCUMENT row does */
    if(_kw && /^(leaflet|monograph|guideline|paper|document|handbook|guidance|spc)$/.test(_kw.attr)) tag='DOCUMENT';
    var cite='';
    if(tag==='DOCUMENT'&&/\b\d+\b/.test(String(r[8]||''))) cite='';
    var _key=String(r[0]||'').trim();
    var _nums=numMap[_key]||'';
    if(!_nums&&r[8]){ var _n1=refNumFor(r[8]); if(_n1) _nums=_n1; }
    if(_nums&&r[11]&&r[11].length){ r[11].forEach(function(al){ var _n2=refNumFor(al.src); if(_n2&&_nums.indexOf(_n2)<0) _nums+=' '+_n2; }); }
    if(!_nums){
      /* the card's row text carries the role tag before the name, so match on
         the name being present rather than on an exact string */
      Object.keys(numMap).some(function(k){ if(k.indexOf(_key)>=0||_key.indexOf(k)>=0){ _nums=numMap[k]; return true; } return false; });
    }
    /* the Source column is 30 mm wide: the card's full phrase ("This tool's
       proposal") runs past the box and clips its first and last letters, so a
       proposal row prints the word the key at the top of the page defines */
    /* one chip per document, each with the number printed beside it on the card;
       a row with one kind keeps the old shape and takes the row's numbers */
    var _chipHtml='';
    if(_kws.length){
      /* the numbers the row carries, in the order the card prints them, handed
         out one per document: a row with two kinds and two numbers gets each
         number beside its own kind, and a number left over after the last chip
         still prints rather than dropping off the sheet */
      var _pool=String(_nums||'').match(/\[\d+\]/g)||[];
      var _printed=[];
      var _chips=_kws.map(function(kw){
        var t=(kw.attr==='proposal')?'PROPOSAL':kw.text.toUpperCase();
        var cls=(kw.attr==='leaflet')?'document':(kw.attr||'document');
        var nums=kw.nums;
        if(!nums&&kw.attr!=='proposal'){
          nums=_pool.filter(function(x){ return _printed.indexOf(x)<0; })[0]||'';
        }
        String(nums||'').match(/\[\d+\]/g) && String(nums).match(/\[\d+\]/g).forEach(function(x){ _printed.push(x); });
        return '<span class="mk '+cls+'">'+esc2(t)+'</span>'+(nums?(' <b>'+esc2(nums)+'</b>'):'');
      });
      /* a number no chip claimed still prints, so the sheet loses none */
      var _rest=_pool.filter(function(x){ return _printed.indexOf(x)<0; }).join(' ');
      _chipHtml=_chips.join(' ')+(_rest?(' <b>'+esc2(_rest)+'</b>'):'');
    } else {
      var _chipTxt=(tag==='DOCUMENT'&&typeof srcChipWord==='function')?srcChipWord(a):tag;
      var _chipCls=tag.toLowerCase().replace(/\s+/g,'');
      _chipHtml='<span class="mk '+_chipCls+'">'+esc2(_chipTxt)+'</span>'+(tag==='DOCUMENT'&&_nums?(' <b>'+esc2(_nums)+'</b>'):'');
    }
    rowParts.push('<tr><td>'+nm+'</td><td class="n">'+pct+'</td><td class="n">'+mg+'</td><td class="k">'+_chipHtml+'</td></tr>');
  });
  /* A layered tablet goes on the sheet the way it goes on the card: each layer
     under its own heading with its own total, and the record's printed total
     kept separate underneath. The sheet is what someone takes to the bench, and
     a flat list of ten rows where three are named Pregabalin says nothing about
     which layer a row belongs to. The rows are taken in the record's order -
     layer i takes the next n rows - and the counts have to agree before
     anything is grouped. */
  (function(){
    var _rows=_rowsOf(a)||[];
    var _layers=(a&&a.layers)||[];
    var _want=0;
    _layers.forEach(function(L){ _want+=((L&&L.rows)||[]).length; });
    if(!_layers.length||_want!==rowParts.length){ rowsHtml=rowParts.join(''); return; }
    var at=0;
    _layers.forEach(function(L,li){
      var n=((L&&L.rows)||[]).length;
      rowsHtml+='<tr style="background:#f3f5f4"><td colspan="4"><b>'+esc2(String((L&&L.name)||('Layer '+(li+1))))+'</b></td></tr>';
      var _p=0,_m=0;
      for(var i=0;i<n;i++){
        var rr=_rows[at+i]||[];
        if(rr[2]!=null&&isFinite(Number(rr[2]))) _p+=Number(rr[2]);
        if(rr[3]!=null&&isFinite(Number(rr[3]))) _m+=Number(rr[3]);
        rowsHtml+=rowParts[at+i];
      }
      at+=n;
      rowsHtml+='<tr><td><b>Total for this layer</b></td><td class="n">'+f2(_p)+'</td>'+
        '<td class="n">'+(Math.round(_m*100)/100).toFixed(2)+'</td>'+
        '<td class="k">'+esc2('the sum of this layer\u2019s rows \u2014 this tool\u2019s arithmetic, not a figure the paper prints')+'</td></tr>';
    });
    /* the record's own total, separate from the layer totals above it: the paper
       prints one figure for the tablet, and the sheet may not let a reader add the
       layer totals up and call that the paper's number */
    var _tp=0,_tm=0;
    _rows.forEach(function(rr){
      if(rr[2]!=null&&isFinite(Number(rr[2]))) _tp+=Number(rr[2]);
      if(rr[3]!=null&&isFinite(Number(rr[3]))) _tm+=Number(rr[3]);
    });
    _tm=Math.round(_tm*100)/100;
    var _doc=(a&&a.twDoc!=null)?Number(a.twDoc):((a&&a.tw!=null)?Number(a.tw):null);
    var _okW=(_doc!=null&&Math.abs(_tm-_doc)<0.011);
    rowsHtml+='<tr class="tot"><td><b>Total</b> <span class="ok">'+
      (_okW?'the record\u2019s printed total, and the column adds up':'the record\u2019s printed total')+'</span></td>'+
      '<td class="n">'+f2(_tp)+'</td><td class="n">'+_tm.toFixed(2)+'</td><td class="k"></td></tr>';
  })();
  /* checks: the claim each one makes, one line each */
  /* one item per check, with the heading, the body and the citation that sits
     inside the body. The sheet used to copy the heading element alone, so a
     claim printed with no number and no source under it. */
  var checks='';
  Array.prototype.forEach.call(card.querySelectorAll('[data-check]'),function(blk){
    var hd=blk.querySelector('.wgt, .wgh'), bd=blk.querySelector('.wgd');
    var t=hd?String(hd.innerText||'').replace(/\s+/g,' ').trim():'';
    var d=bd?String(bd.innerText||'').replace(/\s+/g,' ').trim():'';
    if(!t&&!d) return;
    /* the card sets the heading in its own block above the body, so the sheet
       breaks the line rather than running the two together: printed inline, the
       heading's last words ran straight into the body's first sentence. */
    checks+='<li>'+(t?('<b>'+esc2(t)+'</b><br>'):'')+(d?esc2(d):'')+'</li>';
  });
  /* a tablet record has no [data-check] blocks: the gel builder above is their
     only producer, so every tablet brief printed no checks at all and named the
     analysis block among the things it left out. What this tool checks on a
     tablet lives in the analysis blocks, each with its own heading, body and
     citation, so the sheet prints those in the same shape instead of an empty
     section. */
  if(!checks){
    Array.prototype.forEach.call(card.querySelectorAll('[data-analysis]'),function(blk){
      var hd2=blk.querySelector('.wgt, .wgh'), bd2=blk.querySelector('.wgd');
      var t2=hd2?String(hd2.innerText||'').replace(/\s+/g,' ').trim():'';
      var d2=bd2?String(bd2.innerText||'').replace(/\s+/g,' ').trim():'';
      if(!t2&&!d2) return;
      checks+='<li>'+(t2?('<b>'+esc2(t2)+'</b><br>'):'')+(d2?esc2(d2):'')+'</li>';
    });
  }
  /* the balance line on a tablet card also carries the audit trail; the brief
     takes the statement, not the whole derivation */
  var mbEl=card.querySelector('.mbline'); var mbRaw=mbEl?mbEl.innerText.replace(/\s+/g,' '):'';
  var _cut=mbRaw.indexOf('This checks that');
  if(_cut>0){ var _tail=mbRaw.slice(_cut); var _end=_tail.indexOf('. It says'); mbRaw=mbRaw.slice(0,_cut)+(_end>0?_tail.slice(0,_end+1):_tail.slice(0,120)); }
  /* no clamp: a brief that leaves the building may not end a sentence it did not finish */
  var mbTxt=esc2(mbRaw);
  /* cautions: the label and the first sentence of each */
  var caut='';
  if(!card.querySelector('[data-cautions]')&&a.cautions&&a.cautions.length){
    a.cautions.forEach(function(t){ var tt=String(t).replace(/\s+/g,' ').trim();
      caut+='<li>'+esc2(tt)+'</li>'; });
  }
  Array.prototype.forEach.call(card.querySelectorAll('[data-cautions] li'),function(li){
    var t=li.innerText.replace(/\s+/g,' ').trim();
    /* the label and the substance, not the label alone: a caution printed as
       "Order of addition." tells the reader nothing */
    caut+='<li>'+esc2(t)+'</li>';
  });
  /* references, as the card numbers them */
  var refs='';
  Array.prototype.forEach.call(card.querySelectorAll('.refnumlist li'),function(li,i){
    refs+='<li><b>['+(i+1)+']</b> '+esc2(li.innerText.replace(/\s+/g,' '))+'</li>';
  });
  /* coverage is three facts per strength - what state it is in, what strength,
     and which document says so - so it prints as three columns, not a sentence
     that repeats itself */
  var covEl=card.querySelector('[data-coverage]');
  var cov='';
  if(covEl){
    var _head=covEl.querySelector('.covhead');
    var _st=covEl.querySelectorAll('.covlist .covstate'),
        _sp=covEl.querySelectorAll('.covlist .covstr'),
        _nt=covEl.querySelectorAll('.covlist .covnote');
    cov=(_head?('<div>'+esc2(_head.innerText.replace(/\s+/g,' ').trim())+'</div>'):'');
    if(_st.length){
      var _rows='';
      for(var i=0;i<_st.length;i++){
        _rows+='<tr><td class="cvs">'+esc2((_st[i].innerText||'').trim())+'</td><td class="cvt">'+esc2((_sp[i]?_sp[i].innerText:'').trim())+'</td><td>'+esc2((_nt[i]?_nt[i].innerText:'').trim())+'</td></tr>';
      }
      cov+='<table class="cov"><thead><tr><th class="cvs">State</th><th class="cvt">Strength</th><th>Source</th></tr></thead><tbody>'+_rows+'</tbody></table>';
    } else if(!_head) {
      cov=esc2(covEl.innerText.replace(/\s+/g,' ').trim());
    }
  }
  var _nm=String((a&&a.name)||'Veraform').trim()||'Veraform';
  var _foot=_nm+(cfg.kicker?(' \u00b7 '+cfg.kicker):'')+' \u00b7 printed '+sheetPrintDate();
  var css=sheetCSS(_foot)+(cfg.extraCSS||'');
  var head=sheetHead(a,cov,cfg.kicker||'');
  /* the four figures the card opens with, and the total row the table closes
     with: the sheet showed the rows and never showed that they add to 100 */
  var sumEl=card.querySelector('.sum[data-summary], .sum');
  var sumHtml='';
  if(sumEl){
    var cells=[];
    Array.prototype.forEach.call(sumEl.children,function(c){
      var b=c.querySelector('b'), sp=c.querySelector('span');
      if(!b||!sp) return;
      /* the card puts a qualifier inside the bold figure, so the words are kept
         exactly and only the line they sit on changes: the figure, then its
         qualifier, then the label, each on its own line */
      var fig=String(b.innerText||'').replace(/\s+/g,' ').trim();
      var qual='';
      var cut=fig.indexOf(', ');
      if(cut>0){ qual=fig.slice(cut+2).trim(); fig=fig.slice(0,cut).trim(); }
      var lab=String(sp.innerText||'').replace(/\s+/g,' ').trim();
      cells.push('<span class="sumc"><b>'+esc2(fig)+'</b>'+
        (qual?('<span class="sumq">'+esc2(qual)+'</span>'):'')+
        '<span class="suml">'+esc2(lab)+'</span></span>');
    });
    if(cells.length) sumHtml='<div class="sumrow">'+cells.join('')+'</div>';
  }
  var totRow=card.querySelector('.mbt tr.totrow');
  var totHtml='';
  if(totRow){
    var tds=totRow.querySelectorAll('td');
    totHtml='<tr class="tot"><td><b>Total</b> <span class="ok">column adds up</span></td><td class="n">'+esc2(tds[1]?String(tds[1].innerText||'').trim():'')+'</td><td class="n">'+esc2(tds[2]?String(tds[2].innerText||'').trim():'')+'</td><td class="k"></td></tr>';
  }
  /* the mass column's unit is the record's own: a 100 g gel record stores grams
     per 100 g, a tablet stores milligrams. The card's own header is the truth
     here, so the sheet copies it rather than assuming mg - the sheet used to
     print "1.00" under "mg" for a batch that carries 1.00 g. */
  var _massLab='mg';
  var _mth=card.querySelector('.mbt thead th:nth-child(3)');
  if(_mth){ var _lt=String(_mth.textContent||'').replace(/\s+/g,' ').trim(); if(_lt) _massLab=_lt; }
  /* A HEADING OVER AN EMPTY TABLE IS A RECORD THAT LOOKS BROKEN.
     On a documented-composition record the tool holds no formula of its own, so
     the sheet's own table had no rows: the brief printed "Composition", a header
     row and nothing under it. Where the card holds its amounts in its own table,
     the sheet prints that table; where it holds none at all, the sheet prints no
     composition block rather than an empty one. */
  var _cardCompTable=null;
  try{
    Array.prototype.forEach.call(card.querySelectorAll('table.mbt'),function(t){
      if(_cardCompTable) return;
      if(t.querySelectorAll('tbody tr').length) _cardCompTable=t;
    });
  }catch(e){}
  var body;
  if(rowsHtml){
    body=sumHtml+'<h2>Composition</h2><table><thead><tr><th>Component</th><th class="n">% w/w</th><th class="n">'+esc2(_massLab)+'</th><th class="k">Source</th></tr></thead><tbody>'+rowsHtml+totHtml+'</tbody></table>';
  } else if(_cardCompTable){
    /* the record's own table, printed as the card draws it, expanders removed */
    var _ct=_cardCompTable.cloneNode(true);
    Array.prototype.forEach.call(_ct.querySelectorAll('button,select,input,.rowtrace'),function(x){ if(x.parentNode) x.parentNode.removeChild(x); });
    Array.prototype.forEach.call(_ct.querySelectorAll('tr.det'),function(x){ if(x.parentNode) x.parentNode.removeChild(x); });
    body=sumHtml+'<h2>Composition</h2>'+_ct.outerHTML;
  } else {
    body=sumHtml;
    /* a named sheet is asked for on purpose, so a sheet with no table on it
       says why instead of printing a heading over nothing */
    if(cfg.kicker) body+='<p class="key">This record prints no composition table of its own, so this sheet prints none. The card says why on its Composition tab.</p>';
  }
  if(cfg.balance!==false&&mbTxt) body+='<div class="key" style="margin-top:1.4mm">'+mbTxt+'</div>';
  if(cfg.riskSections) body+=sheetRiskSections(card);
  if(cfg.checks!==false&&checks) body+='<h2>What the checks say</h2><ul>'+checks+'</ul>';
  /* no forced break: the sheet flows. A break before the cautions was right
     while the record fitted two pages; on a record this size the checks overrun
     page one by a few lines and the break then left a page holding two lines and
     white space, which reads as a mistake. Flowing, the sheet ends where the
     content ends and the last page is short rather than the middle one empty. */
  if(cfg.cautions!==false&&caut) body+='<h2>Cautions</h2><ul>'+caut+'</ul>';
  /* the chemical data block sits behind a closed <details> on the card. A reader
     holding paper cannot open it, so the sheet prints it as it stands: the
     structure, the SMILES, the InChIKey and the note on what the entry is. */
  var chemHtml='';
  /* the block used to sit behind a closed <details> whose summary read "Chemical
     data"; the tab work moved it into the Sources panel, so the details search
     matched nothing on any record and every sheet omitted the chemical data.
     The structure box is the block's own marker, wherever it now lives. */
  var _boxes=card.querySelectorAll('.structbox');
  if(_boxes.length){
    chemHtml='<h2>Chemical data</h2>';
    [].forEach.call(_boxes,function(bx){ chemHtml+='<div class="chemblk">'+bx.innerHTML+'</div>'; });
  }
  if(cfg.chem!==false) body+=chemHtml;
  /* THE SHEET NEVER CITES A NUMBER IT DOES NOT PRINT AN ENTRY FOR, AND NEVER
     LEAVES THAT UNSAID. The list above is copied from the card, so on every
     record in the tool today this check prints nothing and the sheet is
     unchanged. It is here because the copy is a copy: a record whose references
     sit in a block the selectors above do not reach, or one that cites a number
     and holds no list at all, would otherwise hand the reader a dead number in
     silence - the one thing a sheet taken to the bench may not do. */
  if(cfg.refs!==false){
  var _refEntries=(refs.match(/<li>/g)||[]).length;
  var _bodyBeforeRefs=body.length;
  if(refs) body+='<h2>References</h2><ol class="refs" style="list-style:none;margin-left:0">'+refs+'</ol>';
  /* THE RECORD'S OWN DOCUMENT LISTS, WHICH ARE NOT THE NUMBERED ONES.
     A documented-composition record keeps its sources in a closed section
     ("Documents this card rests on", "What the reference states") rather than in
     the numbered reference list, so the sheet printed none of them and read as a
     complete record with no references at all - 0 of 3 on amlodipine, 0 of 29 on
     omeprazole, 3 of 5 on metronidazole-50ec. They print here under the card's
     own summary, verbatim and unnumbered: numbering them here would invent a
     citation the card does not use. */
  var _docSecs=[];
  try{
    Array.prototype.forEach.call(card.querySelectorAll('details'),function(d){
      var sm=d.querySelector('summary'); var title=sm?(sm.textContent||'').replace(/\s+/g,' ').trim():'';
      if(!/documents this card rests on|what the reference states/i.test(title)) return;
      /* textContent, not innerText: a closed <details> has no rendered text, so
         innerText came back empty and the whole section was skipped - which is
         exactly how these references went missing from the sheet */
      var lis=Array.prototype.map.call(d.querySelectorAll('li'),function(li){ return (li.textContent||'').replace(/\s+/g,' ').trim(); }).filter(Boolean);
      if(lis.length) _docSecs.push({title:title, lis:lis});
    });
  }catch(e){}
  _docSecs.forEach(function(sec){
    body+='<h2>'+esc2(sec.title)+'</h2><ol class="refs" style="list-style:none;margin-left:0">'+
      sec.lis.map(function(t){ return '<li>'+esc2(t)+'</li>'; }).join('')+'</ol>';
  });
  /* the check the comment above the reference list promised: every number the
     sheet prints, against the entries it printed. A number with no entry is
     named as being on the card's Sources tab rather than left standing alone. */
  (function(){
    var cited=[], m, re=/\[(\d+)\]/g, txt=body.slice(0,_bodyBeforeRefs);
    while((m=re.exec(txt))){ var n=Number(m[1]); if(cited.indexOf(n)<0) cited.push(n); }
    if(!cited.length) return;
    if(_refEntries>=Math.max.apply(null,cited)) return;
    body+='<p class="key" style="margin-top:1.4mm"><b>The references this sheet cites are not printed on it.</b> '+esc2('They are on the record\u2019s References & Source Records tab, numbered as they are numbered here.')+'</p>';
  })();
  /* what is on the card and not on this sheet, named rather than left silent:
     a reader who cannot see that the blocks exist cannot ask for them */
  var _np=[];
  }
  var _np=[];
  if(card.querySelector('[data-trial1],[data-trialentry]')) _np.push('Development Trials: the first-trial sheet and the trial form');
  if(card.querySelector('[data-own]')) _np.push('your own composition, where you enter your own figures');
  if(card.querySelector('[data-reported]')) _np.push('reported experience');
  if(!chemHtml && card.querySelector('[data-chem-note]')) _np.push('the chemical data');
  if(!checks && card.querySelector('[data-analysis]')) _np.push('the analysis block');
  if(/source records/i.test(String(card.textContent||''))) _np.push('the source records');
  /* the card grew four tabs and a comparison view after this sheet was written:
     each area it carries and the sheet does not is named here, because a reader
     who cannot see that the blocks exist cannot ask for them */
  if(card.querySelector('.audit .astep')) _np.push('the calculation steps, which the Calculation tab prints in full');
  if(card.querySelector('.mdpanel[data-tab="Properties"] .csect')){
    /* the brands list is a block of its own, and a documented composition now has
       a Properties section without one: naming brands that this record does not
       print would be the sheet describing a block that is not on the card. The
       sentence is unchanged wherever the brands are there, which is every record
       that printed it before. */
    _np.push(card.querySelector('.mdpanel[data-tab="Properties"] .sitem')?'Properties and the brands registered in Egypt':'Properties');
  }
  if(card.querySelector('.provt')) _np.push('the sources and data status table, which names each value\u2019s origin and its status');
  /* a brief that prints no reference list has to say so: it is the thing a
     printed record is checked against, and losing it silently is worse than
     losing a note */
  if(!refs && !_docSecs.length){
    var _refish=card.querySelectorAll('.refnumlist li, .reflist li, [data-refs] li, details .why li').length;
    if(_refish) _np.push('the reference list, which this record keeps in a closed section of the card');
  }
  var npHtml=_np.length?('<div class="foot np"><b>Not printed on this sheet, and on the card:</b> '+esc2(_np.join('; '))+'. They take entries or open, so they are read on the card, not on paper.</div>'):'';
  if(cfg.notprinted!==false) body+=npHtml;
  body+='<div class="foot">'+(cfg.foot||'The tool does not say a trial succeeded: it prints the number, the band and the difference, and the judgement stays with the reader.')+'</div>';
  return sheetDoc({title:cfg.kicker?((a.name||'')+' \u2014 '+cfg.kicker):(a.name||''), css:css, body:head+body});
}
function briefHTML(){ return recordSheetHTML({}); }
/* the formula sheet: the composition, each level with the document behind it,
   and the references those numbers point at. No checks and no cautions - those
   are the evidence report's work, and a bench sheet that carries them buries
   the table it was printed for. */
function formulaSheetHTML(){
  return recordSheetHTML({kicker:'Formula Sheet',checks:false,cautions:false,chem:false,notprinted:false,extraCSS:sheetExtraCSS()});
}
/* the evidence report: the same figures, then the card's own checks, its
   cautions and what it says it does not know, each in the card's words, with
   the coverage table, the chemical data and the full reference list. */
function evidenceReportHTML(){
  return recordSheetHTML({kicker:'Scientific Evidence Report',checks:false,cautions:false,riskSections:true,notprinted:false,extraCSS:sheetExtraCSS()});
}
window.briefHTML=briefHTML;
/* ---- the four named sheets ----------------------------------------------
   The record leaves the building on paper for four different reasons: the
   formula to take to the bench, the trial to run and record, the evidence
   behind every number, and two formulas set side by side. Each is its own A4
   sheet with its own control, and each is built from the card in front of the
   reader, so a sheet cannot say something the card does not say.

   Nothing here recomputes a figure. A row's level, its kind word and its
   reference number are read off the card; a section's words are the card's
   words; a trial's readings are the readings it stored. The brief already
   worked this way, and the four sheets are the same rule applied to the four
   questions a reader takes to the bench. */
function sheetPrintDate(){
  var d=new Date();
  var mo=['January','February','March','April','May','June','July','August','September','October','November','December'];
  return d.getDate()+' '+mo[d.getMonth()]+' '+d.getFullYear();
}
/* the sheet itself: one document, one stylesheet, the mark behind the words */
function sheetDoc(o){
  var mk=(typeof window.mdMarkSVG==='function')?window.mdMarkSVG():null;
  var wm=mk?('<img class="wm" alt="" aria-hidden="true" src="'+mk.url+'">'):'';
  return '<!doctype html><html><head><meta charset="utf-8"><title>'+esc(o.title||'')+'</title><style>'+o.css+'</style></head><body>'+wm+o.body+'</body></html>';
}
/* the rules the named sheets add to the brief's own: the brief's sheet has to
   stay byte for byte what it was, so its stylesheet is left alone and these
   are appended only where a named sheet is printed */
function sheetExtraCSS(){
  return 'h3{font-size:8.8pt;margin:1.8mm 0 0.7mm;break-after:avoid;page-break-after:avoid}'+
   'h4{font-size:8.2pt;margin:1.5mm 0 0.5mm;break-after:avoid;page-break-after:avoid}'+
   '.kicker{font-size:7.4pt;letter-spacing:.09em;text-transform:uppercase;margin:0 0 1.4mm}'+
   '.prov{font-size:7.8pt;margin:0 0 1.8mm}'+
   '.kv{font-size:7.8pt;margin:0 0 0.8mm}'+
   '.claim{margin:0 0 0.5mm}'+
   '.sub{font-size:7.2pt;margin:0.3mm 0 1mm}'+
   'p{margin:0 0 1.2mm}'+
   'table.blank{width:100%;margin:0 0 1.6mm}'+
   'table.blank td{padding:1.2mm 0.9mm}'+
   'table.blank td.wl,td.wl{border-bottom:0.4pt solid #666}'+
   '.trial{margin:0 0 2.6mm;padding:0 0 1.6mm;border-bottom:0.4pt solid #999;break-inside:avoid}'+
   'table.kvtab{width:100%;margin:0 0 1.2mm}table.kvtab td{padding:0.4mm 0.9mm;font-size:7.6pt}'+
   'table.kvtab td.nm{width:38mm;font-weight:700}';
}
/* the card's own words, turned into a sheet block. An element's text prints as
   it stands, a table keeps its header row, a list keeps its items, and the
   marker the card draws as a chip keeps its border style - which is how a
   proposal stays visibly a proposal on a black-and-white printer. */
function sheetText(el){ return el?String(el.textContent||'').replace(/\s+/g,' ').trim():''; }
function sheetOwnText(el){
  var out='';
  Array.prototype.forEach.call(el.childNodes,function(n){
    if(n.nodeType===3){ out+=n.textContent; return; }
    if(n.nodeType!==1) return;
    /* the same rule the walker applies: an element a sheet does not print
       contributes no words here either, or a help disclosure's summary would
       still arrive as a bare line */
    if(sheetSkip(n)) return;
    out+=sheetOwnText(n);
  });
  return out.replace(/\s+/g,' ').trim();
}
function sheetSkip(el){
  var tag=(el.tagName||'');
  if(/^(BUTTON|INPUT|SELECT|TEXTAREA|OPTION|SCRIPT|STYLE)$/.test(tag)) return true;
  var cls=' '+String(el.className||'')+' ';
  /* prophelp is the card's "what this does" help disclosure: it is a stub with
     no content until it is opened, and the page's print stylesheet hides it for
     that reason. A sheet is paper, so it never carries one. */
  /* refread is the control that records a read date beside one entry, and
     refreadmsg is the sentence it answers with. Both live inside the refst line
     the walker already skips; naming them here too is what makes the promise
     hold if the line is ever drawn somewhere else - a sheet never carries a
     button, and never carries a date recorded on one device. */
  return / (rowtrace|hint|mini|studiobar|bsbtnrow|chipselwrap|tkeep|tconfirm|tmpick|tnotes|tbtns|tshare|thist|searchbox|prophelp|refst|refread|refreadmsg|refsum|refconf) /.test(cls);
}
/* the card's two markers, kept apart by border style as well as by word */
function sheetKindChip(el){
  var attr=String(el.getAttribute('data-kind')||el.getAttribute('data-rowstate')||'').toLowerCase();
  var t=sheetText(el).toUpperCase();
  if(!t) return '';
  var cls=/proposal/.test(attr)?'proposal':(/derived/.test(attr)?'derived':(/report/.test(attr)?'report':'document'));
  return '<span class="mk '+cls+'">'+esc(t)+'</span>';
}
function sheetInline(el){
  var out='';
  Array.prototype.forEach.call(el.childNodes,function(n){
    if(n.nodeType===3){ out+=esc(n.textContent.replace(/\s+/g,' ')); return; }
    if(n.nodeType!==1) return;
    if(sheetSkip(n)) return;
    var tag=n.tagName;
    if(n.hasAttribute&&(n.hasAttribute('data-kind')||n.hasAttribute('data-rowstate'))){ out+=sheetKindChip(n); return; }
    if(tag==='BR'){ out+=' '; return; }
    if(/^(B|STRONG)$/.test(tag)){ out+='<b>'+sheetInline(n)+'</b>'; return; }
    if(/^(I|EM)$/.test(tag)){ out+='<i>'+sheetInline(n)+'</i>'; return; }
    out+=sheetInline(n);
  });
  return out.replace(/\s+/g,' ').replace(/^ | $/g,'');
}
function sheetIsLeaf(el){
  var block=/^(DIV|P|UL|OL|TABLE|DETAILS|SECTION|H1|H2|H3|H4|H5|H6|DL|BLOCKQUOTE|FIGURE)$/;
  for(var i=0;i<el.children.length;i++){
    var c=el.children[i];
    if(block.test(c.tagName)&&!sheetSkip(c)) return false;
  }
  return true;
}
function sheetTable(t){
  var head='';
  var ths=t.querySelectorAll('thead th');
  if(ths.length){
    head='<thead><tr>';
    Array.prototype.forEach.call(ths,function(th){
      var n=/ (n|num) /.test(' '+String(th.className||'')+' ');
      head+='<th'+(n?' class="n"':'')+'>'+esc(sheetText(th))+'</th>';
    });
    head+='</tr></thead>';
  }
  var rows='';
  var trs=t.querySelectorAll('tbody tr');
  if(!trs.length) trs=t.querySelectorAll('tr');
  Array.prototype.forEach.call(trs,function(tr){
    if(tr.parentNode&&tr.parentNode.tagName==='THEAD') return;
    if(/ (det) /.test(' '+String(tr.className||'')+' ')) return;
    var cells='', empty=true;
    Array.prototype.forEach.call(tr.children,function(td){
      var span=Number(td.getAttribute('colspan')||1);
      var txt=sheetInline(td);
      if(txt) empty=false;
      var n=/ (n|num) /.test(' '+String(td.className||'')+' ');
      cells+='<td'+(n?' class="n"':'')+(span>1?(' colspan="'+span+'"'):'')+'>'+(txt||'')+'</td>';
    });
    if(empty) return;
    rows+='<tr>'+cells+'</tr>';
  });
  if(!rows) return '';
  return '<table>'+head+'<tbody>'+rows+'</tbody></table>';
}
function sheetList(l){
  var items='';
  Array.prototype.forEach.call(l.children,function(li){
    if(li.tagName!=='LI') return;
    var t=sheetInline(li);
    if(!t) return;
    items+='<li>'+t+'</li>';
  });
  return items?('<ul>'+items+'</ul>'):'';
}
function sheetBlocks(el,skipTitle){
  var out='';
  /* one line is one line: the card nests a heading in a box whose own text is
     the same words, and the sheet printed the phrase twice */
  var seen={};
  var put=function(html,txt){
    var k=String(txt||'').replace(/\s+/g,' ').trim().toLowerCase();
    if(k&&seen[k]) return '';
    if(k) seen[k]=1;
    return html;
  };
  if(!el) return out;
  Array.prototype.forEach.call(el.children,function(c){
    if(sheetSkip(c)) return;
    var tag=c.tagName, cls=' '+String(c.className||'')+' ';
    if(tag==='TABLE'){ out+=sheetTable(c); return; }
    if(tag==='UL'||tag==='OL'){ out+=sheetList(c); return; }
    if(/^H[1-6]$/.test(tag)){ var ht=sheetText(c); if(ht) out+='<h3>'+esc(ht)+'</h3>'; return; }
    if(tag==='DETAILS'){
      var st=sheetText(c.querySelector('summary')||c);
      var bd=c.querySelector('.csectbody, .body')||c;
      var inner=sheetBlocks(bd,st);
      if(!inner) return;
      if(st&&st!==skipTitle) out+='<h4>'+esc(st)+'</h4>';
      out+=inner; return;
    }
    if(/ (wgh|tsub|tmgrt) /.test(cls)){ var wt=sheetText(c); if(wt) out+=put('<h3>'+esc(wt)+'</h3>',wt); return; }
    if(/ wgt /.test(cls)){ var ct=sheetInline(c); if(ct) out+=put('<p class="claim"><b>'+ct+'</b></p>',sheetText(c)); return; }
    if(sheetIsLeaf(c)){ var lt=sheetInline(c); if(lt) out+=put('<p>'+lt+'</p>',sheetText(c)); return; }
    out+=sheetBlocks(c,skipTitle);
  });
  return out;
}
function sheetSection(card,panel,re){
  var p=null;
  Array.prototype.forEach.call(card.querySelectorAll('.mdpanel'),function(x){
    if(p) return;
    if(x.getAttribute('data-tab')===panel) p=x;
  });
  if(!p) return null;
  var found=null;
  Array.prototype.forEach.call(p.querySelectorAll('details.csect'),function(d){
    if(found) return;
    var sm=d.querySelector('summary');
    var t=sm?String(sm.textContent||'').replace(/\s+/g,' ').trim():'';
    if(re.test(t)) found=d;
  });
  return found;
}
function sheetSectionHTML(sec,heading){
  if(!sec) return '';
  var t=heading||sheetText(sec.querySelector('summary'));
  var bodyEl=sec.querySelector('.csectbody')||sec;
  var h=sheetBlocks(bodyEl,t);
  if(!h) return '';
  return '<h2>'+esc(t)+'</h2>'+h;
}
/* the three blocks the card's Risk assessment tab carries, in its own words:
   what the checks say, the cautions, and what this tool does not know */
function sheetRiskSections(card){
  return sheetSectionHTML(sheetSection(card,'Risk Assessment',/^What the checks say/i))+
         sheetSectionHTML(sheetSection(card,'Risk Assessment',/^Cautions/i))+
         sheetSectionHTML(sheetSection(card,'Risk Assessment',/^What this tool does not know/i));
}
/* the labels a trial form asks for, as the card writes them: a bench sheet
   needs the field names, not the inputs */
function sheetFieldLabels(root){
  var out=[];
  if(!root) return out;
  Array.prototype.forEach.call(root.querySelectorAll('label'),function(l){
    if(!l.querySelector('input,select,textarea')) return;
    if(/ (tkeep|tconfirm|tmpick|tnotes) /.test(' '+String(l.className||'')+' ')) return;
    var t=sheetOwnText(l);
    if(t&&out.indexOf(t)<0) out.push(t);
  });
  Array.prototype.forEach.call(root.querySelectorAll('.trow'),function(x){
    var b=x.querySelector('b');
    if(!b) return;
    var t=sheetText(b);
    if(t&&out.indexOf(t)<0) out.push(t);
  });
  return out;
}
/* ---- the development trial sheet ---------------------------------------
   What the tool proposes to make and measure, the readings the record's own
   tests ask for, the fields the card's form asks for, and every trial this
   browser has saved on the record - each read from the card, each printed as
   it stands. Nothing is judged here and nothing is filled in for a trial that
   never recorded it. */
function trialSheetHTML(){
  var card=document.getElementById('card');
  if(!card) return '';
  var id=(window.S&&window.S.id)||null;
  var a=id?((window.byId&&window.byId[id])||((window.DATA||[]).filter(function(x){return x.id===id;})[0])):null;
  if(!a) return '';
  var kicker='Development Trial Sheet';
  var _nm=String(a.name||'Veraform').trim()||'Veraform';
  var foot=_nm+' \u00b7 '+kicker+' \u00b7 printed '+sheetPrintDate();
  var cov='';
  var body=sheetSectionHTML(sheetSection(card,'Development Trials',/^The trial this tool proposes/i))+
           sheetSectionHTML(sheetSection(card,'Development Trials',/^Batch and process/i));
  /* what a trial records, as the card's own form asks for it */
  var entry=card.querySelector('[data-trialentry]');
  var rec='';
  var rdTab=null;
  if(entry){
    Array.prototype.forEach.call(entry.querySelectorAll('table.tbt'),function(t){
      if(rdTab) return;
      var hd=t.querySelector('thead');
      if(hd&&/Limit on this record/i.test(hd.textContent||'')) rdTab=t;
    });
  }
  if(rdTab){
    rec+='<table><thead><tr><th>Test</th><th>Limit on this record</th><th class="n">Measured</th><th>Verdict</th></tr></thead><tbody>';
    Array.prototype.forEach.call(rdTab.querySelectorAll('tbody tr'),function(tr){
      var tds=tr.querySelectorAll('td');
      rec+='<tr><td>'+esc(sheetText(tds[0]))+'</td><td>'+esc(sheetText(tds[1]))+'</td><td class="wl"></td><td class="wl"></td></tr>';
    });
    rec+='</tbody></table>';
  }
  var fields=sheetFieldLabels(entry||card);
  if(fields.length){
    rec+='<table class="blank"><tbody>'+fields.map(function(f){
      return '<tr><td>'+esc(f)+'</td><td class="wl"></td></tr>';
    }).join('')+'</tbody></table>';
  }
  if(rec){
    body+='<h2>What this trial records</h2><p class="prov">The readings the record\u2019s own tests ask for, against the limit it prints for each, and the batch facts the record keeps with a trial. Written here at the bench, recorded on the card.</p>'+rec;
  }
  /* the trials this browser has saved on this record */
  var rows=card.querySelectorAll('[data-trialrow]');
  var saved='';
  Array.prototype.forEach.call(rows,function(row){
    var sum=row.querySelector('.tmgrline');
    var meta=row.querySelector('.tmgrline.tmeta2');
    saved+='<div class="trial"><h3>'+esc(sheetText(sum)||'Trial')+'</h3>';
    if(meta) saved+='<p class="kv">'+esc(sheetText(meta))+'</p>';
    var ft=null;
    Array.prototype.forEach.call(row.querySelectorAll('table.tbt'),function(t){
      if(ft) return;
      if(t.querySelector('td.nm')) ft=t;
    });
    if(ft){
      saved+='<table class="kvtab"><tbody>';
      Array.prototype.forEach.call(ft.querySelectorAll('tbody tr'),function(tr){
        var tds=tr.querySelectorAll('td');
        saved+='<tr><td class="nm">'+esc(sheetText(tds[0]))+'</td><td>'+esc(sheetText(tds[1]))+'</td></tr>';
      });
      saved+='</tbody></table>';
    }
    Array.prototype.forEach.call(row.querySelectorAll('.trow'),function(x){
      var t=sheetText(x); if(t) saved+='<p>'+esc(t)+'</p>';
    });
    Array.prototype.forEach.call(row.querySelectorAll('.tcite'),function(x){
      /* the batch line is printed once for the whole sheet, at the section
         level below: printing it inside every trial's block repeats the same
         sentence down the page, and a reader with four trials reads it five
         times. The card's own verdict block keeps it, where one trial is in
         front of the reader and once is the right number. */
      if(x.hasAttribute('data-batchline')) return;
      var t=sheetText(x); if(t) saved+='<p class="sub">'+esc(t)+'</p>';
    });
    Array.prototype.forEach.call(row.querySelectorAll('table.tbt'),function(t){
      if(t===ft) return;
      var hd=t.querySelector('thead');
      if(!hd||!/Component/i.test(hd.textContent||'')) return;
      var lab=t.previousElementSibling;
      saved+='<h4>'+esc(lab?sheetText(lab):'The composition')+'</h4>';
      saved+='<table><thead><tr><th>Component</th><th class="n">% w/w</th></tr></thead><tbody>';
      Array.prototype.forEach.call(t.querySelectorAll('tbody tr'),function(tr){
        var tds=tr.querySelectorAll('td');
        saved+='<tr><td>'+esc(sheetText(tds[0]))+'</td><td class="n">'+esc(sheetText(tds[1]))+'</td></tr>';
      });
      saved+='</tbody></table>';
    });
    saved+='</div>';
  });
  body+='<h2>Trials saved on this device</h2>'+(saved||('<p class="prov">No trial is saved on this device for this record yet. A trial is recorded on the card\u2019s Development Trials tab, and every trial saved there prints here.</p>'));
  /* a printed trial sheet is the page where a reading is most likely to be read
     on its own, months later, by someone who never saw the card */
  if(saved) body+='<p class="prov">'+esc(TRIAL_BATCH_LINE)+'</p>';
  body+='<div class="foot">The tool does not say a trial succeeded: it prints the number, the band and the difference, and the judgement stays with the reader.</div>';
  return sheetDoc({title:(a.name||'')+' \u2014 '+kicker, css:sheetCSS(foot)+sheetExtraCSS(), body:sheetHead(a,cov,kicker)+body});
}
/* ---- the formula comparison report -------------------------------------
   The comparison the reader has on screen, printed as it stands. The columns
   are the records it compares, each row is a component or a check, and a
   component a record does not carry says so rather than printing a zero. */
function comparisonReportHTML(){
  var _cmpCSS='th{white-space:normal}table{table-layout:fixed}td,th{font-size:7.6pt}';
  var w=document.querySelector('#card .cmpwrap');
  if(!w) return '';
  var kicker='Formula Comparison Report';
  var names=[];
  Array.prototype.forEach.call(w.querySelectorAll('table.cmpt thead .cmpname'),function(x){
    var t=sheetText(x); if(t&&names.indexOf(t)<0) names.push(t);
  });
  var foot=(names.length?names.join(' / '):'Veraform')+' \u00b7 '+kicker+' \u00b7 printed '+sheetPrintDate();
  var body='<div class="kicker">'+esc(kicker)+'</div><h1>'+esc(names.join(' / ')||'Formula comparison')+'</h1>'+sheetScopeHTML();
  var head=w.querySelector('.cmphead');
  if(head) body+='<p class="prov">'+esc(sheetText(head))+'</p>';
  Array.prototype.forEach.call(w.querySelectorAll('table.cmpt'),function(t,ti){
    var cols=[];
    Array.prototype.forEach.call(t.querySelectorAll('thead .cmpcol'),function(th){
      var nm=sheetText(th.querySelector('.cmpname'));
      var st=sheetText(th.querySelector('.cmpstr'));
      var bd=sheetText(th.querySelector('.cmpbadge'));
      cols.push(esc(nm)+(st?('<br>'+esc(st)):'')+(bd?('<br><span class="sub">'+esc(bd)+'</span>'):''));
    });
    var first=sheetText(t.querySelector('thead th'));
    body+='<h2>'+(ti===0?'Composition':(first||'Comparison'))+'</h2>';
    body+='<table><thead><tr><th>'+(first||'Component')+'</th>';
    cols.forEach(function(c){ body+='<th>'+c+'</th>'; });
    body+='</tr></thead><tbody>';
    Array.prototype.forEach.call(t.querySelectorAll('tbody tr'),function(tr){
      if(/ (cmpnames) /.test(' '+String(tr.className||'')+' ')){
        body+='<tr><td colspan="'+(cols.length+1)+'" class="sub">'+esc(sheetText(tr))+'</td></tr>';
        return;
      }
      var hd=tr.querySelector('.cmprowh');
      var role=sheetText(hd?hd.querySelector('.cmprole'):null);
      var cells='';
      Array.prototype.forEach.call(tr.querySelectorAll('.cmpcol'),function(td){
        var v=sheetText(td.querySelector('.cmpval'));
        var m=sheetText(td.querySelector('.cmpmg'));
        cells+='<td>'+(v?esc(v):'<span class="sub">no percentage printed</span>')+(m?('<br><span class="sub">'+esc(m)+'</span>'):'')+'</td>';
      });
      body+='<tr><td><b>'+esc(hd?sheetText(hd).replace(role,'').trim():'')+'</b>'+(role?('<br><span class="sub">'+esc(role)+'</span>'):'')+'</td>'+cells+'</tr>';
    });
    body+='</tbody></table>';
  });
  var cf=w.querySelector('.cmpfoot .cmpnote');
  body+='<div class="foot">'+esc(cf?sheetText(cf):'Comparing is reading, not judging: no column is marked better, and no figure is adjusted to make the two line up.')+'</div>';
  return sheetDoc({title:'Formula Comparison Report', css:sheetCSS(foot)+sheetExtraCSS()+_cmpCSS, body:body});
}
/* ---- the four controls -------------------------------------------------- */
function printSheetHTML(html){
  if(!html) return;
  var w=window.open('','_blank');
  if(!w){ alert('The browser blocked the print window. Allow pop-ups for this page and try again.'); return; }
  w.document.open(); w.document.write(html); w.document.close();
  w.focus(); setTimeout(function(){ try{ w.print(); }catch(e){} },350);
}
function printBrief(){ printSheetHTML(briefHTML()); }
window.printBrief=printBrief;
function printExport(kind){
  try{
    if(kind==='formula'){ printSheetHTML(formulaSheetHTML()); return; }
    if(kind==='trial'){ printSheetHTML(trialSheetHTML()); return; }
    if(kind==='evidence'){ printSheetHTML(evidenceReportHTML()); return; }
    if(kind==='compare'){
      /* a comparison report needs two records. With none on screen, the reader
         is asked for the second one: the comparison opens with its own report
         control on it, and nothing is compared on a guess. */
      if(!document.querySelector('#card .cmpwrap')){
        if(window.cmpPicker) window.cmpPicker((window.S&&window.S.id)||'');
        return;
      }
      printSheetHTML(comparisonReportHTML()); return;
    }
  }catch(e){}
}
window.printExport=printExport;
document.addEventListener('click',function(ev){
  var t=ev.target; if(!t) return;
  var brief=(t.closest?t.closest('[data-brief]'):null);
  if(brief){ printBrief(); return; }
  var btn=(t.closest?t.closest('[data-sheet]'):null);
  if(!btn) return;
  try{ if(ev.preventDefault) ev.preventDefault(); }catch(e){}
  var d=btn.closest?btn.closest('details'):null;
  if(d) d.removeAttribute('open');
  printExport(btn.getAttribute('data-sheet'));
});

/* ---- trial 1 -------------------------------------------------------------
   The first thing a reader meets: what to make, what to measure, and what
   each measurement is for. It is one starting point, not the best formula,
   and the card says so. The observation list is where the units are explained,
   because a viscosity with no spindle is not a number anyone can compare. */

/* ---- what this tool does not know about this API -------------------------
   Four plain points, at the top of the card, before any number. Every tool
   gives an answer; almost none says where its answer stops, and this is the
   block that does. A record may carry its own list; where it does not, the
   generic points below are still true of it, so they are shown as such. */
function unknownsItemsFor(a){
  var _uDoc=0,_uProp=0;
  ((a&&a.formula)||[]).forEach(function(r){
    if(/^active$/i.test(String(r[1]||''))) return;
    var _t=''; try{ _t=rowStateTag(r,a); }catch(e){ _t=''; }
    if(_t==='DOCUMENT') _uDoc++; else if(_t==='PROPOSAL') _uProp++;
  });
  var _uFirst=(_uDoc&&!_uProp)
    ? 'The excipient levels are the document\u2019s own figures, as each row in the table says; where a row carries a band from a different document, the row says so.'
    : ((_uDoc&&_uProp)
      ? ('Of the '+(_uDoc+_uProp)+' excipient levels, '+_uDoc+' are a document\u2019s own figures and '+_uProp+' are this tool\u2019s starting proposal; each row says which it is.')
      : 'The excipient levels are this tool\u2019s starting proposal; no document found states them for this product.');
  return [
    _uFirst,
    'The checks say nothing about whether the formulation is sound, and nothing about stability, manufacture or scale.',
    'Only the documents cited on this card were searched. No systematic search of the literature or of any register has been made for this API unless the coverage line says one was.'
  ];
}
window.unknownsItemsFor=unknownsItemsFor;
function unknownsBlock(a){
  var own=(a&&a.unknowns&&a.unknowns.length)?a.unknowns:null;
  /* the default points come from unknownsItemsFor, the same function the strip on
     the face of the card reads, so the tab and the strip cannot disagree */
  var items=own||unknownsItemsFor(a);
  var h='<div class="wg" data-unknowns="1"><div class="wgh">What this tool does not know about this API</div><div class="wgi"><div class="wgd"><ul class="blist">'+
    items.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul></div></div></div>';
  return h;
}
window.unknownsBlock=unknownsBlock;

/* ---- what this record's own data raises ----------------------------------
   The block above is true of every record, which is why it reads the same on
   every card. This one can only be written for a record whose own figures and
   documents have been read: each entry names something the record itself
   carries that is still open, prints the document behind it, and says what it
   does not establish. The entries live in build/risk-notes.js, keyed by record
   id, so a record with no entry prints exactly what it printed before and no
   card is given a manufactured one to fill the space. */
/* A risk point's sources, the way every other citation on the card works: the
   document is named by a number in the sentence it supports, and its full entry
   is minted into the record's own reference list by numberReferences, which
   reuses the number a document already has on this card rather than minting a
   second one. Nothing is printed inline as a full citation.

   A source field can name more than one thing: a document, and a part of the
   record itself ("this record's basis", "the composition rows"). A document is
   numbered; a part of the record is not a document and is named in one short
   line under the entry, because pointing a reader at the card they are already
   reading needs no entry in the Sources tab. */
/* The name a document is shown by where it is cited: short enough to sit in a
   cell or a sentence, with the number numberReferences mints beside it. The
   full entry lives in the record's reference list, so a reader who wants the
   whole citation follows the number rather than reading it twice. */
function citeLabel(text){
  var s=String(text==null?'':text).replace(/\s+/g,' ').trim();
  if(!s) return '';
  s=s.replace(/^(range|source|basis|from|as cited)\s*:\s*/i,'');
  var m=s.match(/^([^,;:]{6,90})/);
  var out=m?m[1]:s.slice(0,90);
  return out.replace(/[\s.]+$/,'');
}
window.citeLabel=citeLabel;
/* ---- the pH sentence carries its provenance -------------------------------
   A stability window printed as a bare sentence reads as a fact, and this field
   had no way to hold the document behind it: 51 of the 54 records print one and
   none of them could cite anything. A record may now carry phRef, the id of a
   document in its own references that states the pH. When it does, the sentence
   prints with that citation beside it and the pointer is numbered the way every
   other pointer on the card is. When it does not, the sentence opens with plain
   words saying the references this record holds do not state it, which is what a
   reader needs in place of a source. A record that must say its own provenance in
   its own words keeps that wording in phHTML, printed as it stands. */
function phSentenceHtml(a, inner){
  if(!a) return '';
  var raw=(a.phHTML&&String(a.phHTML).trim())?String(a.phHTML):'';
  if(raw) return raw;
  /* an empty field is not a statement this tool made: the caller has already
     worded it as the kind of empty it is, and a summary label in front of that
     sentence would claim authorship of a sentence about a missing field */
  if(a.ph==null||!String(a.ph).trim()) return (inner!=null)?String(inner):'';
  var sent=(inner!=null)?String(inner):String(a.ph);
  if(!String(sent).trim()) return sent;
  var id=String(a.phRef||''), src=null;
  try{
    if(id && typeof SRC!=='undefined' && SRC){
      for(var i=0;i<SRC.length;i++){ if(SRC[i]&&SRC[i].id===id){ src=SRC[i]; break; } }
    }
  }catch(e){}
  if(src && src.title){
    var t=String(src.title);
    return sent+' <span class="cite" data-cite="'+esc(t)+'">'+esc(citeLabel(t))+'</span>';
  }
  return '<span class="phnosrc">This tool\u2019s summary: none of the references this record holds states this range.</span> '+sent;
}
window.phSentenceHtml=phSentenceHtml;
function riskSourceParts(s){
  return String(s||'').split(/\s*;\s*/).filter(function(x){ return String(x||'').trim(); });
}
function riskPartIsRecordRef(p){
  return /^\s*(this record|the record|this card|the composition rows|its\b|the study\u2019s own|the study's own|the label\u2019s|the label's|the patent examples quoted)/i.test(String(p||''));
}
function riskNotesBlock(a){
  var r=(typeof RISKNOTES!=='undefined'&&a&&a.id)?RISKNOTES[a.id]:null;
  if(!r||!r.items||!r.items.length) return '';
  var h='<div class="wg" data-risknotes="1"><div class="wgh">What this record\u2019s own data raises</div>';
  if(r.lead) h+='<div class="wgi" data-analysis="1"><div class="wgd">'+esc(r.lead)+'</div></div>';
  r.items.forEach(function(it){
    var parts=riskSourceParts(it.s);
    var marks='', fromRecord=[];
    parts.forEach(function(p){
      if(riskPartIsRecordRef(p)){
        /* "Read from this record: this record's caution" says it twice */
        fromRecord.push(String(p).replace(/\.$/,'').replace(/^\s*this record[\u2019']s\s+/i,'the '));
        return;
      }
      /* an empty cite span: the marker lands in the sentence and the entry goes
         to the reference list */
      marks+=' <span class="cite" data-cite="'+esc(p)+'"></span>';
    });
    h+='<div class="wgi" data-analysis="1"><div class="wgt">'+esc(it.t)+'</div>'+
       '<div class="wgd">'+it.d+marks+'</div>'+
       (fromRecord.length?('<div class="wgm">Read from this record: '+esc(fromRecord.join('; '))+'.</div>'):'')+
       '</div>';
  });
  h+='</div>';
  return h;
}
window.riskNotesBlock=riskNotesBlock;
/* a pointer from a row to a block inside a shut section opens that section
   before it scrolls: a link that lands on a closed box is a link that did
   nothing */
document.addEventListener('click',function(ev){
  var a=ev.target&&ev.target.closest?ev.target.closest('a[data-jump]'):null;
  if(!a) return;
  var id=a.getAttribute('data-jump'); if(!id) return;
  var el=document.getElementById(id); if(!el) return;
  ev.preventDefault();
  var d=el.closest?el.closest('details'):null;
  if(d&&!d.open) d.open=true;
  try{ el.scrollIntoView({block:'start',behavior:'smooth'}); }catch(e){ el.scrollIntoView(); }
});

/* ---- the neutraliser, read against its own source ----------------------
   The ratio on the Trometamol row is a chart figure. This block sets it beside
   the stoichiometric figure from the same data sheet's constants, because a
   reader who does that arithmetic deserves to find it already done, and
   because the two numbers are different. Neither is a final amount. */
function neutraliserBlock(a){
  var rows=a.formula||[];
  var t=rows.filter(function(r){ return /trometamol/i.test(String(r[0]||'')); })[0];
  var c=rows.filter(function(r){ return /carbomer/i.test(String(r[0]||'')); })[0];
  if(!t||!c) return '';
  var tp=Number(t[2]), cp=Number(c[2]);
  if(!isFinite(tp)||!isFinite(cp)||cp<=0) return '';
  var chart=cp*1.32;                 /* 3.3 parts of a 40% solution per part polymer */
  var stoichLo=cp*(1/80)*121.14, stoichHi=cp*(1/76)*121.14;
  var h='<div class="wg" id="neutraliser" data-neutraliser="1"><div class="wgh">The neutraliser: the chart\u2019s ratio, what stoichiometry says, and why '+f2(tp)+'% is a starting point</div>';
  h+='<div class="wgi"><div class="wgd">'+
     '<span class="rkind manufacturer" data-kind="manufacturer">manufacturer</span> Lubrizol technical data sheet TDS-237, <i>Neutralizing Carbopol and Pemulen in Aqueous and Hydroalcoholic Systems</i>, edition 16 September 2009, Figure 4 (the neutralisation ratio chart): <b>3.3 parts of a 40% tromethamine solution per 1.0 part Carbopol polymer, for exact neutralisation at pH 7.0</b>. The 40% is part of the figure, not a detail of it: 3.3 parts of solution carries about 1.32 parts of tromethamine itself per part of polymer, which at this record\u2019s '+f2(cp)+'% carbomer is <b>about '+f2(chart)+'% tromethamine</b>. The chain, printed: <b>3.3 \u00d7 0.40 = '+f2(1.32)+' g tromethamine per g of polymer; 1.32 \u00d7 '+f2(cp)+'% carbomer = '+f2(chart)+'% of the batch</b>. The 0.40 is what makes the arithmetic work: a chart read as 3.3 parts of pure tromethamine would give '+f2(3.3*cp)+'%, two and a half times as much.</div></div>';
  h+='<div class="wgi"><div class="wgd">'+
     '<span class="rkind derived" data-kind="derived">derived</span> The chart is a practical recommendation, not a stoichiometric equivalence, and the gap is worth printing. The same data sheet states that these polymers share an equivalent weight of 76 \u00b1 4 g/eq, and tromethamine is 121.14 g/mol, so full neutralisation of 1 g of polymer takes about 1.51-1.59 g of tromethamine: at '+f2(cp)+'% carbomer, <b>about '+f2(stoichLo)+' to '+f2(stoichHi)+'%</b>, against the chart\u2019s '+f2(chart)+'%. The chart\u2019s other rows sit below strict stoichiometry in the same way (sodium hydroxide at 2.3 parts of an 18% solution per part polymer works out at about 0.010 equivalents per gram, against 0.013 at that equivalent weight). <b>Neither number is a final neutralisation amount for this formula.</b></div></div>';
  h+='<div class="wgi"><div class="wgd">'+
     '<span class="rkind proposal" data-kind="proposal">this tool\u2019s proposal</span> This row carries <b>'+f2(tp)+'% w/w</b>: '+Math.round(100*tp/chart)+'% of the chart\u2019s ratio and about '+Math.round(100*tp/stoichHi)+' to '+Math.round(100*tp/stoichLo)+'% of the stoichiometric figure. That is why it is labelled a starting point. A batch neutralised at '+f2(tp)+'% may not reach pH 7.00, and this card does not claim it will. The amount that is right is the amount that brings <i>this</i> batch to the measured pH: add the neutraliser in portions, measure, and let the reading decide.</div></div>';
  h+='</div>';
  return h;
}

/* ---- the pH target, said in the card's own words ------------------------
   The record carries a pH value and a short note, not the reasoning behind
   it. The reasoning is derived here, from the two manufacturer documents the
   card already cites, so it cannot drift from the record's stored text and
   does not depend on the record being rewritten. Nothing is invented: the
   target is the record's own number, and both documents are the ones the
   trial sheet cites. */
function phTargetSentence(a){
  var g=a.gel||{};
  if(g.ph==null) return null;
  var t=f2(g.ph);
  return 'Veraform\u2019s starting target is pH '+t+', and no source for this product states a pH: the EDA-approved leaflet, the Polish summary of product '
    +'characteristics sections this record uses, and the register entry print none. The target sits inside the manufacturer\u2019s published window, not in a '
    +'specification: Lubrizol\u2019s formulation guide (20-237402, 2020, p.5) puts maximum viscosity typically at pH 6.0-7.0 and says at p.10 that neutraliser '
    +'is introduced gradually to let the pH equilibrate, and Lubrizol technical data sheet TDS-237 (edition 16 September 2009) puts optimum viscosity '
    +'typically at pH 6.5-7.5 and draws its neutralisation ratio chart at pH 7.0. The formula carries a volatile base and a weakly acidic API, so pH is the '
    +'variable to measure over time, not to predict.';
}
window.phTargetSentence=phTargetSentence;

/* The two sentences that sit after the Trometamol row's own note. They are
   built here, from the row's own levels, so the row reads correctly on a page
   whose record still carries the shorter note. */
function neutraliserNoteExtra(a,row){
  if(!row||!/trometamol/i.test(String(row[0]||''))) return '';
  var c=(a.formula||[]).filter(function(r){ return /carbomer/i.test(String(r[0]||'')); })[0];
  var cp=c?Number(c[2]):NaN, tp=Number(row[2]);
  if(!isFinite(cp)||cp<=0||!isFinite(tp)) return '';
  var chart=cp*1.32, lo=cp*(1/80)*121.14, hi=cp*(1/76)*121.14;
  return ' The chart is a practical recommendation, not a stoichiometric equivalence: on the data sheet\u2019s own equivalent weight for these polymers '
    +'(76 \u00b1 4 g/eq) full neutralisation of '+f2(cp)+'% carbomer comes to about '+f2(lo)+'-'+f2(hi)+'% tromethamine, above the chart\u2019s '+f2(chart)+'%. '
    +'Neither figure is a final neutralisation amount for this formula: the amount is what brings this batch to the measured pH, and that is decided at the bench.';
}
/* the neutralisation trial's "change to" cites the target: it says what the
   target is and where it comes from, not that a document set it */
function neutraliserTrialCite(a){
  var g=a.gel||{}, t=(g.ph!=null?f2(g.ph):'7.00');
  return 'Veraform\u2019s starting target pH '+t+', not a specification: no source for this product states a pH. Lubrizol Life Science Health, Excipient '
    +'Formulation and Processing Guide for Oral Liquid and Topical Dosage Forms, document 20-237402, (c) 2020, p.5: maximum viscosity is typically '
    +'achieved at pH 6.0-7.0; p.10: neutralizers should be gradually introduced to allow pH equilibration. Lubrizol technical data sheet TDS-237, edition '
    +'16 September 2009: optimum viscosity is typically achieved at pH 6.5-7.5, and its neutralisation ratio chart is drawn at pH 7.0.';
}

/* ---- the pH target, and what was measured -------------------------------
   The target is this tool's own: no source for this product states a pH.
   It sits inside the manufacturer's viscosity window, and the card says so
   where the number is printed rather than in a footnote. The measured side is
   read back from the last saved trial, so the target and the reading sit in
   one place and cannot drift apart. */
function phTargetBlock(a){
  var g=a.gel||{}, target=(g.ph!=null?f2(g.ph):'7.00');
  var list=[]; try{ list=trialsFor(a.id)||[]; }catch(e){ list=[]; }
  var last=list.length?list[list.length-1]:null;
  var v=function(x,suffix){ if(x==null||x===''||(typeof x==='number'&&!isFinite(x))) return '<span class="muted">not recorded</span>'; return esc(String(x))+(suffix||''); };
  var h='<div class="wg" data-phtarget="1"><div class="wgh">pH: the target, where it comes from, and what was measured</div>';
  h+='<div class="wgi"><div class="wgt">Target pH '+target+' <span class="rkind proposal" data-kind="proposal">this tool\u2019s starting target</span></div>'+
     '<div class="wgd">No source for this product states a pH: the EDA-approved leaflet, the Polish summary of product characteristics sections this record uses, and the register entry print none. '+target+' sits inside the manufacturer\u2019s window, not in a specification: Lubrizol\u2019s formulation guide (document 20-237402, 2020, p.5) puts maximum viscosity typically at pH 6.0-7.0 and says at p.10 that neutraliser is introduced gradually, and TDS-237 (edition 16 September 2009) puts optimum viscosity typically at pH 6.5-7.5 and draws its neutralisation chart at pH 7.0. It is a starting point to titrate to, and the batch decides.</div></div>';
  h+='<div class="wgi"><table class="tbt"><thead><tr><th>pH</th><th>Value</th></tr></thead><tbody>'+
     '<tr><td class="nm">Target</td><td>'+target+'</td></tr>'+
     '<tr><td class="nm">Target source</td><td>Veraform\u2019s starting target, inside the manufacturer\u2019s window; no source for this product states one</td></tr>'+
     '<tr><td class="nm">Measured pH</td><td>'+v(last?last.ph:null)+'</td></tr>'+
     '<tr><td class="nm">Method</td><td>'+v(last?last.method:null)+'</td></tr>'+
     '<tr><td class="nm">Temperature</td><td>'+v(last&&last.temp!=null?last.temp+' C':null)+'</td></tr>'+
     '<tr><td class="nm">Adjustment record</td><td>'+v(last?last.adjust:null)+'</td></tr>'+
     '</tbody></table>'+
     '<div class="refsub">'+(last?('Read from the last trial saved on this record ('+esc(last.savedAt||'date not recorded')+'). The fields are recorded in the trial form at the end of the card.'):'Nothing measured yet: the trial form at the end of the card records these four, and the last saved trial is read back here.')+'</div></div>';
  h+='</div>';
  return h;
}

function trial1Block(a){
  /* trial 1 was written out in full here and again on Development Trials. It
     lives there now, once; this is the pointer, so the Composition tab still
     tells the reader the trial exists and where it is - and, since the trial
     loop is what the rest of the card is for, it can start the trial from
     here. The control presses the tab the card already draws and puts the
     reader at the form that tab already contains: it builds no second form,
     so the two ways in cannot drift apart. */
  return '<div class="wg" data-trial1pointer="1"><div class="wgh">The first trial</div>'
    +'<div class="wgi"><div class="wgd">Trial 1 is written out in full in the section below, with the composition it holds, what to measure, and what each reading is for.</div>'
    +'<div class="tbtns"><button type="button" class="btn" data-starttrial1="1">Start this trial</button>'
    +'<span class="small" style="align-self:center">Opens the trial form on this tab with the composition above already in it, and leaves the caret in the trial number.</span></div></div></div>';
}
function trial1BlockOld(a){
  var g=a.gel||{}, target=(g.ph!=null?f2(g.ph):'7.00');
  var h='<div class="wg" data-trial1="1"><div class="wgh">The first trial: the composition, and what to measure</div>';
  h+='<div class="wgi"><div class="wgd"><b>The composition below is one starting point,</b> not a claim that it is the best formula. '+
     'Record every reading in the trial form at the end of this card: the tool reads the numbers back and says what they rule out, what stays open, and what to try next.</div></div>';
  h+='<div class="wgi"><div class="wgt">What to measure, and what each measurement is for</div><div class="t1grid">'+
     '<div class="t1cell"><b>Viscosity, in mPa&middot;s</b><span>with the spindle, the speed and the temperature. A viscosity without those is not a number anyone can compare: the reading depends on all three, so the card asks for them with it.</span></div>'+
     '<div class="t1cell"><b>pH</b><span>the thickener only builds viscosity in a narrow range. Veraform\u2019s starting target is '+target+', inside the manufacturer\u2019s window: pH 6.0-7.0 in Lubrizol\u2019s formulation guide (20-237402, p.5) and 6.5-7.5 in TDS-237, whose neutralisation chart is drawn at 7.0. No source for this product states a pH, so it is a point to titrate to, not a specification.</span></div>'+
     '<div class="t1cell"><b>Appearance</b><span>on the four-way scale the form uses: transparent, hazy, opaque, gritty. Gritty points at undispersed polymer, which is a different fault from haze.</span></div>'+
     '<div class="t1cell"><b>Separation</b><span>whether the phases separated. A separated batch can have separated because the polymer never hydrated, or because the salt broke the dispersion: different faults, different next trials, and a separated batch is judged before anything else.</span></div>'+
     '</div></div>';
  h+='<div class="wgi"><div class="wgd">Change one variable per trial, so a result can be attributed to it. The tool never says a trial succeeded: it prints the number, the band it is compared against, and the difference, and the judgement stays with you.</div></div>';
  h+='<div class="wgi" data-markers="1"><div class="wgt">Three kinds of thing appear on this card, and they are never merged</div><ul class="blist">'+
     '<li><span class="rkind guideline">document</span> a figure a published document states, carrying its reference number.</li>'+
     '<li><span class="rkind proposal">this tool\u2019s proposal</span> a level or a step this tool suggests, with no document behind it.</li>'+
     '<li><span class="rkind report">report</span> something a person did and saw, with their name and the date.</li>'+
     '</ul></div>';
  h+='</div>';
  return h;
}

/* ---- reported experience ------------------------------------------------
   A report is not a document. It carries who reported it, when, on what, and
   what was observed, and the card never lets the two read as one: the heading,
   the tag and the wording all say report. Nothing enters here from a private
   session without the person having released it, and a report is never shown
   as a procedure to follow or as a prediction. */
function reportedBlock(a){
  var rp=a.reported;
  var cf=null; try{ cf=confirmedReportHTML(a); }catch(e){}
  if(!rp||!rp.steps||!rp.steps.length){
    /* a trial recorded and confirmed on this device is reported experience by
       definition, so it appears here as well as in the proposal block, built
       from the same reader so the two cannot disagree */
    if(cf){
      return '<div class="wg" data-reported="confirmed"><div class="wgh">Reported experience: what someone actually ran</div>'+cf+
        '<div class="wgi"><div class="wgd">This is the only report held for this record. It is a report of one batch, not a procedure to follow, and the tool does not say the steps caused the outcome.</div></div></div>';
    }
    return '<div class="wg" data-reported="none"><div class="wgh">Reported experience: what someone actually ran</div>'+
      '<div class="wgi"><div class="wgd"><b>No report is held for this record.</b> Nobody has shared a trial of this formula with this tool, so there is nothing here to show. '+
      'This tool does not write a procedure of its own to fill the gap.</div></div></div>';
  }
  var h='<div class="wg" data-reported="yes"><div class="wgh">Reported experience: what someone actually ran</div>';
  h+='<div class="wgi"><div class="wgd"><span class="rkind report" data-kind="report">Report</span> This is one report of what a person did, under the conditions listed, and what was observed. '+
     '<b>It is not a procedure to follow.</b> The tool does not say the steps caused the outcome, and does not say the same steps will work again.</div>';
  h+='<div class="refsub" style="margin-top:4px">Reported by '+esc(rp.by||'')+(rp.date?(' on '+esc(rp.date)):'')+(rp.where?(' &middot; '+esc(rp.where)):'')+'</div>';
  if(rp.conditions&&rp.conditions.length){
    h+='<div class="refsub" style="margin-top:6px"><b>Conditions</b></div><ul class="blist">'+
      rp.conditions.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ul>';
  }
  h+='<div class="refsub" style="margin-top:6px"><b>What was done</b></div><ol class="blist">'+
    rp.steps.map(function(st){
      var t=esc(st.what||'');
      return '<li>'+t+(st.condition?(' <span class="muted">&mdash; condition: '+esc(st.condition)+'</span>'):'')+'</li>';
    }).join('')+'</ol>';
  if(rp.outcome) h+='<div class="refsub" style="margin-top:6px"><b>What was observed:</b> '+esc(rp.outcome)+'</div>';
  h+='</div></div>';
  if(cf) h+=cf;
  return h;
}
/* ---- cautions ------------------------------------------------------------
   Each caution is a caution in its own right, not a line inside a check: the
   reader who skips the arithmetic still meets them. */
function cautionsBlock(a){
  var c=a.cautionsHTML||null;
  if(!c&&(!a.cautions||!a.cautions.length)) return '';
  /* the heading says what the block holds and how many, so it reads as a list of
     cautions rather than as a label that might open */
  var h='<div class="wg" data-cautions="1"><div class="wgh">Cautions for this formula ('+(c?c.length:(a.cautions||[]).length)+')</div>';
  h+='<div class="wgi"><div class="wgd"><ul class="blist">'+vfCautionsItems(a)+'</ul></div></div>';
  if(a.possibleHTML&&a.possibleHTML.length){
    h+='<div class="wgi" data-possible="1"><div class="wgt">Is this even possible? Yes: a marketed product carries the same levels</div><div class="wgd">'+
      /* rendered, not escaped: the Composition tab renders the same field, and
         escaping it here printed the <span class="cite"> markup as visible text */
      a.possibleHTML.map(function(t){return String(t);}).join(' ')+'</div></div>';
  }
  h+='</div>';
  return h;
}

/* ---- the reader's own composition -----------------------------------------
   A card that shows one formula tells a reader what we would make, not what is
   wrong with what he made. These fields take his levels and the checks run on
   them. Nothing here proposes a level: every line says where the entered
   figure stands against a cited constant, and where a check cannot be computed
   it says so instead of guessing. No number in the output comes from this
   record once a field has been changed.
   ------------------------------------------------------------------------- */
function ownNum(v,dp){ if(!isFinite(v)) return '\u2014'; return (Math.round(v*Math.pow(10,dp))/Math.pow(10,dp)).toFixed(dp); }
function ownBlock(a){
  var g=a.gel||{}, apis=g.apis||[], carb=(a.formula||[]).filter(function(x){return /carbomer/i.test(x[0]);})[0];
  var val=function(re){var r=(a.formula||[]).filter(function(x){return re.test(x[0]);})[0];return r?r[2]:'';};
  var f=function(id,label,v,step){var sv=(typeof v==='number'&&isFinite(v))?v.toFixed(2):String(v);
    return '<label class="ownf"><span>'+esc(label)+'</span><input id="'+id+'" type="number" step="'+(step||0.01)+'" value="'+esc(sv)+'"></label>';};
  var grade=carb?String(carb[0]).replace(/^[^(]*\(/,'').replace(/\)\s*$/,''):'';
  /* the field is filled from the formula's alcohol row, so it carries that row's
     name: calling 10.00% of isopropyl alcohol "Ethanol" put a chemical in the
     input that the formula does not contain. */
  var alRow=(a.formula||[]).filter(function(x){return /alcohol/i.test(String(x[0]||''));})[0];
  var alName=alRow?String(alRow[0]).replace(/\s*\(.*\)\s*$/,''):'Alcohol';
  return '<div class="wg" data-own="1"><div class="wgh">Your own composition: the same checks, on your figures</div>'+
    '<div class="wgi"><div class="wgd">Every field starts at the level in this record. Change one and every result below is recomputed from your figures alone: no number below then comes from this record. '+
    '<b>This block does not propose a formula.</b> It evaluates what you entered and says where it stands. It does not suggest a level, does not rank your formula against this one, and does not offer an alternative composition. Where a check cannot be computed from what is entered, it says that instead of guessing.</div>'+
    '<div class="ownform">'+
      f('o_aescin','Aescin, % w/w',val(/aescin/i))+
      f('o_deas','Diethylamine salicylate, % w/w',val(/diethylamine/i))+
      f('o_carb','Carbomer, % w/w (this tool\'s proposal)',val(/carbomer/i))+
      '<label class="ownf"><span>Carbomer grade</span><input id="o_grade" type="text" value="'+esc(grade)+'"></label>'+
      f('o_water','Water, % w/w (the remainder of the batch)',val(/water/i))+
      '<label class="ownf"><span>Water closes the batch (q.s. to 100.00%)</span><input type="checkbox" id="o_waterqs" checked></label>'+
      f('o_eth',alName+', % w/w (this tool\'s proposal)',val(/alcohol/i))+
      /* the rows this block does not check still count towards the total: five
         rows worth 2.90% produced no line at all before */
      (a.formula||[]).map(function(x,i){
        if(/aescin|diethylamine|carbomer|water|alcohol/i.test(String(x[0]||''))) return '';
        return f('o_row'+i,String(x[0]).replace(/\s*\(.*\)\s*$/,'')+', % w/w (this tool\'s proposal)',x[2]);
      }).join('')+
      f('o_ph','pH (Veraform\u2019s starting target; type your own to test it)',(g.ph!=null?g.ph:7),0.01)+
    '</div></div><div id="ownOut"></div></div>';
}
function ownCalc(a){
  var q=function(id){var e=document.getElementById(id);return e?parseFloat(e.value):NaN;};
  var _alRow=(a.formula||[]).filter(function(x){return /alcohol/i.test(String(x[0]||''));})[0];
  var _alName=_alRow?String(_alRow[0]).replace(/\s*\(.*\)\s*$/,''):'Alcohol';
  var g=a.gel||{}, apis=g.apis||[];
  var aes=apis.filter(function(x){return x.cmc_mM;})[0], sal=apis.filter(function(x){return x.pka!=null;})[0];
  var carb=(a.formula||[]).filter(function(x){return /carbomer/i.test(x[0]);})[0];
  var pct=q('o_aescin'), deas=q('o_deas'), cp=q('o_carb'), wat=q('o_water'), eth=q('o_eth'), ph=q('o_ph');
  /* water is the remainder of the batch, so it is computed from the other rows
     whenever the box is ticked: change one row and the water closes the batch
     instead of leaving the reader to redo the subtraction */
  var _qsBox=document.getElementById('o_waterqs');
  var _qs=_qsBox?_qsBox.checked:false;
  var _qsFrom=null;
  if(_qs){
    var _others=[q('o_aescin'),q('o_deas'),q('o_carb'),q('o_eth')];
    (a.formula||[]).forEach(function(x,i){
      if(/aescin|diethylamine|carbomer|water|alcohol/i.test(String(x[0]||''))) return;
      _others.push(q('o_row'+i));
    });
    var _s=0,_any=false;
    _others.forEach(function(v){ if(isFinite(v)){ _s+=v; _any=true; } });
    if(_any){
      var _w=Math.round((100-_s)*100)/100;
      var _wi=document.getElementById('o_water');
      if(_wi) _wi.value=_w.toFixed(2);
      wat=_w; _qsFrom={others:_s, water:_w};
    }
  }
  var out='<div class="wgi" data-ownresult="1"><div class="wgt">What the checks say about the figures entered</div><div class="wgd">';
  var lines=[];
  if(aes&&isFinite(pct)&&pct>0){
    var mM=pct*10/1131*1000, lo=aes.cmc_mM[0], hi=aes.cmc_mM[1];
    var st=mM>hi?'above':(mM<lo?'below':'inside');
    lines.push('<b>Aescin against its critical micelle concentration: '+
      (st==='above'?'above it.':(st==='below'?'below it.':'inside the measured range.'))+'</b> '+
      'Your '+ownNum(pct,2)+'% w/w is '+ownNum(pct*10,2)+' g/L in an aqueous gel, at about 1 g/mL; on the same stated assumption the check above uses, beta-escin at 1131 g/mol, '+
      ownNum(pct*10,2)+' g/L / 1131 g/mol = '+ownNum(mM,2)+' mM. Against the measured 0.32 to 0.38 mM that is '+
      (st==='above'?(ownNum(mM/0.38,1)+' to '+ownNum(mM/0.32,1)+' times the CMC'):(st==='below'?(ownNum(0.38/mM,1)+' times below the top of the measured range'):'within the measured range'))+'. '+
      (st==='above'?'Above the CMC the saponin is present as micelles, not as single molecules, so the vehicle is a micellar solution and not a true solution at that level.'
        :(st==='below'?'Below the CMC the saponin dissolves as single molecules, so the micellar behaviour the check above describes does not arise at that level.'
        :'At the measured CMC the system is at the boundary: some of the saponin is in micelles and some is not, and which dominates is not something this tool can compute.')));
  } else lines.push('<b>Aescin: not computed.</b> Enter a positive percentage to run this check.');
  if(sal&&isFinite(ph)){
    var fr=1/(1+Math.pow(10,sal.pka-ph));
    lines.push('<b>Salicylate at your pH of '+ownNum(ph,2)+': '+ownNum(100*fr,2)+'% ionised.</b> '+
      '1 / (1 + 10^(pKa - pH)) = 1 / (1 + 10^('+sal.pka+' - '+ownNum(ph,2)+')) = '+ownNum(100*fr,2)+'%. '+
      'The acid is in solution as the anion at that pH, which is what the salt form relies on; the arithmetic says nothing about how the gel behaves over time.');
  } else lines.push('<b>Ionisation: not computed.</b> Enter the pH you measured.');
  if(carb&&isFinite(cp)&&cp>0){
    var bands=[], main=null;
    if(carb[5]!=null&&carb[6]!=null){ main={lo:carb[5],hi:carb[6],name:'the gelling-agent band on this record\u2019s carbomer row'}; }
    var alts=carb[11]||[];
    var say=[];
    if(main) say.push((cp>=main.lo-1e-9&&cp<=main.hi+1e-9?'inside':'outside')+' the '+ownNum(main.lo,1)+'-'+ownNum(main.hi,1)+'% gelling-agent band on this record\u2019s carbomer row');
    alts.forEach(function(al,i){ say.push((cp>=al.lo-1e-9&&cp<=al.hi+1e-9?'inside':'outside')+' the '+ownNum(al.lo,1)+'-'+ownNum(al.hi,1)+'% '+(i===0?'topical-gel band published by the polymer\u2019s manufacturer on the same row':'another cited band on the same row')); });
    lines.push('<b>Carbomer at your '+ownNum(cp,2)+'% (a level this tool proposes): '+say.join(', and ')+'.</b> '+
      'Each band is compared on its own and none is merged into another, because they were published for different jobs. '+
      'The grade entered does not create a band and does not move one: neither cited band names a grade, both were published for Carbopol polymers as a class, and this tool holds no band for any other polymer family. '+
      (document.getElementById('o_grade')&&document.getElementById('o_grade').value?('Grade entered: '+esc(document.getElementById('o_grade').value)+'.'):''));
  } else lines.push('<b>Carbomer: not computed.</b> Enter a positive percentage to compare against the cited bands.');
  if(isFinite(wat)){
    var med=(wat>50);
    lines.push('<b>Water at your '+ownNum(wat,2)+'%'+(_qsFrom?' (computed to close the batch: 100.00 &minus; '+ownNum(_qsFrom.others,2)+' = '+ownNum(_qsFrom.water,2)+')':' (the remainder of the batch)')+': '+(med?'a water-continuous vehicle, which is a microbial growth medium.':'below half the batch, so the vehicle is not water-continuous.')+'</b> '+
      (isFinite(eth)&&eth>0?('Your '+_alName.toLowerCase()+' at '+ownNum(eth,2)+'% (a level this tool proposes) slows growth but is not a preservative system on its own at that level. '):(isFinite(eth)?'No '+_alName.toLowerCase()+' is entered. ':_alName+' is not entered. '))+
      (med?'Decide deliberately: either add a preservative and test its efficacy in this vehicle, or show that the alcohol level and the container close the risk. This tool does not choose for you and does not score preservative efficacy.':''));
  } else lines.push('<b>Water: not computed.</b> Enter the water percentage of your batch.');
  /* the rows as a set: what the block promised to recompute, and never checked */
  var rowF=[['Aescin',pct],['Diethylamine salicylate',deas],['Carbomer',cp],['Water',wat],[_alName,eth]];
  (a.formula||[]).forEach(function(x,i){
    if(/aescin|diethylamine|carbomer|water|alcohol/i.test(String(x[0]||''))) return;
    rowF.push([String(x[0]).replace(/\s*\(.*\)\s*$/,''),q('o_row'+i)]);
  });
  var total=0, any=false, missing=[];
  rowF.forEach(function(pr){ if(isFinite(pr[1])){ total+=pr[1]; any=true; } else missing.push(pr[0]); });
  if(any){
    var gap=Math.abs(total-100);
    /* a field left empty is not a percentage of zero: it is a figure nobody has
       entered, so the total says which ones it is counting */
    var missSay=missing.length?(' Left out of this total because the field is empty: '+missing.join(', ')+'.'):'';
    var tmsg;
    if(gap<0.005) tmsg=(missing.length?('As entered, the rows add up to 100.00.'+missSay):'The rows add up to 100.00, so the batch is fully accounted for.');
    else tmsg=('They do not add up to 100.00: the difference is '+ownNum(gap,2)+' points'+(total<100?', so that much of the batch is unaccounted for':' over')+'. Until the rows close on 100.00 they are a set of percentages, not a formula.'+missSay);
    lines.push('<b>Total of the rows: '+ownNum(total,2)+'%.</b> '+tmsg);
  }
  /* a row this block does not check says so: silence reads as passed, and a
     reader who sees a number with no verdict assumes there was nothing to
     find */
  var _uneval=rowF.filter(function(pr){ return !/^(Aescin|Diethylamine salicylate|Carbomer|Water)$/i.test(String(pr[0])) && !/alcohol/i.test(String(pr[0])); });
  if(_uneval.length){
    var _un=_uneval.map(function(pr){ return String(pr[0]); });
    var _unSay=_un.length>1?(_un.slice(0,-1).join(', ')+' and '+_un[_un.length-1]):_un[0];
    lines.push('<b>Not evaluated: '+_unSay+'.</b> This block has no check for '+(_un.length>1?'these rows':'this row')+', so nothing here passes or fails '+(_un.length>1?'them':'it')+'. The checks above cover the aescin, the salicylate, the carbomer, the water and the alcohol only.');
  }
  out+=lines.map(function(t){return '<div class="ownline">'+t+'</div>';}).join('');
  out+='</div></div>';
  return out;
}
window.ownBlock=ownBlock; window.ownCalc=ownCalc;
/* ---- the proposal engine ------------------------------------------------
   What this block is. The reader's figures are already on the card; this reads
   them and asks one question before it says anything else: does a document on
   this record state the level he entered? If one does, the document is shown,
   with its number, and nothing is proposed. If none does, the tool proposes a
   trial built from his figures, marked PROPOSAL, and says in the same breath
   that no document backs it. It never states a level a document did not and
   never dresses a proposal as a document.
   It does not tell him what to do. It says what a trial at these levels would
   be expected to show, on what basis, and what result would prove it wrong.
   ---------------------------------------------------------------------- */
var PROPOSAL_TOL=0.005;
function propDocRow(r){
  var t=String((r&&r[8])||'');
  if(!t) return false;
  return !/^this tool's proposal/i.test(t) && !/^remainder, not a band/i.test(t);
}
function propActives(a){
  var out=[];
  (a.formula||[]).forEach(function(r){
    if(!/^active$/i.test(String(r[1]||''))) return;
    var id=/aescin/i.test(r[0])?'o_aescin':(/diethylamine/i.test(r[0])?'o_deas':null);
    if(!id) return;
    var e=document.getElementById(id);
    out.push({id:id,name:String(r[0]),el:e,entered:e?parseFloat(e.value):NaN,
      rowPct:Number(r[2]),doc:propDocRow(r),docText:String(r[8]||'')});
  });
  return out;
}
/* the block is only rendered where it can do its job: a record with an active
   row this tool can compare against a document's own level. Tested on the data
   at render time, not on the DOM, because the input fields do not exist yet.
   A record without one gets no wrapper, no heading and no explanation - an
   explained empty box promises a feature and delivers nothing. */
function proposalEligible(a){
  return ((a&&a.formula)||[]).some(function(r){
    return /^active$/i.test(String(r[1]||'')) && /^(aescin|diethylamine salicylate)$/i.test(String(r[0]||'').trim());
  });
}

/* the record's own active levels, in the shape propTrialAt expects: the
   Reported experience block has no input fields to read, so it asks the same
   question of the record itself. One trial, one source, two surfaces. */
function propTrialAtRecord(a){
  var L=(a.formula||[]).filter(function(r){return /^active$/i.test(String(r[1]||''));})
    .map(function(r){return {name:String(r[0]),entered:Number(r[2]),rowPct:Number(r[2]),doc:propDocRow(r),docText:String(r[8]||'')};});
  if(!L.length) return null;
  return propTrialAt(a,L);
}
function confirmedReportHTML(a){
  var e=null; try{ e=propTrialAtRecord(a); }catch(err){}
  if(!e||!propWorked(a,e)) return null;
  var allDoc=(a.formula||[]).filter(function(r){return /^active$/i.test(String(r[1]||''));})
    .every(function(r){return propDocRow(r);});
  var h='<div class="wgi" data-confirmed="1"><div class="wgt"><span class="rkind report" data-kind="report">report</span> '+
    (allDoc?'Documented, and now reproduced':'Tried at these levels, and it worked')+'</div><div class="wgd">';
  h+='<div class="ownline"><b>Trial '+esc(e.n)+'</b>, recorded '+esc(e.savedAt||'')+', at the levels this record states: a gel that held its shape, pH '+ownNum(e.ph,2)+
    ' against the target '+ownNum((a.gel&&a.gel.ph!=null)?a.gel.ph:7,2)+', no separation, '+esc(e.appearance||'-')+' appearance, viscosity '+esc(e.visc==null?'-':e.visc)+
    ' mPa&middot;s ('+esc(e.spindle||'spindle not recorded')+', '+esc(e.speed==null?'-':e.speed)+' rpm, '+esc(e.temp==null?'-':e.temp)+' C).</div>';
  h+='<div class="ownline">'+(allDoc
    ?'The document states these levels and a trial at them came back as described. The two are kept apart: the document is still the document, and this is one report of one batch.'
    :'This is a report of one batch at the levels this record states. It does not make them published, and it does not say the next batch will behave the same way.')+'</div>';
  h+='<div class="ownline">No name is recorded with the trial: the form does not ask for one.</div>';
  h+='</div></div>';
  return h;
}
window.confirmedReportHTML=confirmedReportHTML;

/* ---- demand, and a way to reach the person who maintains this tool -------
   Two things, deliberately not one:
   - a search that finds nothing is recorded as demand: the words typed and a
     timestamp, nothing else. The ranked count is what tells him what to build.
   - a question is a message: what the person is asking about, and a contact
     only if they choose to leave one. A question without a contact still goes;
     if the only way through were an email, this would be a lead-capture box
     rather than a way to reach a person.
   Nothing here is silent: the screen says the search was noted, and the form
   says where the message goes and that nobody promises a reply.
   ---------------------------------------------------------------------- */
var ASK_KEY='veraform.asks.v1', DEMAND_KEY='veraform.demand.v1';
function asksAll(){ try{ var v=JSON.parse(localStorage.getItem(ASK_KEY)||'[]'); return Array.isArray(v)?v:[]; }catch(e){ return []; } }
function asksSave(a){ try{ localStorage.setItem(ASK_KEY,JSON.stringify(a)); return true; }catch(e){ return false; } }
function demandAll(){ try{ var v=JSON.parse(localStorage.getItem(DEMAND_KEY)||'[]'); return Array.isArray(v)?v:[]; }catch(e){ return []; } }
function demandSave(a){ try{ localStorage.setItem(DEMAND_KEY,JSON.stringify(a)); return true; }catch(e){ return false; } }
function demandLog(text){
  var t=String(text||'').trim(); if(t.length<3) return null;
  var k=norm(t), list=demandAll(), now=new Date().toISOString();
  /* one substance is one entry: a longer term already on the list keeps the
     count, and a term this one covers is dropped rather than sitting beside it */
  var longer=list.filter(function(x){ return x.k!==k && x.k.indexOf(k)===0; })[0];
  if(longer){ longer.n=(longer.n||1)+1; longer.last=now; demandSave(list); return longer; }
  list=list.filter(function(x){ return x.k===k || k.indexOf(x.k)!==0; });
  var hit=list.filter(function(x){return x.k===k;})[0];
  if(hit){ hit.n=(hit.n||1)+1; hit.last=now; }
  else { hit={k:k,q:t,n:1,first:now,last:now}; list.push(hit); }
  demandSave(list);
  return hit;
}
function demandHas(text){
  var k=norm(String(text||'')); if(!k) return false;
  return demandAll().some(function(x){ return x.k===k || x.k.indexOf(k)===0; });
}
function demandDelete(k){ demandSave(demandAll().filter(function(x){ return x.k!==k; })); }
function demandClear(){ demandSave([]); }
function demandRanked(){
  return demandAll().slice().sort(function(a,b){ return (b.n||1)-(a.n||1) || String(a.q).localeCompare(String(b.q)); });
}
function demandSheet(){
  var list=demandRanked(), h='';
  h+='<div class="iidp">Searches on this device that found nothing, most searched first. A name is written here only when you press Enter on it, never while you type, so a half-typed word is never an entry. Only the words and a timestamp are kept, on this device alone. Any row can be deleted.</div>';
  if(!list.length) h+='<div class="iidp">Nothing recorded yet.</div>';
  else {
    h+='<div class="verbar"><button type="button" class="btn ghost" data-demclear="1">Clear all</button></div>';
    h+='<table class="mbt fmt"><thead><tr><th>Search</th><th class="num">Times</th><th>Last</th><th></th></tr></thead><tbody>';
    list.forEach(function(x){ h+='<tr><td class="nm">'+esc(x.q)+'</td><td class="num">'+esc(x.n||1)+'</td><td>'+esc(String(x.last||'').slice(0,16).replace('T',' '))+'</td><td class="num"><button type="button" class="btn ghost" data-demdel="'+esc(x.k)+'">Delete</button></td></tr>'; });
    h+='</tbody></table>';
  }
  var asks=asksAll();
  h+='<h3 style="margin-top:14px">Questions sent to the owner</h3>';
  if(!asks.length) h+='<div class="iidp">None yet.</div>';
  else asks.slice().reverse().forEach(function(a){
    h+='<div class="refsub" style="margin-top:6px"><b>'+esc(a.text)+'</b><div class="tcite">'+esc(a.at||'')+
      (a.contact?(' &middot; contact left: '+esc(a.contact)):' &middot; no contact left')+
      (a.sent?' &middot; sent':(' &middot; '+(a.queued?'queued, will retry':'kept on this device')))+'</div></div>';
  });
  openSheet('Searches that found nothing',h);
  Array.prototype.forEach.call(document.querySelectorAll('[data-demdel]'),function(b){
    b.onclick=function(){ demandDelete(b.getAttribute('data-demdel')); demandSheet(); };
  });
  var c=document.querySelector('[data-demclear]');
  if(c) c.onclick=function(){ demandClear(); demandSheet(); };
}
window.demandLog=demandLog; window.demandSheet=demandSheet; window.demandHas=demandHas;
/* a question is a message: it is sent, with its own rules, and it is the only
   thing this page sends anywhere. A search that found nothing stays on the
   device that typed it - it is that person's list, not a queue on a server. */
function askSend(a){
  if(!cfConfigured()) return Promise.resolve({skipped:'not configured'});
  var docId='a-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  return cfSend(docId,{text:String(a.text||'').slice(0,2000),contact:String(a.contact||'').slice(0,200),
    ts:new Date().toISOString(),source:(a.from||'search'),install:cfInstall()},'asks')
    .then(function(){ a.sent=true; asksSave(asksAll().map(function(x){return x.id===a.id?a:x;})); return a; })
    .catch(function(err){ a.error=String(err&&err.message||err).slice(0,120); return a; });
}
window.askSend=askSend;

/* ---- the owner's own view ------------------------------------------------
   He is the only person who can read the demand list and the questions, and
   the rules say so. This is the sign-in that produces the token those rules
   check, and nothing else on the page uses it: trials keep hanging off the
   anonymous uid exactly as before, and a visitor who never presses this sees
   nothing at all. Signed in as anyone else, the control does nothing - no
   error, no message, no difference from not being signed in.
   ---------------------------------------------------------------------- */
var OWNER_UID='lk3FDH4cuWfVkdPDWSKG9TY9G4q2', OWNER_KEY='veraform.owner.v1';
function ownerRaw(){ try{ return JSON.parse(localStorage.getItem(OWNER_KEY)||'null'); }catch(e){ return null; } }
function ownerSave(o){ try{ o?localStorage.setItem(OWNER_KEY,JSON.stringify(o)):localStorage.removeItem(OWNER_KEY); }catch(e){} }
function ownerIs(){ var o=ownerRaw(); return !!(o&&o.token&&o.uid===OWNER_UID); }
function ownerSignIn(email,password){
  return fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(CLOUD.apiKey),
    {method:'POST',headers:{'Content-Type':'application/json'},
     body:JSON.stringify({email:email,password:password,returnSecureToken:true})})
    .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw new Error((j&&j.error&&j.error.message)||('HTTP '+r.status)); return j; }); })
    .then(function(j){
      var o={token:j.idToken,refresh:j.refreshToken,exp:Date.now()+(parseInt(j.expiresIn,10)||3600)*1000-60000,
             email:String(j.email||email).toLowerCase(),uid:j.localId};
      /* a signed-in account that is not the owner is treated as not signed in:
         it is not remembered, so nothing about it can surface later */
      if(o.uid!==OWNER_UID) return {ok:false,notOwner:true};
      ownerSave(o); return {ok:true,o:o};
    });
}
function ownerToken(){
  var o=ownerRaw();
  if(!o||!o.refresh) return Promise.reject(new Error('not signed in'));
  if(o.token&&o.exp&&o.exp>Date.now()) return Promise.resolve(o.token);
  return fetch('https://securetoken.googleapis.com/v1/token?key='+encodeURIComponent(CLOUD.apiKey),
    {method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
     body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(o.refresh)})
    .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw new Error((j&&j.error&&j.error.message)||('HTTP '+r.status)); return j; }); })
    .then(function(j){
      o.token=j.id_token; o.refresh=j.refresh_token||o.refresh;
      o.exp=Date.now()+(parseInt(j.expires_in,10)||3600)*1000-60000; ownerSave(o); return o.token;
    });
}
function ownerRead(col){
  var url='https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(CLOUD.projectId)+
          '/databases/(default)/documents/'+encodeURIComponent(col)+'?pageSize=300';
  return ownerToken().then(function(tok){
    /* the project enforces App Check on Firestore, so a read without the app's
       own token is refused before the rules are even consulted */
    function attempt(force){
      var ac=(typeof appCheckToken==='function')?appCheckToken(force):Promise.resolve(null);
      return Promise.resolve(ac).then(function(act){
        var h={'Authorization':'Bearer '+tok};
        if(act) h['X-Firebase-AppCheck']=act;
        return fetch(url,{headers:h});
      });
    }
    return attempt(false).then(function(r){
      /* a refusal that names the token gets one more try with a fresh one */
      if(!acRefused(r)) return r;
      return attempt(true);
    })
    .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw new Error('HTTP '+r.status+(j&&j.error&&j.error.status?(' '+j.error.status):'')); return (j.documents||[]).map(function(d){
      var f={}; Object.keys(d.fields||{}).forEach(function(k){ f[k]=d.fields[k].stringValue||d.fields[k].integerValue||''; }); return f; }); }); });
  });
}
function ownerSheet(){
  if(!ownerIs()){ openSheet('Owner', ownerFormHTML()); return; }
  openSheet('Owner', '<div class="iidp">Reading the lists.</div>');
  Promise.all([ownerRead('asks'), ownerRead('api_requests').catch(function(){ return []; })]).then(function(res){
    var asks=res[0];
    var h='<div class="iidp">Questions people left for you. Searches are no longer collected here: a search that finds nothing stays on the device that typed it, where that person can read and delete it.</div>';
    h+='<h3 style="margin-top:14px">Questions sent to you</h3>';
    if(!asks.length) h+='<div class="iidp">None yet.</div>';
    else asks.slice().reverse().forEach(function(a){
      h+='<div class="refsub" style="margin-top:6px"><b>'+esc(String(a.text||''))+'</b><div class="tcite">'+esc(String(a.ts||'').slice(0,16).replace('T',' '))+
        (a.contact?(' &middot; '+esc(String(a.contact))):' &middot; no contact left')+'</div></div>';
    });
    h+=apiRequestsHTML(res[1]);
    /* The missing-search log lives on the device, not in the database, so the
       owner view cannot read it for him - but it is still a list he asked to be
       able to reach, and until now nothing on the page opened it: the sheet was
       defined and exported and no control called it. This is that control. */
    var _dn=0; try{ _dn=demandAll().length; }catch(e){ _dn=0; }
    h+='<div class="askbtns" style="margin-top:12px"><button type="button" class="btn ghost" id="owner_searches">Searches that found nothing on this device ('+_dn+')</button>'+
       '<button type="button" class="btn ghost" id="owner_out">Sign out of the owner view</button></div>';
    openSheet('Owner', h);
    var _sb=document.getElementById('owner_searches');
    if(_sb) _sb.onclick=function(){ try{ demandSheet(); }catch(e){} };
    var b=document.getElementById('owner_out');
    if(b) b.onclick=function(){ ownerSave(null); openSheet('Owner', ownerFormHTML()); };
  }).catch(function(err){
    /* only ever seen by him, and it says what happened without pretending */
    openSheet('Owner','<div class="iidp">The lists could not be read just now: '+esc(String(err&&err.message||err))+
      '. The rules allow only the owner to read them, so if this persists the account may not be the owner account.</div>'+ownerFormHTML(true));
  });
}
function ownerFormHTML(signedOut){
  return '<div class="askform"><div class="asknote">The owner view. Signing in here reads the questions people leave, and nothing else; a trial you save is still attached to this device, not to this account.</div>'+
    (signedOut?'<div class="tcite" style="margin-bottom:8px">Signed out, or that account is not the owner account.</div>':'')+
    '<label class="askf"><span>Email</span><input id="own_email" type="email" autocomplete="username" value=""></label>'+
    '<label class="askf"><span>Password</span><input id="own_pass" type="password" autocomplete="current-password" value=""></label>'+
    '<div class="askbtns"><button type="button" class="btn" id="own_go">Sign in</button></div>'+
    /* THE OWNER ACCOUNT SIGNS IN WITH GOOGLE, and until now this sheet offered
       only a password: the account has none, so the door could not open at all.
       The Google button sits beside the password form, uses the same provider
       flow the Drafts sheet already runs, and writes the same session record the
       password path writes - including the uid the owner check compares - so
       ownerIs, ownerToken and ownerRead read one shape and nothing downstream
       changes. */
    '<div class="askor">or</div>'+
    '<div class="askbtns"><button type="button" class="btn" id="own_google">Sign in with Google</button></div>'+
    '<div id="own_out"></div></div>';
}
/* the words a reader gets when the Google window does not come back with the
   owner account. Every branch says what happened; none of them is a silent
   no-op. */
function ownerGoogleWords(err){
  var c=String((err&&(err.code||err.message))||err||'');
  if(/popup-blocked/i.test(c)) return 'The browser blocked the Google window. Allow pop-ups for this page, then press the button again.';
  if(/popup-closed-by-user|cancelled-popup-request/i.test(c)) return 'The Google window closed before it finished, so nothing was signed in. Press the button to try again.';
  if(/network/i.test(c)) return 'The Google sign-in could not reach the network. Check the connection and try again.';
  return 'The Google sign-in did not complete'+(c?(': '+c):'')+'.';
}
function ownerSignInGoogle(){
  if(typeof draftsFirebase!=='function') return Promise.reject(new Error('the sign-in library is not on this page'));
  return draftsFirebase().then(function(f){
    var provider=new f.api.GoogleAuthProvider();
    return f.api.signInWithPopup(f.auth,provider).then(function(res){
      var u=res&&res.user;
      if(!u) return {ok:false,why:'The Google window closed before an account came back.'};
      /* THE TOKEN IS READ, NOT FORCED. Forcing a refresh inside the sign-in
         callback asks the token endpoint again the moment the popup has just
         returned a credential, and that is what answered
         auth/permission-denied-on-the-service. ownerToken() refreshes on demand
         later, which is where a refresh belongs. */
      return u.getIdToken().then(function(tok){
        var o={token:tok,
               refresh:String(u.refreshToken||((res&&res._tokenResponse&&res._tokenResponse.refreshToken)||'')),
               exp:(u.stsTokenManager&&u.stsTokenManager.expirationTime)||(Date.now()+3000000),
               email:String(u.email||'').toLowerCase(), uid:String(u.uid||'')};
        /* the owner is named by uid, exactly as the password path names him:
           an account that is not the owner is signed back out and never saved */
        if(o.uid!==OWNER_UID){
          try{ f.api.signOut(f.auth); }catch(e){}
          return {ok:false,why:'That Google account is not the owner account, so it cannot open the owner view.'};
        }
        ownerSave(o);
        return {ok:true,o:o};
      });
    });
  });
}
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('#own_google'):null;
  if(!t) return;
  var out=document.getElementById('own_out');
  if(out) out.innerHTML='<div class="tcite">Opening the Google sign-in window.</div>';
  ownerSignInGoogle().then(function(r){
    if(r&&r.ok){ ownerSheet(); return; }
    if(out) out.innerHTML='<div class="tcite">'+esc(String((r&&r.why)||'That account cannot open the owner view.'))+'</div>';
  }).catch(function(err){
    if(out) out.innerHTML='<div class="tcite">'+esc(ownerGoogleWords(err))+'</div>';
  });
});
document.addEventListener('click',function(e){
  var t=e.target&&e.target.closest?e.target.closest('#own_go'):null;
  if(!t) return;
  var em=document.getElementById('own_email'), pw=document.getElementById('own_pass'), out=document.getElementById('own_out');
  if(out) out.innerHTML='<div class="tcite">Signing in.</div>';
  ownerSignIn(em?em.value:'', pw?pw.value:'').then(function(r){
    if(r.ok){ ownerSheet(); return; }
    if(out) out.innerHTML='<div class="tcite">That account cannot open the owner view.</div>';
  }).catch(function(){ if(out) out.innerHTML='<div class="tcite">That did not sign in.</div>'; });
});
window.ownerSheet=ownerSheet; window.ownerIs=ownerIs; window.ownerRead=ownerRead; window.ownerSignIn=ownerSignIn;



function askBlock(prefill,fromRecord){
  return '<div class="askform" data-askform="1">'+
    '<div class="asknote">This message goes to the person who maintains this tool, who answers when he can. There is no promised reply time, and nothing here is a support desk.</div>'+
    '<label class="askf"><span>What you are asking about</span><textarea id="ask_text" rows="4" placeholder="the API, the formula, or the question itself">'+esc(prefill||'')+'</textarea></label>'+
    '<label class="askf"><span>Your email or number <i>(optional: leave it only if you want an answer, and the message still goes without it)</i></span><input id="ask_contact" type="text" placeholder="optional"></label>'+
    '<div class="askbtns"><button type="button" class="btn" id="ask_send">Send this message</button>'+
    (fromRecord?'<span class="tcite">Sent with the record you were looking at, so he knows which page raised the question.</span>':'')+'</div>'+
    '<div id="ask_out"></div></div>';
}
function askOpen(prefill,fromRecord){
  openSheet('Ask about this', askBlock(prefill,fromRecord));
  var b=document.getElementById('ask_send');
  if(!b) return;
  b.onclick=function(){
    var t=document.getElementById('ask_text'), c=document.getElementById('ask_contact');
    var text=t?String(t.value||'').trim():'';
    var out=document.getElementById('ask_out');
    if(text.length<3){ if(out) out.innerHTML='<div class="tcite">Write a few words first.</div>'; return; }
    var a={id:'a-'+Date.now().toString(36), text:text, contact:(c&&c.value?String(c.value).trim():''), at:new Date().toISOString(), from:(fromRecord||null)};
    var list=asksAll(); list.push(a); asksSave(list);
    b.disabled=true; b.textContent='Sending';
    if(out) out.innerHTML='<div class="tcite">Sending.</div>';
    var done=function(ok){
      if(out) out.innerHTML= ok
        ? '<div class="tcite" data-asksent="1">Sent to the person who maintains this tool. If you left a contact he can reach you; if you did not, the message still reached him.</div>'
        : '<div class="tcite" data-asksent="0">Saved on this device, but it did not send just now. It will be tried again the next time you open this page.</div>';
      b.textContent= ok?'Sent':'Not sent yet';
      b.disabled=ok;
      if(!ok) b.disabled=false;
    };
    if(window.askSend){
      Promise.resolve(askSend(a)).then(function(r){ done(!!(r&&r.sent)); }).catch(function(){ done(false); });
    } else done(false);
  };
}
window.askOpen=askOpen;

/* ---- a request for an API this tool does not hold ------------------------
   Three fields and no more: the active, an address only if the person wants a
   follow-up, and what they choose to say. The address is optional and the
   request goes without it, so the form never asks for something it needs. It
   promises no reply anywhere: a request is a request, not a ticket.

   The three fields are also the only keys the store accepts - firestore.rules
   checks the key set and caps each one - and only the owner can read the
   collection back, so nothing on the other side can write to the person who
   asked. When the store cannot be reached the request is kept on this device
   and the screen says so; it is never silently dropped.
   ---------------------------------------------------------------------- */
var APIREQ_KEY='veraform.apirequests.v1';
function apiReqsAll(){ try{ var v=JSON.parse(localStorage.getItem(APIREQ_KEY)||'[]'); return Array.isArray(v)?v:[]; }catch(e){ return []; } }
function apiReqsSave(a){ try{ localStorage.setItem(APIREQ_KEY,JSON.stringify(a)); return true; }catch(e){ return false; } }
function apiRequestSend(r){
  if(!cfConfigured()) return Promise.resolve({skipped:'not configured'});
  var docId='r-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  return cfSend(docId,{active:String(r.active||'').slice(0,120),
    text:String(r.text||'').slice(0,2000),
    contact:String(r.contact||'').slice(0,200),
    ts:new Date().toISOString(),
    source:String(r.from||'search').slice(0,64),
    install:cfInstall()},'api_requests')
    .then(function(){ r.sent=true; apiReqsSave(apiReqsAll().map(function(x){ return x.id===r.id?r:x; })); return r; })
    .catch(function(err){ r.error=String(err&&err.message||err).slice(0,120); return r; });
}
window.apiRequestSend=apiRequestSend;
/* A request that did not reach the store is not dropped: it is kept on this
   device and offered to the store once on the next page load, which is what the
   screen tells the person when a send fails. Nothing is retried in a loop and
   nothing is retried silently more than once per visit. */
function apiReqsFlush(){
  if(!cfConfigured()) return Promise.resolve({sent:0});
  var todo=apiReqsAll().filter(function(x){ return !x.sent; });
  if(!todo.length) return Promise.resolve({sent:0});
  return todo.reduce(function(chain,r){
    return chain.then(function(){ return apiRequestSend(r); });
  },Promise.resolve()).then(function(){ return {sent:todo.length}; });
}
window.apiReqsFlush=apiReqsFlush;
try{
  var _arf=function(){ try{ setTimeout(function(){ try{ apiReqsFlush(); }catch(e){} },2000); }catch(e){} };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',_arf);
  else _arf();
}catch(e){}
function apiRequestBlock(prefill){
  return '<div class="askform" data-apireqform="1">'+
    '<div class="asknote">This request goes to the person who maintains this tool. It is a request, not a ticket: there is no promised reply, and nothing here says one will come.</div>'+
    '<label class="askf"><span>Active ingredient</span><input id="req_active" type="text" placeholder="the name as you would look it up" value="'+esc(prefill||'')+'"></label>'+
    '<label class="askf"><span>What you want the card to hold <i>(optional)</i></span><textarea id="req_text" rows="4" placeholder="for example: the composition, the pH stability and the cautions, the way the other tablet records are built"></textarea></label>'+
    '<label class="askf"><span>Your email, if you want a follow-up <i>(optional: the request goes without it)</i></span><input id="req_contact" type="text" placeholder="optional"></label>'+
    '<div class="askbtns"><button type="button" class="btn" id="req_send">Send the request</button></div>'+
    '<div class="tcite" style="margin-top:6px">Nothing else is collected: no name, no account, and no address unless you leave one. Only the person who maintains this tool can read the list it lands in, and nothing in that list can write back to you.</div>'+
    '<div id="req_out"></div></div>';
}
function apiRequestOpen(prefill){
  openSheet('Request an API', apiRequestBlock(prefill));
  var b=document.getElementById('req_send');
  if(!b) return;
  b.onclick=function(){
    var a=document.getElementById('req_active'), t=document.getElementById('req_text'), c=document.getElementById('req_contact');
    var active=a?String(a.value||'').trim():'';
    var out=document.getElementById('req_out');
    if(active.length<2){ if(out) out.innerHTML='<div class="tcite">Write the active ingredient first: it is the one field the request needs.</div>'; return; }
    var r={id:'r-'+Date.now().toString(36), active:active,
      text:(t?String(t.value||'').trim():''),
      contact:(c?String(c.value||'').trim():''),
      at:new Date().toISOString(), from:'search'};
    var list=apiReqsAll(); list.push(r); apiReqsSave(list);
    b.disabled=true; b.textContent='Sending';
    if(out) out.innerHTML='<div class="tcite">Sending.</div>';
    var done=function(ok){
      if(out) out.innerHTML= ok
        ? '<div class="tcite" data-reqsent="1">Sent. The request is in the list the person who maintains this tool reads.</div>'
        : '<div class="tcite" data-reqsent="0">Kept on this device, but it did not send just now. It will be tried again the next time you open this page.</div>';
      b.textContent= ok?'Sent':'Not sent yet';
      b.disabled=ok;
      if(!ok) b.disabled=false;
    };
    if(window.apiRequestSend){
      Promise.resolve(apiRequestSend(r)).then(function(x){ done(!!(x&&x.sent)); }).catch(function(){ done(false); });
    } else done(false);
  };
}
window.apiRequestOpen=apiRequestOpen;
/* the owner's list, drawn the same way wherever it is shown */
function apiRequestsHTML(reqs){
  var h='<h3 style="margin-top:14px">Requests for an API</h3>';
  h+='<div class="iidp">One row per request: the active, what the person asked the card to hold, and an address only where they chose to leave one. Nothing here can write back to them.</div>';
  var rows=(reqs||[]).slice().sort(function(x,y){ return String(y.ts||'').localeCompare(String(x.ts||'')); });
  if(!rows.length) h+='<div class="iidp">None yet.</div>';
  else rows.forEach(function(r){
    h+='<div class="refsub" style="margin-top:6px" data-apireq="'+esc(String(r.active||''))+'"><b>'+esc(String(r.active||''))+'</b>'+
      (String(r.text||'').trim()?('<div>'+esc(String(r.text||''))+'</div>'):'')+
      '<div class="tcite">'+esc(String(r.ts||'').slice(0,16).replace('T',' '))+
      (String(r.contact||'').trim()?(' &middot; address left: '+esc(String(r.contact||''))):' &middot; no address left')+'</div></div>';
  });
  var _local=apiReqsAll().filter(function(x){ return !x.sent; });
  if(_local.length) h+='<div class="tcite" style="margin-top:8px">'+_local.length+' request'+( _local.length===1?'':'s')+' on this device did not reach the store yet.</div>';
  return h;
}
window.apiRequestsHTML=apiRequestsHTML;


function proposalBlock(a){
  if(!proposalEligible(a)) return '';
  return '<div class="wg" data-propengine="1"><div class="wgh">The trial this tool proposes, from the figures you enter</div>'+
    '<div class="wgi"><div class="wgd">One question first: <b>does a document on this record state the level you entered?</b> '+
    '<details class="prophelp"><summary>what this does</summary>'+
    'If a document states the level, it is shown with its reference number and nothing is proposed. If none does, the tool proposes a trial at your levels and marks it PROPOSAL. '+
    'It does not tell you what to do: it says what a trial at these levels would be expected to show, on what basis, and what result would prove it wrong.</details></div></div>'+
    '<div id="propOut"></div></div>';
}
function proposalCalc(a){
  var L=propActives(a);
  if(!L.length) return '';
  var h='', anyDoc=false, anyProp=false, missing=[];
  L.forEach(function(x){
    if(!isFinite(x.entered)||x.entered<=0){ missing.push(x); return; }
    if(x.doc && Math.abs(x.entered-x.rowPct)<=PROPOSAL_TOL){ anyDoc=true; }
    else { anyProp=true; }
  });
  if(missing.length){
    h+='<div class="wgi" data-propstate="waiting"><div class="wgd">Enter a percentage for '+
      missing.map(function(x){return esc(x.name);}).join(' and ')+' above, and this block says whether a document states it.</div></div>';
    if(!anyDoc&&!anyProp) return h;
  }
  if(anyDoc){
    h+='<div class="wgi" data-propstate="document"><div class="wgt"><span class="rkind guideline" data-kind="doc">document</span> '+
      (function(){var n=0;L.forEach(function(x){if(isFinite(x.entered)&&x.entered>0&&x.doc&&Math.abs(x.entered-x.rowPct)<=PROPOSAL_TOL)n++;});
        return n>1?'The levels you entered are the levels this document states':'The level you entered is the level this document states';})()+'</div><div class="wgd">';
    /* one document, one citation: two actives from the same section of the same
       SmPC are one reference, not two copies of the same sentence */
    var groups=[], byText={}, docN=0;
    L.forEach(function(x){
      if(!isFinite(x.entered)||x.entered<=0) return;
      if(!(x.doc && Math.abs(x.entered-x.rowPct)<=PROPOSAL_TOL)) return;
      var k=x.docText;
      if(!byText[k]){ byText[k]={text:k,items:[]}; groups.push(byText[k]); }
      byText[k].items.push(x); docN++;
    });
    groups.forEach(function(gp){
      var names=gp.items.map(function(x){return '<b>'+esc(x.name)+' at '+ownNum(x.entered,2)+'% w/w</b>';});
      var list=names.length>1?(names.slice(0,-1).join(', ')+' and '+names[names.length-1]):names[0];
      h+='<div class="ownline">'+list+(names.length>1?' are the levels':' is the level')+' this document states: '+
        '<span class="cite" data-cite="'+esc(gp.text)+'">'+esc(citeLabel(gp.text))+'</span></div>';
    });
    h+='<div class="ownline">Nothing is proposed for '+(docN>1?'those levels':'that level')+', because a document already states '+(docN>1?'them':'it')+'. The excipient levels are a different matter: no document states them for this product, and they stay this tool\u2019s proposal.</div>';
    h+='</div></div>';
  }
  if(anyProp){
    var prop=L.filter(function(x){return isFinite(x.entered)&&x.entered>0&&!(x.doc&&Math.abs(x.entered-x.rowPct)<=PROPOSAL_TOL);});
    h+='<div class="wgi" data-propstate="proposal"><div class="wgt"><span class="rkind proposal" data-kind="proposal">proposal</span> A trial at your levels, and no document states them</div><div class="wgd">';
    h+='<div class="ownline">'+
      prop.map(function(x){return '<b>'+esc(x.name)+' at '+ownNum(x.entered,2)+'% w/w</b> is not a level any document on this record states'+
        (x.doc?(' (the document states '+ownNum(x.rowPct,2)+'%)'):'')+'.';}).join(' ')+
      ' The trial below is built from your figures, and it is this tool\u2019s proposal: nothing published backs the levels you entered, and nothing here says they will work.</div>';
    var g=a.gel||{}, apis=g.apis||[];
    var aes=apis.filter(function(x){return x.cmc_mM;})[0], sal=apis.filter(function(x){return x.pka!=null;})[0];
    var pct=null; prop.forEach(function(x){ if(/aescin/i.test(x.name)) pct=x.entered; });
    var phEl=document.getElementById('o_ph'), ph=phEl?parseFloat(phEl.value):NaN;
    if(aes&&pct&&isFinite(pct)){
      var mM=pct*10/1131*1000, lo=aes.cmc_mM[0], hi=aes.cmc_mM[1];
      var st=mM>hi?'above':(mM<lo?'below':'inside');
      h+='<div class="ownline"><b>What it would be expected to show, on the aescin side.</b> At '+ownNum(pct,2)+'% w/w the aescin works out to '+ownNum(mM,2)+
        ' mM in the aqueous gel (the same arithmetic the checks above use: '+ownNum(pct*10,2)+' g/L at about 1 g/mL, over 1131 g/mol). '+
        'That is '+(st==='above'?'above the measured critical micelle concentration of 0.32 to 0.38 mM, so the saponin would be present as micelles':(st==='below'?'below the measured critical micelle concentration of 0.32 to 0.38 mM, so it would be present as single molecules':'inside the measured critical micelle concentration of 0.32 to 0.38 mM'))+'. '+
        'If the batch comes out with the clarity and the viscosity you are aiming for at that level, the proposal stands at those figures; if it does not, the level is the first thing to change, one variable at a time.</div>';
    }
    if(sal&&isFinite(ph)){
      var fr=1/(1+Math.pow(10,sal.pka-ph));
      h+='<div class="ownline"><b>On the salicylate side.</b> At the pH you entered, '+ownNum(ph,2)+', the arithmetic puts '+ownNum(100*fr,2)+'% of the salicylate in the ionised form. '+
        'A trial at these levels would be expected to stay clear while that holds; a fall in pH moves it towards the free acid, which is far less soluble in water. The tool does not predict when that happens.</div>';
    }
    h+='<div class="ownline"><b>What would prove this proposal wrong.</b> A batch at these figures that separates, stays opaque, or reads below the viscosity you need, measured with the spindle, speed and temperature recorded. '+
      'That is a result about the levels you entered, not about the document\u2019s, and it is the result the next trial is built from.</div>';
    /* this line used to be unconditional, and it contradicted the report
       printed directly below it when a trial at these levels existed */
    var _at=null; try{ _at=propTrialAt(a,L); }catch(e){}
    if(!_at){
      h+='<div class="ownline">No report is held for a trial at these levels. Once you have run one, the result you record is the report: it is shown as REPORT, with the trial number and the date, and never as a document.</div>';
    }
    h+='</div></div>';
  }
  /* the readings, when a trial has been run at exactly these levels */
  try{ h+=proposalResultHTML(a,L,anyDoc,anyProp); }catch(e){}
  return h;
}
window.proposalBlock=proposalBlock; window.proposalCalc=proposalCalc;

/* ---- the proposal engine on a tablet -------------------------------------
   The focus on a tablet card is the strength and the tablet weight, because
   those are the two things the card already lets a person change. This asks the
   same question the gel card asks: does a document on this record state the
   active level? If it does, the document is shown and nothing is proposed. If
   it does not, the trial is a proposal and says so.
   Every figure here is the one the table prints: the row comes from the same
   result the table is built from, so the two cannot disagree.
   ---------------------------------------------------------------------- */
function proposalTabletBlock(a,res){
  if(!res||!res.ok||!res.rows||!res.rows.length) return '';
  /* the document behind the strength is the record's own first reference: the
     same field the provenance table reads for its "API dose for this formula"
     row, whose note calls it the label claim the stored formula was written for.
     It used to be a literal naming the metformin SmPC, so 43 cards stated that
     the document behind their strength was a metformin document. A record that
     names no reference names no document here. */
  var strDoc=(function(){
    try{ if(a.refs&&a.refs.length){ var m=PROV.source(a.refs[0]); if(m&&m.name) return String(m.name); } }catch(e){}
    return '';
  })();
  var strDocSpan=strDoc?('<span class="cite" data-cite="'+esc(strDoc)+'">'+esc(citeLabel(strDoc))+'</span>'):'';
  var act=(a.formula||[]).filter(function(r){return /^active$/i.test(String(r[1]||''));})[0];
  if(!act) return '';
  /* the active row is the record's first row of the active, and the table's row
     for it sits at the same position: a layered record prints its active once per
     layer, so the position is the only thing that says which row is meant */
  var _actIdx=-1;
  (a.formula||[]).forEach(function(r,i){ if(_actIdx<0&&r===act) _actIdx=i; });
  var row=(_actIdx>=0)?(res.rows||[])[_actIdx]:null;
  if(!row) return '';
  /* the figures the table above prints, read the way the table reads them: a
     stored record figure wins over a recomputed one, and the mass column is the
     stored mass. Printing anything else here would put two numbers on one row. */
  var stored=storedPairAt(a,a.formula,_actIdx);
  var dp=(stored&&stored[0]!=null)?stored[0]:(row.dispPct!=null?row.dispPct:row.pct);
  var dm=(stored&&stored[1]!=null)?stored[1]:(row.dispMg!=null?row.dispMg:row.mg);
  var tw=(res.tw!=null?res.tw:Number(a.tw));
  var dose=(window.S&&S.dose!=null)?Number(S.dose):Number(a.refDose);
  if(!isFinite(dp)||dp<=0) return '';
  var docTxt=String(act[8]||'').trim();
  var documented=!!docTxt && !/^this tool's proposal/i.test(docTxt) && !/^remainder/i.test(docTxt);
  var sameDose=(a.refDose!=null&&isFinite(dose)&&Math.abs(dose-Number(a.refDose))<1e-6);
  /* THE STRENGTH'S DOCUMENT IS THE ONE THE ACTIVE ROW CITES, NOT THE RECORD'S
     FIRST REFERENCE. On seven records the first reference is a biowaiver or a
     BCS classification paper, and the card was calling it the label or the
     patent behind a strength those papers never state. Where the active row
     cites no document, no document on the record is cited for the strength, and
     the card says so rather than borrowing the first reference. */
  if(!documented){ strDoc=''; strDocSpan=''; }
  /* what the division gives, so the two figures on this row can be told apart
     rather than one being printed as if it were the other */
  var arith=(isFinite(dm)&&isFinite(tw)&&tw>0)?(dm/tw*100):null;
  var same=!(arith!=null&&Math.abs(arith-dp)>0.005);
  var h='<div class="wg" data-propengine="tablet"><div class="wgh">The trial this tool proposes, from the figures above</div>';
  h+='<div class="wgi"><div class="wgd"><div class="ownline">One question first: <b>does a document on this record state the level of each row?</b></div>'+
     '<div class="ownline"><details class="prophelp"><summary>what this does</summary>A row whose level a document states is shown as that document\u2019s, with its reference number, and nothing is proposed for it. '+
     'A row no document states is marked PROPOSAL and says so. A level that is this tool\u2019s arithmetic on a documented figure is marked DERIVED, which is what the table above marks it too. '+
     'Nothing here tells you what to do: the block says what a trial at these figures would be expected to show and what result would prove it wrong.</details></div></div></div>';

  /* 1. the active level */
  if(documented){
    h+='<div class="wgi" data-propstate="document"><div class="wgt"><span class="rkind guideline" data-kind="doc">document</span> The active level is a document\u2019s</div><div class="wgd">'+
       '<div class="ownline"><b>'+esc(String(act[0]))+' at '+ownNum(dp,2)+'% w/w</b> of the tablet: <span class="cite" data-cite="'+esc(docTxt)+'">'+esc(citeLabel(docTxt))+'</span></div>'+
       '<div class="ownline">Nothing is proposed for that level.</div></div></div>';
  } else if(sameDose){
    h+='<div class="wgi" data-propstate="derived"><div class="wgt"><span class="rkind derived" data-kind="derived">derived</span> The active level is this tool\u2019s arithmetic on a documented strength</div><div class="wgd">';
    h+='<div class="ownline"><b>'+esc(String(act[0]))+' at '+ownNum(dp,2)+'% w/w</b> of the tablet, the figure the table above prints on this row.</div>';
    h+='<div class="ownline">'+(strDoc?('The strength is a document\u2019s: '+strDocSpan+'. '):'The strength is the record\u2019s own; no document is named for it on this record. ')+
       'The percentage is not a figure any document prints for this product: it is this tool\u2019s arithmetic on that strength and this tablet weight'+
       (same?'':(arith!=null?(', and the table prints the record\u2019s stored figure '+ownNum(dp,2)+'% where the division on '+fmt(dm)+' mg over '+fmt(tw)+' mg gives '+ownNum(arith,2)+'%'):''))+
       '. '+(dm!=null?(strDoc?('The mass in the table, '+fmt(dm)+' mg, is the strength the document states.'):('The mass in the table, '+fmt(dm)+' mg, is the strength this record is written at.')):'')+'</div>';
    h+='<div class="ownline">The strength is the one this record is written at.</div></div></div>';
  } else {
    /* the reader's strength is not the record's. The row in the table is still
       the record's own row, and it carries the same DERIVED state here as it
       does there; what changes is a readout at the reader's figures, said in
       its own line rather than by relabelling the row */
    var twE=(window.S&&S.tw!=null)?Number(S.tw):Number(a.tw);
    /* the load is the API substance's mass over the weight, the same figure the
       readout beside the dose prints: dividing the bare claim gave 31.57% where
       the table's own row prints 33.08%, because the claim is the base and the
       row is the dihydrate */
    var _mE=(typeof apiMassAtDose==='function')?apiMassAtDose(a):null;
    var lvl=(_mE!=null&&isFinite(_mE)&&twE>0)?(_mE/twE*100):((isFinite(dose)&&twE>0)?(dose/twE*100):arith);
    h+='<div class="wgi" data-propstate="derived"><div class="wgt"><span class="rkind derived" data-kind="derived">derived</span> The active level is this tool\u2019s arithmetic on a documented strength</div><div class="wgd">';
    h+='<div class="ownline"><b>'+esc(String(act[0]))+' at '+ownNum(dp,2)+'% w/w</b> of the tablet, the figure the table above prints on this row.</div>';
    h+='<div class="ownline">'+(strDoc?('The strength is a document\u2019s: '+strDocSpan+'. '):'The strength is the record\u2019s own; no document is named for it on this record. ')+
       'The percentage is not a figure any document prints for this product: it is this tool\u2019s arithmetic on that strength and this tablet weight.</div>';
    h+='<div class="ownline"><b>At the figures you entered</b>, '+fmt(dose)+' '+esc(a.doseUnit||'mg')+' in a '+fmt(tw)+' mg tablet, the drug load would be '+ownNum(lvl,2)+'%. '+
       'This record is written at '+fmt(Number(a.refDose))+' '+esc(a.doseUnit||'mg')+', and nothing on it describes '+fmt(dose)+' '+esc(a.doseUnit||'mg')+': the rows above are this tool\u2019s recomputation at your dose, and the record\u2019s own figures stay as printed on the record.</div></div></div>';
  }

  /* 2. the excipients */
  /* read from the rows, not asserted: this said "No document states them for
     this product" on paracetamol while the same card stamped every row DOCUMENT,
     and letrozole's said "No patent states them" over five PATENT rows. The
     count comes from the same rowStateTag the chips are built from. */
  var _excRows=(a.formula||[]).filter(function(r){ return !/^active$/i.test(String(r[1]||'')); });
  var _nDoc=0,_nProp=0;
  _excRows.forEach(function(r){ var _t=''; try{ _t=rowStateTag(r,a); }catch(e){ _t=''; }
    if(_t==='DOCUMENT') _nDoc++; else if(_t==='PROPOSAL') _nProp++; });
  if(!_nDoc){
    h+='<div class="wgi" data-propstate="proposal"><div class="wgt"><span class="rkind proposal" data-kind="proposal">proposal</span> The excipient levels are this tool\u2019s</div><div class="wgd">'+
       '<div class="ownline">No document states them for this product. The bands they sit inside are cited row by row in the table above, and each row says which kind of source its band is.</div></div></div>';
  } else {
    var _excLine=(!_nProp)
      ? ('All '+_nDoc+' excipient levels are a document\u2019s own figures, as the row chips in the table above say.')
      : (_nDoc+' of the '+_excRows.length+' excipient levels are a document\u2019s own figures, and '+
         _nProp+( _nProp===1?' is':' are')+' this tool\u2019s proposal, as the row chips in the table above say.');
    h+='<div class="wgi" data-propstate="document"><div class="wgt"><span class="rkind document" data-kind="document">document</span> The excipient levels are the document\u2019s</div><div class="wgd">'+
       '<div class="ownline">'+_excLine+'</div></div></div>';
  }

  /* 3. the trial as a whole: neither a document\u2019s formula nor the tool\u2019s invention */
  h+='<div class="wgi" data-propstate="trial"><div class="wgt">The trial as a whole</div><div class="wgd">';
  /* THE EXCIPIENT CLAUSE IS READ OFF THE ROWS, NOT ASSERTED. This said "with
     excipient levels this tool proposes" on every record, including records
     whose every excipient row is stamped DOCUMENT in the table above and whose
     composition tab prints the document's own figures. The count is the same
     rowStateTag the chips and the excipient block above use. */
  var _excClause=(!_nDoc)
    ? 'with excipient levels this tool proposes'
    : ((!_nProp)
      ? 'with the document\u2019s own excipient levels'
      : ('with '+_nDoc+' excipient level'+(_nDoc===1?'':'s')+' from the document and '+_nProp+' this tool proposes'));
  var _excSplit=(!_nDoc||!_nProp)?'':', so this is neither a document\u2019s formula nor the tool\u2019s invention: the trial is what says whether they work';
  h+='<div class="ownline">'+(documented
      ? ('Built on a level this document states, '+_excClause+'.'+(_excSplit?(' The strength is the document\u2019s'+_excSplit+'.'):''))
      : (sameDose
        ? ('Built on the strength this record is written at, '+_excClause+'. The strength is the record\u2019s own'+(_excSplit||', and no document on this record is cited for it')+'.')
        : ('Built on a strength you entered, which nothing on this record describes, '+_excClause+'. Both parts are the tool\u2019s working figures, and the trial is what says whether they work.')))+'</div>';
  h+='<div class="ownline"><b>What a trial at these figures would be expected to show.</b> A tablet that compresses at this weight without capping or sticking and, once you have measured them, sits where your specification puts hardness, friability, disintegration and dissolution. '+
     'Those are measurements, not predictions: this tool models none of them, it prints no limit of its own for any of them, and it does not say the batch will pass.</div>';
  h+='<div class="ownline"><b>What would prove this proposal wrong.</b> A batch at these figures that caps or laminates, fails weight uniformity, crumbles in the friabilator, or releases outside the specification. '+
     'That is a result about the figures you entered, and it is the result the next trial is built from.</div>';
  h+='<div class="ownline">No report is held for a trial at these figures, and this card has no place to record one yet. When it does, the result you record is the report: it is shown as REPORT, with the trial number and the date.</div>';
  h+='</div></div></div>';
  return h;
}
window.proposalTabletBlock=proposalTabletBlock;

/* ---- what the readings at these levels actually were --------------------
   A proposal is not confirmed by the tool saying so. It is confirmed when a
   person runs it and the numbers come back, and then the block says which of
   the two things happened: the trial worked at these levels, or it did not and
   here is what the readings were and what the next trial is built on.
   Nothing here is inferred: the readings are the ones recorded in the trial
   form, printed as they were entered.
   ---------------------------------------------------------------------- */
function propTrialAt(a,L){
  var list=(window.trialsFor?trialsFor(a.id):[]);
  if(!list.length) return null;
  var act=(a.formula||[]).filter(function(r){return /^active$/i.test(String(r[1]||''));});
  for(var i=list.length-1;i>=0;i--){
    var e=list[i], hit=0, tot=0;
    act.forEach(function(r){
      var f=L.filter(function(x){return x.name===String(r[0]);})[0];
      if(!f||!isFinite(f.entered)) return;
      tot++;
      var b=(e.batch||[]).filter(function(x){return x.name===String(r[0]);})[0];
      if(b&&Math.abs((b.pct||0)-f.entered)<=PROPOSAL_TOL) hit++;
    });
    if(tot&&hit===tot) return e;
  }
  return null;
}
function propWorked(a,e){
  var g=a.gel||{}, target=(g.ph!=null?g.ph:7);
  if(e.gelFormed!=='yes') return false;
  if(e.separation!=='no') return false;
  if(e.appearance!=='transparent') return false;
  if(!isFinite(e.ph)||Math.abs(e.ph-target)>0.5) return false;
  return true;
}
function proposalResultHTML(a,L,anyDoc,anyProp){
  var e=propTrialAt(a,L);
  if(!e) return '';
  var h='';
  if(propWorked(a,e)){
    var docAll=anyDoc&&!anyProp;
    h+='<div class="wgi" data-propstate="'+(docAll?'reproduced':'worked')+'"><div class="wgt"><span class="rkind report" data-kind="report">report</span> '+
      (docAll?'Documented, and now reproduced':'Tried at these levels, and it worked')+'</div><div class="wgd">';
    /* one trial, one report: the readings are printed once, in Reported
       experience, which is where a reader looks for them. This block points at
       that report by trial number and date rather than printing a second copy
       of it in different words. */
    h+='<div class="ownline"><b>Trial '+esc(e.n)+'</b>, recorded '+esc(e.savedAt||'')+', came back as described. The readings are printed once, in <b>Reported experience</b>, and this line refers to that report rather than repeating it.</div>';
    h+='<div class="ownline">'+(docAll
      ? 'The document states these levels and a trial at them came back as described. The two are not merged: the document is still the document, and that is one report of one batch.'
      : 'That is a report of one batch at the levels you entered. It is not a document, it does not make the levels published, and it does not say the next batch will behave the same way.')+'</div>';
    h+='</div></div>';
    return h;
  }
  h+='<div class="wgi" data-propstate="didnotwork"><div class="wgt"><span class="rkind report" data-kind="report">report</span> What the readings at these levels actually were</div><div class="wgd">';
  h+='<div class="ownline"><b>Trial '+esc(e.n)+'</b>, recorded '+esc(e.savedAt||'')+': '+
    (e.gelFormed==='yes'?'a gel that held its shape':'no gel, the batch stayed liquid')+
    '; pH '+esc(e.ph==null?'-':e.ph)+'; viscosity '+esc(e.visc==null?'-':e.visc)+' mPa&middot;s ('+esc(e.spindle||'spindle not recorded')+', '+esc(e.speed==null?'-':e.speed)+' rpm, '+esc(e.temp==null?'-':e.temp)+' C); appearance '+esc(e.appearance||'-')+'; separation '+esc(e.separation||'-')+'.</div>';
  var res=e.result;
  if(res&&res.status==='evaluated'&&res.verdicts&&res.verdicts.length){
    h+='<div class="ownline"><b>What those readings say.</b></div><ul class="blist">'+
      res.verdicts.map(function(v){
        return '<li>'+(v.state==='survives'?'Survives:':(v.state==='ruled out'?'Ruled out:':'Still open:'))+' '+esc(v.text)+
          ' <span class="cite" data-cite="'+esc(v.cite)+'">'+esc(v.cite)+'</span></li>';
      }).join('')+'</ul>';
  }
  var nxt=(res&&res.next)?res.next:null;
  if(nxt){
    h+='<div class="ownline"><b><span class="rkind proposal" data-kind="proposal">proposal</span> The next trial, built on the difference between what you asked for and what came back:</b> '+
      esc(nxt.text)+' &mdash; '+esc(nxt.to)+'. <span class="cite" data-cite="'+esc(nxt.cite)+'">'+esc(nxt.cite)+'</span></div>';
    h+='<div class="ownline">This is a proposal, not a document, and it is one variable different from the trial that did not work. If it does not work either, the same thing happens again: the readings are printed and the next trial is built from them.</div>';
  }
  h+='</div></div>';
  return h;
}


/* the block numbers its own citations, but the numbered list belongs to the
   card: the number in the sentence has to point at the card's list, not at a
   second list printed inside this block */
function propNumber(pb){
  if(!window.numberReferences) return;
  try{ numberReferences(pb); }catch(e){ return; }
  var cardList=document.querySelector('#card .refnumlist');
  if(!cardList) return;
  Array.prototype.forEach.call(pb.querySelectorAll('.refnumlist,.refnumhead'),function(el){ if(el.parentNode) el.parentNode.removeChild(el); });
}
window.propNumber=propNumber;


document.addEventListener('input',function(ev){
  var t=ev.target; if(!t||!t.id||t.id.indexOf('o_')!==0) return;
  var box=document.getElementById('ownOut'); if(!box) return;
  var id=(window.S&&window.S.id)||null;
  var a=id?((window.byId&&window.byId[id])||((window.DATA||[]).filter(function(x){return x.id===id;})[0])):null;
  if(!a) return;
  try{ box.innerHTML=ownCalc(a); }catch(e){}
  var pb=document.getElementById('propOut');
  if(pb){ try{ pb.innerHTML=proposalCalc(a); propNumber(pb); }catch(e){} }
});
/* the block opens filled from the record's own fields, so the reader sees what
   the checks say before changing anything; every keystroke replaces all of it */
try{
  var _ownFill=function(){
    var box=document.getElementById('ownOut');
    if(!box||box.getAttribute('data-filled')) return;
    var id=(window.S&&window.S.id)||null;
    var a=id?((window.byId&&window.byId[id])||((window.DATA||[]).filter(function(x){return x.id===id;})[0])):null;
    if(!a||!document.querySelector('[data-own]')) return;
    box.setAttribute('data-filled','1');
    try{ box.innerHTML=ownCalc(a); }catch(e){}
    var pb=document.getElementById('propOut');
    if(pb){ try{ pb.innerHTML=proposalCalc(a); propNumber(pb); }catch(e){} }
  };
  document.addEventListener('change',_ownFill);
  document.addEventListener('click',_ownFill);
  setTimeout(_ownFill,80); setTimeout(_ownFill,400);
  /* the card re-renders on every selection, so the fill follows the DOM rather
     than a single timer: a new output box is filled before it can be seen empty */
  try{
    var _ownTimer=null;
    new MutationObserver(function(){
      if(_ownTimer) return;
      _ownTimer=setTimeout(function(){ _ownTimer=null; _ownFill(); },30);
    }).observe(document.body,{childList:true,subtree:true});
  }catch(e){}
}catch(e){}

/* ---- next trial sheet ------------------------------------------------------
   The sheet a person leaves with. Every value on it is one of three things and
   says which: a row of this composition, a document with its page or table, or
   this tool's proposal to test. No number appears in the prose: the prose
   fields are checked for digits when the build is tested, so a number can only
   reach the page through a field that carries its basis.
   Data lives on the record as a.trial, so a tablet or capsule record can carry
   the same sheet without new rendering code. */
var TRIAL_BASIS={row:'Composition row',doc:'Document',proposal:"This tool's proposal"};
function trialChip(b){
  var k=(b==='row'||b==='doc')?b:'proposal';
  return '<span class="rkind '+(k==='proposal'?'proposal':(k==='doc'?'guideline':'derived'))+'" data-tbasis="'+k+'">'+esc(TRIAL_BASIS[k])+'</span>';
}
function trialSheet(a,opts){
  opts=opts||{};
  var t=a&&a.trial;
  if(!t||!t.order||!t.order.length) return '';
  var h='<div class="trial" data-trial="1">';
  h+='<h3>Next trial sheet</h3>';
  h+='<p class="tintro">'+esc(t.head||'')+'</p>';
  /* the first trial is drawn once, in the Composition tab's own section: the
     sheet here carries the trials that come after it, and says where it went */
  var _skip=(opts.skipFirst&&t.order.length>1)?t.order[0].n:null;
  if(_skip!=null){
    h+='<p class="small" data-trial1pointer="1">Trial '+esc(_skip)+' is on the Composition tab, under First Development Trial: it is the trial this formula starts with, and it is written out in full there. The trials below come after it.</p>';
  }
  function oneTrial(o){
    var b='';
    b+='<div class="trialblock" data-n="'+esc(o.n)+'">';
    b+='<div class="tt">Trial '+esc(o.n)+' &mdash; '+esc(o.variable)+'</div>';
    [['Change from',o.from],['Change to',o.to]].forEach(function(pair){
      var v=pair[1]||{};
      /* the neutralisation trial's target is this tool's own, and its cite says
         so from the renderer, whatever the stored note reads */
      var _cite=(pair[0]==='Change to'&&/^neutralisation/i.test(String(o.variable||'')))?neutraliserTrialCite(a):(v.cite||'');
      b+='<div class="trow"><b>'+esc(pair[0])+':</b> <span class="tval">'+esc(v.text||'')+'</span> '+trialChip(v.basis)+
         '<div class="tcite">'+esc(_cite)+'</div></div>';
    });
    b+='<div class="trow"><b>Why this one, in this order:</b> '+esc(o.why||'')+'</div>';
    b+='<div class="trow"><b>What to measure and how:</b><ul class="tmeas">';
    (o.measure||[]).forEach(function(x){
      b+='<li><b>'+esc(x.what)+'</b> &mdash; '+esc(x.how)+' '+trialChip(x.basis)+'<div class="tcite">'+esc(x.cite||'')+'</div></li>';
    });
    b+='</ul></div>';
    b+='<div class="trow tnext"><b>Move on when:</b> '+esc(o.next||'')+'</div>';
    b+='<div class="trow tstop"><b>Stop and come back when:</b> '+esc(o.stop||'')+'</div>';
    b+='</div>';
    return b;
  }
  t.order.forEach(function(o){
    if(_skip!=null&&String(o.n)===String(_skip)) return;
    h+=oneTrial(o);
  });
  if(t.limits) h+='<div class="tlimits">'+esc(t.limits)+'</div>';
  h+='</div>';
  return h;
}
window.trialSheet=trialSheet;
/* ---- trial entry: the form, the storage, and the engine -------------------
   The engine reads the form's numbers only. The notes field is stored and
   printed and never read by the engine, and the interface says so.
   Two rules: partial input is not evaluated (a viscosity without spindle,
   speed and temperature is not a measurement), and where the readings do not
   determine a cause the engine says what is still open instead of guessing. */
var TRIAL_KEY='veraform.trials.v1';
function trialsAll(){ try{ var v=JSON.parse(localStorage.getItem(TRIAL_KEY)||'{}'); return (v&&typeof v==='object')?v:{}; }catch(e){ return {}; } }
function trialsFor(id){ var a=trialsAll(); return Array.isArray(a[id])?a[id]:[]; }
function trialsSave(id,arr){ var a=trialsAll(); a[id]=arr; try{ localStorage.setItem(TRIAL_KEY,JSON.stringify(a)); return true; }catch(e){ return false; } }
function tNum(x){ if(x===null||x===undefined||x==='') return null; var v=parseFloat(String(x).replace(/,/g,'.')); return isFinite(v)?v:null; }
var LUBRIZOL_CITE="Manufacturer technical guide: Lubrizol Life Science Health, Excipient Formulation and Processing Guide for Oral Liquid and Topical Dosage Forms, document 20-237402, (c) 2020, Table 1 'Typical Usage Levels for Carbopol Polymers' (p.2): topical gels, lotions and creams 0.5-3.0%.";
/* a verdict cites the same documents the rest of the card does, so it cites the
   same way: a pointer that takes a number, with the full entry in one list. The
   numbering space is the card's, not the block's, so the numbers cannot collide. */
function tCite(t){ var s=String(t==null?"":t);
  if(/20-237402/.test(s)) return '<span class="cite" data-cite="'+LUBRIZOL_CITE+'">'+esc(citeLabel(s))+'</span>';
  return esc(s); }
function tChip(k){ return '<span class="rkind '+(k==='proposal'?'proposal':(k==='doc'?'guideline':'derived'))+'" data-tbasis="'+k+'">'+esc(TRIAL_BASIS[k]||k)+'</span>'; }

/* the engine: readings in, verdict out. Nothing here reads the notes. */
function evalTrial(a,e){
  var g=a.gel||{}, target=(g.ph!=null?g.ph:7), prev=e.prev||null;
  var missing=[];
  if(e.gelFormed!=='yes'&&e.gelFormed!=='no') missing.push('whether the batch formed a gel (held its shape when the vial was inverted)');
  if(e.ph==null) missing.push('the measured pH');
  if(e.visc==null) missing.push('the measured viscosity');
  else if(e.spindle==null||e.speed==null||e.temp==null) missing.push('the spindle, the speed and the temperature the viscosity was measured at, because a viscosity without them is not a measurement');
  if(!e.appearance) missing.push('the appearance reading');
  if(e.separation!=='yes'&&e.separation!=='no') missing.push('whether the phases separated');
  if(missing.length) return {status:'incomplete',missing:missing,verdicts:[],next:null};
  var v=[], WINDOW=0.5;
  var atTarget=Math.abs(e.ph-target)<=WINDOW;
  var below=e.ph<target-WINDOW;
  var above=e.ph>target+WINDOW;
  if(e.gelFormed==='no'&&below){
    v.push({state:'survives',text:'The batch was never brought to the target pH, so it was not fully neutralised.',basis:'doc',
      cite:'Measured pH '+e.ph.toFixed(2)+' against this record\'s target of '+target.toFixed(2)+'; the guide puts maximum viscosity at pH 6.0-7.0 (Lubrizol 20-237402, p.5).'});
    v.push({state:'open',text:'The electrolyte load and the polymer level are both still open. They cannot be judged before the batch is at the target pH, and nothing here rules them out.',basis:'doc',
      cite:'The guide\'s own order is to neutralise first and add the electrolyte after the pH is adjusted (p.11).'});
  } else if(e.gelFormed==='no'&&atTarget){
    v.push({state:'survives',text:'At the target pH the batch still did not gel, so the polymer dispersion is the first thing to question, not the formula.',basis:'doc',
      cite:'The guide names grainy or non-uniform appearance and viscosity variation as the signs of a dispersion that was not properly prepared (p.7).'});
    if(e.appearance==='grit') v.push({state:'survives',text:'The grit you recorded points the same way: undispersed polymer.',basis:'doc',
      cite:'Lubrizol 20-237402, p.7: dispersions that are not properly prepared may exhibit a grainy or nonuniform appearance.'});
    v.push({state:'open',text:'The electrolyte load and the polymer level remain open, because a batch that never formed a gel carries no information about either.',basis:'proposal',
      cite:'This tool\'s reading of the guide: the electrolyte effect is only visible on a gel that exists.'});
  } else if(e.gelFormed==='yes'&&below){
    v.push({state:'survives',text:'The batch gelled, but below the documented pH window, so the record\'s target was not reached and the gel is outside the range the guide describes.',basis:'doc',
      cite:'Measured pH '+e.ph.toFixed(2)+'; the guide puts maximum viscosity at pH 6.0-7.0 (Lubrizol 20-237402, p.5).'});
  } else if(e.gelFormed==='yes'&&above){
    v.push({state:'survives',text:'The batch gelled above the documented pH window, so the polymer is over-neutralised against the guide\u2019s maximum-viscosity range even though a gel formed.',basis:'doc',
      cite:'Measured pH '+e.ph.toFixed(2)+' against Veraform\u2019s starting target of '+target.toFixed(2)+'; the guide puts maximum viscosity at pH 6.0-7.0 (Lubrizol 20-237402, p.5) and TDS-237 puts optimum at 6.5-7.5.'});
    v.push({state:'open',text:'Whether the over-neutralisation matters for clarity and stability is open: the sources give no tolerance figure above the window.',basis:'proposal',
      cite:'The guide states the window and no figure beyond it, so the effect has to be measured.'});
  } else if(e.gelFormed==='no'&&above){
    v.push({state:'survives',text:'The batch was taken above the target pH and still did not gel, so neutralisation is not what is missing.',basis:'doc',
      cite:'Measured pH '+e.ph.toFixed(2)+' against a target of '+target.toFixed(2)+'; the guide puts maximum viscosity at pH 6.0-7.0 (Lubrizol 20-237402, p.5).'});
    v.push({state:'open',text:'The polymer dispersion and the electrolyte load are both still open.',basis:'proposal',
      cite:'A batch above the window that never gelled says nothing about either.'});
  } else if(e.gelFormed==='yes'&&atTarget&&e.separation==='yes'){
    v.push({state:'survives',text:'The batch gelled at the target pH and then separated, which is a stability question the sources do not answer with a remedy.',basis:'proposal',
      cite:'Neither the record nor the guide gives a remedy for separation in this vehicle, so this ends in a measurement, not a fix.'});
    v.push({state:'open',text:'Whether the salt load or the alcohol is behind the separation is open. Nothing measured here separates the two.',basis:'proposal',
      cite:'This tool\'s reading: the guide states that electrolytes can reduce clarity and contribute to precipitation, and gives no figure (Figure 5 and p.11).'});
  } else if(e.gelFormed==='yes'&&atTarget&&e.separation==='no'){
    v.push({state:'ruled out',text:'Neutralisation is done: the batch gelled at the target pH and did not separate, so the pH step is not the problem.',basis:'doc',
      cite:'Veraform\'s starting target pH is '+target.toFixed(2)+' and the guide puts maximum viscosity at pH 6.0-7.0 (Lubrizol 20-237402, p.5), with TDS-237 putting optimum at 6.5-7.5.'});
    v.push({state:'open',text:'The electrolyte effect and the polymer level are still open. The next trial is the paired placebo, which is the only way to see the salt\'s own effect.',basis:'proposal',
      cite:'The guide gives no salt-tolerance figure for any grade (p.11), so the size of the effect has to be measured.'});
  }
  /* one variable per trial, checked against the previous entry */
  if(prev&&prev.batch){
    var changed=[];
    (e.batch||[]).forEach(function(r){
      var p=(prev.batch||[]).filter(function(x){return x.name===r.name;})[0];
      if(p&&Math.abs((p.pct||0)-(r.pct||0))>1e-9) changed.push(r.name);
    });
    if(changed.length>1) v.push({state:'open',text:'More than one level changed since the previous trial, so any difference between the two batches cannot be attributed to a single variable.',basis:'proposal',
      cite:'Changed since the previous trial: '+changed.join(', ')+'. The sheet\'s own rule is one variable per trial.'});
  }
  return {status:'evaluated',missing:[],verdicts:v,next:trialNext(a,e,v)};
}
function trialNext(a,e,v){
  var t=a&&a.trial; if(!t||!t.order||!t.order.length) return null;
  var o=t.order[0];
  var bad=v.some(function(x){return x.state==='survives'&&/neutralis|dispersion/i.test(x.text);});
  if(bad) return {text:o.variable,to:o.to.text,cite:o.to.cite,basis:o.to.basis,n:o.n};
  var done=v.some(function(x){return x.state==='ruled out';});
  if(done&&t.order[1]) return {text:t.order[1].variable,to:t.order[1].to.text,cite:t.order[1].to.cite,basis:t.order[1].to.basis,n:t.order[1].n};
  return {text:o.variable,to:o.to.text,cite:o.to.cite,basis:o.to.basis,n:o.n};
}
function trialVerdictHTML(res,entry){
  var h='<div class="tverdict" data-verdict="'+res.status+'">';
  if(res.status==='readings'){
    /* a trial on a tablet is a set of measurements against limits the record
       already prints; nothing here is interpreted beyond the limit it is
       measured against */
    h+='<div class="tvt">What the readings say</div>';
    h+='<table class="tbt"><thead><tr><th>Test</th><th>Limit on this record</th><th class="num">Measured</th><th>Verdict</th></tr></thead><tbody>';
    res.readings.forEach(function(r){
      var v=(r.verdict==='pass')?'inside the limit':((r.verdict==='fail')?'outside the limit':(r.limit?'not judged':'no limit to judge it against'));
      h+='<tr><td class="nm">'+esc(r.test)+'</td><td>'+(r.limit?esc(r.limit):'<span class="muted">none on this record</span>')+'</td><td class="num">'+esc(String(r.value))+'</td><td>'+esc(v)+'</td></tr>';
    });
    h+='</tbody></table>';
    h+='<div class="tcite">'+(res.judged.length?('Measured against the limits printed on this record: '+res.judged.length+' of '+res.readings.length+' readings judged, '+res.outside.length+' outside the limit.'):'No reading here has a limit on this record to be judged against; the values are recorded as measured.')+'</div>';
    h+='<div class="tcite">A trial is a report of what one batch did. It is not a validation, a release or a transfer approval.</div>';
    h+=trialBatchLineHTML();
    return h+'</div>';
  }
  if(res.status==='incomplete'){
    h+='<div class="tvt">Not evaluated: the readings are incomplete</div><ul class="tmeas">';
    res.missing.forEach(function(m){ h+='<li>Missing: '+esc(m)+'</li>'; });
    h+='</ul><div class="tcite">The engine does not evaluate partial input. Fill these in and save again.</div></div>';
    return h;
  }
  h+='<div class="tvt">What the readings say'+(entry?(' <span class="rkind report" data-kind="report">report</span><span class="tcite" style="display:inline">recorded '+esc(entry.savedAt||'')+'</span>'):'')+'</div>';
  if(!res.verdicts.length) h+='<div class="trow">These readings do not settle a cause either way. Nothing is claimed here that the numbers do not support.</div>';
  res.verdicts.forEach(function(x){
    h+='<div class="trow" data-state="'+x.state+'"><b>'+(x.state==='survives'?'Survives:':(x.state==='ruled out'?'Ruled out:':'Still open:'))+'</b> '+esc(x.text)+' '+tChip(x.basis)+'<div class="tcite">'+tCite(x.cite)+'</div></div>';
  });
  if(res.next){
    h+='<div class="trow tnext" data-nexttrial="1"><b>Next trial:</b> '+esc(res.next.to)+' '+tChip(res.next.basis)+'<div class="tcite">'+tCite(res.next.cite)+'</div></div>';
  }
  h+=trialBatchLineHTML();
  h+='</div>';
  return h;
}
/* the readings a trial on this record can be judged against: the record's own
   specification tests, and the dissolution tests the monograph prints. No limit
   is invented here; where the record has none the row says so. */
function trialReadingRows(a){
  var rows=[];
  try{ if(a&&a.spec&&a.spec.rows) a.spec.rows.forEach(function(r){ rows.push({test:r.test,limit:r.limit||''}); }); }catch(e){}
  try{
    var u=(typeof uspEntry==='function')?uspEntry(a):null;
    (u&&u.tests||[]).forEach(function(t,i){
      /* uspQ formats a Q the way the block does: a number gains its per cent
         sign, and a string Q (metformin Test 2 is a sentence about strengths)
         is printed exactly as the monograph words it, with no sign appended. */
      var q=(t.q_percent!=null&&t.q_percent!=='')?window.uspQ(t.q_percent):'';
      rows.push({test:'Dissolution, '+(t.test||('test '+(i+1)))+(t.time_min!=null?(' ('+t.time_min+' min)'):''),limit:(q?('Q '+q):'')});
    });
  }catch(e){}
  return rows;
}
function trialForm(a){
  var hasFormula=(a&&a.formula&&a.formula.length)||(a&&a.capsule&&a.capsule.formula&&a.capsule.formula.length);
  if(!hasFormula){
    /* nothing to trial: a trial records a batch made from a formula */
    return '<div class="trialentry" data-trialnone="1"><h3>Record your trial</h3>'+
      '<p class="tintro">There is no formula on this tool for this record, so there is no batch to record a trial against. This record is a documented composition: the amounts a document states, with nothing built from them.</p></div>';
  }
  if(!a.gel) return trialFormGeneral(a);
  return trialFormGel(a);
}
function trialFormGeneral(a){
  var list=trialsFor(a.id);
  var rd=trialReadingRows(a);
  var h=vfTrialFormHead(a,list);
  h+='<h4>Readings</h4>';
  if(rd.length){
    h+='<p class="tintro">The tests this record already carries. Enter what you measured; the verdict is against the limit printed beside it, and nothing is judged where the record sets no limit.</p>';
    h+='<table class="tbt"><thead><tr><th>Test</th><th>Limit on this record</th><th class="num">Measured</th><th>Verdict</th></tr></thead><tbody>';
    rd.forEach(function(r){
      h+='<tr><td class="nm">'+esc(r.test)+'</td><td>'+(r.limit?esc(r.limit):'<span class="muted">none on this record</span>')+'</td>'+
         '<td class="num"><input class="tin rd" data-test="'+esc(r.test)+'" data-limit="'+esc(r.limit||'')+'" placeholder="measured"></td>'+
         '<td>'+(r.limit?('<select data-vsel="1"><option value="">-</option><option value="pass">inside the limit</option><option value="fail">outside the limit</option></select>'):'<span class="muted">no limit to judge</span>')+'</td></tr>';
    });
    h+='</tbody></table>';
  } else {
    h+='<p class="tintro">This record prints no test limits, so a reading here is recorded as measured and judged against nothing.</p>';
    h+='<div class="trow"><b>Measured result</b> <input class="tin rd" data-test="measured result" data-limit="" placeholder="what you measured"></div>';
  }
  h+=vfTrialFormFoot(a,list,'I have checked these readings: trial '+(list.length+1)+' on '+esc(a.name)+', the batch above, and '+rd.length+' reading'+(rd.length===1?'':'s')+'.',trialManager(a,list));
  return h+'</div>';
}
/* ---- what the record's own method asks to be measured -------------------
   A reading is only put on the form when the record's own method asks for it.
   Centrifugation is the one condition this decides today: no gel record in
   this build names it, so the field is drawn on a record whose method does and
   is absent from a record whose method stays silent. Nothing here invents a
   condition, and the field is a record of what was done, not a limit. */
function recordAsksCentrifuge(a){
  var hit=false;
  var scan=function(s){ if(/centrifug/i.test(String(s==null?'':s))) hit=true; };
  try{ (a&&a.spec&&a.spec.rows||[]).forEach(function(r){ scan(r.test); scan(r.limit); }); }catch(e){}
  try{
    var t=(a&&a.trial)||{};
    (t.order||[]).forEach(function(o){
      (o.measure||[]).forEach(function(x){ scan(x.what); scan(x.how); });
    });
  }catch(e){}
  return hit;
}
window.recordAsksCentrifuge=recordAsksCentrifuge;

/* the readings an entry recorded, in the line this list has always printed.
   An entry saved before the form carried the viscometer model, the measurement
   time, the sample preparation, the clarity and texture split, the colour, the
   homogeneity, the odour, the syneresis and the separation detail has none of
   those keys. It prints exactly the line it printed when it was saved, word
   for word and dash for dash, and the fields it never had are simply absent:
   nothing is back-filled, and nothing is guessed for a trial nobody can edit. */
function trialEntryReadings(e){
  var fresh=!!(e.clarity||e.texture||e.viscModel||e.viscTime||e.viscPrep||e.colour||e.homogeneity||e.odour||e.syneresis||e.sepType||e.sepTime||e.sepStorage||e.sepReversed||e.centrifuge);
  if(!fresh){
    return '<div class="trow">pH '+esc(e.ph==null?'-':e.ph)+' &middot; method '+esc(e.method||'-')+' &middot; temperature '+esc(e.temp==null?'-':e.temp+' C')+' &middot; adjustment '+esc(e.adjust||'-')+' &middot; gel '+(e.gelFormed==='yes'?'formed':'did not form')+' &middot; viscosity '+esc(e.visc==null?'-':e.visc)+' ('+esc(e.spindle||'-')+', '+esc(e.speed==null?'-':e.speed)+' rpm, '+esc(e.temp==null?'-':e.temp)+' C) &middot; '+esc(e.appearance||'-')+' &middot; separation '+esc(e.separation||'-')+'</div>';
  }
  /* the viscosity reading keeps its conditions beside it, because a viscosity
     without them is not a number anyone can compare: the model, the spindle,
     the speed, the temperature and how long it was read for */
  var vparts=[];
  if(e.viscModel) vparts.push(esc(e.viscModel));
  vparts.push(esc(e.spindle||'-'));
  vparts.push(esc(e.speed==null?'-':e.speed)+' rpm');
  vparts.push(esc(e.temp==null?'-':e.temp)+' C');
  if(e.viscTime) vparts.push('read after '+esc(e.viscTime));
  /* clarity and texture are two readings, so they are printed as two */
  var look=[];
  if(e.clarity) look.push('clarity '+esc(e.clarity));
  if(e.texture) look.push('texture '+esc(e.texture));
  var appr=look.length?look.join(' &middot; '):esc(e.appearance||'-');
  return '<div class="trow">pH '+esc(e.ph==null?'-':e.ph)+' &middot; method '+esc(e.method||'-')+' &middot; temperature '+esc(e.temp==null?'-':e.temp+' C')+' &middot; adjustment '+esc(e.adjust||'-')+' &middot; gel '+(e.gelFormed==='yes'?'formed':'did not form')+' &middot; viscosity '+esc(e.visc==null?'-':e.visc)+' ('+vparts.join(', ')+') &middot; '+appr+' &middot; separation '+esc(e.separation||'-')+'</div>';
}
/* the readings that sit under that line: how the sample for the viscosity was
   prepared, what the gel looked like beyond its clarity and its texture, and
   what the separation was like when there was one. A field that was not filled
   in is not printed, so a trial records what was read and nothing else. */
function trialEntryDetail(e){
  var parts=[];
  if(e.viscPrep) parts.push('sample preparation '+esc(e.viscPrep));
  if(e.colour) parts.push('colour '+esc(e.colour));
  if(e.homogeneity) parts.push('homogeneity '+esc(e.homogeneity));
  if(e.odour) parts.push('odour '+esc(e.odour));
  if(e.syneresis) parts.push('syneresis '+esc(e.syneresis));
  var sep=[];
  if(e.sepType) sep.push('type '+esc(e.sepType));
  if(e.sepTime) sep.push('seen '+esc(e.sepTime)+' after preparation');
  if(e.sepStorage) sep.push('stored '+esc(e.sepStorage));
  if(e.sepReversed) sep.push('reversed on mixing '+esc(e.sepReversed));
  if(e.centrifuge) sep.push('centrifugation '+esc(e.centrifuge));
  var out='';
  if(parts.length) out+='<div class="tcite">'+parts.join(' &middot; ')+'</div>';
  if(sep.length) out+='<div class="tcite">Separation: '+sep.join(' &middot; ')+'</div>';
  return out;
}
/* ---- the trial manager ---------------------------------------------------
   A saved trial was a paragraph in a list: its readings, its verdict and its
   upload state, in the order it was saved, with nothing that let one trial be
   pointed at or set beside another. This block gives every trial an identity,
   and the three facts a bench record needs before two of them can be read
   together: the version of the composition it was run on, the batch it was
   made in, and who ran it. It also holds the reader's own conclusion, in their
   own words, kept apart from the engine's verdict.

   Three rules, and they are why this block is written the way it is.

   * Nothing here judges. The comparison reads what the entries stored. It
     never calls evalTrial, never re-scores a reading against a limit, and
     never turns a difference between two trials into a cause. Where it names
     a next variable, the sentence says it is a suggestion and not a finding.
   * A trial is fixed at the moment it is saved. The composition it was run on
     is copied into the entry as it stood then, so a later change to the
     record's formula cannot rewrite a trial that has already been made. The
     manager prints the record's current formula version beside the stored one
     and says when they differ; it never migrates an entry to the new one, and
     an entry saved before any of this existed shows those fields as not
     recorded rather than being filled in after the fact.
   * The new fields are not uploaded. firestore.rules caps a trial document at
     the nineteen keys cfPayload() sends, and the batch size, the operator, the
     conclusion and the formula version are not among them: they stay on this
     device and in the export.
*/
var _TRIAL_PICKS={}, _TRIAL_CMP={};
/* a 32-bit FNV-1a over the composition: the version of a formula, in eight
   characters. It is a fingerprint, not a checksum anyone should trust beyond
   telling two versions of one record's composition apart. */
function trialHash(s){
  var h=2166136261>>>0; s=String(s==null?'':s);
  for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=(h*16777619)>>>0; }
  return ('0000000'+h.toString(16)).slice(-8);
}
/* the record's composition as a version: the fingerprint and the rows it was
   taken over, so a trial can carry the composition it was run on. */
function formulaVersionOf(a){
  var rows=((a&&a.formula)||[]).map(function(r){ return {name:String(r[0]),pct:(r[2]==null?null:Number(r[2]))}; });
  var key=rows.map(function(r){ return r.name+'='+(r.pct==null?'':r.pct); }).join('|');
  return {v:'f-'+trialHash(key),rows:rows};
}
/* the id a trial is known by. An entry saved since ids were written into the
   entry carries its own; one saved before that derives the same id from the
   entry id it already had, or - with no id at all - from its own stamp and
   number, which are the only stable things it carries. Either way the id never
   moves, and nothing is written back into an entry that cannot be edited. */
function trialIdOf(e){
  if(!e) return '';
  if(e.trialId) return String(e.trialId);
  if(e.id) return 'T-'+String(e.id).replace(/^e-/,'');
  return 'T-'+trialHash(String(e.savedAt||'')+'|'+String(e.savedAtISO||'')+'|'+String(e.n==null?'':e.n));
}
function trialBatchText(e){
  if(!e||e.batchQty==null||e.batchQty==='') return null;
  var q=Number(e.batchQty); if(!isFinite(q)) return null;
  return String(q)+(e.batchUnit?(' '+e.batchUnit):'');
}
/* the verdict in one line, counted from what the entry stored: no reading is
   re-judged here, the states the engine returned are only counted. */
function trialVerdictLine(e){
  var r=(e&&e.result)||null;
  if(!r) return 'no verdict recorded';
  if(r.status==='readings'){
    var n=(r.readings||[]).length, out=(r.outside||[]).length;
    if(!n) return 'no reading recorded';
    return n+' reading'+(n===1?'':'s')+': '+(n-out)+' inside the limit'+(out?(', '+out+' outside'):'');
  }
  if(r.status==='evaluated'){
    var c={'survives':0,'ruled out':0,'open':0};
    (r.verdicts||[]).forEach(function(v){ if(c[v.state]!=null) c[v.state]++; });
    var parts=[];
    if(c.survives) parts.push(c.survives+' survives');
    if(c['ruled out']) parts.push(c['ruled out']+' ruled out');
    if(c.open) parts.push(c.open+' open');
    return parts.length?parts.join(', '):'no verdict returned';
  }
  if(r.status==='incomplete') return 'not evaluated: the readings were incomplete';
  return r.status;
}
/* the entry as the list has always printed it. This is the one renderer: the
   trial list and the manager both call it, so a trial cannot read one way in
   the list and another way in the manager. */
function trialEntryBody(e){
  var out='';
  out+=trialEntryReadings(e);
  out+=trialEntryDetail(e);
  if(e.notes) out+='<div class="tcite">Notes (not read by the engine): '+esc(e.notes)+'</div>';
  if(e.mfgobs) out+='<div class="tcite">Manufacturing observations (not read by the engine): '+esc(e.mfgobs)+'</div>';
  var cs=e.cloud||'local';
  var ctxt=(cs==='localonly')?'Kept on this device only: you chose not to send a copy to the tool\u2019s database':
           (cs==='sent')?'Upload: sent to the maintainer':
           (cs==='queued')?'Upload: queued, will retry':
           (cs==='failed')?'Upload refused - this trial is on this device only until it goes through. Reason: '+(e.cloudError?e.cloudError.slice(0,120):'no reason given'):
           (cs==='local')?'Upload: kept on this device only (no project configured)':'Upload: '+cs;
  out+='<div class="tcite" data-cloud="'+esc(cs)+'">'+esc(ctxt)+'</div>';
  if(e.result) out+=trialVerdictHTML(e.result,e);
  return out;
}
function trialEntryHTML(e){
  return '<div class="tentry"><div class="tt">Trial '+esc(e.n)+' &middot; '+esc(e.savedAt||'')+'</div>'+trialEntryBody(e)+'</div>';
}
function trialPicks(id){ return (id&&_TRIAL_PICKS[id])?(_TRIAL_PICKS[id].slice()):[]; }
function trialRowsOf(e){
  /* the readings one entry recorded, in the order the entry records them. A
     tablet trial records the record's own tests; a gel trial records the
     readings the gel form asks for. Neither list is derived here: each row is
     read from the entry, and a field the entry never carried stays absent. */
  var out=[];
  if(e&&e.readings&&e.readings.length){
    e.readings.forEach(function(r){
      var v=(r.value==null||r.value==='')?null:(String(r.value)+(r.verdict?(' ('+(r.verdict==='pass'?'inside the limit':(r.verdict==='fail'?'outside the limit':'verdict not given'))+')'):''));
      out.push({k:'rd:'+r.test,label:r.test,val:v});
    });
    return out;
  }
  TRIAL_CMP_GEL.forEach(function(d){ var v=d[2](e||{}); out.push({k:d[0],label:d[1],val:(v==null||v==='')?null:String(v)}); });
  return out;
}
var TRIAL_CMP_GEL=[
  ['gelFormed','Gel formed',function(e){ return e.gelFormed==='yes'?'formed':(e.gelFormed==='no'?'did not form':null); }],
  ['ph','pH',function(e){ return e.ph; }],
  ['method','pH method',function(e){ return e.method; }],
  ['adjust','pH adjustment record',function(e){ return e.adjust; }],
  ['visc','Viscosity (mPa.s)',function(e){ return e.visc; }],
  ['viscModel','Viscometer',function(e){ return e.viscModel; }],
  ['spindle','Spindle',function(e){ return e.spindle; }],
  ['speed','Speed (rpm)',function(e){ return e.speed; }],
  ['temp','Temperature (C)',function(e){ return e.temp; }],
  ['viscTime','Measurement time',function(e){ return e.viscTime; }],
  ['viscPrep','Sample preparation',function(e){ return e.viscPrep; }],
  ['clarity','Clarity',function(e){ return e.clarity; }],
  ['texture','Texture',function(e){ return e.texture; }],
  /* the single appearance grade was replaced by clarity and texture, and an
     entry saved before that has only the old one: it is printed as recorded
     under its own name, and it is not turned into a clarity or a texture */
  ['appearance','Appearance (the single grade recorded before clarity and texture)',function(e){ return (e.clarity||e.texture)?null:e.appearance; }],
  ['colour','Colour',function(e){ return e.colour; }],
  ['homogeneity','Homogeneity',function(e){ return e.homogeneity; }],
  ['odour','Odour',function(e){ return e.odour; }],
  ['syneresis','Syneresis',function(e){ return e.syneresis; }],
  ['separation','Phases separated',function(e){ return e.separation==='yes'?'separated':(e.separation==='no'?'no separation':null); }],
  ['sepType','Separation type',function(e){ return e.sepType; }],
  ['sepTime','Separation seen after',function(e){ return e.sepTime; }],
  ['sepStorage','Storage conditions',function(e){ return e.sepStorage; }],
  ['sepReversed','Reversed on mixing',function(e){ return e.sepReversed; }],
  ['centrifuge','Centrifugation conditions',function(e){ return e.centrifuge; }],
  ['notes','Notes (recorded, not read by the engine)',function(e){ return e.notes; }],
  ['mfgobs','Manufacturing observations (recorded, not read by the engine)',function(e){ return e.mfgobs; }]
];
/* what differs between the two batches as made: which levels moved, which
   appeared and which went. Read from the entries; nothing is recomputed. */
function trialBatchChanges(e1,e2){
  var a=(e1&&e1.batch)||[], b=(e2&&e2.batch)||[], seen={}, names=[];
  a.concat(b).forEach(function(r){ if(r&&r.name&&!seen[r.name]){ seen[r.name]=1; names.push(r.name); } });
  var out=[];
  names.forEach(function(n){
    var p1=null,p2=null;
    a.forEach(function(r){ if(r.name===n&&r.pct!=null&&isFinite(r.pct)) p1=Number(r.pct); });
    b.forEach(function(r){ if(r.name===n&&r.pct!=null&&isFinite(r.pct)) p2=Number(r.pct); });
    if(p1==null&&p2==null) return;
    /* a level that did not move is not a change: it is the ground the two
       trials were run on, and listing it would bury the one that moved */
    if(p1!=null&&p2!=null&&Math.abs(p1-p2)<=1e-9) return;
    out.push({name:n,p1:p1,p2:p2});
  });
  return out;
}
function trialChangeText(ch){
  if(ch.p1==null) return ch.name+': not in the first trial, '+f2(ch.p2)+'% in the second';
  if(ch.p2==null) return ch.name+': '+f2(ch.p1)+'% in the first trial, not in the second';
  return ch.name+': '+f2(ch.p1)+'% to '+f2(ch.p2)+'%';
}
/* one row of the comparison: a label and the two trials' values. On a wide
   screen the two ids are in the header and each cell holds only the value; on a
   narrow one the header is hidden and every value carries its own trial id, so a
   value is never left standing without the trial it belongs to. */
function cmpHead(id1,id2,label){
  return '<div class="vtcmp-row vtcmp-head"><span class="vtcmp-lab">'+esc(label||'')+'</span>'+
         '<span class="vtcmp-val">'+esc(id1)+'</span><span class="vtcmp-val">'+esc(id2)+'</span></div>';
}
function cmpRow(id1,id2,label,v1,v2){
  function cell(id,v){ return '<span class="vtcmp-val"><b class="vtcmp-id">'+esc(id)+'</b> '+(v?esc(String(v)):'<span class="muted">not recorded</span>')+'</span>'; }
  return '<div class="vtcmp-row"><span class="vtcmp-lab">'+esc(label)+'</span>'+cell(id1,v1)+cell(id2,v2)+'</div>';
}
/* two trials, side by side. Everything printed here was stored with the entry
   that recorded it; the only sentence this block writes of its own is the last
   one, and it says what it is. */
function trialCompareHTML(a,e1,e2){
  var id1=trialIdOf(e1), id2=trialIdOf(e2);
  var h='<div class="tcmp" data-cmp="1">';
  h+='<div class="tvt">Two trials, side by side</div>';
  h+='<div class="tcite">Trial '+esc(e1.n)+' ('+esc(id1)+') and trial '+esc(e2.n)+' ('+esc(id2)+'), as each was saved. Nothing below is recalculated or re-judged: every figure is the figure its entry holds.</div>';
  /* the facts each trial was saved with. Two columns and a label, laid out as a
     grid rather than a table: a three-column table collapses into stacked cells
     on a phone, and a stacked cell does not say which trial it belongs to. Here
     each value carries its trial id on a narrow screen, so the pair can still be
     read on the bench a phone is standing on. */
  h+=cmpHead(id1,id2,'Saved with the trial');
  h+=cmpRow(id1,id2,'Saved',e1.savedAt,e2.savedAt);
  h+=cmpRow(id1,id2,'Operator',e1.operator,e2.operator);
  h+=cmpRow(id1,id2,'Batch size',trialBatchText(e1),trialBatchText(e2));
  h+=cmpRow(id1,id2,'Formula version',(e1.formulaAtTrial&&e1.formulaAtTrial.v)||null,(e2.formulaAtTrial&&e2.formulaAtTrial.v)||null);
  h+=cmpRow(id1,id2,'Conclusion',e1.conclusion,e2.conclusion);
  /* the readings: the ones that differ, then the ones that do not */
  var r1=trialRowsOf(e1), r2=trialRowsOf(e2), byKey={}, order=[];
  r1.concat(r2).forEach(function(x){ if(!byKey[x.k]){ byKey[x.k]=1; order.push(x.k); } });
  var diff=[], same=[];
  order.forEach(function(k){
    var x1=r1.filter(function(y){return y.k===k;})[0], x2=r2.filter(function(y){return y.k===k;})[0];
    var v1=x1?x1.val:null, v2=x2?x2.val:null;
    var label=(x1||x2).label;
    if(v1==null&&v2==null) return;
    if(v1!=null&&v2!=null&&v1===v2){ same.push(label); return; }
    diff.push({label:label,v1:v1,v2:v2});
  });
  h+='<div class="tsub">The readings that differ</div>';
  if(diff.length){
    h+=cmpHead(id1,id2,'Reading');
    diff.forEach(function(d){ h+=cmpRow(id1,id2,d.label,d.v1,d.v2); });
  } else {
    h+='<div class="trow">No reading differs between these two trials, or none was recorded in either. There is nothing here that separates them.</div>';
  }
  if(same.length) h+='<div class="tcite">Recorded the same in both: '+esc(same.join(', '))+'.</div>';
  /* what changed between them */
  var changes=trialBatchChanges(e1,e2);
  var moved=changes.filter(function(c){ return c.p1!=null&&c.p2!=null; });
  h+='<div class="tsub">What changed between them</div>';
  if(changes.length){
    h+='<ul class="blist">'+changes.map(function(c){ return '<li>'+esc(trialChangeText(c))+'</li>'; }).join('')+'</ul>';
  } else {
    h+='<div class="trow">The composition as made is the same in both trials: neither batch changed a level.</div>';
  }
  var other=[];
  if(trialBatchText(e1)!==trialBatchText(e2)) other.push('Batch size: '+(trialBatchText(e1)||'not recorded')+' to '+(trialBatchText(e2)||'not recorded')+'.');
  if((e1.operator||'')!==(e2.operator||'')) other.push('Operator: '+(e1.operator||'not recorded')+' to '+(e2.operator||'not recorded')+'.');
  var f1=(e1.formulaAtTrial&&e1.formulaAtTrial.v)||null, f2v=(e2.formulaAtTrial&&e2.formulaAtTrial.v)||null;
  if(f1&&f2v&&f1!==f2v) other.push('The record\u2019s own composition was a different version when each trial was saved ('+f1+' and '+f2v+'). Each trial keeps the composition it was run on; neither is rewritten to the other.');
  if(other.length) h+='<ul class="blist">'+other.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join('')+'</ul>';
  /* the verdict each one returned, exactly as the entry holds it */
  h+='<div class="tsub">The verdict each trial returned</div>';
  h+='<div class="tcmp2">';
  [[id1,e1],[id2,e2]].forEach(function(p){
    h+='<div>';
    h+='<div class="tvt">'+esc(p[0])+' &middot; trial '+esc(p[1].n)+'</div>';
    h+=p[1].result?trialVerdictHTML(p[1].result,p[1]):'<div class="trow">No verdict is stored with this trial.</div>';
    h+='</div>';
  });
  h+='</div>';
  /* the one sentence this block writes itself, and it says what it is */
  var sugg;
  if(moved.length===1&&changes.length===1){
    sugg='one level differs between these two trials ('+moved[0].name+'). A trial that changes only that level, with everything else held where it was, is what would separate its effect. This tool has measured nothing here.';
  } else if(changes.length){
    sugg=changes.length+' composition level'+(changes.length===1?'':'s')+' differ'+(changes.length===1?'s':'')+' between these two trials. Nothing here attributes a reading to any one of them; changing one level at a time is what makes the next pair comparable.';
  } else {
    sugg='the composition as made is the same in both trials, so a difference between the readings is not a composition change. Whether it is the batch, the process or the measurement is not recorded here.';
  }
  var why;
  if(moved.length===1&&changes.length===1) why='it is the only composition level that differs between these two trials';
  else if(changes.length) why='the two batches differ in '+changes.length+' composition levels at once, so no reading here can be attributed to any one of them';
  else why='the composition as made is the same in both trials, so there is no composition change to test';
  h+='<div class="trow" data-suggestion="1" data-recommendation="1"><b>Suggestion, not a finding (a recommendation for the next trial):</b> '+esc(sugg)+' <span class="tcite" data-why="1">Why this is suggested: '+esc(why)+'.</span></div>';
  h+='</div>';
  return h;
}
/* ---- versions of one composition ----------------------------------------
   A record carries one composition at a time, and a saved trial carries the
   copy of it that the trial was run on. Those copies are the versions this
   block compares: the composition the record carries now is one column, and a
   trial's copy is another, so two or more of them can be read side by side
   without storing anything new and without inventing a version number the
   record never had.

   What it does, and what it refuses to do:

   * Both sides are read, never derived. No percentage, mass or verdict is
     recomputed here: a level that moved is printed as the two levels that were
     stored, not as a difference this code worked out, because a difference is
     a new number and this page does not print numbers it made up.
   * A trial with no copy is not treated as equal. A trial saved before the
     tool copied the composition into the entry has nothing to compare, and its
     column says so on every row instead of reading as unchanged.
   * Components are matched by name and by nothing else. Two versions that name
     one substance differently print as one row gone and one row appeared, and
     the block says that is what it is rather than claiming the two names are
     one substance.
   * The one sentence that suggests a next variable is labelled a
     recommendation and carries the reason it is being made. It is not a
     finding: nothing here turns a difference into a cause.
*/
var _VER_CMP={};
function verColumnOfRecord(a){
  var v=formulaVersionOf(a)||{}, rows=v.rows||[];
  return {kind:'record',id:'now',label:'The record now',sub:v.v||null,rows:rows,state:(rows.length?'rows':'empty'),entry:null};
}
function verColumnOfTrial(e){
  var fv=(e&&e.formulaAtTrial)||null, rows=(fv&&fv.rows)||null;
  return {kind:'trial',id:trialIdOf(e),label:'Trial '+((e&&e.n!=null)?String(e.n):''),sub:(fv&&fv.v)||null,
          rows:rows||[],state:(!fv?'none':(((rows||[]).length)?'rows':'empty')),entry:e||null};
}
function verNameOf(c){
  if(!c) return '';
  if(c.kind==='record') return 'the record now';
  return 'trial '+String((c.entry&&c.entry.n)!=null?c.entry.n:'')+' ('+c.id+')';
}
function verKeyOf(n){
  return (typeof cmpKey==='function')?cmpKey(n):String(n||'').toLowerCase().replace(/\s+/g,' ').trim();
}
/* every component any version carries, in the order the versions print them,
   so a row keeps the place the record gives it */
function verRowNames(cols){
  var order=[], seen={}, names={};
  cols.forEach(function(c){
    if(c.state!=='rows') return;
    (c.rows||[]).forEach(function(r){
      var k=verKeyOf(r&&r.name); if(!k) return;
      if(!seen[k]){ seen[k]=1; order.push(k); names[k]=String((r&&r.name)||''); }
      else if(String((r&&r.name)||'').length>names[k].length) names[k]=String((r&&r.name)||'');
    });
  });
  return order.map(function(k){ return {k:k,name:names[k]}; });
}
/* one cell: whether that version carries the component at all, and the level it
   prints. A version that does not carry a component, one that carries it with
   no percentage, and one that recorded nothing at all are three different
   absences, and they are printed differently. */
function verCellOf(c,k){
  if(!c||c.state!=='rows') return {present:false,nr:true,pct:null};
  var hit={present:false,nr:false,pct:null};
  (c.rows||[]).forEach(function(r){
    if(verKeyOf(r&&r.name)!==k) return;
    hit.present=true;
    hit.pct=(r.pct==null||!isFinite(Number(r.pct)))?null:Number(r.pct);
  });
  return hit;
}
/* the column the others are read against: the first one that carries a
   composition. It is the record now whenever the record prints one. */
function verBaseIndex(cols){
  for(var i=0;i<cols.length;i++){ if(cols[i].state==='rows') return i; }
  return -1;
}
function verRelation(base,cell){
  if(cell.nr) return 'nr';
  if(base.present&&!cell.present) return 'went';
  if(!base.present&&cell.present) return 'appeared';
  if(base.present&&cell.present&&base.pct!==cell.pct) return 'moved';
  return 'same';
}
function verPctText(cell){
  if(!cell||!cell.present) return '';
  return (cell.pct==null)?'no percentage printed':(f2(cell.pct)+'%');
}
/* one change, in words. The two stored levels are printed; the distance between
   them is not, because that distance would be a number this code computed. */
function verChangeText(ch,noName){
  var b=verPctText(ch.base), c=verPctText(ch.cell), bn=verNameOf(ch.baseCol), cn=verNameOf(ch.col);
  var lead=noName?'':(ch.name+': ');
  if(ch.kind==='appeared') return lead+'not in '+bn+', '+c+' in '+cn+'.';
  if(ch.kind==='went') return lead+b+' in '+bn+', not in '+cn+'.';
  return lead+b+' in '+bn+', '+c+' in '+cn+'.';
}
function verPickNote(ids){
  ids=ids||[];
  if(!ids.length) return 'Pick one or two trials to set beside the record\u2019s composition now.';
  return 'Set beside the record now: '+ids.join(' and ')+'.';
}
/* the sentence that names a next variable. It says what it is, and it says why
   it is being said: a recommendation with no reason is a finding wearing a
   different word. */
function verRecommendation(cols,rows,changes,baseIdx,skipped){
  var h='<div class="trow" data-recommendation="1"><b>Recommendation, not a finding:</b> ';
  var body='', why='', caveat='';
  if(!rows.length||baseIdx<0){
    body='none from this comparison, because no version here carries a composition.';
    why='a next variable is chosen from what differs between two compositions, and there is no composition on either side to read a difference from.';
  } else if(cols.filter(function(c){ return c.state==='rows'; }).length<2){
    body='none from this comparison: only one version here carries a composition, so there is nothing to read a difference against.';
    why='a difference is read between two compositions, and one side of this comparison holds none.';
  } else if(!changes.length){
    body='none from this comparison: the compositions are the same in every column that carries one. A difference in readings between these trials is therefore not a composition change.';
    why='every component sits at the same level in every version, so there is no composition change for a next trial to make.';
  } else if(changes.length===1){
    var ch=changes[0];
    if(ch.kind==='appeared') body='in the next trial add '+ch.name+' at '+verPctText(ch.cell)+', and hold every other level where it is.';
    else if(ch.kind==='went') body='in the next trial leave '+ch.name+' out, as '+verNameOf(ch.col)+' does, and hold every other level where it is.';
    else body='in the next trial change only '+ch.name+', from '+verPctText(ch.base)+' to '+verPctText(ch.cell)+', and hold every other level where it is.';
    why='it is the only component that differs between these versions, so a trial that changes only it is the one that would show its effect. This tool has measured nothing here.';
  } else {
    body='change one level at a time. In the order the composition prints them, the first of the '+changes.length+' differences is '+changes[0].name+': '+verChangeText(changes[0],true);
    why='these versions differ in '+changes.length+' components at once, so no reading can be attributed to any one of them, and nothing here ranks them; the order above is the order the composition itself prints.';
  }
  h+=esc(body);
  h+='<div class="tcite" data-why="1">Why this is suggested: '+esc(why)+'</div>';
  if(skipped.length){
    caveat='This reads only the versions that carry a composition: '+skipped.map(function(c){ return c.label+' ('+c.id+')'; }).join(', ')+' '+(skipped.length===1?'carries':'carry')+' none, and '+(skipped.length===1?'is':'are')+' not read as unchanged.';
    h+='<div class="tcite">'+esc(caveat)+'</div>';
  }
  h+='</div>';
  return h;
}
/* the block: one column per version, one row per component, the rows that
   differ marked, and the changes listed in words underneath. */
function versionCompareHTML(a,cols){
  cols=(cols||[]).filter(function(c){ return !!c; });
  var h='<div class="vver" data-vercmp="1">';
  h+='<div class="tvt">Versions of this composition</div>';
  if(cols.length<2){
    h+='<div class="trow">Two versions are needed to compare. Pick a trial above, or open one in the list and press its own comparison.</div></div>';
    return h;
  }
  var bi=verBaseIndex(cols);
  h+='<div class="tcite">Each column is the composition one version carries, read as it is stored: the record as it stands now, and the copy each trial was saved with. Nothing here is recalculated, and no level is adjusted to make the columns line up. Levels are compared as % w/w, the figure a trial\u2019s copy holds; the mass follows the batch that trial recorded and is not compared here.</div>';
  var rows=verRowNames(cols), skipped=[], changes=[], same=[];
  cols.forEach(function(c,i){ if(i!==bi&&c.state!=='rows') skipped.push(c); });
  var cls='vver-'+((cols.length>3)?3:cols.length);
  h+='<div class="vvergrid">';
  h+='<div class="vverrow vverhead '+cls+'"><span class="vverlab">Component</span>';
  cols.forEach(function(c){
    var s='<span><b>'+esc(c.label)+'</b>';
    if(c.sub) s+='<span class="vverhash">'+esc(c.sub)+'</span>';
    if(c.state==='none') s+='<span class="vverhash">composition not recorded with this trial</span>';
    else if(c.state==='empty') s+='<span class="vverhash">no composition rows recorded</span>';
    s+='</span>';
    h+=s;
  });
  h+='</div>';
  rows.forEach(function(r){
    var cells=cols.map(function(c){ return verCellOf(c,r.k); });
    var marked=false;
    if(bi>=0) cells.forEach(function(cell,i){
      if(i===bi) return;
      var rel=verRelation(cells[bi],cell);
      if(rel!=='same'&&rel!=='nr') marked=true;
    });
    h+='<div class="vverrow '+cls+(marked?' vchg':'')+'" data-verrow="'+esc(r.k)+'">';
    h+='<span class="vverlab">'+esc(r.name)+'</span>';
    cells.forEach(function(cell,i){
      var c=cols[i], rel=(bi>=0&&i!==bi)?verRelation(cells[bi],cell):'base';
      var txt;
      if(cell.nr) txt='<span class="vmiss">not recorded</span>';
      else if(!cell.present) txt='<span class="vmiss">not in this version</span>';
      else txt=(cell.pct==null)?'<span class="vmiss">no percentage printed</span>':('<b>'+f2(cell.pct)+'%</b>');
      var tag=(rel==='moved')?'moved':((rel==='appeared')?'appeared':((rel==='went')?'went':''));
      h+='<span class="vverval"><b class="vvercolid">'+esc(c.label)+'</b> '+txt+(tag?(' <b class="vtag">'+tag+'</b>'):'')+'</span>';
      if(bi>=0&&i!==bi){
        if(rel==='same'){ if(same.indexOf(r.name)<0) same.push(r.name); }
        else if(rel!=='nr') changes.push({name:r.name,kind:rel,base:cells[bi],cell:cell,baseCol:cols[bi],col:c});
      }
    });
    h+='</div>';
  });
  h+='</div>';
  h+='<div class="tsub">What changed</div>';
  if(changes.length){
    h+='<ul class="blist">'+changes.map(function(ch){ return '<li data-verchange="'+esc(ch.kind)+'">'+esc(verChangeText(ch))+'</li>'; }).join('')+'</ul>';
  } else if(cols.filter(function(c){ return c.state==='rows'; }).length<2){
    h+='<div class="trow">Only one version here carries a composition, so there is nothing to line up against it.</div>';
  } else {
    h+='<div class="trow">No component differs between the versions that carry a composition.</div>';
  }
  if(same.length) h+='<div class="tcite">At the same level in every version: '+esc(same.join(', '))+'.</div>';
  if(skipped.length){
    h+='<ul class="blist">'+skipped.map(function(c){
      var why=(c.state==='none')
        ? 'it was saved before the tool copied the composition into a trial, so it carries no composition'
        : ((c.kind==='record')?'the record prints no composition rows':'it carries a composition with no rows');
      return '<li>'+esc(c.label)+' ('+esc(c.id)+'): '+esc(why)+'. Nothing is compared for it, and it is not read as unchanged.</li>';
    }).join('')+'</ul>';
  }
  h+=verRecommendation(cols,rows,changes,bi,skipped);
  h+='</div>';
  return h;
}
function trialManagerRow(a,e,cur,picks){
  var id=trialIdOf(e), on=picks.indexOf(id)>=0;
  var fv=(e.formulaAtTrial&&e.formulaAtTrial.v)||null;
  var changed=!!(fv&&cur&&cur.v&&fv!==cur.v);
  var bits=[];
  bits.push(esc(fv?('formula '+fv):'formula version not recorded'));
  if(trialBatchText(e)) bits.push(esc('batch '+trialBatchText(e)));
  if(e.operator) bits.push(esc(e.operator));
  bits.push(esc(trialVerdictLine(e)));
  var h='<div class="tmgrrow" data-trialrow="'+esc(id)+'">';
  /* the pick control sits outside the row's own toggle: a box inside a summary
     opens the trial as well as ticking it, and a reader picking two trials to
     compare does not want both of them opened under them */
  h+='<label class="tmpick" title="Pick this trial for the comparison"><input type="checkbox" data-cmp-pick="'+esc(id)+'"'+(on?' checked':'')+' aria-label="Pick trial '+esc(e.n)+' for the comparison"><span>pick</span></label>';
  /* the summary is a flex row on this page (the disclosure marker sits at its
     right), so the two lines are wrapped in one child: unwrapped they became two
     columns and the row read as two half-sentences side by side */
  h+='<details class="tmgrdet"><summary><span class="tmgrsum">';
  h+='<span class="tmgrline"><b>Trial '+esc(e.n)+'</b> <span class="tid">'+esc(id)+'</span> &middot; '+esc(e.savedAt||'date not recorded')+'</span>';
  h+='<span class="tmgrline tmeta2">'+bits.join(' &middot; ')+(changed?' &middot; <b>the record\u2019s composition has changed since this trial</b>':'')+'</span>';
  h+='</span></summary><div class="tmgrbody">';
  /* what the trial was saved with */
  h+='<table class="tbt"><tbody>';
  function mrow(label,val,note){
    h+='<tr><td class="nm">'+esc(label)+'</td><td>'+(val?esc(String(val)):'<span class="muted">not recorded</span>')+(note?(' <span class="tcite" style="display:inline">'+note+'</span>'):'')+'</td></tr>';
  }
  mrow('Trial ID',id);
  mrow('Saved',e.savedAt||null);
  mrow('Formula version',fv,(changed?('the record\u2019s composition is now '+esc(cur.v)+'; this trial keeps '+esc(fv)):''));
  mrow('Batch size',trialBatchText(e));
  mrow('Operator',e.operator);
  mrow('Conclusion',e.conclusion);
  h+='</tbody></table>';
  if(!fv&&!e.operator&&!trialBatchText(e)&&!e.conclusion){
    h+='<div class="tcite">This trial was saved before the manager existed: the formula version, the batch size, the operator and the conclusion were not recorded with it, and nothing is filled in for it now.</div>';
  }
  /* the version half of the comparison, one click from the trial it is about:
     the composition this record carries now against the copy this trial was
     run on. It prints into the manager's own versions box, above the list, so
     the two compositions are read together instead of one inside a row. */
  h+='<div class="tbtns" style="margin:6px 0 2px"><button type="button" class="btn" data-vsnow="'+esc(id)+'">Composition now vs this trial</button><span class="small" style="align-self:center">Sets the composition this record carries now beside the one this trial was run on.</span></div>';
  /* the batch as made, and the composition the trial was run on */
  if(e.batch&&e.batch.length){
    h+='<div class="tsub">The batch as made</div><table class="tbt"><thead><tr><th>Component</th><th class="num">% w/w</th></tr></thead><tbody>';
    e.batch.forEach(function(r){ h+='<tr><td class="nm">'+esc(r.name)+'</td><td class="num">'+(r.pct==null?'-':f2(r.pct))+'</td></tr>'; });
    h+='</tbody></table>';
  }
  if(e.formulaAtTrial&&e.formulaAtTrial.rows&&e.formulaAtTrial.rows.length){
    h+='<details><summary>The composition this trial was run on ('+esc(fv||'')+')</summary>';
    h+='<table class="tbt"><thead><tr><th>Component</th><th class="num">% w/w</th></tr></thead><tbody>';
    e.formulaAtTrial.rows.forEach(function(r){ h+='<tr><td class="nm">'+esc(r.name)+'</td><td class="num">'+(r.pct==null?'-':f2(r.pct))+'</td></tr>'; });
    h+='</tbody></table>';
    h+='<div class="tcite">Copied from the record when this trial was saved. A later change to the record\u2019s composition does not change this trial.</div></details>';
  }
  h+=trialEntryHTML(e);
  h+='</div></details></div>';
  return h;
}
function trialManager(a,list){
  list=list||trialsFor(a&&a.id);
  if(!list||!list.length) return '';
  var id=(a&&a.id)||'';
  var cur=formulaVersionOf(a), picks=trialPicks(id);
  var h='<div class="trialmgr" data-trialmgr="1">';
  h+='<div class="tmgrt">Trial Manager</div>';
  h+='<p class="small" style="margin:2px 0 8px">Every trial saved on this record, with the id it was saved under and the version of the composition it was run on. Pick two and compare the trials, or set a trial\u2019s composition beside the one the record carries now: each comparison prints what was stored, and neither judges it.</p>';
  var note=(picks.length===2)?('Two picked: '+picks.join(' and ')+'.'):('Pick two trials: '+picks.length+' picked.');
  h+='<div class="tmgrbar"><button type="button" class="btn" data-cmp-run="1">Compare two trials</button><span class="small" data-cmpnote="1">'+esc(note)+'</span></div>';
  h+='<div class="tmgrbar"><button type="button" class="btn" data-ver-run="1">Compare versions</button><span class="small" data-vernote="1">'+esc(verPickNote(picks))+'</span></div>';
  list.forEach(function(e){ h+=trialManagerRow(a,e,cur,picks); });
  h+='<div data-cmpout="1">'+((id&&_TRIAL_CMP[id])?_TRIAL_CMP[id]:'')+'</div>';
  h+='<div data-verout="1">'+((id&&_VER_CMP[id])?_VER_CMP[id]:'')+'</div>';
  h+='</div>';
  return h;
}
function trialFormGel(a){
  var list=trialsFor(a.id), last=list.length?list[list.length-1]:null;
  var h=vfTrialFormHead(a,list);
  h+='<div class="tsub">The batch</div><div class="tgrid">';
  h+='<label>Did the batch form a gel?<select id="t_gel"><option value="">-</option><option value="yes">yes, it held its shape</option><option value="no">no, it stayed liquid</option></select></label>';
  h+='<label>Measured pH<input id="t_ph" class="tin" placeholder="e.g. 5.20"></label>';
  h+='<label class="wide">pH method<input id="t_phmethod" class="tin" placeholder="e.g. meter, buffers 4.0/7.0/10.0"></label>';
  h+='<label class="wide">pH adjustment record<input id="t_phadj" class="tin" placeholder="e.g. tris in 3 portions, final 7.02"></label>';
  h+='</div>';
  h+='<div class="tsub">Viscosity</div><div class="tgrid">';
  h+='<label>Viscosity (mPa.s)<input id="t_visc" class="tin" placeholder="reading"></label>';
  h+='<label>Viscometer model<input id="t_viscmodel" class="tin" placeholder="e.g. Brookfield DV2T"></label>';
  h+='<label>Spindle<input id="t_spindle" class="tin" placeholder="e.g. RV sp 5"></label>';
  h+='<label>Speed (rpm)<input id="t_speed" class="tin" placeholder="e.g. 20"></label>';
  h+='<label>Temperature (C)<input id="t_temp" class="tin" placeholder="e.g. 25"></label>';
  h+='<label>Measurement time<input id="t_vistime" class="tin" placeholder="e.g. 60 s"></label>';
  h+='<label class="wide">Sample preparation<input id="t_viscprep" class="tin" placeholder="e.g. undiluted, 24 h at 25 C"></label>';
  h+='</div>';
  h+='<div class="tcite">The temperature is the one both readings were taken at.</div>';
  /* clarity and texture are two different readings, so they are two fields: a
     batch can be transparent and gritty, and the old single list could not say
     so. The four clarity grades and the four texture grades are the ones the
     trial sheet asks for. */
  h+='<div class="tsub">Appearance: clarity and texture, recorded separately</div><div class="tgrid">';
  h+='<label>Clarity<select id="t_clarity"><option value="">-</option><option value="transparent">transparent</option><option value="translucent">translucent</option><option value="hazy">hazy</option><option value="opaque">opaque</option></select></label>';
  h+='<label>Texture<select id="t_texture"><option value="">-</option><option value="smooth">smooth</option><option value="slightly gritty">slightly gritty</option><option value="gritty">gritty</option><option value="visible particles">visible particles</option></select></label>';
  h+='<label>Colour<input id="t_colour" class="tin" placeholder="e.g. off-white"></label>';
  h+='<label class="wide">Homogeneity<input id="t_homog" class="tin" placeholder="e.g. uniform, no lumps"></label>';
  h+='<label>Odour<input id="t_odour" class="tin" placeholder="e.g. faint amine"></label>';
  h+='<label>Syneresis (liquid expressed)<select id="t_syn"><option value="">-</option><option value="yes">yes</option><option value="no">no</option></select></label>';
  h+='</div>';
  h+='<div class="tsub">Separation</div><div class="tgrid">';
  h+='<label>Phases separated?<select id="t_sep"><option value="">-</option><option value="yes">yes</option><option value="no">no</option></select></label>';
  h+='</div>';
  /* the detail of a separation is only a reading when there was one: the block
     opens with the answer and closes again when the answer changes */
  h+='<div data-sepdetail="1" hidden><div class="tgrid">';
  h+='<label class="wide">Separation type<input id="t_septype" class="tin" placeholder="e.g. clear layer at the top"></label>';
  h+='<label>Time after preparation<input id="t_septime" class="tin" placeholder="e.g. 24 h"></label>';
  h+='<label class="wide">Storage conditions<input id="t_sepstore" class="tin" placeholder="e.g. 25 C/60% RH, upright, closed"></label>';
  h+='<label>Reversed on mixing?<select id="t_seprev"><option value="">-</option><option value="yes">yes</option><option value="no">no</option></select></label>';
  h+='</div></div>';
  if(recordAsksCentrifuge(a)){
    h+='<div class="tgrid"><label>Centrifugation conditions<input id="t_centrif" class="tin" placeholder="e.g. 3000 rpm, 15 min"></label></div>';
    h+='<div class="tcite">This record\u2019s own method calls for centrifugation, so the conditions it was run under are recorded with the reading.</div>';
  }
  /* the saved trials are the manager's to print: one renderer for the entry,
     so a trial reads the same in the list and in the manager, and two of them
     can be set side by side */
  h+=vfTrialFormFoot(a,list,'I have checked these readings.',trialManager(a,list));
  h+='</div>';
  return h;
}
/* the bench record has to read like the clock on the wall where it was taken,
   so the stamp is local time and carries the offset it was taken at */
function trialStamp(){
  var d=new Date(), off=-d.getTimezoneOffset();
  var p2=function(n){ return (n<10?'0':'')+n; };
  var sign=off>=0?'+':'-', abs=Math.abs(off);
  return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())+' '+p2(d.getHours())+':'+p2(d.getMinutes())+
         ' ('+sign+p2(Math.floor(abs/60))+':'+p2(abs%60)+' local)';
}
function trialReadForm(a){
  var q=function(id){ var e=document.getElementById(id); return e?e.value:''; };
  var txt=function(id){ var v=q(id); return String(v==null?'':v).trim()||null; };
  var batch=[];
  Array.prototype.forEach.call(document.querySelectorAll('input.pct[data-i]'),function(inp){
    batch.push({name:inp.getAttribute('data-name'),pct:tNum(inp.value)});
  });
  var clarity=q('t_clarity'), texture=q('t_texture'), sep=q('t_sep');
  /* the separation detail is only a reading when the phases separated: with the
     answer at no, the boxes behind it are not on the form and nothing they
     still hold is stored */
  var sepd=(sep==='yes');
  var out={n:tNum(q('t_num')),batch:batch,gelFormed:q('t_gel'),ph:tNum(q('t_ph')),visc:tNum(q('t_visc')),
          spindle:q('t_spindle').trim()||null,speed:tNum(q('t_speed')),temp:tNum(q('t_temp')),
          viscModel:txt('t_viscmodel'),viscTime:txt('t_vistime'),viscPrep:txt('t_viscprep'),
          method:q('t_phmethod').trim()||null,adjust:q('t_phadj').trim()||null,
          /* clarity and texture are stored as they were read, and the field the
             engine reads is reproduced from the two of them: the old form's
             four-way appearance scale, where a visible grit was its own grade
             and every other grade was a clarity grade. So evalTrial and the
             proposal result see exactly the values that form produced, and no
             judgement moves with the new fields. */
          clarity:clarity||null,texture:texture||null,
          appearance:((texture==='gritty'||texture==='visible particles')?'grit':clarity),
          colour:txt('t_colour'),homogeneity:txt('t_homog'),odour:txt('t_odour'),
          syneresis:q('t_syn')||null,
          separation:sep,
          sepType:sepd?txt('t_septype'):null,sepTime:sepd?txt('t_septime'):null,
          sepStorage:sepd?txt('t_sepstore'):null,sepReversed:sepd?(q('t_seprev')||null):null,
          centrifuge:txt('t_centrif'),
          /* the batch it was made in, who made it, and what they concluded.
             Read here so both forms record the same four things; nothing in
             evalTrial ever looks at them. */
          batchQty:tNum(q('t_batchqty')),batchUnit:(q('t_batchunit')||null),
          operator:txt('t_operator'),conclusion:txt('t_conclusion'),
          /* the version of the record's composition this trial was run on,
             copied in as it stands now: a later change to the formula cannot
             rewrite a trial that has already been made */
          formulaAtTrial:formulaVersionOf(a),
          notes:q('t_notes').trim()||'',
          mfgobs:q('t_mfgobs').trim()||'',
          savedAt:trialStamp()};
  /* a tablet or capsule trial records the record's own specification tests, each
     as a value and a verdict against the limit the record already prints */
  var rd=[];
  Array.prototype.forEach.call(document.querySelectorAll('input.rd[data-test]'),function(inp){
    var sel=inp.parentNode?inp.parentNode.querySelector('select[data-vsel]'):null;
    rd.push({test:inp.getAttribute('data-test'),limit:inp.getAttribute('data-limit')||null,
             value:tNum(inp.value),verdict:sel?sel.value:''});
  });
  if(rd.length) out.readings=rd;
  return out;
}
function trialReadingsVerdict(e){
  var filled=(e.readings||[]).filter(function(r){ return r.value!=null; });
  if(!filled.length) return {status:'incomplete',missing:['at least one reading from the batch'],verdicts:[]};
  var judged=filled.filter(function(r){ return r.limit&&r.verdict; });
  var out=judged.filter(function(r){ return r.verdict==='fail'; });
  return {status:'readings',readings:filled,judged:judged,outside:out,verdicts:[]};
}
function trialSaveClick(a){
  var e=trialReadForm(a);
  var list=trialsFor(a.id);
  e.prev=list.length?list[list.length-1]:null;
  e.result=(e.readings&&e.readings.length)?trialReadingsVerdict(e):evalTrial(a,e);
  delete e.prev;
  /* an incomplete entry is not stored: it is not a trial record, and it must
     not become the batch the next trial is compared against */
  if(e.result.status==='incomplete') return {stored:false,html:trialVerdictHTML(e.result)};
  if(!e.n) e.n=list.length+1;
  e.id='e-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
  e.savedAtISO=new Date().toISOString();
  /* the id the manager and the export know this trial by. It is derived from
     the entry id the save already minted, so it is unique, it never changes,
     and an entry saved before the manager existed gets the same shape of id
     from the id it already carries. */
  e.trialId='T-'+String(e.id).replace(/^e-/,'');
  /* the control is read here, at the moment of saving, not at the moment the
     form was drawn: a box ticked after the form rendered is still the answer */
  var keepLocal=false;
  try{ var _kl=document.getElementById('t_localonly'); keepLocal=!!(_kl&&_kl.checked); }catch(err){ keepLocal=false; }
  e.cloud=keepLocal?'localonly':(cfConfigured()?'queued':'local');
  list.push(e);
  var ok=trialsSave(a.id,list);
  /* a trial kept on the device is never queued and never flushed: cfFlush would
     also send anything else waiting in the outbox, which is not what ticking
     this box asks for. The payload is untouched either way. */
  if(!keepLocal&&cfConfigured()&&window.cfQueue){ try{ cfQueue(e.id,cfPayload(a,e,null),e.id,a.id); cfFlush(); }catch(err){} }
  return {stored:true,ok:ok,e:e};
}
function trialExport(a){
  var data={record:a.id,name:a.name,exportedAt:new Date().toISOString(),trials:trialsFor(a.id),
            composition:(a.formula||[]).map(function(r){return {name:r[0],role:r[1],pct:r[2],basis:r[8]};})};
  var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  var url=URL.createObjectURL(blob); var link=document.createElement('a');
  link.href=url; link.download='veraform-trials-'+a.id+'.json'; document.body.appendChild(link); link.click();
  document.body.removeChild(link); setTimeout(function(){URL.revokeObjectURL(url);},2000);
  return data.trials.length;
}
window.trialForm=trialForm; window.trialSaveClick=trialSaveClick; window.trialExport=trialExport; window.evalTrial=evalTrial;
/* the two buttons the form adds, handled here so the trial block is self-contained */
document.addEventListener('change',function(ev){
  var t=ev.target;
  if(t&&t.getAttribute&&t.getAttribute('data-tconfirm')){
    var b=document.querySelector('[data-trialsave]');
    if(b) b.disabled=!t.checked;
  }
  /* the keep-on-device box: the sentence above the form and the cloud clause in
     the confirmation both describe what is about to happen, so both follow it */
  if(t&&t.getAttribute&&t.getAttribute('data-tlocalonly')){
    var keep=!!t.checked;
    var sn=document.querySelector('[data-sharenotice]');
    if(sn) sn.textContent=keep?TRIAL_SHARE_LOCAL:TRIAL_SHARE_SENT;
    var cc=document.querySelector('[data-tcloudclause]');
    if(cc) cc.hidden=keep;
  }
  /* the separation detail opens with the answer and closes when it changes:
     the four boxes are readings of a separation, and there is no separation to
     describe while the answer is no */
  if(t&&t.id==='t_sep'){
    var sd=document.querySelector('[data-sepdetail]');
    if(sd) sd.hidden=(t.value!=='yes');
  }
  /* picking the two trials to compare. Two, not three: the comparison is a pair,
     and a third tick pushes the earliest one out rather than growing a list
     nobody asked for. The picks are remembered per record, so opening another
     tab and coming back does not silently empty the pair. */
  if(t&&t.getAttribute&&t.getAttribute('data-cmp-pick')){
    var mgr=t.closest?t.closest('.trialmgr'):null;
    if(!mgr) return;
    var boxes=Array.prototype.slice.call(mgr.querySelectorAll('[data-cmp-pick]'));
    var on=boxes.filter(function(x){ return x.checked; });
    while(on.length>2){ on.shift().checked=false; }
    var rid=(window.S&&window.S.id)||'';
    var ids=on.map(function(x){ return x.getAttribute('data-cmp-pick'); });
    if(rid) _TRIAL_PICKS[rid]=ids;
    var note=mgr.querySelector('[data-cmpnote]');
    if(note) note.textContent=(ids.length===2)?('Two picked: '+ids.join(' and ')+'.'):('Pick two trials: '+ids.length+' picked.');
    /* a comparison on screen belongs to the pair it was run for: once the pair
       changes it is not this pair's comparison any more, so it goes */
    var out=mgr.querySelector('[data-cmpout]');
    if(out) out.innerHTML='';
    if(rid) delete _TRIAL_CMP[rid];
    /* the versions comparison belongs to the picks it was run for, the same
       way the trial comparison does */
    var vout=mgr.querySelector('[data-verout]');
    if(vout) vout.innerHTML='';
    if(rid) delete _VER_CMP[rid];
    var vnote=mgr.querySelector('[data-vernote]');
    if(vnote) vnote.textContent=verPickNote(ids);
  }
});
document.addEventListener('click',function(ev){
  var t=ev.target;
  if(!t||!t.getAttribute) return;
  if(t.getAttribute('data-trialsave')){
    var cb=document.getElementById('t_confirm');
    if(cb&&!cb.checked) return;
    var id=(window.S&&window.S.id)||null; if(!id) return;
    var a=(window.byId&&window.byId[id])||((window.DATA||[]).filter(function(x){return x.id===id;})[0]);
    if(!a) return;
    var r=trialSaveClick(a);
    if(r.stored){ if(typeof window.renderCard==='function') window.renderCard(); }
    else { var box=document.getElementById('t_result'); if(box) box.innerHTML=r.html; }
    return;
  }
  if(t.getAttribute('data-trialexport')){
    var id2=(window.S&&window.S.id)||null; if(!id2) return;
    var a2=(window.byId&&window.byId[id2])||((window.DATA||[]).filter(function(x){return x.id===id2;})[0]);
    if(!a2) return;
    var _n=trialExport(a2);
    /* the file left the page and the page said nothing: no toast, no line,
       nothing in the result box. This is the line that says what was written. */
    var _box=document.getElementById('t_result');
    if(_box) _box.innerHTML='<div class="small" style="margin:8px 0 0">Wrote <b>veraform-trials-'+esc(a2.id)+'.json</b> to your downloads: '+
      _n+' trial'+(_n===1?'':'s')+' for this record'+
      (_n?', each with the composition it was run on.':'. Nothing is saved for this record yet, so the file carries the composition and no trials.')+'</div>';
    return;
  }
  /* START THE TRIAL FROM THE FIRST-TRIAL SECTION. The way in is the one the card
     already has: press the tab, land on the form, put the caret in its first
     field. This adds no second form and no second route to the save. */
  if(t.getAttribute('data-starttrial1')){
    if(ev.preventDefault) ev.preventDefault();
    if(ev.stopPropagation) ev.stopPropagation();
    if(typeof window.startTrialFromHead==='function') window.startTrialFromHead();
    var tn=document.getElementById('t_num');
    if(tn&&tn.focus){ try{ tn.focus({preventScroll:true}); }catch(e){ try{ tn.focus(); }catch(e2){} } }
    return;
  }
  /* COMPARE VERSIONS: the composition the record carries now, beside the copy
     each picked trial was saved with, or beside the one trial whose own button
     was pressed. Both sides are stored data; nothing is recomputed. */
  if(t.getAttribute('data-ver-run')||t.getAttribute('data-vsnow')){
    if(ev.preventDefault) ev.preventDefault();
    var vmgr=t.closest?t.closest('.trialmgr'):null; if(!vmgr) return;
    var vrid=(window.S&&window.S.id)||null; if(!vrid) return;
    var vrec=(window.byId&&window.byId[vrid])||((window.DATA||[]).filter(function(x){return x.id===vrid;})[0]);
    if(!vrec) return;
    var vlist=trialsFor(vrec.id), vcols=[verColumnOfRecord(vrec)];
    var vnote2=vmgr.querySelector('[data-vernote]');
    var vonly=t.getAttribute('data-vsnow');
    if(vonly){
      var vone=vlist.filter(function(x){return trialIdOf(x)===vonly;})[0];
      if(vone) vcols.push(verColumnOfTrial(vone));
    } else {
      var vids=(_TRIAL_PICKS[vrid]||[]).slice();
      if(!vids.length){ if(vnote2) vnote2.textContent='Pick at least one trial to set beside the record\u2019s composition: none picked.'; return; }
      vids.forEach(function(w){ var e=vlist.filter(function(x){return trialIdOf(x)===w;})[0]; if(e) vcols.push(verColumnOfTrial(e)); });
    }
    if(vcols.length<2){ if(vnote2) vnote2.textContent='That trial is no longer on this record.'; return; }
    var vhtml=versionCompareHTML(vrec,vcols);
    _VER_CMP[vrec.id]=vhtml;
    var vout2=vmgr.querySelector('[data-verout]');
    if(vout2){
      vout2.innerHTML=vhtml;
      if(vnote2) vnote2.textContent='Compared '+vcols.length+' versions: '+vcols.map(function(c){ return c.label; }).join(' and ')+'.';
      var voff=((typeof stackH==='function')?(stackH()||0):0)+10;
      if(typeof _scrollToEl==='function') _scrollToEl(vout2.firstChild||vout2,voff);
    }
    return;
  }
  /* COMPARE TWO SAVED TRIALS. The comparison is built from the entries as they
     are stored and printed into this manager's own output box; the card is not
     redrawn, so the pair the reader picked stays picked. */
  if(t.getAttribute('data-cmp-run')){
    if(ev.preventDefault) ev.preventDefault();
    var mgr=t.closest?t.closest('.trialmgr'):null; if(!mgr) return;
    var rid=(window.S&&window.S.id)||null; if(!rid) return;
    var rec=(window.byId&&window.byId[rid])||((window.DATA||[]).filter(function(x){return x.id===rid;})[0]);
    if(!rec) return;
    var ids=(_TRIAL_PICKS[rid]||[]).slice();
    var note=mgr.querySelector('[data-cmpnote]');
    if(ids.length!==2){ if(note) note.textContent='Pick exactly two trials: '+ids.length+' picked.'; return; }
    var list=trialsFor(rec.id);
    var e1=list.filter(function(x){return trialIdOf(x)===ids[0];})[0];
    var e2=list.filter(function(x){return trialIdOf(x)===ids[1];})[0];
    if(!e1||!e2){ if(note) note.textContent='One of the two picked trials is no longer on this record.'; return; }
    var html=trialCompareHTML(rec,e1,e2);
    _TRIAL_CMP[rec.id]=html;
    var out=mgr.querySelector('[data-cmpout]');
    if(out){
      out.innerHTML=html;
      if(note) note.textContent='Compared: '+ids.join(' and ')+'.';
      var off=((typeof stackH==='function')?(stackH()||0):0)+10;
      var box=out.firstChild||out;
      if(typeof _scrollToEl==='function') _scrollToEl(box,off);
    }
    return;
  }
});

/* ---- cloud upload of a saved trial ---------------------------------------
   Offline first: the entry is written to the device before anything else, and
   the upload is a second step with its own visible state. The client talks to
   Firestore over REST rather than loading an SDK, so this file stays a single
   offline page: with no network, or with the project switched off, nothing here
   runs and the tool behaves exactly as it did before.
   What leaves the device is fixed by cfPayload: the record, the trial number,
   the stamp, the batch, the readings, the verdict and the tool version. The
   notes field is deliberately not in that list, and neither is anything that
   names a person. */
var CLOUD={
  apiKey:'AIzaSyDuOuwNd2pd2f27wMavPYIt2WNy5nm7oGA',
  authDomain:'veraform-5dc23.firebaseapp.com',
  projectId:'veraform-5dc23',
  storageBucket:'veraform-5dc23.firebasestorage.app',
  messagingSenderId:'590555890361',
  appId:'1:590555890361:web:9bc5ea1376bd4cb93f9168',
  collection:'trials'
};
var INSTALL_KEY='veraform.install.v1', AUTH_KEY='veraform.auth.v1', OUTBOX_KEY='veraform.outbox.v1';
function cfConfigured(){ return !!(CLOUD.apiKey&&CLOUD.projectId); }
function cfInstall(){
  try{
    var v=localStorage.getItem(INSTALL_KEY);
    if(!v){ v='i-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10); localStorage.setItem(INSTALL_KEY,v); }
    return v;
  }catch(e){ return 'i-ephemeral'; }
}
function cfAuthRaw(){ try{ return JSON.parse(localStorage.getItem(AUTH_KEY)||'null'); }catch(e){ return null; } }
function cfAuthSave(o){ try{ localStorage.setItem(AUTH_KEY,JSON.stringify(o)); }catch(e){} }
function cfSignIn(){
  return fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+encodeURIComponent(CLOUD.apiKey),
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})})
    .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw new Error(j&&j.error&&j.error.message||('HTTP '+r.status)); return j; }); })
    .then(function(j){
      var o={uid:j.localId,token:j.idToken,refresh:j.refreshToken,exp:Date.now()+(parseInt(j.expiresIn,10)||3600)*1000-60000};
      cfAuthSave(o); return o;
    });
}
function cfRefresh(a){
  return fetch('https://securetoken.googleapis.com/v1/token?key='+encodeURIComponent(CLOUD.apiKey),
    {method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
     body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.refresh)})
    .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw new Error(j&&j.error&&j.error.message||('HTTP '+r.status)); return j; }); })
    .then(function(j){ var o={uid:j.user_id,token:j.id_token,refresh:j.refresh_token||a.refresh,exp:Date.now()+(parseInt(j.expires_in,10)||3600)*1000-60000}; cfAuthSave(o); return o; });
}
function cfToken(){
  var a=cfAuthRaw();
  if(!a) return cfSignIn();
  if(a.exp&&a.exp>Date.now()) return Promise.resolve(a);
  return cfRefresh(a).catch(function(){ return cfSignIn(); });
}
function cfVal(v){
  if(v===null||v===undefined) return {nullValue:null};
  if(typeof v==='number') return (Math.floor(v)===v?{integerValue:String(v)}:{doubleValue:v});
  if(typeof v==='boolean') return {booleanValue:v};
  if(Array.isArray(v)) return {arrayValue:{values:v.map(cfVal)}};
  if(typeof v==='object'){ var f={}; Object.keys(v).forEach(function(k){ f[k]=cfVal(v[k]); }); return {mapValue:{fields:f}}; }
  return {stringValue:String(v)};
}
/* the exact list of what is sent. No notes, no name, no email, no company. */
function cfPayload(a,e,uid){
  return {
    record:a.id, recordName:a.name, trialNo:e.n, savedAt:e.savedAt, savedAtISO:e.savedAtISO||null,
    batch:(e.batch||[]).map(function(r){ return {name:r.name,pct:r.pct}; }),
    gelFormed:e.gelFormed, ph:e.ph, viscosity:e.visc, spindle:e.spindle, speed:e.speed, temperature:e.temp,
    appearance:e.appearance, separation:e.separation,
    verdict:(e.result&&e.result.verdicts||[]).map(function(v){ return {state:v.state,text:v.text,basis:v.basis}; }),
    nextTrial:(e.result&&e.result.next)?{to:e.result.next.to,basis:e.result.next.basis}:null,
    toolVersion:(window.ENG&&ENG.VERSION)||'unknown',
    uid:uid, install:cfInstall()
  };
}
/* App Check: the page asks for an App Check token before a Firestore write and
   sends it as X-Firebase-AppCheck. The SDK is imported lazily from gstatic, only
   when a write is actually attempted, so it is never a dependency for saving
   locally: with no network the import fails, no token is attached, and the
   outbox keeps the entry exactly as it does today. Enforcement is off on the
   project, so a write without the header still lands; when it is turned on, a
   missing token simply means the write is refused and the entry says so. */
var APPCHECK_SITE_KEY='6Le1n04uAAAAACa30QqIixWD9IuTTILJq_Jisf6l';
var APPCHECK_SDK='https://www.gstatic.com/firebasejs/12.7.0/';
/* The token is the SDK's to keep. This page used to store one in localStorage
   with an expiry of its own invention - forty-five minutes from the moment it
   was handed over - and replay that string on later loads. A token can be
   handed over close to the end of its own life, so that guess could put a dead
   token on the wire, which the backend records as an invalid request. Nothing
   is stored now: the App Check instance is kept for the life of the page and
   getToken is asked each time, which is what refreshes it. */
var _acReady=null;
function appCheckInstance(){
  if(_acReady) return _acReady;
  if(typeof navigator!=='undefined'&&navigator.onLine===false) return Promise.resolve(null);
  _acReady=Promise.all([import(APPCHECK_SDK+'firebase-app.js'),import(APPCHECK_SDK+'firebase-app-check.js')])
    .then(function(mods){
      var app=mods[0], ac=mods[1];
      var theApp=(app.getApps&&app.getApps().length)?app.getApp():app.initializeApp({
        apiKey:CLOUD.apiKey,authDomain:CLOUD.authDomain,projectId:CLOUD.projectId,
        storageBucket:CLOUD.storageBucket,messagingSenderId:CLOUD.messagingSenderId,appId:CLOUD.appId});
      var inst=ac.initializeAppCheck(theApp,{provider:new ac.ReCaptchaEnterpriseProvider(APPCHECK_SITE_KEY),isTokenAutoRefreshEnabled:true});
      return {ac:ac,inst:inst};
    })
    .catch(function(){ _acReady=null; return null; });
  return _acReady;
}
function appCheckToken(force){
  /* The page's loader already initialised App Check on this app, and a second
     initialisation throws - which is what made the owner's REST read go out
     without a token and come back "Permission denied on the service". If that
     instance is published, ask it for the token; only a page without the loader
     (the offline copy) initialises its own. */
  if(typeof window!=='undefined'&&typeof window.__vfAppCheckGetToken==='function'){
    try{
      return Promise.resolve(window.__vfAppCheckGetToken(!!force)).then(function(t){ return t||null; }).catch(function(){ return null; });
    }catch(e){}
  }
  return appCheckInstance().then(function(h){
    if(!h) return null;
    /* forceRefresh asks the SDK for a new token instead of the one it holds */
    return h.ac.getToken(h.inst,!!force).then(function(r){ return (r&&r.token)?r.token:null; }).catch(function(){ return null; });
  }).catch(function(){ return null; });
}
/* A refusal that says the token was the problem gets exactly one more try with
   a fresh token. One, not a loop: a second refusal is reported as it is. */
function acRefused(r){ return !!r&&(r.status===401||r.status===403); }
function cfOutbox(){ try{ var v=JSON.parse(localStorage.getItem(OUTBOX_KEY)||'[]'); return Array.isArray(v)?v:[]; }catch(e){ return []; } }
function cfOutboxSave(v){ try{ localStorage.setItem(OUTBOX_KEY,JSON.stringify(v)); }catch(e){} }
function cfQueue(docId,payload,entryId,recordId){
  var q=cfOutbox(); q.push({docId:docId,payload:payload,entryId:entryId,recordId:recordId,attempts:0,lastError:null});
  cfOutboxSave(q); return q.length;
}
function cfMark(recordId,entryId,state,extra){
  var list=trialsFor(recordId);
  list.forEach(function(x){ if(x.id===entryId){ x.cloud=state; x.cloudError=(extra&&extra.error)||null; x.cloudAt=(extra&&extra.at)||x.cloudAt||null; } });
  trialsSave(recordId,list);
  /* the entry was drawn before the upload finished, so bring the visible state
     up to date when it settles; otherwise it says queued when it has been sent */
  try{
    if(window.S&&window.S.id===recordId&&typeof window.renderCard==='function'){
      setTimeout(function(){ if(window.S&&window.S.id===recordId) window.renderCard(); },60);
    }
  }catch(e){}
}
function cfSend(docId,payload,col){
  col=col||CLOUD.collection;
  /* The rules require the text fields to be strings, and a save with an empty
     viscosity box sends spindle as null - which the rules refuse, so the whole
     trial was refused and sat in the outbox saying "will retry" forever. Empty
     becomes an empty string here, for new saves and for anything already
     queued from an older build. The numbers stay null when they were not
     entered: the rules do not type-check those, and a missing reading must not
     look like a zero. */
  /* the caller's object is not touched: a queued entry that is retried must
     keep the payload it was created with, or a second attempt sends the first
     attempt's values */
  var p={};
  Object.keys(payload||{}).forEach(function(k){ p[k]=payload[k]; });
  ['record','recordName','gelFormed','spindle','appearance','separation','toolVersion','install'].forEach(function(k){
    if(p[k]===null||p[k]===undefined) p[k]='';
    else if(typeof p[k]!=='string') p[k]=String(p[k]);
  });
  return cfToken().then(function(a){
    p.uid=a.uid;
    var url='https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(CLOUD.projectId)+
            '/databases/(default)/documents/'+encodeURIComponent(col)+'?documentId='+encodeURIComponent(docId);
    var fields={}; Object.keys(p).forEach(function(k){ fields[k]=cfVal(p[k]); });
    function attempt(force){
      return appCheckToken(force).then(function(act){
        var headers={'Content-Type':'application/json','Authorization':'Bearer '+a.token};
        if(act) headers['X-Firebase-AppCheck']=act;
        return fetch(url,{method:'POST',headers:headers,body:JSON.stringify({fields:fields})});
      });
    }
    /* one retry with a fresh token when the refusal is about the token */
    return attempt(false).then(function(r){ return acRefused(r)?attempt(true):r; });
  }).then(function(r){
    /* 409 means the document is already there: the collection is append-only and
       the id is the entry's own, so an identical retry has already succeeded */
    if(r.status===409) return true;
    if(!r.ok) return r.text().then(function(t){ throw new Error('HTTP '+r.status+(t?': '+t.slice(0,160):'')); });
    return true;
  });
}
/* one pass over the outbox; safe to call at any time and as often as you like */
function cfFlush(){
  if(!cfConfigured()) return Promise.resolve({skipped:'not configured'});
  if(typeof navigator!=='undefined'&&navigator.onLine===false) return Promise.resolve({skipped:'offline'});
  var q=cfOutbox();
  if(!q.length) return Promise.resolve({sent:0,left:0});
  var sent=0, left=[];
  return q.reduce(function(chain,item){
    return chain.then(function(){
      return cfSend(item.docId,item.payload).then(function(){
        sent++; cfMark(item.recordId,item.entryId,'sent',{at:new Date().toISOString()});
      }).catch(function(err){
        item.attempts=(item.attempts||0)+1; item.lastError=String(err&&err.message||err); left.push(item);
        cfMark(item.recordId,item.entryId,'failed',{error:item.lastError});
      });
    });
  },Promise.resolve()).then(function(){ cfOutboxSave(left); return {sent:sent,left:left.length}; });
}
window.cfFlush=cfFlush; window.cfPayload=cfPayload; window.cfQueue=cfQueue; window.cfConfigured=cfConfigured;
window.CLOUD=CLOUD;


/* ---------- the properties a documented composition holds ----------
   Every card opens its Properties tab on the record's own properties: the dose,
   the solubility, the pH sentence, the main challenge and the process, each
   printed as the record words it. A documented composition held the same fields
   and printed none of them: its Properties tab said "Nothing in this record
   belongs to this tab" over a record that holds a dose, a solubility, a pH
   sentence, a challenge and a process, while the coat and the pH sentence it did
   print sat at the foot of the Sources tab, filed among the references.

   This is the block the formula cards print, in the same order, with the same
   labels and the same three-state sentence for a field the record does not
   hold - searched and absent, not searched yet, or behind a subscription - so an
   empty property says which kind of empty it is and never reads as one this card
   forgot to print. It is built here rather than reused because the formula
   renderer writes its own card body; the rows are the record's own words and
   nothing on them is calculated. */
/* Two records were held back from this block while the user was asked whether
   the narrow shape was his own choice. He has answered: one rule runs across
   every record, and a record that holds a value and does not print it reads as
   incomplete, so amlodipine prints the block like every other documented
   composition. Celecoxib is the other, and it stays as it is for a reason that
   is about the product rather than about the shape: the capsule is not coated,
   so there is no coat name to print, and that absence is the honest answer.
   Nothing is held any more, and this block has no per-record exception. */
function docGapProps(a){
  if(!a) return '';
  var _cap=!!(a.capsule&&a.capsule.primary);
  var rows=[['Usual dose','dose',a.dose],
            ['Solubility','sol',a.sol],
            ['pH stability','ph',a.ph],
            ['Main challenge','challenge',a.challenge],
            [_cap?'Process (capsule)':'Process (tablet)','process',a.process],
            ['Coat','coatName',a.coatName]];
  var h='<details><summary>Properties</summary><div class="body"><div class="kv">';
  rows.forEach(function(x){
    var lab=x[0], key=x[1], v=x[2], isPH=(key==='ph');
    if(v==null||!String(v).trim()){
      var why='Not recorded - not searched yet: no source for this field has been read for this record';
      try{ if(typeof emptyWhy==='function') why=emptyWhy((a.fieldStates||{})[lab]); }catch(e){}
      h+='<div><b>'+esc(lab)+'</b>'+esc(why)+'</div>';
      return;
    }
    if(isPH&&typeof phSentenceHtml==='function'){ h+='<div><b>'+esc(lab)+'</b>'+phSentenceHtml(a)+'</div>'; return; }
    h+='<div><b>'+esc(lab)+'</b>'+esc(v)+'</div>';
  });
  h+='</div></div></details>';
  return h;
}
/* ---------- a documented composition with a published gap ----------
   This record is not a formula and is not built here: the documents state two
   amounts, name three excipients without amounts, and publish no tablet
   weight. Nothing here is calculated, and no percentage is printed, because a
   percentage would need a denominator the documents do not give. */
function docGapCard(a,o){
  o=o||{};
  var d=a.docgap||{};
  var h=vfCardHead(a,{extraClass:'docgap'});
  /* the sentence that says this record has no formula is the card's own, so it
     is written here, inside the card and directly under its name. A line added
     after the card is drawn is a line the next render can move or drop, and the
     section classifier moves every child of the card into a tab unless it is
     told otherwise: this one carries .stubline, which the skipList names. */
  if(o.stub) h+='<p class="stubline" data-stubline="1">'+esc(o.stub)+'</p>';
  /* The card is shaped like every other card, so before the reader looks for
     numbers that were never going to be here, it says in one sentence what this
     record is and what it holds. It is written into the card's own render, not
     inserted afterwards: a line added after the card is drawn is a line the next
     render can remove. */

  /* the dosage-form chip reads the record, never a default */
  var _cap=(a.capsule&&a.capsule.primary);
  var _formName=a.formLabel||(a.gel?'Gel':(_cap?'Capsule':'Tablet'));
  var _wtTerm=a.gel?'gel weight':(_cap?'capsule fill weight':'tablet weight');
  /* the provenance chip, first, on this card too: a documented composition is
     the shape whose status a reader is most likely to misread as a formula, and
     this was the only card without the chip in its head */
  var _pv='documented composition', _pc='st-grey';
  try{ if(typeof idxStatus==='function') _pv=idxStatus(a); }catch(_e){}
  try{ if(typeof _stCls==='function') _pc=_stCls(a); }catch(_e){}
  h+='<div class="badges"><span class="b st '+_pc+'">'+esc(_pv)+'</span><span class="b grey">'+esc((typeof bcsChip==='function')?bcsChip(a.bcs):String(a.bcs||'not stated'))+'</span><span class="b grey">'+esc(_formName)+'</span></div>';
  h+='<div class="basisbox" data-basis="docgap">';
  h+='<span class="obadge dg" data-basis="docgap">'+esc(d.badge||'Documented composition, gap published')+'</span>';
  h+='<div class="bt">'+esc(d.what||'')+'</div>';
  h+='<div class="bd" data-no-formula="1" style="margin-top:6px"><b>'+esc(d.noFormulaLabel||'No composition is printed.')+'</b> '+esc(d.whyNoFormula||'')+'</div>';
  h+='<div class="bd" data-no-percent="1"><b>'+esc(d.percentLabel||('No percentages, no '+_wtTerm+'.'))+'</b> '+esc(d.noPercent||'')+'</div>';
  h+='</div>';

  h+='<h3>What the documents state</h3>';
  /* WHAT EVERY ROW OF THIS TABLE SHARES. Each row carried the same document
     sentence with only the trailing parenthetical, or a row's own extra note,
     changing. The part every row shares prints once under the table; the part
     that is a row's own stays on that row. The document id is what each row
     cites by number. */
  var _docCommon={};
  try{
    var _dmap={};
    (d.rows||[]).forEach(function(r){
      var k=r.kind||'none';
      if(!/^(patent|spc|document|label|leaflet|paper|register|monograph)$/i.test(String(k||''))) return;
      var raw=String(r.src==null?'':r.src), sent=raw, m=raw.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
      if(m&&m[1]) sent=m[1];
      var c=sent.indexOf(',');
      var doc=(c>0?sent.slice(0,c):sent).trim();
      var rest=(c>0?sent.slice(c+1):'').trim();
      (_dmap[doc]=_dmap[doc]||[]).push(rest);
    });
    Object.keys(_dmap).forEach(function(doc){
      var arr=_dmap[doc], pre=arr[0]||'';
      arr.forEach(function(t){ var i=0; while(i<pre.length&&i<t.length&&pre.charAt(i)===t.charAt(i)) i++; pre=pre.slice(0,i); });
      _docCommon[doc]=pre.replace(/[\s,:;]+$/,'');
    });
  }catch(e){}
  var docSays={};
  var _pc=d.percentColumn||null;
  h+='<table class="mbt dgtab"><thead><tr><th>Component</th><th>Amount</th>'+(_pc?'<th class="num">'+esc(_pc.heading||'% w/w (computed)')+'</th>':'')+'</tr></thead><tbody>';
  (d.rows||[]).forEach(function(r){
    var k=r.kind||'none';
    h+='<tr><td class="nm">'+esc(r.name)+'<div class="small">'+esc(r.role)+'</div></td>';
    h+='<td>'+esc(r.amount)+'<div class="refsub" style="margin-top:4px"><span class="rkind '+k+'" data-kind="'+k+'">'+esc(kindLabel(k,(r&&(r[8]||r.rsrc||r.src))||'',a))+'</span>';
    /* ONE SENTENCE PER DOCUMENT, ONE NUMBER ON EVERY ROW. The source sentence
       used to print under every ingredient: ten copies of it on omeprazole, with
       only the trailing parenthetical changing. The row now carries the
       document's number and the layer the ingredient belongs to, and the
       sentence itself prints once, under the table, against its document. The
       parenthetical stays in the row because on that record it is not
       decoration: it names the layer. */
    var _srcRaw=String(r.src==null?'':r.src);
    var _layer='', _sent=_srcRaw, _mm=_srcRaw.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
    if(_mm&&_mm[1]){ _sent=_mm[1]; _layer=_mm[2]; }
    var _isDoc=/^(patent|spc|document|label|leaflet|paper|register|monograph)$/i.test(String(k||''));
    var _doc='', _own='';
    if(_isDoc){
      var _c=_sent.indexOf(',');
      _doc=(_c>0?_sent.slice(0,_c):_sent).trim();
      var _rest=(_c>0?_sent.slice(_c+1):'').trim();
      var _com=_docCommon[_doc]||'';
      _own=_rest.indexOf(_com)===0?_rest.slice(_com.length).replace(/^[\s,:;]+/,''):_rest;
      if(_doc) docSays[_doc]=_com;
    }
    h+='<span class="rstat '+(k==='none'?'none':'src')+'" data-docgap-src="1">source: '+(_isDoc?('<span class="cite" data-cite="'+esc(_doc)+'">'+esc(_doc)+'</span>'):esc(_srcRaw))+(_layer?' <span class="rlay">('+esc(_layer)+')</span>':'')+(_own?' <span class="rlay">'+esc(_own)+'</span>':'')+'</span></div></td>'+(_pc?'<td class="num">'+esc(r.pct==null?'\u2014':r.pct)+'</td>':'')+'</tr>';
  });
  /* WHAT THE DOCUMENT IS, ONCE, INSIDE THE TABLE. The sentence every row used to
     repeat is attached here to the document it describes: it rides in the table's
     own foot so it cannot be grouped into another section and folded away, which
     is what happened when it was a paragraph after the table. */
  var _noteRows='';
  Object.keys(docSays).forEach(function(dn){
    _noteRows+='<tr class="docnote"><td colspan="'+(_pc?3:2)+'" data-docsay="1">The figures above are <span class="cite" data-cite="'+esc(dn)+'">'+esc(dn)+'</span>'+esc(docSays[dn]?', '+docSays[dn]:'')+'.</td></tr>';
  });
  if(_pc&&_pc.total){ h+='</tbody><tfoot><tr><td class="nm">'+esc(_pc.total.label)+'</td><td>'+esc(_pc.total.amount)+'</td><td class="num">'+esc(_pc.total.pct)+'</td></tr>'+_noteRows+'</tfoot></table>'; }
  else if(_noteRows){ h+='</tbody><tfoot>'+_noteRows+'</tfoot></table>'; }
  else { h+='</tbody></table>'; }

  if(_pc&&_pc.note) h+='<p class="small" data-pct-note="1">'+esc(_pc.note)+'</p>';

  /* the record's own properties, in the block every other card prints them in:
     the coat and the pH sentence that used to sit here, at the foot of the
     references, now print with the dose and the process they belong beside */
  h+=docGapProps(a);
  /* the brands the record holds, in the same block the formula cards print and
     under the same heading. A documented composition used to print none of
     them: omeprazole holds six Egyptian products and its card showed none. The
     block says its own honest line where the record holds no brand for this
     form, so nothing here has to guess whether an absence means "none
     marketed" or "not recorded". */
  if(typeof brandsBlock==='function'){
    h+='<details><summary>Brands in Egypt</summary><div class="body">'+brandsBlock(a,_cap?'capsule':'tablet',{noStateNote:true})+'</div></details>';
  }

  (d.blocks||[]).forEach(function(b){
    var k=b.kind||'none';
    h+='<div class="wg" data-docgap-block="1"><div class="wgh">'+esc(b.t)+'</div><div class="wgd">'+esc(b.d)+'</div>';
    h+='<div class="refsub" style="margin-top:5px"><span class="rkind '+k+'" data-kind="'+k+'">'+esc(kindLabel(k,(b&&b.s)||'',a))+'</span>';
    if(b.flag) h+='<span class="rstat none" data-flag="'+esc(b.flag)+'">'+esc(b.flag)+'</span>';
    h+='<span class="rstat '+(k==='none'?'none':'src')+'" data-docgap-block-src="1">source: '+esc(b.s)+'</span></div></div>';
  });

  h+='<div class="msg warn" data-no-trial="1" style="margin-top:10px"><b>No trial sheet for this record.</b> '+esc(d.noTrial||'')+'</div>';

  /* Two suggestions, kept apart from the table and from every citation. They
     carry no page number and no document, because neither is published: the
     moment a suggestion sat beside a page-cited quotation it would be read as
     one. */
  var sg=d.suggest;
  if(sg){
    h+='<div class="sugbox" data-suggestion="1" style="margin-top:12px">';
    h+='<div class="sugh">'+esc(sg.label||'Tool suggestion, not published')+'</div>';
    ['close','measure'].forEach(function(k){
      var b=sg[k]; if(!b) return;
      h+='<div class="sug" data-sug="'+k+'"><div class="sugt">'+esc(b.t)+'</div><div class="sugd">'+esc(b.d)+'</div></div>';
    });
    h+='<div class="small" style="margin-top:6px">Nothing in this box is a document, a page or a figure. It is this tool saying where to look and what to do next.</div>';
    h+='</div>';
  }

  h+='<details><summary>Documents this card rests on</summary><div class="body"><ul class="why">';
  (d.refs||[]).forEach(function(r){
    h+='<li><b>'+esc(r.name)+'</b> \u2014 '+esc(r.note||'')+(r.flag?' <span class="rstat none" data-flag="'+esc(r.flag)+'">'+esc(r.flag)+'</span>':'')+'</li>';
  });
  h+='</ul></div></details>';
  /* A documented-but-not-built record prints the chemical section too. The data
     belongs to the substance, not to whether a formula has been built: this
     card used to print a sentence saying the structure was held but printed
     only on the records with a formula, which is a fact about this build's
     layout dressed up as a fact about the substance. The block resolves the
     substance the same way the built cards do, so a shared substance prints the
     same structure on both, and a record whose substance this build holds no
     entry for gets the block's own named gap rather than silence. */
  try{
    if(typeof window.chemBlock==='function'){ h+='<details open><summary>Chemical data</summary><div class="body">'+chemBlock(a)+'</div></details>'; }
  }catch(e){}
  /* the blocks the composition path adds inside its own card, handed in
     rather than appended: this function closes the card div itself, so anything
     concatenated after it lands outside the card and no tab can claim it */
  if(o.extra) h+=o.extra;
  h+='<p class="small" style="margin-top:10px">'+(d.percentColumn?("This record is listed so that a search for it ends somewhere honest. It is not one of the records built on this tool and it carries no badge that claims a formula. The percentage column is this tool's arithmetic on the document's masses, and nothing else on it is calculated."):("This record is listed so that a search for it ends somewhere honest. It is not one of the records built on this tool, it carries no badge that claims a formula, and nothing on it is calculated."))+'</p>';
  h+='</div>';
  return h;
}

window.gelCard=gelCard;
function dataFlagBlock(res){
  var f=res.dataFlags||[];
  if(!f.length) return '';
  var h='<div class="wg data"><div class="wgh">Data inconsistency in the stored rows</div>';
  f.forEach(function(d){
    h+='<div class="wgi" data-analysis="1"><div class="wgt">'+esc(d.title)+'</div><div class="wgd">'+esc(d.detail)+'</div>'+(d.math?'<div class="wgm">'+esc(d.math)+'</div>':'')+'</div>';
  });
  h+='</div>';
  return h;
}
/* which kind of source a row's band comes from, in one word, so a reader
   never has to infer it from the citation's wording */
function srcKind(rsrc){
  var rs=String(rsrc||'');
  /* a row with nothing recorded is not a row whose band was derived from a
     document: the empty string used to fall through to 'derived' and badge a
     row with no source at all as document-derived */
  if(!rs.trim()) return 'none';
  if(/^remainder,? not a band/.test(rs)) return 'remainder';
  if(/^no band for this row/.test(rs)) return 'noband';
  if(/^this tool's proposal/.test(rs)) return 'proposal';
  /* the Handbook of Pharmaceutical Excipients is a handbook of monographs: a
     reader who looks it up does not find a guideline there */
  if(/^Handbook of Pharmaceutical Excipients/.test(rs)) return 'monograph';
  if(/^Pharmaceutical Dosage Forms: Tablets/.test(rs)) return 'guideline';
  if(/^Reynir Eyjolfsson/.test(rs)) return 'guideline';
  /* a journal paper's own formulation table: a published document that states
     a composition, not a guideline that gives a band for a use */
  if(/^Bull\. Korean Chem\. Soc\.|^IJPAR|^World Journal of Pharmaceutical Research/.test(rs)) return 'paper';
  if(/CN1682720A/.test(rs)) return 'patent';
  /* any patent number a row cites, not only the one that used to be the only
     patent on the tool */
  if(/^(WO|EP|CN|US|JP|KR)\s?[\d,\/]{5,}/i.test(rs)) return 'patent';
  if(/^no guideline basis/.test(rs)) return 'none';
  if(/^Manufacturer|technical (data )?sheet|brochure|^Colorcon,|^Colorcon /i.test(rs)) return 'manufacturer';
  /* a citation that names its document in words is that kind of source, not a
     figure "derived from the document": a summary of product characteristics, a
     product label or a patent number is what the row's tag has to say. Only
     these three are read here; the paper and guideline shapes are already
     matched above, and a wider net would reclassify rows that cite a study in
     passing. */
  try{
    var _wk=(typeof srcKindOf==='function')?srcKindOf(rs):null;
    if(_wk==='leaflet'||_wk==='label'||_wk==='patent') return _wk;
  }catch(e){}
  return 'derived';
}
/* the one line above a composition table: how many of its rows a named document
   carries, how many are this tool's proposal, how many are the remainder of the
   batch. Counted from the same srcKind the row's own basis chip is built from,
   at render time, so it cannot drift from the rows under it. */
function rowSumSentence(kinds){
  /* Deleted, not reworded. This counted the rows from r.rsrc while the row chips
     are stamped from the row's own source field, so on 8 of 15 records the
     sentence said "none carried by a cited source, all 6 this tool's proposal"
     over six DOCUMENT chips - and the other way round on amoxicillin. The chips
     carry the truth row by row; a second place to be wrong is what made them
     disagree, so the second place is gone. */
  if(true) return '';
  var c={doc:0,prop:0,rem:0};
  kinds.forEach(function(k){
    if(k==='remainder') c.rem++;
    else if(k==='proposal'||k==='none'||k==='noband'||k==='named') c.prop++;
    else c.doc++;
  });
  var n=kinds.length;
  if(n<2) return '';
  var p=[];
  if(c.doc&&c.prop) p.push(c.doc+' carried by a cited source, '+c.prop+' this tool\u2019s proposal');
  else if(c.doc) p.push('all '+c.doc+' carried by a cited source');
  else p.push('none carried by a cited source, all '+c.prop+' this tool\u2019s proposal');
  if(c.rem) p.push(c.rem+(c.rem===1?' is':' are')+' the remainder of the batch');
  return '<p class="small rows-sum" data-rows-sum="1">'+n+' rows: '+p.join('; ')+'.</p>';
}
var KIND_LABEL={guideline:'Guideline',monograph:'Monograph',patent:'Patent',manufacturer:'Manufacturer',derived:'Derived from the document',named:'Named, amount not published',
  remainder:'Remainder',noband:'No band for this row',none:'No source',paper:'Published paper',proposal:"This tool's proposal",
  leaflet:'SPC',label:'Label'};
/* the noun a reader sees for a kind of source. "document" is the last resort,
   for a record whose own copy names more than one kind or none. */
function srcNoun(k){
  if(k==='leaflet') return 'SPC';
  if(k==='label') return 'label';
  if(k==='patent') return 'patent';
  if(k==='guideline') return 'guideline';
  if(k==='monograph') return 'handbook monograph';
  if(k==='paper') return 'paper';
  if(k==='manufacturer') return 'manufacturer';
  return 'document';
}
/* The tag under a row names the document that row's figure comes from. It used
   to read "Derived from the document" on every record, which says nothing: on
   the aescin gel the document is the product's SmPC, on another record it is a
   patent. The row's own citation decides first, the record's source second. */
function kindLabel(k,rsrc,a){
  if(k!=='derived') return KIND_LABEL[k]||k;
  var w='', R=String(rsrc||'');
  /* the document the band comes from, read off that band's own source: the
     carbomer's second band is the polymer maker's guide, and calling it a
     summary of product characteristics because the record is one is the wrong
     word in the place a reader checks */
  /* the IIID band is not a summary of product characteristics: its own source
     says FDA inactive-ingredient database, and the card prints that word rather
     than borrowing the record's document */
  if(/Inactive Ingredient Database|\bIIID\b/i.test(R)) w='iiid';
  else if(/Lubrizol|technical guide|technical data sheet|TDS-|Gattefosse|Eastman/i.test(R)) w='manufacturer';
  else if(/^Handbook of Pharmaceutical Excipients|monograph/i.test(R)) w='monograph';
  else if(/summary of product characteristics|\bSPC\b/i.test(R)) w='leaflet';
  if(!w){ try{ w=srcKindOf(R)||''; }catch(e){ w=''; } }
  if(!w){ try{ w=srcWord(a||{}); }catch(e){ w='document'; } }
  if(w==='manufacturer') return 'Derived from the manufacturer\u2019s guide';
  if(w==='iiid') return 'Derived from the FDA inactive-ingredient database';
  if(w==='monograph') return 'Derived from the handbook monograph';
  return 'Derived from the '+srcNoun(w);
}
/* A BAND PRINTS WITH THE PRECISION THE DOCUMENT PRINTS IT.
   The stored endpoints are numbers and fmt() shows one decimal place at most,
   so the Handbook's magnesium stearate band, "0.25% to 5.0% w/w", printed as
   "0.3-5%" - a band the document does not state. The row's own band sentence is
   the document's words and carries the figures as printed, so an endpoint is
   taken from that sentence when it is the band's own; otherwise the stored
   number is printed with the decimals it holds. No stored figure is changed:
   this decides how a band is printed, and nothing else on the card moves. */
/* A SOURCE THAT CANNOT BE OPENED SAYS SO WHERE IT IS CITED.
   The registry entry carries a urlNote when the link is known not to open; it
   prints beside the link in the numbered list, so a reader is not sent to a
   dead address without being told, and the entry is not deleted to hide it. */
function srcUrlNote(url){
  try{
    if(typeof SRC==='undefined'||!url) return '';
    for(var i=0;i<SRC.length;i++){ if(SRC[i]&&SRC[i].url===url&&SRC[i].urlNote) return String(SRC[i].urlNote); }
  }catch(e){}
  return '';
}
function bandRangeText(text){
  var t=String(text||''), re=/(\d+(?:\.\d+)?)\s*(?:-|\u2013|\u2014|to)\s*(\d+(?:\.\d+)?)\s*%/g, m, out=[];
  while((m=re.exec(t))) out.push({lo:parseFloat(m[1]),hi:parseFloat(m[2]),loTxt:m[1],hiTxt:m[2]});
  return out;
}
function bandEnd(v,text,lo,hi){
  if(v==null||!isFinite(v)) return fmt(v);
  var pairs=bandRangeText(text);
  for(var i=0;i<pairs.length;i++){
    var p=pairs[i];
    if(lo!=null&&hi!=null&&Math.abs(p.lo-Number(lo))<1e-9&&Math.abs(p.hi-Number(hi))<1e-9){
      if(Math.abs(Number(v)-p.lo)<1e-9) return p.loTxt;
      if(Math.abs(Number(v)-p.hi)<1e-9) return p.hiTxt;
    }
  }
  var s=String(v);
  if(!/^-?\d+(\.\d+)?$/.test(s)) s=String(Math.round(v*1000)/1000);
  return s;
}
function bandLo(r){ return bandEnd(r&&r.lo,r&&r.rsrc,r&&r.lo,r&&r.hi); }
function bandHi(r){ return bandEnd(r&&r.hi,r&&r.rsrc,r&&r.lo,r&&r.hi); }
function bandLabel(r){
  var k=srcKind(r.rsrc);
  if(k==='guideline') return 'the band this guideline gives for the use';
  if(k==='monograph') return 'the band this monograph gives for the use';
  if(k==='patent') return 'the band the patent states';
  if(k==='manufacturer') return 'the band the manufacturer recommends';
  if(k==='derived') return 'the band derived from the document';
  if(k==='paper') return "the span the paper's own formulations use";
  return 'the band recorded for this row, which has no guideline basis';
}
/* a row's band sentence cites by pointer: the citation is replaced by "the
   cited band" and its number, and the full entry stays in the reference list.
   A page range or an edition inside a row is a bibliography where a pointer
   belongs, and it was the widest thing in that column. */
function bandPointer(text){
  var t=String(text||'');
  var m=t.match(/^(.{12,240}?)\s+(gives|states|reports|lists|puts|recommends)\s+/i);
  if(m) return 'The cited band '+m[2].toLowerCase()+' '+t.slice(m[0].length);
  var m2=t.match(/^([^:]{12,240}?):\s+/);
  if(m2) return 'The cited band: '+t.slice(m2[0].length);
  return t;
}
/* one function decides what state a row is in, so the table, the printable
   brief and the engine block cannot disagree about the same row. A row whose
   level a document states is DOCUMENT; an active row is DERIVED (the strength
   is a document's, the percentage is this tool's arithmetic on it); anything
   else is the tool's PROPOSAL. */
function rowStateTag(r,a){
  if(!r) return '';
  var kind=''; try{ kind=srcKind(r[8]); }catch(e){ kind=''; }
  var isActive=/^active$/i.test(String(r[1]||''));
  /* a cited string on a row is usually a band the row sits inside, not a
     statement of the row's own level: the card's own value line says so
     ("this tool's starting figure, no document states it"). Only two things
     make a row's level a document's: an active row whose cited sentence states
     the level (the gel's SmPC), or a record whose percentages are themselves a
     document's figures. */
  var docLevel=false;
  if(r[8]){
    if(isActive) docLevel=true;
    else { var cls=''; try{ cls=(rowSource(a||{}).valueCls||''); }catch(e){ cls=''; }
           /* 'src' is the value rowSource returns for a published record's cited
              row; without it here every published card chips its document's own
              amounts as this tool's proposal under a badge that says otherwise */
           docLevel=(cls==='published'||cls==='adapted'||cls==='adapted-mass'||cls==='src'); }
  }
  var tag=docLevel?'DOCUMENT':((kind==='remainder')?'REMAINDER':((kind==='noband')?'NO BAND':''));
  if(/this tool['\u2019]?s proposal/i.test(String(r[8]||''))) tag='PROPOSAL';
  if(isActive&&tag!=='DOCUMENT'){
    /* On a published record the active's mass is the strength the document
       prints, so the row is the document's figure and says so. Only a record
       that is not a document's keeps DERIVED: there the strength is a number
       the reader sets and the percentage is this tool's arithmetic on it. */
    var _bcls=''; try{ _bcls=(basisInfo(a||{})||{}).cls||''; }catch(e){ _bcls=''; }
    tag=(_bcls==='published')?'DOCUMENT':'DERIVED';
  }
  if(!tag) tag='PROPOSAL';
  return tag;
}
function rowStateChip(tag,a,r){
  if(!tag) return '';
  var k=tag.toLowerCase().replace(/\s+/g,'');
  /* THE MARKER NAMES THE SOURCE THE ROW ITSELF CITES.
     The word used to come from the record (srcWord), which settles only when the
     record's basis sentence names one kind of source. Where it names two, or
     names none, the record word is the neutral "document", and the marker then
     printed DOCUMENT on rows whose own badge, one line below, says "Published
     paper": 51 rows on 8 records, and the same word on the printed sheet. A row
     that cites its own source is classified from that source here, so the marker
     and the badge cannot disagree; the record's word is the fallback for a row
     that names nothing, and a row whose source neither the row nor the record
     can classify keeps the neutral word rather than a guess. */
  var txt=tag;
  if(tag==='DOCUMENT'){
    var _word='';
    /* only the neutral word is replaced. Where the record's own basis sentence
       settles on one kind, that word is the card's word and stays exactly as it
       was on every row - the fix is the fallback, not a re-reading of the 46
       cards that already agree with themselves. */
    var _recWord='';
    try{ _recWord=(typeof srcWord==='function')?srcWord(a):''; }catch(e){ _recWord=''; }
    if(_recWord&&_recWord!=='document') return '<span class="pmk st '+k+'" data-rowstate="'+esc(k)+'">'+esc((typeof srcChipWord==='function')?srcChipWord(a):tag)+'</span>';
    try{
      var _src=r?String(r[8]||''):'';
      /* the same function the row's own badge uses, on the same field, so the
         two are the same classification and cannot drift apart */
      var _kind=(_src&&typeof srcKind==='function')?srcKind(_src):((_src&&typeof srcKindOf==='function')?srcKindOf(_src):'');
      if(_kind&&typeof srcNoun==='function'){
        var _w=srcNoun(_kind);
        if(_w&&_w!=='document') _word=String(_w).toUpperCase();
      }
    }catch(e){ _word=''; }
    if(!_word&&typeof srcChipWord==='function') _word=srcChipWord(a);
    txt=_word||'DOCUMENT';
  }
  /* the class stays as it was, so the chip keeps its size and colour */
  return '<span class="pmk st '+k+'" data-rowstate="'+esc(k)+'">'+esc(txt)+'</span>';
}
window.rowStateTag=rowStateTag;
/* the percentage a row's column shows: its own printed mass over the record's
   tablet weight. One function for the table, the summary tile and the mass
   balance line, so the three cannot disagree about the same row, and the check's
   tolerance is what rounding the row's own figures can explain. */
/* a percentage this tool works out is stated to one decimal place: 1.9, not
   1.92, because a hundredth of a point is not a thing a formulator acts on and a
   table that prints it invites arguments about rounding */
function pct1(x){
  var n=Number(x);
  if(x==null||!isFinite(n)) return '-';
  return (Math.round(n*10)/10).toFixed(1);
}
window.pct1=pct1;
function rowPctCol(dp,dm,tw,note){
  var twR=(tw!=null?Number(tw):0);
  var derived=(twR>0&&dm!=null&&isFinite(Number(dm)))?(Math.round(Number(dm)/twR*10000)/100):null;
  /* a figure stored as a whole number is read as printed to a tenth: that is the
     coarsest a composition table states its masses and percentages */
  /* A row is flagged only when the printed percentage and the printed mass are
     more than a tenth of a point apart at the record's tablet weight. A tenth is
     a real error in a composition table; a hundredth is rounding, and a table
     that shouts about rounding is a table nobody reads. The check stays in the
     code and runs on every row of every record; it is silent unless a record
     carries an error that matters. */
  var tol=0.1;
  var diff=(derived!=null&&dp!=null&&isFinite(Number(dp)))?Math.abs(derived-Number(dp)):null;
  /* the document's own percentage stays the column's figure wherever it is the
     row's mass over the weight at the precision it prints; it is replaced only
     where it cannot be, and that row is flagged */
  var mis=(diff!=null&&diff>tol);
  /* the column always prints the document's own figure: a derived number never
     stands in for a printed one. What the check adds is a sentence saying the
     printed percentage and the printed mass do not agree. */
  return {col:dp,derived:derived,printed:dp,diff:diff,moved:false,mis:mis,tol:tol};
}
window.rowPctCol=rowPctCol;
/* the pointer a "no band for this row" citation carries, without the sentence
   that repeats on every row: the document and the table, kept visible, with the
   full wording on the cell's title */
function nobandPointer(txt){
  var s=String(txt||'').replace(/^no band for this row\s*[-\u2013]\s*/i,'');
  var m=s.match(/^(.*?,\s*Table\s*\d+)/i)||s.match(/^([^,]{4,60})/);
  return m?m[1].replace(/\s+$/,''):s;
}
/* the total the header cell and the table's total row must agree on. One
   calculation, used by both: the column is each row's stored mass over the
   record's own weight, and the leftover hundredths go to the largest
   remainders. Returns null where the calculation does not apply, so the header
   falls back to the stored sum. */
/* the weight and the row masses the calculation column is computed from: one
   place, so the table, the header and the request all use the same figures */
/* One capsule composition in this build is a document's own figures although
   its badge still reads as a starting range: azithromycin-250's 250 mg capsule
   and its 470 mg fill come from EP 0 679 400 A1 (Pfizer), Tables I-II, which
   the record's own basis names. A document's numbers are printed exactly as it
   states them, so that column is never allocated: allocating it would move
   three of the patent's figures by a hundredth and print numbers the document
   does not state. The badge is a separate open question; this table holds the
   rule until it is settled. */
var COMP_FIGURES_FROM_DOCUMENT={'azithromycin-250':true};
function compFiguresAreDocumented(a){
  try{ return !!(a&&a.id&&COMP_FIGURES_FROM_DOCUMENT[a.id]); }catch(e){ return false; }
}
window.compFiguresAreDocumented=compFiguresAreDocumented;
function recordCalcInputs(a,form,res,label,twOverride){
  try{
    if(!a||typeof basisInfo!=='function'||basisInfo(a).cls!=='starting') return null;
    var isCap=(form==='capsule')||(form==null&&a.capsule&&a.capsule.state==='full'&&!(Number(a.tw)>0));
    var rows=(label==='fill weight'&&a.capsule&&a.capsule.formula)?a.capsule.formula
            :((isCap&&a.capsule&&a.capsule.formula&&a.capsule.formula.length)?a.capsule.formula:(a.formula||[]));
    var _moved=!storedFiguresApply(a);
    var tw=(twOverride!=null&&Number(twOverride)>0)?Number(twOverride)
          :((res&&res.tw!=null&&Number(res.tw)>0)?Number(res.tw)
            :((_moved&&res&&res.fill!=null&&Number(res.fill)>0)?Number(res.fill):recordPctWeight(a,form)));
    if(!rows.length||!(tw>0)) return null;
    /* the masses the column is built from are the figures the table prints: at
       another dose on a record of this tool's own starting figures those are the
       engine's rows, so the column allocated from them is the column on screen */
    var masses=(_moved&&res&&res.rows&&res.rows.length===rows.length)
      ?res.rows.map(function(r){ return Number(r.mg); })
      :rows.map(function(r){ return Number(r[3]); });
    if(!masses.every(function(m){ return isFinite(m)&&m>0; })) return null;
    return {tw:tw,masses:masses};
  }catch(e){ return null; }
}
window.recordCalcInputs=recordCalcInputs;
/* has a figure been entered, so that a percentage has to be computed at all */
function calcNeededFor(a){
  try{ return (typeof doseAdapted==='function'&&doseAdapted(a))||(typeof weightAdapted==='function'&&weightAdapted(a)); }catch(e){ return false; }
}
window.calcNeededFor=calcNeededFor;
function toolAllocTotal(a,form){
  try{
    if(!a||typeof basisInfo!=='function'||basisInfo(a).cls!=='starting') return null;
    if(compFiguresAreDocumented(a)) return null;
    if(!window.VF_CALC) return null;
    /* the same rule as the table, on the same terms: a column this tool builds
       is allocated wherever it is drawn and at whatever dose, so the header
       figure and the column below it cannot disagree about whether it closed */
    var isCap=(form==='capsule')||(form==null&&a.capsule&&a.capsule.state==='full'&&!(Number(a.tw)>0));
    var rows=(isCap&&a.capsule&&a.capsule.formula&&a.capsule.formula.length)?a.capsule.formula:(a.formula||[]);
    var tw=recordPctWeight(a,form);
    if(!rows.length||!(tw>0)) return null;
    var masses=(!storedFiguresApply(a)&&res&&res.rows&&res.rows.length===rows.length)
      ?res.rows.map(function(r){ return Number(r.mg); })
      :rows.map(function(r){ return Number(r[3]); });
    if(!masses.every(function(m){ return isFinite(m)&&m>0; })) return null;
    /* The total is the masses over the tablet weight, not the sum of the
       percentages: each percentage is rounded before it is printed, and six
       rounded figures can add to 100.04 on a formula whose masses close
       exactly. A column this tool builds closes on 100.00. The allocation's own
       sum is kept beside it so the card can say so when the two disagree. */
    var _sum=masses.reduce(function(x,m){ return x+m; },0);
    var _fromMass=Math.round((_sum/tw*100)*100)/100;
    var _alloc=window.VF_CALC.total(tw,masses);
    window.__vfAllocTotal={fromMass:_fromMass,allocated:_alloc,tw:tw,massSum:_sum};
    return _fromMass;
  }catch(e){ return null; }
}
window.toolAllocTotal=toolAllocTotal;
/* RULE 8. A level this tool proposed is marked wherever its number is printed.
   The row's badge says PROPOSAL; a sentence that quotes the number has to say
   it too, or the figure reads as a document's. */
function _propMark(r,a){
  try{ if(/proposal/i.test(String(rowStateTag(r,a)||''))) return ' (this tool\u2019s proposal)'; }catch(e){}
  return '';
}
/* A layered tablet: the paper prints its own rows for each layer, under its own
   name, and the record keeps its printed total weight and strength at the top.
   The layer tables are cut out of the record's own printed table rather than
   built beside it, so every cell a layer shows is the cell the record printed
   for that row: a layer cannot print a figure the record does not, and no row
   figure is recomputed at a layer's own mass. A row belongs to the layer it was
   printed under and is never flattened into another layer's table. A record
   with no layers gets its table back untouched, byte for byte. */
function _lyText(html){ return String(html||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim(); }
function _lyNumCells(rowHtml){
  var out=[], re=/<td class="[^"]*\bnum\b[^"]*"[^>]*>([\s\S]*?)<\/td>/g, m;
  while((m=re.exec(rowHtml))) out.push(_lyText(m[1]));
  return out;
}
function _lyAmt(n){ var s=Number(n).toFixed(2).replace(/\.?0+$/,''); return s; }
function _lySum(vals){
  var n=0, seen=0;
  vals.forEach(function(v){ var x=parseFloat(String(v).replace(/[^0-9.\-]/g,'')); if(isFinite(x)){ n+=x; seen++; } });
  return seen?n:null;
}
function layersFromTable(tbl,a){
  if(!a||!Array.isArray(a.layers)||!a.layers.length) return tbl;
  var i0=tbl.indexOf('<tbody>'), i1=tbl.indexOf('</tbody>');
  if(i0<0||i1<0) return tbl;
  var lead=tbl.slice(0,i0), body=tbl.slice(i0+7,i1), after=tbl.slice(i1+8);
  var thead=(/<thead>[\s\S]*?<\/thead>/.exec(lead)||[''])[0];
  var cut=lead.lastIndexOf('<div class="tblwrap">');
  if(cut<0) cut=lead.lastIndexOf('<table');
  if(cut<0) return tbl;
  lead=lead.slice(0,cut);
  after=after.replace(/^\s*<\/table>\s*(<\/div>)?/,'');
  var rows=body.split('</tr>').filter(function(x){return x.replace(/\s+/g,'')!=='';}).map(function(x){return x+'</tr>';});
  var groups=[], tot=[];
  rows.forEach(function(r){
    var cls=(/^<tr[^>]*class="([^"]*)"/.exec(r)||[])[1]||'';
    if(/(^|\s)(tot|totrow)(\s|$)/.test(cls)){ tot.push(r); return; }
    if(/(^|\s)main(\s|$)/.test(cls)||!groups.length) groups.push([r]);
    else groups[groups.length-1].push(r);
  });
  /* the rows each layer names, in the order the record prints them */
  /* The table's rows are the record's rows, in the record's order: calcTablet
     restores that order before anything is drawn, so layer i takes the next n
     rows of the table and nothing is matched by name. Three rows of this record
     are named Pregabalin and three more are named Magnesium stearate, so a name
     lookup put the upper layer's 60 mg row in the middle layer and printed 60
     where the paper prints 30. The count is the only thing that has to agree. */
  var want=0;
  a.layers.forEach(function(L){ want+=((L&&L.rows)||[]).length; });
  var order=[], bad=false;
  if(want!==groups.length) bad=true;
  else for(var gi=0;gi<groups.length;gi++) order.push(gi);
  /* a row the record prints that no layer names, or a layer row the record does
     not print, leaves the table as it is and says so on it: the page never
     drops a row to make a layer look complete. */
  if(bad||order.length!==groups.length) return tbl.replace('<tbody>','<tbody data-layersfailed="1">');
  var h='', at=0;
  a.layers.forEach(function(L,li){
    var n=((L&&L.rows)||[]).length, idxs=order.slice(at,at+n); at+=n;
    var nm=String((L&&L.name)||('Layer '+(li+1)));
    var bodyRows='';
    idxs.forEach(function(gi){ bodyRows+=groups[gi].join(''); });
    var pcts=[], mgs=[];
    idxs.forEach(function(gi){ var c=_lyNumCells(groups[gi][0]); if(c.length>1){ pcts.push(c[0]); mgs.push(c[1]); } });
    var subTxt='', subRow='';
    if(L&&L.subtotal&&(L.subtotal.pct!=null||L.subtotal.mg!=null)){
      subTxt='<span class="layersub">the paper prints '+(L.subtotal.pct!=null?f2(L.subtotal.pct)+'%':'')+
        (L.subtotal.pct!=null&&L.subtotal.mg!=null?' and ':'')+
        (L.subtotal.mg!=null?fmt(L.subtotal.mg)+' mg':'')+
        (L.subtotal.label?(' ('+esc(String(L.subtotal.label))+')'):'')+' for this layer</span>';
      subRow='<tr class="totrow"><td>Total for this layer</td><td class="num">'+(L.subtotal.pct!=null?f2(L.subtotal.pct):'')+
        '</td><td class="num">'+(L.subtotal.mg!=null?fmt(L.subtotal.mg):'')+
        '</td><td>the paper prints this subtotal for the layer</td></tr>';
    } else {
      var sp=_lySum(pcts), sm=_lySum(mgs);
      subRow='<tr class="totrow"><td>Total for this layer</td><td class="num">'+(sp!=null?_lyAmt(sp):'')+
        '</td><td class="num">'+(sm!=null?_lyAmt(sm):'')+
        '</td><td>the sum of this layer\u2019s rows \u2014 this tool\u2019s arithmetic, not a figure the paper prints</td></tr>';
    }
    h+='<div class="layerblock" data-layer="'+(li+1)+'" data-layername="'+esc(nm)+'">'+
       '<div class="layerhead"><b>'+esc(nm)+'</b>'+subTxt+'</div>'+
       '<div class="tblwrap"><table class="lyrtab fmt">'+thead+'<tbody>'+bodyRows+subRow+'</tbody></table></div></div>';
  });
  if(tot.length){
    h+='<div class="layerblock" data-layer="total"><div class="layerhead"><b>The record\u2019s printed total</b></div>'+
       '<div class="tblwrap"><table class="lyrtab fmt">'+thead+'<tbody>'+tot.join('')+'</tbody></table></div></div>';
  }
  return lead+h+after;
}
function mbTable(res,label,a){
  var mb=res.mb; if(!mb) return '';
  var srcAll=rowSource(a||{});
  srcAll.stored=storedRowMap(a,label==='fill weight');
  /* a record whose percentages are the tool's own starting figures carries the
     marker on the percentage column too: a computed percentage must not read as
     a document's printed one */
  var _bcls=(basisInfo(a||{}).cls||'');
  var anyRsrc=(res.rows||[]).some(function(r){return !!r.rsrc;});
  /* A record whose percentages are this tool's own construction prints a column
     that closes on exactly 100.00: the masses are the stored figures, each row's
     percentage is its mass over the record's own weight, and the leftover
     hundredths go to the rows with the largest remainders. A record whose
     figures are a document's is never touched here - its shortfall is the
     document's own and is said in words on the total row. */
  /* The percentage column is not computed in this page any more: it is asked of
     the Worker, which returns the allocated figures. Nothing is allocated here,
     so when the Worker cannot answer the column keeps the record's stored
     figures and the table says the calculation is unavailable - it never prints
     a number the page made up. */
  var _toolAlloc=null, _calcState='idle', _calcNote=null;
  try{
    /* the rule does not depend on a figure having been entered, and it does not
       depend on the form: a column this tool constructs closes on exactly 100.00
       by allocation wherever its rows sit, in a tablet or in a capsule, at the
       record's own dose as much as at another one. A column that is a document's
       is never asked for and never touched. */
    if(a && typeof basisInfo==='function' && basisInfo(a).cls==='starting' && !compFiguresAreDocumented(a) && window.VF_CALC){
      var _tw0=(res.tw!=null&&Number(res.tw)>0)?Number(res.tw):((mb.tw!=null&&Number(mb.tw)>0)?Number(mb.tw):null);
      var _ci=recordCalcInputs(a,null,res,label,_tw0);
      if(_ci && _ci.masses.length===(res.rows||[]).length){
        _calcState=window.VF_CALC.state(_ci.tw,_ci.masses);
        _toolAlloc=window.VF_CALC.percents(_ci.tw,_ci.masses);
        _calcNote=window.VF_CALC.note(_ci.tw,_ci.masses);
      }
    }
  }catch(e){ _toolAlloc=null; _calcState='error'; }
  /* One fact behind every sentence that says whose figures these are: for each
     column, whether every figure printed under it came from the record's stored
     rows or from the engine. The line above the table, the legend under it and
     the style of the cells all read this one fact, so none of them can
     contradict another or the rows beside it. */
  /* The table's row i is the record's row i. calcTablet puts the engine's rows
     back into the record's order, so the pairing is the position and nothing
     else. Three rows of a layered record are named Pregabalin, and three more
     are named Magnesium stearate: a lookup by name handed the middle layer's
     rows the upper layer's figures, which printed 60 mg where the paper prints
     30 and made the layer total 137 mg instead of 106. */
  var _formRows=(label==='fill weight')?(((a||{}).capsule||{}).formula||[]):((a||{}).formula||[]);
  function _storedAt(i){
    /* at another dose on a record that holds only this tool's own starting
       figures, the row's figure is the allocation the engine has just computed,
       not the record's: the same rule as every other surface on the card */
    if(!storedFiguresApply(a)) return null;
    var fr=_formRows[i];
    if(!fr||(fr[2]==null&&fr[3]==null)) return null;
    return [fr[2],fr[3]];
  }
  function colFromStored(k){
    var rows=(res.rows||[]);
  /* how many rows this record gives to the coat: one row may be swapped for the
     tool's recipe, two may not - the swap would print one recipe twice */
  var _coatRowN=0; rows.forEach(function(r){ if(r.kind!=='api'&&/coat|film/i.test(String(r.fn||''))) _coatRowN++; });
    if(!rows.length) return false;
    return rows.every(function(r,i){
      var st=_storedAt(i);
      return !!(st&&st[k]!=null);
    });
  }
  var _pctStored=colFromStored(0)&&!_toolAlloc;
  var _mgStored=colFromStored(1);
  /* a column whose figures are the record's own is named for whose they are:
     the document's on a published record, this tool's own starting figures on a
     record that has only a starting range, and the reader's on their own entry */
  var _storedWord=(_bcls==='user')?'entered by you':((_bcls==='starting')?'this record\u2019s own starting figures':'the document\u2019s figures');
  /* the two column heads used to carry a grey chip each; a chip in a head reads
     as a button, so whose figures they are is said once, in words, on the line
     above the table */
  function colWords(kind){ return (kind==='tool')?'this tool\u2019s arithmetic':_storedWord; }
  /* the provenance is said once, above the table, rather than inside a column
     head too narrow to hold it */
  /* a sentence every row would repeat is said once, above the table */
  var _lv=(res.rows||[]).map(function(r){return r.levelFrom||'';}).filter(function(x){return x;});
  var _lvOne=(_lv.length&&_lv.every(function(x){return x===_lv[0];}))?_lv[0]:null;
  var _pctCols=(res.rows||[]).map(function(r,i){
    var st=_storedAt(i);
    var dp=(st&&st[0]!=null)?st[0]:(r.dispPct!=null?r.dispPct:r.pct);
    var dm=(st&&st[1]!=null)?st[1]:(r.dispMg!=null?r.dispMg:r.mg);
    var tw=(r.tw!=null?Number(r.tw):(res.tw!=null?Number(res.tw):0));
    return rowPctCol(dp,dm,tw,r.note);
  });
  var _anyMoved=_pctCols.some(function(x){return x.moved;});
  var _nFlag=_pctCols.filter(function(x){return x.mis;}).length;
  /* the kinds the row loop prints with, from the same fact: a column the engine
     filled is set in the computed style, a column the record filled in the
     document's, so the style cannot claim a stored figure as arithmetic */
  var _pctKind=(_anyMoved||!_pctStored)?'tool':'stored';
  var _mgKind=_mgStored?'stored':'tool';
  var _colPct=(_pctKind==='stored')?(_bcls==='user'?'user':'doc'):'arith';
  var _colMg=(_mgKind==='stored')?(_bcls==='user'?'user':'doc'):'arith';
  var h='<div class="colkey">'+(_lvOne?('<span class="lvonce">level from: '+esc(_lvOne)+'</span>'):'')+'</div>';
  /* whose figures these are, said on the table rather than left to be inferred:
     the rows are the record's own and they do not rescale to a weight a reader
     types, which is why the head can say one number and the rows another */
  if(label==='tablet weight'&&a&&a.tw){
    var _recTw=Number(a.tw), _myTw=(res.tw!=null?Number(res.tw):_recTw);
    var _diff=(isFinite(_myTw)&&Math.abs(_myTw-_recTw)>0.005);
    var _wtNote=(_diff?('; the '+fmt(_myTw)+' mg you set is not applied to them'):'');
    /* the sentence reads the same fact as the legend below it. It used to claim
       every row for the record whenever the record had a tablet weight, which
       was false on a record whose percentage column this tool builds: there the
       masses are the record's and the percentages are the engine's. */
    var _face;
    if(_pctKind===_mgKind){
      _face='these rows are '+colWords(_pctKind)+' at its '+fmt(_recTw)+' mg tablet'+_wtNote;
    } else if(_mgKind==='stored'){
      _face='the mg in these rows are '+colWords('stored')+' at its '+fmt(_recTw)+' mg tablet'+_wtNote+
        '; the % w/w column is '+colWords('tool')+' on those mg figures';
    } else {
      _face='the % w/w in these rows are '+colWords('stored')+' at its '+fmt(_recTw)+' mg tablet'+_wtNote+
        '; the mg column is '+colWords('tool')+' on those percentages';
    }
    h+='<div class="colkey" data-rowface="1"><span class="lvonce">'+_face+'</span></div>';
  }
  /* the legend reads the same two facts as the line above: which column is the
     record's and which is the engine's */
  var _pctWord=_anyMoved?'each row\u2019s printed mass over this record\u2019s tablet weight':colWords(_pctKind);
  h+='<div class="colkey collegend">'+((_pctKind===_mgKind&&!_anyMoved)
      ?('% w/w and mg are both '+colWords(_pctKind)+'.')
      :('% w/w is '+_pctWord+'; mg is '+colWords(_mgKind)+'.'))
      +(_anyMoved?' Where the document prints a percentage its own mass does not give, the row says what it prints.':'')
      +' Each row\u2019s own note says where its figures came from.</div>';
  h+=rowSumSentence((res.rows||[]).map(function(r){ return srcKind(r.rsrc); }));
  h+='<div class="tblwrap"><table class="mbt fmt"><thead><tr><th>Component</th><th class="num"><span class="thlab">% w/w</span>'+lockMark('Computed from the mass and the stated weight.')+'</th><th class="num"><span class="thlab">mg</span>'+lockMark('Computed from the percentage and the stated weight.')+'</th><th>Check</th></tr></thead><tbody>';
  var sp=0,sm=0,_pmSum=0;
  /* how many rows this record gives to the coat: one row may be swapped for the
     tool's recipe, two may not - the swap would print one recipe twice */
  var _coatRowN=0; (res.rows||[]).forEach(function(r){ if(r.kind!=='api'&&/coat|film/i.test(String(r.fn||''))) _coatRowN++; });
  (res.rows||[]).forEach(function(r,i){
    var _adp=!!srcAll.adapted;
    var src=(r.rsrc)?{value:srcAll.value,valueCls:srcAll.valueCls,range:(_adp?(/guideline|paper/i.test(String(srcKind(r.rsrc)))?'the cited band, ':'the document\'s band, '):'')+String(r.rsrc),rangeCls:'src',adapted:_adp}:srcAll;
    var _stR=_storedAt(i);
    var dp=(_stR&&_stR[0]!=null)?_stR[0]:(r.dispPct!=null?r.dispPct:r.pct);
    var dm=(_stR&&_stR[1]!=null)?_stR[1]:(r.dispMg!=null?r.dispMg:r.mg);
    /* the percentage column is the row's own printed mass over the record's own
       tablet weight. Where a document prints a percentage that its own mass and
       weight do not give, the column follows the mass, the printed figure is
       said in words on the row, and the check cell flags it in colour. */
    var _twR=(r.tw!=null?Number(r.tw):(res.tw!=null?Number(res.tw):0));
    /* A CAPSULE'S ROWS ARE TAKEN OVER THE FILL WEIGHT. res.tw is the tablet
       weight and it is 0 on a capsule, so the row's own calculation line divided
       by nothing: "44.40% x 0 mg / 100 = 200 mg", with the right answer beside a
       divisor that was not the basis at all. The fill weight the calculation
       steps already print is that basis, and it is used here for the line only:
       the columns, the check and the derived percentage keep the basis they had,
       so no printed figure moves. */
    var _calcTw=_twR;
    if(!(_calcTw>0)&&label==='fill weight'&&res.fill!=null&&isFinite(Number(res.fill))) _calcTw=Number(res.fill);
    var _derPct=(_twR>0&&dm!=null&&isFinite(Number(dm)))?(Math.round(Number(dm)/_twR*10000)/100):null;
    /* a printed mass is rounded to the places it is printed with, so a figure
       that is 0.05 mg off on a 120 mg tablet is not a disagreement: the check's
       tolerance is what half a unit in the mass's last printed place is worth in
       percentage points on this tablet, and a row is flagged only beyond it */
    /* A row is flagged only when the document's own printed percentage cannot be
       reconciled with its own printed mass at this record's tablet weight. The
       tolerance is what the rounding of the figures on the row can explain: the
       mass to the place it is shown at, the tablet weight to the place it is
       shown at, and a hundredth of a point for the percentage itself. Anything
       beyond that is a real gap in the source and is flagged, not smoothed. */
    var _pc=_pctCols[i]||rowPctCol(dp,dm,_twR);
    var _derPct=_pc.derived, _mis=_pc.mis, _pctMoved=_pc.moved, dpCol=_pc.col;
    /* on a tool-built record the column is the allocated figure, so the column closes */
    if(_toolAlloc&&_toolAlloc[i]!=null) dpCol=_toolAlloc[i];
    sp+=(dpCol!=null?Number(dpCol):0); sm+=(dm!=null?Number(dm):0);
    _pmSum+=Number(fmtMg(dm,res.mgDec))||0;
    var zero=(r.lo!=null&&Math.abs(r.hi-r.lo)<1e-9);
    var sub='';
    if(r.coat && r.wgHi!=null){
      /* a coat is stated as a weight gain on the plain tablet; show the gain
         and what it is worth on the finished tablet, so the row can be read
         against the source without arithmetic */
      var gain=(r.refPct!=null&&r.refPct<100)?(100*r.refPct/(100-r.refPct)):null;
      var single=(r.wgLo!=null&&Math.abs(r.wgHi-r.wgLo)<1e-9);
      sub=(gain!=null?('this formula '+fmt(gain)+'% weight gain ('+f2(r.refPct)+'% of the finished tablet) &middot; '):'')+
          (single?('stored as a single '+fmt(r.wgLo)+'% weight gain ('+f2(r.lo)+'% of the finished tablet)')
                 :('stored as '+fmt(r.wgLo)+'-'+fmt(r.wgHi)+'% weight gain ('+f2(r.lo)+'-'+f2(r.hi)+'% of the finished tablet)'));
    } else if(r.useNote){
      sub='stored range '+bandLo(r)+'-'+bandHi(r)+'% &middot; the row below says why it is not measured against it';
    } else if(r.refOut){
      /* the stored value and the cited range, side by side, on the row */
      sub='this row\'s level '+f2(r.dispPct!=null?r.dispPct:r.refPct)+'%'+_propMark(r,a)+' against '+bandLo(r)+'-'+bandHi(r)+'% ('+bandLabel(r)+') &middot; '+(r.refPct>r.hi?'above it':'below it');
    } else if(r.bandMgLo!=null){
      /* the document gives milligrams per tablet; the row shows its figure and
         the share of this tablet it works out to, so the two can be read together */
      var _bl=fmt(r.bandMgLo), _bh=fmt(r.bandMgHi);
      sub='stored band '+(_bl===_bh?_bl:_bl+'-'+_bh)+' mg on this '+fmt(r.tw)+' mg tablet ('+f2(r.lo)+'-'+f2(r.hi)+'%)';
    } else if(r.lo!=null){
      var rl=bandLo(r), rh=bandHi(r);
      sub=zero?('stored as a single value, '+rl+'%'):('stored range '+(rl===rh?rl:rl+'-'+rh)+'%');
    } else if(r.lo==null&&(srcKind(r.rsrc)==='remainder'||srcKind(r.rsrc)==='noband')){
      var _kn0=srcKind(r.rsrc);
      /* the level this line quotes is the figure the column prints, not a stored
         display copy of it: after the document's printed 2.0% was restored on
         berberine 500, this line still read 1.92% while the row above it read
         2.00%, which is two versions of one row's level on one screen */
      sub=(r.refPct!=null?'this row\u2019s level '+f2(dpCol!=null?dpCol:(r.dispPct!=null?r.dispPct:r.refPct))+'% &middot; ':'')+
          (_kn0==='remainder'?'balancing row: it absorbs the difference to the record\u2019s tablet weight, and no band is claimed for it':'no band is claimed for this row');
    }
    else if(r.kind==='api'){ sub=''; }
    else { sub='no range stated'; }
    if(r.refPct!=null&&!r.refOut&&!r.coat&&r.lo!=null){
      var _shown=(dp!=null?dp:(r.dispPct!=null?r.dispPct:r.pct));
      var _lvl='this row\u2019s level '+f2(_shown)+'%';
      /* RULE 8. A level this tool proposed is marked wherever its number is
         printed. The row's badge says PROPOSAL; the sentence that quotes the
         number has to say it too, or the figure reads as a document's - which
         is what six rows did until this line existed. */
      _lvl+=_propMark(r,a);
      /* the recorded percentage and the percentage the mass works out to are
         not always the same number (a document may print 4.0% against a mass
         rounded to 0.5 mg). One of them is the row's level; the other is said
         out loud with its arithmetic rather than printed as a second, silent
         figure for the same row. */
      var _tw=(r.tw||res.tw||0), _m=(dm!=null?dm:r.mg);
      if(_tw&&_m!=null&&isFinite(_m)){
        var _byMass=Math.round(_m/_tw*10000)/100;
        if(Math.abs(_byMass-_shown)>0.005) _lvl+=' &middot; the stored mass works out to '+f2(_byMass)+'% ('+fmt(_m)+' mg of '+fmt(_tw)+' mg)';
      }
      sub=_lvl+' &middot; '+sub;
    }
    if(_mis){
      sub='at the '+fmt(_twR)+' mg tablet weight, '+fmt(dm)+' mg is '+pct1(_derPct)+'%, against the '+f2(dp)+'% the document prints for this row. The column keeps the '+f2(dp)+'% as printed'+(sub?' &middot; '+sub:'');
    }
    var stat='';
    if(r.kind!=='api'){
      var _k=srcKind(r.rsrc);
      var _nb=(_k==='noband'), _nbShort=_nb?nobandPointer(r.rsrc):'';
      /* rule 4: the sentence below counts the primary band in "inside N of them",
         so the primary band has to print its own verdict too. Without it a row
         with two bands printed one verdict and claimed a count of two. */
      var _pv='';
      if((r.alts||[]).length&&r.refPct!=null&&r.lo!=null&&r.hi!=null){
        var _inPv=(r.refPct>=r.lo-1e-9&&r.refPct<=r.hi+1e-9);
        _pv='<span class="chkpair"><span class="rstat '+(_inPv?'src':'none')+'" data-primarycmp="'+(_inPv?'inside':'outside')+'">this row\u2019s level is '+(_inPv?'inside':'outside')+' it</span></span>';
      }
      stat='<div class="refsub srcgroup" style="margin-top:3px"><span class="chkpair"><span class="rkind '+_k+'" data-kind="'+_k+'">'+esc(kindLabel(_k,r.rsrc,a))+'</span>'+
        '<span class="rstat '+(r.refOut?'none':src.valueCls)+'" data-refsrc="'+esc((r.refOut&&!r.useNote)?(r.refPct>r.hi?'above-cited-band':'below-cited-band'):src.value)+'">value: '+esc((r.refOut&&!r.useNote)?((r.refPct>r.hi?'above':'below')+(/^Handbook of Pharmaceutical Excipients|CN1682720A/.test(String(r.rsrc||''))?' the guideline band':' the band recorded for this row')):src.value)+'</span></span>'+
        '<span class="chkpair">'+( _nb
          ? ('<span class="rstat '+src.rangeCls+'" data-rangesrc="'+esc(src.range)+'" title="'+esc(String(r.rsrc||''))+'">range: \u2013 '+esc(_nbShort)+'</span>')
          : ('<span class="rstat '+src.rangeCls+'" data-rangesrc="'+esc(src.range)+'">range: '+esc(src.range)+'</span>') )+'</span>'+_pv+'</div>';
      var _inP=(r.refPct!=null&&r.lo!=null&&r.refPct>=r.lo-1e-9&&r.refPct<=r.hi+1e-9);
      var _ins=[],_outs=[];
      (r.alts||[]).forEach(function(al){
        var inA=(r.refPct!=null&&r.refPct>=al.lo-1e-9&&r.refPct<=al.hi+1e-9);
        (inA?_ins:_outs).push(al);
        var _ak=srcKind(al.src);
        stat+='<div class="refsub srcgroup" style="margin-top:3px" data-alt="1"><span class="chkpair"><span class="rkind '+_ak+'" data-kind="'+_ak+'">'+esc(kindLabel(_ak,(al&&al.src)||'',a))+'</span>'+
          '<span class="rstat src" data-altrange="'+esc(fmt(al.lo)+'-'+fmt(al.hi))+'">range: '+((String(al.src||'').length>90)?('<span class="cite" data-cite="'+esc(al.src)+'">'+esc(citeLabel((_adp?'the document\'s band, ':'')+al.src))+'</span>'):esc((_adp?'the document\'s band, ':'')+al.src))+'</span></span>'+
          /* a cited figure with no floor is a maximum, not a band, so there is
             nothing to be inside of: the row prints the figure and says nothing
             about whether this proposal clears it */
          (al.lo==null ? '' : '<span class="chkpair"><span class="rstat '+(inA?'src':'none')+'" data-altcmp="'+(inA?'inside':'outside')+'">this row\'s level is '+(inA?'inside':'outside')+' it</span></span>')+'</div>';
      });
      /* the references disagree about this row's figure: say so once, as a
         fact to read. None of them wins and none is merged into another. */
      var _hasCeil2=(r.alts||[]).some(function(al){return al.lo==null;});
      if((r.alts||[]).length && !_hasCeil2 && ((_inP&&_outs.length)||(!_inP&&_ins.length))){
        var _nAll=1+(r.alts||[]).length;
        stat+='<div class="refsub" data-twobands="1" style="margin-top:3px">The '+_nAll+' cited bands for this excipient do not agree about this row\'s level, and it is inside '+
          ((_inP?_ins.length+1:_ins.length))+' of them. That is a fact to read, not a defect: none of the bands has been merged into another, none has been widened, and nothing has been corrected.</div>';
      }
    }
    var chk='';
    if(_mis){
      /* a symbol is not a check a reader can act on: the cell says which two
         printed figures disagree, and the row below says what the arithmetic is */
      chk='<span class="badmark" data-arith="mismatch" title="'+esc('the document prints '+f2(dp)+'% and '+fmt(dm)+' mg for this row; at the '+fmt(_twR)+' mg tablet weight '+fmt(dm)+' mg is '+pct1(_derPct)+'%, so the two printed figures do not agree')+'">the document prints '+f2(dp)+'% and '+fmt(dm)+' mg. At '+fmt(_twR)+' mg, '+fmt(dm)+' mg is '+pct1(_derPct)+'%.</span>';
    } else if(r.unitIssue){
      chk='<span class="badmark">'+esc(r.unitIssue)+'</span>';
    } else if(r.useNote){
      chk='<span class="muted">'+esc(r.useChk||'below the band for the use this row is in')+'</span>';
    } else if(r.refOut){
      var _ck=srcKind(r.rsrc);
      chk='<span class="muted">'+(r.pct>r.hi?'above':'below')+(_ck==='guideline'?' the cited band':(_ck==='patent'?' the band the patent states':(_ck==='manufacturer'?" the manufacturer's recommended band":' the band recorded for this row')))+'</span>';
    } else if(zero){
      chk='<span class="okmark">held at the stored value'+(r.bandMgLo!=null?' ('+f2(r.pct/100*r.tw)+' mg against '+fmt(r.bandMgLo)+' mg)':'')+'</span>';
    } else if(r.lo!=null){
      var inR=(r.pct>=r.lo-1e-6&&r.pct<=r.hi+1e-6);
      var _altIn=0,_altAll=0;
      (r.alts||[]).forEach(function(al){ _altAll++; if(r.refPct!=null&&r.refPct>=al.lo-1e-9&&r.refPct<=al.hi+1e-9) _altIn++; });
      if(inR) chk='<span class="okmark">inside the stored range'+(r.bound?(', at its '+(r.bound==='min'?'minimum':'maximum')):'')+(r.bandMgLo!=null?' ('+f2(r.pct/100*r.tw)+' mg against '+fmt(r.bandMgLo)+'-'+fmt(r.bandMgHi)+' mg)':'')+'</span>';
      else if(r.rounding){ var g=(r.pct>r.hi?r.pct-r.hi:r.lo-r.pct); chk='<span class="okmark">rounding: '+(Math.round(g*100)/100)+' pt over</span>'; }
      else if(_altIn) chk='<span class="muted">outside the first band, inside '+(_altIn===1?'another':'one of the others')+'</span>';
      else if(_altAll) chk='<span class="badmark">outside every cited band</span>';
      else chk='<span class="badmark">outside the stored range</span>';
    } else {
      var _kn=srcKind(r.rsrc);
      chk=(r.kind==='api')?'<span class="muted">active</span>':(_kn==='remainder'?'<span class="muted">balancing row: absorbs the difference to the record\u2019s tablet weight</span>':(_kn==='noband'?'<span class="muted" data-arith="ok" title="'+esc('no band is claimed for this row'+(dm!=null&&_twR>0?'; '+fmt(dm)+' mg of '+fmt(_twR)+' mg is '+f2(Number(dm)/_twR*100)+'%, which is the figure shown':'')+' \u00b7 the reference is '+_nbShort)+'">\u2013</span>':'<span class="muted">-</span>'));
    }
    if(/this level is this tool\'s proposal/i.test(String(r.rsrc||''))) chk='<span class="badmark">proposed level, no document</span>';
    var bandNote='';
    if(r.levelFrom&&!_lvOne) bandNote+='<div class="refsub" data-levelfrom="1" style="margin-top:3px">level from: '+esc(r.levelFrom)+(r.refOut?' &middot; this sits '+(r.pct>r.hi?'above':'below')+' the '+bandLo(r)+'-'+bandHi(r)+'% '+bandLabel(r):'')+'.</div>';
    if(r.refBand) bandNote='<div class="refsub" data-refband="1" style="margin-top:3px;color:#44535d">'+esc(bandPointer(r.refBand))+'</div>';
    if(r.useNote) bandNote+='<div class="refsub" data-usenote="1" style="margin-top:3px">'+esc(r.useNote)+'</div>';
    /* the numbers keep their columns; everything the row explains about its own
       sources hangs below all four of them at full width, so a band sentence
       reads on one or two lines instead of six in a narrow strip */
    var _rn=r.note||'', _disp=r.name;
    /* the note and the state chip come from the same form the card is
       rendering: a capsule row must not carry the tablet row's note */
    var _fr=((label==='fill weight'&&a&&a.capsule&&a.capsule.formula)?a.capsule.formula:((a&&a.formula)||[]));
    if(_fr.length){
      for(var _q=0;_q<_fr.length;_q++){
        var _f=_fr[_q]; if(!_f) continue;
        var _fn=String(_f[0]||''), _base=_fn.replace(/\s*\(.*\)$/,'');
        if(_fn===String(r.name)||(r.kind==='api'&&/active/i.test(String(_f[1]||''))&&(_base===String(r.name)||_base===String(r.name).replace(/\s*\(.*\)$/,'')))){
          if(r.kind==='api') _disp=_fn;
          /* the record's sentence is about the record's own figure ("524 mg of
             dihydrate delivers 500 mg"), so it is printed only where that figure
             is on the row: at another dose it would describe a number the table
             no longer shows */
          if(!_rn&&storedFiguresApply(a)) _rn=_f[4]||'';
          break;
        }
      }
    }
    /* The coating row follows the control, and there is still only one row.
       In-house prints this tool's HPMC film; ready-mix prints the Opadry powder.
       Whichever of the two replaces the record's own row, the note names what the
       record itself stated, so the swap hides nothing. The level and the mass are
       the record's stored figures and are not moved here: changing them would
       re-allocate every other row in the table. Where the tool's own weight gain
       differs from the stored level, the note says so and the coat block below
       builds at the tool's figure. */
    var _coatOv=null;
    if(r.kind!=='api' && /coat|film/i.test(String(r.fn||'')) && _coatRowN===1 && window.COAT && (window.S&&S.form)!=='capsule'){
      var _recName=String(r.name||'');
      var _recReady=/opadry|ready-mix/i.test(_recName);
      var _wantReady=(S.coat!=='inhouse');
      if(_recReady!==_wantReady){
        var _recLine='The record states '+_recName+(dp!=null?(', '+f2(dp)+'% w/w'):'')+'.';
        var _chip='<span class="rkind proposal" data-kind="proposal">this tool\u2019s proposal</span>';
        if(_wantReady){
          _coatOv={name:'Opadry film coat',
            note:'Ready-mix film, bought as a powder, at this tool\u2019s starting level of '+f2(COAT.cosmetic.ready.wg)+'% weight gain from the Colorcon Opadry coating sheet. '+_recLine,
            chip:_chip,
            src:'Colorcon, \u2018Coating Parameters - Aqueous Formulas\u2019, Opadry product sheet (BPSI Holdings LLC, 2011)'};
        } else {
          var _ih=COAT.cosmetic.inhouse;
          var _same=(dp!=null&&Math.abs(Number(_ih.wg)-Number(dp))<=0.005);
          _coatOv={name:'Hypromellose film coat, made in-house',
            note:'This tool\u2019s in-house film: HPMC 5 cPs, PEG 400, titanium dioxide and colourant, made on the line'+
              (_same?(', at the same '+f2(_ih.wg)+'% weight gain this row carries'):(', at its own '+f2(_ih.wg)+'% weight gain; this row keeps the record\u2019s stored '+f2(dp)+'% and the coat block below builds at '+f2(_ih.wg)+'%'))+'. '+_recLine,
            chip:_chip,
            src:'HPMC film-coating study, Table 3 (the in-house recipe)'};
        }
      }
    }
    if(_coatOv){
      _disp=_coatOv.name;
      _rn=_coatOv.note;
      stat='<div class="refsub srcgroup" style="margin-top:3px"><span class="chkpair">'+_coatOv.chip+
        '<span class="rstat none" data-coatsrc="1" title="'+esc(_coatOv.src)+'">source: '+esc(_coatOv.src)+'</span></span></div>';
    }
    var _rnote=(_rn?'<div class="refsub" data-rownote="1" style="margin-top:3px">'+esc(_rn)+'</div>':'');
    /* A percentage this card states on one basis while its source stated it on
       another carries a mark, so a reader who sees 1.75% where the patent says
       1.8% can tell in one glance that the figure was converted, not invented.
       The sentence it points at sits in the row's own detail area, beside the
       row note, because a title attribute is not readable on a phone. */
    var _pbText=((a&&a.pctBasis)||{})[String(_disp)]||null;
    var _pbMark=_pbText?'<sup class="pctbasis" data-pctbasis="1" title="'+esc(_pbText)+'">*</sup>':'';
    /* the row says the state the engine block names, from the same function */
    var _stR2=(_fr.length)?(_fr.filter(function(f){return f&&String(f[0])===String(r.name);})[0]||null):null;
    var _stTag=_stR2?rowStateTag(_stR2,a):'';
    /* the row's badge follows its name: once the tool's recipe stands in this
       row, the record's badge (a patent, a leaflet) would be claiming that
       document for a film it never states */
    if(_coatOv) _stTag='PROPOSAL';
    /* the row is drawn by the one row renderer every composition table uses;
       the columns are this table's own */
    h+=vfCompRow({
      attrs:'class="main'+(i<(res.pcts?res.pcts.length:1)?' act':'')+((r.refOut&&!r.useNote)?' refout':'')+'" data-tw="'+esc(String(_twR))+'" data-der="'+(_derPct==null?'':esc(String(_derPct)))+'" data-printed="'+(dp==null?'':esc(String(dp)))+'"',
      /* only a row with a calculation step of its own carries the trace control:
         an excipient row has no step, and a control that lands on the mass
         balance is not the trace for that row, so it is left off */
            /* every row has a trace it can open: the active row's own arithmetic is
         the drug-loading step, and an excipient row's mg and % are the mass
         balance. Nothing is taken out of the markup, so the printed brief and
         the card text stay exactly what they were. */
      nameHtml:roleTag(r.fn,r.kind)+rowTrace(a,r.kind==='api'?'api':'balance')+esc(_disp)+rowStateChip(_stTag,a,_stR2),
      calc:vfCalcLine({basis:'tablet',tw:_calcTw,pct:dpCol,amount:dm,weightLabel:label,
        twPhrase:((a&&a.totalExcludes)?('the '+fmt(_twR)+' mg sum of the quantified rows, which is not the tablet weight the document prints'):null),
        owner:_colPct,isRemainder:(srcKind(r.rsrc)==='remainder'),mismatch:_mis}),
      cells:[{cls:'num '+_colPct,html:_pbMark+f2(dpCol)},{cls:'num '+_colMg,html:fmtMg(dm,res.mgDec)}],
      tail:chk
    });
    var _det=_rnote+(sub?'<div class="refsub lvl">'+sub+'</div>':'')+bandNote+stat;
    h+='<tr class="det"><td colspan="4">'+_det+'</td></tr>';
  });
  var _excl=a&&a.totalExcludes;
  var _totNote=_excl?'<div class="refsub" data-totalexcludes="1">excludes '+esc(_excl)+', which the document does not quantify, so this total is not the tablet weight</div>':'';
  if(a&&a.totalNote) _totNote+='<div class="refsub" data-totalnote="1">'+esc(a.totalNote)+'</div>';
  /* every percentage this card states on a different basis from the one its
     source printed, collected so the legend under the table names each one with
     both figures: a mark with no sentence a reader can reach is worse than none */
  /* every percentage this card states on a different basis from the one its
     source printed, named here with both figures: the mark in the column is
     useless without a sentence a reader can reach */
  if(a&&a.pctBasis){
    var _leg=[];
    Object.keys(a.pctBasis).forEach(function(k){ _leg.push('* '+k+' \u2014 '+a.pctBasis[k]); });
    if(_leg.length) _totNote+='<div class="refsub" data-pctbasislegend="1">'+_leg.map(esc).join('<br>')+'</div>';
  }
  /* the total percentage is the mass column over the tablet weight, so a record
     whose printed percentages do not add up still totals what its masses weigh;
     where that differs from the displayed column the difference is said, not
     hidden by rounding the column */
  var _massTot=(mb.tw>0&&sm>0&&isFinite(sm))?(Math.round(sm/mb.tw*10000)/100):null;
  /* the reader adds the mass column as it is printed, not as it is stored, and
     four masses rounded to one decimal can miss the tablet weight by a tenth of
     a milligram. Where the printed column does not add to the stored total the
     table says so, and says which column it means. */
  if(Math.abs(_pmSum-sm)>=0.005){
    _totNote+='<div class="refsub" data-mgrounding="1">The printed mass column adds to '+fmt(Math.round(_pmSum*100)/100)+' mg; the underlying masses add to '+fmtMg(sm,res.mgDec)+' mg. The difference is rounding in the printed masses, not a row that went missing.</div>';
  }
  if(_massTot!=null&&Math.abs(_massTot-sp)>0.005){
    _totNote+='<div class="refsub" data-pctrounding="1">The printed rows add to '+f2(sp)+'%; the underlying masses add to '+fmtMg(sm,res.mgDec)+' mg of the '+fmtMg(mb.tw,res.mgDec)+' mg weight, which is '+f2(_massTot)+'%. The difference is rounding in the printed percentages, not a row that went missing.</div>';
  }
  /* the total is the mass column over the tablet weight, as the comment above
     says; printing the sum of the rounded percentages instead made two honest
     records read 99.99%. Where the two differ the table prints the mass total
     and the note below says what the printed column adds to. */
  var _totPct=(_massTot!=null?_massTot:sp);
  h+='<tr class="totrow"><td class="nm">Total'+(_excl?' <span class="muted">of the quantified rows</span>':'')+lockMark('Computed: the printed masses over the '+(label==='fill weight'?'fill weight':'tablet weight')+'.')+'</td><td class="num">'+f2(_totPct)+'</td><td class="num">'+fmtMg(sm,res.mgDec)+'</td><td>'+(function(){
      /* The verdict is decided once, with a tolerance, and the reason is said
         in words: a reader must never have to work out whether 99.90 is
         rounding in the stored percentages or a row that went missing. The
         figures themselves are never rounded to 100.00 to hide it. */
      /* a record with its own total note keeps the note's job, but the verdict
         must not credit the printed figures to the document: after a row is
         converted to this column's basis they are the record's figures, and the
         document's own number is in the legend */
      if(a&&a.totalNote) return '<span class="muted">printed as the record gives it &middot; the record\u2019s printed figures sum to '+f2(sp)+'</span>';
      var _hasTw=(mb.tw!=null), _gap=_hasTw?Math.round((mb.tw-sm)*100)/100:null, _pg=Math.abs(sp-100);
      var _absG=(_gap==null?0:Math.abs(_gap));
      if((! _hasTw || _absG<0.005) && _pg<0.005) return '<span class="okmark">column adds up'+(_toolAlloc?' &middot; the last hundredth was allocated by largest remainder, so the column closes on 100.00':'')+'</span>';
      if(_absG<=0.11 && _pg<=0.11){
        var _w=[];
        var _isDoc=false; try{ _isDoc=(typeof basisInfo==='function'&&basisInfo(a).cls==='published'); }catch(e){}
        /* the printed column is the record's, not the document's: after a row
           is converted to this column's basis the patent's own figure is in the
           legend, so calling the printed figures the document's would be false
           in the one place a reader checks the arithmetic */
        if(_pg>0.005) _w.push('the record\u2019s printed figures sum to '+f2(sp)+', each rounded as its row states it');
        if(_absG>0.005) _w.push('the '+f2(_absG)+' mg is rounding in the stored masses');
        if(_nFlag&&_massTot!=null&&Math.abs(_massTot-sp)>0.005) _w.push('the masses add to '+fmtMg(sm,res.mgDec)+' mg of the '+fmtMg(mb.tw,res.mgDec)+' mg weight, so the exact total is '+f2(_massTot)+' and the column shows '+f2(sp)+' because each row is rounded to two places');
        if(_nFlag&&Math.abs(sp-100)>0.005) _w.push('the '+f2(Math.abs(sp-100))+' is the row flagged above, whose printed percentage its own mass does not give');
        if(_toolAlloc) _w.push('the last hundredth was allocated by largest remainder, so the column closes on 100.00');
        return '<span class="okmark">column adds up &middot; '+_w.join(', and ')+'</span>';
      }
      var _t=[];
      if(_absG>=0.005) _t.push(f2(_absG)+' mg '+(_gap>0?'short':'over'));
      if(_pg>=0.005) _t.push(f2(sp)+'%');
      if(_nFlag&&_massTot!=null&&Math.abs(_massTot-sp)>0.005) _t.push('the masses give '+f2(_massTot)+'% of the '+fmtMg(mb.tw,res.mgDec)+' mg weight');
      return '<span class="badmark">'+_t.join(' and ')+'</span>';
    })()+_totNote+'</td></tr>';
  /* the calculation's own line belongs under the column it describes, inside
     the table and directly below the total row, not at the foot of the block */
  if(_calcState==='pending') h+='<tr class="calcrow" data-calc="pending"><td colspan="4"><span class="muted">percentages: asking the calculation server&hellip; the figures above are the record\u2019s stored ones until it answers</span></td></tr>';
  else if(_calcState==='error') h+='<tr class="calcrow" data-calc="error"><td colspan="4"><span class="badmark">calculation unavailable: the server did not answer, so the figures above are the record\u2019s stored ones and no percentage was computed here</span></td></tr>';
  else if(_calcState==='ok'&&_calcNote) h+='<tr class="calcrow" data-calc="note"><td colspan="4"><span class="muted">'+esc(String(_calcNote))+'</span></td></tr>';
  h+='</tbody></table></div>';
  h+='<p class="small" data-nolegend="1" style="margin:6px 0 0">"value" says where the percentage came from; "range" says which document states the band, and the word beside it says what kind of source that is. '+(anyRsrc
    ? 'Where a row names the document and the clause that states its band, that is written on the row, with the kind of source in one word, and any further reference bands for the same excipient are shown beneath it, each with its own citation, where published sources give different bands. A row marked Remainder or No band for this row carries no band on purpose, and the row says why. A row marked No source claims a band that no document states.'
    : 'No range in this build carries a per-row source, and none is implied.')+
    ' The masses are rounded to the precision shown, and one row can carry a rounding unit so the column closes on the stated weight; '+((_calcState==='ok')?'a row\'s percentage is always its own displayed mass over that weight.':'no percentage was computed on this card, so the percentages above are the record\'s stored figures and not its displayed mass over that weight.')+'</p>';
  return h;
}
function auditBlock(res,rec){
  var a=res.audit||[]; if(!a.length) return '';
  var h='<div class="audit">';
  a.forEach(function(s,si){
    /* the key the row control looks for: the drug-loading step is where a
       composition row's arithmetic is shown */
    var _k=/^Drug loading/i.test(String(s.title||''))?'api':'';
    h+='<div class="astep" data-astep="'+si+'"'+(_k?' data-tstep="'+_k+'"':'')+'><div class="asn">'+s.n+'</div><div class="asb"><div class="ast">'+esc(s.title)+'</div>';
    if(s.eq) h+='<div class="aseq">'+esc(s.eq)+'</div>';
    if(s.sub) h+='<div class="assub">'+esc(s.sub)+'</div>';
    if(s.res) h+='<div class="asres">= '+esc(s.res)+'</div>';
    if(s.note) h+='<div class="asnote">'+esc(s.note)+'</div>';
    /* the head line and the summary tile quote the record's own printed figure;
       this step is this tool's arithmetic on the same masses. Where the two
       differ the step says which is which, because a reader who divides one by
       the other finds the gap and has no way to tell which number is wrong */
    if(/^Drug loading/i.test(String(s.title||''))&&rec&&rec.load!=null&&res.drug!=null&&Math.abs(Number(rec.load)-Number(res.drug))>=0.005){
      h+='<div class="asnote">The card quotes the record\u2019s own figure for this quantity, '+f2(Number(rec.load))+'%, on the head line and in the summary tile. This step is this tool\u2019s arithmetic on the record\u2019s masses and gives '+(Math.round(Number(res.drug)*1000)/1000)+'%. Neither is corrected to the other; the figure the card quotes is the record\u2019s.</div>';
    }
    h+='</div></div>';
  });
  h+='</div>';
  return h;
}
function refCompareBlock(res){
  var r=res.refCmp; if(!r) return '';
  var h='<div class="refcmp">';
  h+='<div class="rcrow"><span>Reference product</span><b>'+fmt(r.refDose)+' '+esc(r.refUnit)+' in '+fmt(r.refTw)+' mg ('+fmt(r.refLoad)+'% w/w)</b></div>';
  h+='<div class="rcrow"><span>This formula</span><b>'+fmt(res.drug)+'% w/w</b></div>';
  h+='<div class="rcrow"><span>Difference</span><b>'+(r.delta>0?'+':'')+fmt(r.delta)+' percentage points</b></div>';
  h+='<div class="rcnote">The reference loading is shown for comparison. It is a property of the reference product at its own dose and its own tablet weight, so it was not used to choose the weight here. If it had been carried, this dose would need a '+fmt(r.twAtRefLoad)+' mg tablet.</div>';
  h+='</div>';
  return h;
}

/* ---------------- provenance ---------------- */
function srcType(name){ return PROV.classify(name); }
function provRowsFor(a){
  var rows=[];
  function add(value,result,origin,status,srcId,date,notes,srcText){
    rows.push({value:value,result:result,origin:origin,status:status,src:srcId,date:date,notes:notes,srcText:srcText||null});
  }
  if(a.user){
    var s0=a.source||'';
    var isUrl=/^https?:\/\//i.test(s0);
    add('API dose for this formula',fmt(a.refDose)+' '+esc(a.doseUnit||'mg'),'user','User-Entered Data',null,null,'Entered by you. Confirm it against the label claim and the certificate of analysis.',s0);
    add('Salt / base factor',esc(apiFactor(a)),'user','User-Entered Data',null,null,'Entered by you, not taken from a source.',s0);
    add('Tablet weight of the reference composition',fmt(a.tw)+' mg','user','User-Entered Data',null,null,'Comes from the percentages you entered and the dose.',s0);
    add('Composition',(a.formula||[]).length+' components','user','User-Entered Data',null,null,esc(a.basis||''),s0);
    add('Tablet weight of this formula','calculated','theoretical','Calculated by this tool',null,null,'From the mass balance above.');
    add('Drug loading of this formula','calculated','theoretical','Calculated by this tool',null,null,'100 x API substance / tablet weight.');
    return rows;
  }
  /* the document the basis sentence names is the one the composition came
     from; the record's first reference is used only when the sentence names
     none, and the row says so. */
  /* the record's first reference is the document its composition came from;
     the traceability row says so, and the pointer is an id */
  var bi=basisInfo(a);
  var src0=(a.refs&&a.refs.length)?a.refs[0]:null;
  var meta=src0!=null?PROV.source(src0):null;
  var st=meta?meta.status:'Unverified / Requires confirmation';
  var org=(bi.cls==='starting')?'literature':'reference';
  var nRows=Math.max(0,(a.formula||[]).length-1);
  add('API dose for this formula',fmt(a.refDose)+' '+esc(a.doseUnit||'mg'),org,st,src0,meta?meta.date:null,'The label claim the stored formula was written for.');
  add('Salt / base factor',esc(apiFactor(a)),'reference','Secondary Database',null,PROV.CHEM_DATE,'Stored with this row, and the number every calculation in this tool applies to the dose. Where the molecular weights in the chemical record do not reproduce it, the Chemical data panel says so on the row itself; the stored factor is the one used.');
  add('Tablet weight of the stored formula',fmt(a.tw)+' mg',org,st,src0,meta?meta.date:null,'Stated or measured for the product the record describes, not calculated here.');
  add('Stored composition',(a.formula||[]).length+' components',org,st,src0,meta?meta.date:null,a.basis||'');
  add('Excipient percentages and their ranges',nRows+' rows',org,'Unverified / Requires confirmation',null,null,
    bi.cls==='starting'
      ? 'A typical starting range written by this tool around the excipient list of the document above. That document lists which excipients the product contains; it does not state these percentages. Where a guideline gives a band for the use, the row names it; a row with no band says why it has none, and none is implied.'
      : rangeSourceNote(a));
  add('Tablet weight of this formula','calculated','theoretical','Calculated by this tool',null,null,'From the mass balance above: it is a consequence of the dose, the excipient ranges and the weight basis you chose.');
  add('Drug loading of this formula','calculated','theoretical','Calculated by this tool',null,null,'100 x API substance / tablet weight. No reference loading was transferred.');
  return rows;
}
/* the ranges around a published formula: named on the row where the record
   says which clause states them, and marked as unsourced where it does not */
function rangeSourceNote(a){
  var rows=(a.formula||[]).slice(1);
  var named=rows.filter(function(r){var k=srcKind(r[8]);return k==='guideline'||k==='patent'||k==='manufacturer'||k==='derived'||k==='paper';}).length;
  var s='The percentages are the published formula\'s own figures as the record states them. ';
  if(named===rows.length) return s+'Every row names the document and the clause that states its band.';
  if(named>0) return s+named+' of the '+rows.length+' rows name the document and the clause that states their band. The other '+(rows.length-named)+' say on the row what their figure is and why no band applies, and none is implied.';
  return s+'No row in this build carries a band from a named document, so no band is implied anywhere in the table.';
}
function provTable(a){
  var rows=provRowsFor(a);
  var h='<table class="provt"><thead><tr><th>Value</th><th>Result</th><th>Origin</th><th>Data status</th><th>Source</th><th>Date</th></tr></thead><tbody>';
  rows.forEach(function(r){
    var m=(r.src!=null)?PROV.source(r.src):null;
    var srcCell=m?('<a href="'+esc(m.url)+'" target="_blank" rel="noopener">'+esc(m.name)+'</a>'):(r.srcText?esc(r.srcText):'<span class="muted">none recorded</span>');
    h+='<tr><td class="nm">'+esc(r.value)+'</td><td>'+r.result+'</td><td>'+originBadge(r.origin)+'</td><td><span class="sstatus '+PROV.statusClass(r.status)+'">'+esc(r.status)+'</span></td><td>'+srcCell+'</td><td>'+(r.date?esc(r.date):'<span class="muted">not recorded</span>')+'</td></tr>';
    if(r.notes) h+='<tr class="pnote"><td></td><td colspan="5">'+esc(r.notes)+'</td></tr>';
  });
  h+='</tbody></table>';
  h+='<p class="small">'+esc(PROV.STATUS_NOTE)+'</p>';
  return h;
}

/* ---------------- formula versions ---------------- */
var VER_KEY10='apiform.v10.versions';
var VERS=[];
try{ VERS=JSON.parse(localStorage.getItem(VER_KEY10)||'[]')||[]; }catch(e){ VERS=[]; }
function versSave(){ try{ localStorage.setItem(VER_KEY10,JSON.stringify(VERS)); }catch(e){} }
function versFor(id){ return VERS.filter(function(v){return v.api===id;}); }
function versAdd(rec){
  rec.id='fver-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6);
  rec.ts=new Date().toISOString();
  VERS.unshift(rec);
  if(VERS.length>400) VERS=VERS.slice(0,400);
  versSave();
  return rec;
}
function versDelete(id){ VERS=VERS.filter(function(v){return v.id!==id;}); versSave(); }

/* ---------------- tablet result, rendered ---------------- */
/* the document's own ingredient list, beside the formula it does not
   quantify: a named ingredient with no amount is never given a row, and an
   ingredient the tool does not formulate is shown as exactly that */
function namedNotQuantifiedBlock(a){
  var n=a&&a.namedNotQuantified; if(!n) return '';
  var h='<div class="msg" style="border:1px solid #d8e0e6;background:#fbfcfd">';
  h+='<b>What the document names, and where each level comes from.</b> '+esc(n.note||'');
  if(n.reasoned&&n.reasoned.length) h+='<div style="margin-top:6px"><b>Level set by this tool from the fill and the coating practice ('+n.reasoned.length+'):</b> '+esc(n.reasoned.join(', '))+'.</div>';
  if(n.proposed&&n.proposed.length) h+='<div style="margin-top:4px"><b>Level is this tool\'s proposal, no document behind it ('+n.proposed.length+'):</b> '+esc(n.proposed.join(', '))+'.</div>';
  h+='</div>';
  return h;
}
/* ---------------- coverage line ----------------
   Printed above the formula on every card, for every API, in one of two
   states. It is the answer to "does this tool know, or does it know one
   thing?", so it comes before the numbers rather than after them. */
function coverageBlock(a){
  if(!a) return '';
  var c=null;
  if(typeof COVERAGE!=='undefined'&&COVERAGE){
    c=COVERAGE[a.id]||null;
    /* an API with more than one documented strength keeps one coverage entry,
       naming the records it covers, so the state is stated once and not once
       per strength */
    if(!c) Object.keys(COVERAGE).forEach(function(k){
      var v=COVERAGE[k];
      if(!c&&v&&(v.records||[]).indexOf(a.id)>=0) c=v;
    });
  }
  var swept=!!(c&&c.state==='swept'&&c.swept_on);
  if(!swept){
    return '<div class="msg warn" data-coverage="not-swept">'+
      '<b>Coverage: no strength sweep.</b> This tool has not searched for the documented strengths of '+esc(a.name)+'. '+
      'What follows is the record it holds, not a statement that no other strength or formulation exists: '+
      'another document may describe this API at a different dose, and nobody has looked yet.</div>';
  }
  /* the list shape: one strength per line, its state as a chip at the start of
     the line, the document after it. Built for one API first, because a layout
     across 47 records that reads worse is worse than a slow one. */
  if(c.layout==='list'){
    var hh='<div class="msg ok" data-coverage="swept" data-covlayout="list">';
    hh+='<div class="covhead">Coverage: swept on '+esc(c.swept_on)+(c.searched?(' in '+esc(c.searched)):'')+'.</div>';
    hh+='<div class="covlist">';
    (c.strengths||[]).forEach(function(x){
      var state=x.state||(x.record?'record':'not-built');
      var chip=state==='nothing'?'<span class="covstate nothing">searched, nothing usable</span>'
              :(state==='not-built'?'<span class="covstate notbuilt">documented, not built yet</span>'
              :(state==='record'?'<span class="covstate onrecord">the record on this tool</span>'
              :'<span class="covstate">no record</span>'));
      hh+='<div class="covrow">'+chip+'<span class="covtx"><span class="covstr">'+esc(x.label||'')+'</span> <span class="covnote">'+(x.note?esc(x.note):'')+'</span></span></div>';
    });
    hh+='</div>';
    if(c.foot) hh+='<div class="covfoot">'+esc(c.foot)+'</div>';
    return hh+'</div>';
  }
  var h='<div class="msg ok" data-coverage="swept"><b>Coverage: swept on '+esc(c.swept_on)+'</b>';
  h+=(c.searched?(' in '+esc(c.searched)):'')+'. ';
  h+='';
  var st=(c.strengths||[]);
  if(st.length){
    /* each strength says which of three things happened to it, in the same
       place: a document gave a formula (the record speaks for itself and
       carries no state word), a document gave no usable formula, or a document
       is documented but not built. "We have not looked" is the API-level state
       above, and the difference between that and "we looked and there is
       nothing" is the whole point of printing this. */
    h+='Strengths searched: '+st.map(function(x){
      var state=x.state||(x.record?'found':'not-built');
      var tag=state==='nothing'?' <span class="covstate nothing">searched, nothing usable</span>'
             :(state==='not-built'?' <span class="covstate notbuilt">documented, not built yet</span>':'');
      return '<b>'+esc(x.label||'')+'</b>'+tag+(x.note?' ('+esc(x.note)+')':'');
    }).join('; ')+'. ';
    if(st.length>1){
      var _allDocs=true;
      st.forEach(function(x){
        /* a strength with no record at all is not "its own record", so the
           sentence can only stand when every strength has one */
        if(!x.record){ _allDocs=false; return; }
        var _r=(window.SRCREC&&window.SRCREC.get)?window.SRCREC.get(x.record):null;
        if(!_r||_r.sourceType!=='published') _allDocs=false;
      });
      h+=_allDocs
        ? 'Each strength is its own record from its own document: they are not merged, scaled or averaged. '
        : 'Where a document gave a composition it is named against its strength in this list, whether or not it is built into a record yet, and no strength is merged, scaled or averaged into another. ';
    }
  }
  if(c.found) h+='<b>Found:</b> '+esc(c.found)+'.';
  return h+'</div>';
}

/* the percentage is the stored value and the milligram is derived from it:
   one number rendered twice, never two rounded copies. Published masses keep
   the document's own figures and are not overwritten. */
/* The record stores each row's percentage and mass as its own figures. The
   printed column is that stored figure, not one recomputed from the other
   column: the card then shows the document's arithmetic as it is, including
   where it does not close. Row identity here is the component name, which is
   the only identity the data carries; two rows sharing a name would collide,
   so the map keeps the last and the caller is told. */
function storedRowMap(a,capsule){
  var m={};
  /* the map follows the form the card is rendering: a capsule card takes the
     capsule formula's own figures, never the tablet's. Reading the tablet rows
     on a capsule card put a tablet percentage against a capsule row, and a row
     that exists only in the tablet formula was lost from the capsule total
     altogether. */
  /* with no flag, follow the form the card is showing: a capsule card takes the
     capsule formula's figures even on a record that also carries a tablet
     composition, and the tablet card takes the tablet's */
  var wantCap=capsule;
  if(wantCap==null) wantCap=!!(typeof window!=='undefined'&&window.S&&window.S.form==='capsule');
  var rows=((wantCap&&a&&a.capsule&&a.capsule.formula)?a.capsule.formula:((a&&a.formula)||[]));
  /* the map is the record's own figures, so it is empty where this request does
     not print them */
  if(!storedFiguresApply(a)) return m;
  rows.forEach(function(r){ if(r&&r[0]!=null) m[String(r[0])]=[r[2],r[3]]; });
  return m;
}
function normaliseRowFigures(res,a){
  if(!res||!res.rows||!a) return res;
  var cls=(basisInfo(a).cls||'');
  if(cls==='published'||cls==='adapted-mass'||a.printedRows) return res;
  /* the stored figures are put over the engine's only where the record's own
     figures are what this request prints. At another dose the table shows the
     allocation, and overwriting it here is what left 524 mg on the card under
     "Active dose: 250 mg". */
  if(!storedFiguresApply(a)) return res;
  var tw=res.tw;
  /* what the record itself stores, by row name: the printed column is the
     record's figure, and the card names any difference from the total rather
     than manufacturing agreement */
  var _st={};
  (a.formula||[]).forEach(function(r){ if(r&&r[0]!=null) _st[String(r[0])]=[r[2],r[3]]; });
  res.rows.forEach(function(r){
    var st=_st[String(r.name)];
    if(!st) return;
    if(st[0]!=null) r.dispPct=Math.round(st[0]*100)/100;
    if(st[1]!=null) r.dispMg=st[1];
  });
  res.mgDec=2;
  res.rows.forEach(function(r){
    if(r.pct==null||!(tw>0)) return;
    /* both columns print what the record holds: the percentage as stored and
       the mass as stored. Neither is derived from the other, because a round
       trip between the two manufactures a disagreement the document does not
       have - on metformin it turned an exact 544.00 into 543.94 */
    /* the percentage column prints the level the record holds, not one this
       tool recomputed from the mass: on metformin that is 91.90/4.00/3.00/1.00,
       which sums to 99.90, and the card says so rather than tidying it to 100 */
    r.dispPct=Math.round((r.refPct!=null?r.refPct:r.pct)*100)/100;
    r.dispMg=(r.mg!=null?r.mg:Math.round(r.pct*tw)/100);
    if(r.refPct!=null) r.refPct=r.dispPct;
  });
  res.mgDec=2;
  return res;
}
/* ---- the specification a product must meet -------------------------------
   A card built from a published composition is not a marketed product, so this
   block says what the monograph requires of the article and, beside each line,
   what this tool can speak to. It never prints a limit as if the tool had
   measured it, and where a monograph is silent the line says so rather than
   borrowing a number from another pharmacopoeia.
   ---------------------------------------------------------------------- */
function specShort(txt){
  var t=String(txt||'');
  if(/Metformin Hydrochloride Tablets monograph/.test(t)) return 'USP-NF, Metformin Hydrochloride Tablets monograph';
  var m=/^(USP-NF <\d+>[^.]*)\./.exec(t);
  if(m) return m[1];
  return t.split('.')[0];
}
/* ---- a method from a public database, with no limit attached -------------
   The USP database publishes conditions and never a Q; the FDA database
   publishes methods and no acceptance criteria for any drug. So this block
   carries conditions and says, in a sentence before the tables, that no limit
   is on this card and where the limit has to come from. There is deliberately
   no Q column: an empty one would read as "no limit applies".
   ---------------------------------------------------------------------- */
/* Every dosage form has its own tests. For a solid oral form this lists the
   tests the form takes and, for each one, whether THIS record carries a source
   for it. Nothing is invented: where the record has no source the line says so,
   and no acceptance criterion is printed here - the record's own specification
   section carries the limits it has. */
function solidTestsBlock(a){
  try{
    var form=String((window.S&&S.form)||'tablet');
    if(!/^(tablet|capsule)$/.test(form)) return '';
    var rows=(a&&a.spec&&a.spec.rows)||[];
    var meth=(a&&a.methods&&a.methods[form])||null;
    var hasDiss=!!(meth&&((meth.usp&&meth.usp.rows&&meth.usp.rows.length)||(meth.fda&&meth.fda.rows&&meth.fda.rows.length)));
    /* the enforceable general tests are dissolution, disintegration and
       uniformity; friability is general information and a tablet test, and the
       row says which it is so a reader does not read information as a
       requirement */
    var defs=[['Dissolution','<711>','a general test'],['Disintegration','<701>','a general test'],['Friability','<1216>','general information, not a requirement; a tablet test, so it does not apply to a capsule'],['Uniformity of dosage units','<905>','a general test'],['Assay','','a specification the record carries where it has one']];
    var h='<div class="specform" style="margin-top:10px"><p class="small"><b>Tests this dosage form takes.</b> A '+esc(form)+' takes the tests below. Each line says whether this record carries a source for it; where it does not, the tool says so rather than filling the gap, and no limit is printed here that the record does not carry.</p><ul class="small" style="margin:6px 0 0;padding-left:18px">';
    defs.forEach(function(d){
      if(form==='capsule'&&d[0]==='Friability') return;
      var hit=null;
      if(d[0]==='Dissolution'){ hit=hasDiss?{src:'the dissolution method on this card'}:null; }
      else {
        var re=new RegExp(d[0].split(' ')[0],'i');
        hit=rows.filter(function(r){ return re.test(String(r.test||'')); })[0]||null;
      }
      h+='<li><b>'+d[0]+'</b>'+(d[1]?' (USP '+d[1]+')':'')+(d[2]?(' &mdash; '+d[2]):'')+': '+
         (hit?('this record carries a source for it'+(hit.src?(' - '+esc(String(hit.src).split('.')[0])):'')):'this tool carries no source for this test on this product')+'</li>';
    });
    return h+'</ul></div>';
  }catch(e){ return ''; }
}
/* one entry per product row. The database entry names the database and its
   size, and carries none of the conditions the card prints beside it, so a
   reader who follows the number lands on an entry that cannot support the
   claim. The row's own entry names the product and the conditions, and takes
   its compilation and retrieval date from the USP data's own source object so
   there is one citation format and not a second one invented here. */
function dissCiteRows(dbName,rows,fields){
  var ref=(typeof USPDISS!=='undefined'&&USPDISS.source)||{};
  var parts=[];
  (rows||[]).forEach(function(r){
    var vals=fields.map(function(f){ var v=r[f]; return String(v==null?'':v).trim(); }).filter(Boolean);
    if(vals.length) parts.push(vals.join(', '));
  });
  var tail=[];
  if(ref.compilation) tail.push(ref.compilation+(ref.compilation_published?(' (published '+ref.compilation_published+')'):''));
  if(ref.retrieved) tail.push('retrieved '+ref.retrieved);
  return dbName+', '+(parts.join('; ')||'no conditions recorded for this product')+(tail.length?(' ('+tail.join('; ')+')'):'');
}
window.dissCiteRows=dissCiteRows;
/* ---- dissolution, as the finished-product tests tab prints it ----
   Two labelled methods, side by side, never merged: the reference method the
   public databases hold for this product, and the method the record's own
   document used, which binds nothing. The heading belongs to the tab and the
   citation belongs to the Sources tab, so neither is printed here: what this
   returns is the method itself, once. */
function methodsBlock(a){
  var all=(a&&a.methods)||{};
  var form=String((window.S&&S.form)||'tablet');
  var m=all[form];
  /* A RELEASE FORM THE DATABASES HAVE NO ROW FOR. They hold one row per product,
     and the row they hold for an enteric-coated, sustained-release or floating
     tablet is usually the plain immediate-release product's. Deleting that row
     would hide that a method exists; printing it bare would hand a single time
     point to a two-stage or multi-point test. So it is printed, it says what it
     is, and the form's own test replaces it. */
  var _fromIR='';
  if(!m&&form!=='tablet'&&typeof isTabletForm==='function'&&isTabletForm(form)&&all.tablet){
    m=all.tablet;
    /* the row is this form's method only when its own product name says so */
    var _rn=ftRowProductName(m);
    if(!_rn||(typeof releaseOfText==='function'&&releaseOfText(_rn)!==ftFormRelease(form))) _fromIR=form;
  }
  var _solidForm=(/^capsule$/.test(form))||(typeof isTabletForm==='function'&&isTabletForm(form));
  if(!m) m={none:'No method for this product and this dosage form was found in either database in this build. That is a statement about what this build matched, not a claim that none exists.'};
  if(m.none&&!_solidForm){
    var _semi=/^(gel|cream|ointment)$/.test(form);
    var _fw=({gel:'a gel',cream:'a cream',ointment:'an ointment'})[form]||('a '+form);
    if(_semi){
      /* HIS §11, AS A TABLE RATHER THAN A PARAGRAPH.
         He asked for the performance tests of a topical semisolid in a structured
         table with five columns - test, applicability, rationale, the USP/FDA
         reference, and whether it is general guidance or product-specific - and
         for a general chapter never to read as a product-specific requirement or
         acceptance criterion. The prose that stood here said the same things in
         one paragraph; it is now one row per test, so a reader can see at a glance
         which rows have a document behind them and which do not.
         NOTHING IS BORROWED BETWEEN ROWS. This record holds USP <1724> and FDA's
         draft IVRT guidance, both for in-vitro release; it holds no reference for
         permeation, physical characterisation or rheology, and those rows say so
         instead of citing the release documents for them. Where a row has no
         document, its kind says "not sourced in this record" rather than choosing
         one of his four categories, because calling something guidance or a
         recommendation without a document behind it is the claim his §15 forbids. */
      var _rows=[
        {t:'In-vitro release (IVRT), diffusion cell',
         a:'This is the performance test for a semi-solid, and the one a topical product is compared on.',
         w:'The rate at which the drug leaves the gel through a membrane, run on diffusion cells and plotted against the square root of time.',
         r:'USP &lt;1724&gt; Semisolid Drug Products &mdash; Performance Tests (a method chapter: equipment and parameters, no limit for any product), and FDA draft guidance FDA-2022-D-1859, October 2022, which states its own status as draft and non-binding.',
         k:'General guidance'},
        {t:'Skin permeation (IVPT)',
         a:'Only where a claim is made about what crosses the skin; it is a different question from how fast the drug leaves the vehicle.',
         w:'Permeation across skin, measured on skin rather than on a synthetic membrane, and not interchangeable with a release rate.',
         r:'No IVPT method or reference is held for this record, and none is taken from the release documents above.',
         k:'Not sourced in this record'},
        {t:'Physical characterisation',
         a:'Appearance, clarity, homogeneity and pH are attributes of this product and are recorded on its own tests and trial form.',
         w:'What the product looks and measures like, as the record\u2019s own tests state it.',
         r:'No reference for a physical-characterisation method is held for this record.',
         k:'Not sourced in this record'},
        {t:'Rheological testing',
         a:'Viscosity is what makes a gel a gel, and this record\u2019s trial form records a viscosity reading and the conditions it was taken under.',
         w:'How the gel flows and recovers: viscosity and yield behaviour, measured on a viscometer or rheometer.',
         r:'No reference for a rheological method is held for this record.',
         k:'Not sourced in this record'}
      ];
      var h2='<div class="msg ok" style="margin:0 0 10px"><b>This record is '+esc(_fw)+', a semi-solid for topical use, so a dissolution method does not apply to it and none is missing.</b> '+
        'Dissolution is the test for a solid oral form that must disintegrate and release its drug in the gut. The performance tests for a semi-solid are below, one row each. '+
        'This tool carries no IVRT method, no release rate, no permeation figure and no acceptance criterion for this product, and none should be read into this card.'+
        '<div class="perfwrap"><table class="perftab"><thead><tr><th>Test</th><th>Applies to this record</th><th>What it is, and why</th><th>USP / FDA reference held</th><th>What kind of information</th></tr></thead><tbody>'+
        _rows.map(function(r){
          var kc=/general guidance/i.test(r.k)?'gen':(/not sourced/i.test(r.k)?'uns':'pro');
          return '<tr><td class="pt">'+r.t+'</td><td>'+r.a+'</td><td>'+r.w+'</td><td>'+r.r+'</td>'+
                 '<td><span class="pk '+kc+'">'+esc(r.k)+'</span></td></tr>';
        }).join('')+
        '</tbody></table></div>'+
        '<p class="small">No row above is a product-specific requirement or an acceptance criterion: the two documents held for this record are general, and the rows with no document say so rather than borrowing one. Published product specifications and product-specific validated methods are held for none of these tests on this card, and no Veraform recommendation is made here beyond naming the tests that apply to the form. '+
        'Sources for the principle: <a href="https://doi.usp.org/USPNF/USPNF_M5695_02_01.html" target="_blank" rel="noopener">USP &lt;1724&gt;</a> and <a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/in-vitro-release-test-studies-topical-drug-products-submitted-andas" target="_blank" rel="noopener">FDA, In Vitro Release Test Studies for Topical Drug Products Submitted in ANDAs</a>. Neither is a method for this product and neither carries a limit for it. It was read on 24 December 2026 and could not be reached again on 26 December 2026, so what this card says about it is one reading.</p></div>';
      return h2;
    }
    return '<div class="msg warn" style="margin:0 0 10px"><b>This tool carries no performance tests for a '+esc(form)+'.</b> '+
      'The tests that apply to it depend on the form and on the route, and this build holds none of them for this form. '+
      'No dissolution line is printed for it, because dissolution is the test for a solid oral form and this is not one.</div>';
  }
  if(m.none){
    return '<p class="small"><b>No method is on file for this product and form, and this record\u2019s method is to be set in-house.</b> '+esc(m.none)+'</p>';
  }
  var h='';
  var u=m.usp;
  if(u&&u.rows&&u.rows.length){
    h+='<div class="ftsub"><div class="ftsubhead">Reference method (USP Dissolution Methods Database, '+esc(String((u.rows[0]&&u.rows[0].n)||'').trim())+' row)</div>';
    h+='<p class="small">'+esc(u.match||'')+'</p>';
    h+='<table class="mbt fmt spect"><thead><tr><th>Database row</th><th>Apparatus</th><th>Speed</th><th>Medium</th><th>pH</th><th class="num">Volume</th><th>Time</th><th>Procedure</th></tr></thead><tbody>';
    u.rows.forEach(function(r){
      h+='<tr><td class="nm">'+esc(r.n)+'</td><td>'+esc(r.app||'-')+'</td><td>'+esc(r.speed||'-')+'</td><td>'+esc(r.med||'-')+'</td><td>'+esc(r.ph||'-')+'</td><td class="num">'+esc(r.vol||'-')+'</td><td>'+esc(r.t||'-')+'</td><td>'+esc(r.proc||'-')+'</td></tr>';
      if(r.exc) h+='<tr class="det"><td colspan="8"><div class="refsub">Exception recorded in the database: '+esc(r.exc)+'</div></td></tr>';
    });
    h+='</tbody></table></div>';
  }
  var f=m.fda;
  if(f){
    if(f.rows&&f.rows.length){
      h+='<div class="ftsub"><div class="ftsubhead">Reference method (FDA Dissolution Methods Database, '+esc(f.rows.map(function(r){ return String(r.n||'').trim(); }).join(', '))+' row)</div>';
      if(f.note) h+='<p class="small">'+esc(f.note)+'</p>';
      h+='<table class="mbt fmt spect"><thead><tr><th>Drug</th><th>Dosage form</th><th>Apparatus</th><th>Speed</th><th>Medium</th><th class="num">Volume</th><th>Sampling</th><th>Row updated</th></tr></thead><tbody>';
      f.rows.forEach(function(r){
        h+='<tr><td class="nm">'+esc(r.n)+'</td><td>'+esc(r.form)+'</td><td>'+esc(r.app||'-')+'</td><td>'+esc(r.speed||'-')+'</td><td>'+esc(r.med||'-')+'</td><td class="num">'+esc(r.vol||'-')+'</td><td>'+esc(r.t||'-')+'</td><td>'+esc(r.upd||'-')+'</td></tr>';
      });
      h+='</tbody></table></div>';
    } else if(f.note){
      h+='<div class="ftsub"><div class="ftsubhead">Reference method (FDA Dissolution Methods Database)</div><p class="small">'+esc(f.note)+'</p></div>';
    }
  }
  if(_fromIR){
    var _fn=(typeof formLabel==='function')?formLabel(_fromIR):_fromIR;
    h='<p class="small" data-formmethod="1" style="margin:0 0 10px"><b>The method below is the immediate-release product\u2019s, not this form\u2019s.</b> '+
      'The databases hold one row per product, and the row they hold for this active is the immediate-release tablet\u2019s method. It is printed because it is what they hold and because removing it would hide that a method exists, and it is named for what it is: '+esc(_fn)+' is judged on the tests in the block at the top of this tab, and none of these conditions is a criterion for it.</p>'+h;
  }
  return h;
}
/* the method the record's own document used, labelled as not binding, and only
   where the document gives one. A paper that names a medium and nothing else
   says that, rather than implying a full method. */
function dissolutionPatent(a){
  var p=(typeof FT_PATENT!=='undefined'&&FT_PATENT&&a&&a.id)?FT_PATENT[a.id]:null;
  if(!p) return '';
  var LAB={medium:'Medium',medium_pH:'Medium pH',speed:'Speed',time:'Time',timepoint:'Time point',
           replicates:'Replicates',result:'Result',spec:'Specification'};
  var h='<div class="ftsub" data-patent="1"><div class="ftsubhead">'+esc(p.label||'Patent method')+' <span class="muted">(the record\u2019s own document; not binding)</span></div>';
  if(p.stated) h+='<p class="small">'+esc(p.stated)+'</p>';
  var keys=Object.keys(p.conditions||{});
  if(keys.length){
    h+='<table class="mbt fmt spect"><thead><tr><th>Condition</th><th>As the document gives it</th></tr></thead><tbody>';
    keys.forEach(function(k){ h+='<tr><td class="nm">'+esc(LAB[k]||k)+'</td><td>'+esc(String(p.conditions[k]))+'</td></tr>'; });
    h+='</tbody></table>';
  }
  if(p.apparatusNote) h+='<p class="small">'+esc(p.apparatusNote)+'</p>';
  if(p.source) h+='<p class="small">Source: '+esc(p.source)+'.</p>';
  return h+'</div>';
}
/* the citation only, for the Sources tab: the database, the product row and the
   date. The conditions are the method, and a method printed twice is the
   duplication this tab had. */
function dissolutionCite(a){
  var all=(a&&a.methods)||{};
  var form=String((window.S&&S.form)||'tablet');
  var m=all[form];
  /* the citation for a release form whose own row the databases do not hold:
     the immediate-release product's row, cited as that row and not as this
     form's (the conditions themselves are in methodsBlock, with the sentence
     that says whose they are) */
  var _fromIR=false;
  if(!m&&form!=='tablet'&&typeof isTabletForm==='function'&&isTabletForm(form)&&all.tablet){
    m=all.tablet;
    var _rn=ftRowProductName(m);
    _fromIR=!(!_rn||(typeof releaseOfText==='function'&&releaseOfText(_rn)===ftFormRelease(form)));
  }
  if(!m) return '';
  var out=[];
  if(m.usp&&m.usp.rows&&m.usp.rows.length){
    out.push(dissCiteRows('USP Dissolution Methods Database, '+String((m.usp.rows[0]&&m.usp.rows[0].n)||'').trim()+' row', m.usp.rows, []));
  }
  if(m.fda){
    if(m.fda.rows&&m.fda.rows.length){
      var _u=m.fda.rows[0]&&m.fda.rows[0].upd;
      /* A RECORD WITH MORE THAN ONE FDA ROW CARRIES EACH ROW'S OWN DATE. The
         database carries a row per dosage form, and a card can now print two of
         them: the plain tablet's, which defers to the guidance, and the orally
         disintegrating tablet's, which states conditions. One date at the end of
         a sentence naming both rows would read as one row's date covering the
         other. Where the dates differ, each row carries its own. */
      var _multi=m.fda.rows.some(function(r){ return String(r.upd||'')!==String(_u||''); });
      out.push('FDA Dissolution Methods Database, '+m.fda.rows.map(function(r){
        var _lab=[r.n,r.form].map(function(x){ return String(x==null?'':x).trim(); }).filter(Boolean).join(', ');
        var _ru=String(r.upd||'').trim();
        return _lab+((_multi&&_ru)?(' (row updated '+_ru+')'):'');
      }).join('; ')+((!_multi&&_u)?(' (row updated '+String(_u)+')'):''));
    } else {
      out.push('FDA Dissolution Methods Database (1,717 rows, recommended methods only, no acceptance criteria for any drug; no conditions for this product)');
    }
  }
  if(!out.length) return '';
  return '<p class="small" data-disscite="1">Dissolution method, as cited'+(_fromIR?', the immediate-release product\u2019s row and not this form\u2019s':'')+': '+out.map(esc).join('. ')+'.</p>';
}
/* ---- the sixth tab: finished-product tests ----
   A dissolution method is a test, not a source record, so it does not live with
   the references, and the tests that go to the bench belong together. Six rows,
   always in this order, always present, each resolving to exactly one state: a
   limit on file, no limit on file, an SOP limit, or not applicable to the form.
   The empty state is designed rather than blank: 53 of 54 records hold no limit,
   and a row that says nothing reads as missing data. A row with no limit of its
   own now carries the general chapter that governs its test and what that chapter
   actually states (see ftChapterHtml below), so the row answers with the method
   or the chapter's own criterion instead of a blank, and says where the product's
   limit would come from. */
var FT_ORDER=[['dissolution','Dissolution'],['assay','Assay'],['uniformity','Uniformity of content'],
              ['hardness','Hardness'],['friability','Friability'],['water','Water content']];
function ftNotApplicable(test,form,a){
  if(test==='friability'||test==='hardness'){
    /* the record's own form, not the one this tool is set to compute: a record
       that states no form must not be told it is one */
    var sf=(a&&a.form!=null)?String(a.form).trim():'';
    return sf?('Not applicable to this form: '+test+' is a tablet test, and the record states its form as '+sf+'.')
             :('Not applicable to this form: '+test+' is a tablet test, and this record states no dosage form.');
  }
  return '';
}
/* A row whose record holds no limit says so, and does not stop there: the
   general chapter that governs the test is printed under it with what the
   chapter itself states. Where the chapter states a criterion it is labelled as
   the chapter's criterion for the test in general, not as this product's
   specification; where it states only the method, the row prints the method and
   says where the limit would come from. FT_CHAPTER is in build/finished-tests.js,
   each entry transcribed from the chapter with its official date and section. */
var FT_NO_LIMIT='No limit is on this record for this test.';
/* A record's dissolution limit is sometimes on file already: the USP dissolution
   block (build/uspdiss.js) carries the monograph's Q with the test it belongs to.
   Where it does, the row must not say the limit is missing - it says where the
   limit is printed. The Q itself is not repeated here: that block owns it, with
   its test name and its strength caveats. */
var FT_Q_ELSEWHERE='No limit is on this record\u2019s own specification for this test. The monograph\u2019s Q is printed in the USP dissolution block at the foot of this tab, with the test it belongs to, and is not repeated here.';
function ftUspLimitElsewhere(a){
  try{
    if(typeof uspEntry!=='function') return false;
    var e=uspEntry(a); if(!e) return false;
    return ((e.tests||[]).length>0)||((e.profile||[]).length>0);
  }catch(e){}
  return false;
}
function ftChapterEntry(test){
  if(typeof FT_CHAPTER==='undefined'||!FT_CHAPTER) return null;
  return FT_CHAPTER[test]||null;
}
function ftChapterHtml(test,form,ownLimit){
  var c=ftChapterEntry(test); if(!c) return '';
  /* The chapter is a document under the row, so it takes a number where it is
     named and its full entry goes to the record's reference list. It printed the
     whole citation inline, which is the one thing this rule does not allow: the
     line keeps the chapter's number and title, the number resolves to the entry,
     and the retrieval detail lives there. */
  var _ftcite=c.num?('USP-NF '+String(c.num)+' '+String(c.title)+', '+String(c.kind)+', official as of '+String(c.official)+', in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026), '+String(c.section)):'';
  var _ftdoc=c.num?('<span class="cite" data-cite="'+esc(_ftcite)+'">'+esc('USP-NF '+c.num+' '+c.title)+'</span>'):'';
  var h='<div class="ftchap" data-chapter="'+esc(c.num||'none')+'" style="margin:8px 0 0;padding:2px 0 2px 10px;border-left:3px solid var(--line)">';
  if(!c.num){
    h+='<p class="small" style="margin:0 0 4px">'+esc(c.states)+'</p>';
  } else if((c.forms||[]).indexOf((typeof isTabletForm==='function'&&isTabletForm(form))?'tablet':form)<0){
    h+='<p class="small" style="margin:0 0 4px"><b>'+_ftdoc+'</b> <span class="muted">('+esc(c.kind)+')</span> '+esc(c.outside)+'</p>';
    return h+'</div>';
  } else {
    h+='<p class="small" style="margin:0 0 4px"><b>'+_ftdoc+'</b> <span class="muted">('+esc(c.kind)+'; '+esc(c.section)+')</span></p>';
    if(c.criterion){
      h+='<p class="small" style="margin:0 0 4px"><b>The chapter\u2019s own criterion (not a specification for this product):</b> '+esc(c.criterion)+'</p>';
    }
    if(c.states){
      h+='<p class="small" style="margin:0 0 4px">'+(c.criterion?'':'<b>The chapter sets no limit of its own.</b> ')+esc(c.states)+'</p>';
    }
  }
  if(!ownLimit&&c.limitFrom) h+='<p class="small" style="margin:0 0 4px">'+esc(c.limitFrom)+'</p>';
  return h+'</div>';
}
/* A record can carry a test the six rows do not name. Where this build holds the
   general chapter for it, the row carries the chapter's own statement the same
   way the six do: disintegration is the one such test a record holds today. */
function ftExtraKey(r){
  var t=String((r&&r.test)||'');
  if(/^disintegration/i.test(t)) return 'disintegration';
  if(/^microbial/i.test(t)) return 'microbial';
  return '';
}
function ftRowHtml(test,label,r,form,solid,a,absence){  var h='<div class="ftrow" data-test="'+esc(test)+'" style="padding:10px 0;border-top:1px solid var(--line)">';
  h+='<div style="font-weight:600;margin-bottom:4px">'+esc(label)+'</div>';
  var na=solid?'':ftNotApplicable(test,form,a);
  /* a chapter that is not written for this form explains itself, and the row
     does not also claim a limit is missing: on a gel the two sentences would
     contradict each other. */
  var _ch=ftChapterEntry(test);
  /* the chapters name "tablet" and "capsule"; an enteric-coated, sustained-
     release or floating tablet is the tablet they are written for, so it reads
     the chapter rather than being told the chapter does not apply to it */
  var _fam=(typeof isTabletForm==='function'&&isTabletForm(form))?'tablet':form;
  var _outOfForm=!!(_ch&&_ch.num&&(_ch.forms||[]).indexOf(_fam)<0);
  if(na){
    h+='<p class="small" style="margin:0">'+esc(na)+'</p>';
  } else if(!r){
    /* an absence the monograph was read for says why it is blank; without one
       the row falls back to the chapter, which is the honest answer for a test
       nobody has read for this record yet */
    if(!_outOfForm) h+='<div>'+esc(absence||((test==='dissolution'&&ftUspLimitElsewhere(a))?FT_Q_ELSEWHERE:FT_NO_LIMIT))+'</div>';
    h+=ftChapterHtml(test,form,false);
  } else if(r.sop){
    h+='<div>'+esc(r.limit||FT_NO_LIMIT)+'</div>';
    h+='<p class="small" style="margin:4px 0 0"><span class="cite">In-house SOP'+
       (r.sopVersion?esc(', version '+r.sopVersion):', version not stated')+
       (r.sopDate?esc(', '+r.sopDate):', date not stated')+'</span> \u00b7 a house limit, not a compendial one</p>';
    h+=ftChapterHtml(test,form,!!r.limit);
  } else {
    h+='<div>'+esc(r.limit||FT_NO_LIMIT)+'</div>';
    if(r.src) h+='<p class="small" style="margin:4px 0 0"><span class="cite" data-cite="'+esc(r.src)+'">'+esc(specShort(r.src))+'</span></p>';
    h+=ftChapterHtml(test,form,!!r.limit);
  }
  if(test==='dissolution'){
    h+=methodsBlock(a);
    h+=dissolutionPatent(a);
  }
  return h+'</div>';
}
/* What release a form is, and what release a database row's product name says
   it is. The two are compared before the tab calls a row "the immediate-release
   product's": on diclofenac the row the database holds IS the delayed-release
   product's, and saying otherwise would contradict the row printed beside it. */
function ftFormRelease(form){
  if(form==='tablet_ec') return 'delayed';
  if(form==='tablet_sr'||form==='tablet_er') return 'extended';
  if(form==='tablet_gr') return 'gastro-retentive';
  return 'immediate';
}
function ftRowProductName(m){
  try{
    if(!m) return '';
    var r=(m.usp&&m.usp.rows&&m.usp.rows[0])||(m.fda&&m.fda.rows&&m.fda.rows[0])||null;
    if(r&&r.n) return String(r.n);
    if(r&&r.form) return String(r.form);
  }catch(e){}
  return '';
}
/* ---- the tests this release form adds -----------------------------------
   FT_FORM (build/finished-tests.js) holds the rows each release form adds to the
   six every solid oral form takes. This prints them, and it decides one thing
   per row: whether the record's own document already states that test. Where it
   does, the row prints the document's position and says the form adds no
   criterion to it - a form default never overwrites a documented figure, and the
   row says why rather than going quiet. Where it does not, the row says where
   the limit would come from and supplies none.

   The test is documented when the monograph's Q is printed elsewhere on this tab
   and the record's own dissolution row is not itself the sentence that says the
   monograph does not describe this form. That is the same fact the rows above
   are built from, read once, so the two cannot disagree. */
function ftFormTestsHtml(a,form,by){
  var f=(typeof FT_FORM!=='undefined'&&FT_FORM)?FT_FORM[form]:null;
  if(!f||!f.rows||!f.rows.length) return '';
  var _docDiss=false;
  try{
    _docDiss=ftUspLimitElsewhere(a)&&!/sets no limit for this record/i.test(String((by&&by.dissolution&&by.dissolution.limit)||''));
  }catch(e){ _docDiss=false; }
  var h='<div class="ftform" data-formtests="'+esc(form)+'" style="margin:0 0 16px;padding:0 0 12px;border-bottom:2px solid var(--line)">';
  /* the heading says what this block is for this record, not only what it is:
     "Tests this form adds" under a form name told a reader nothing about why
     these rows and not the six below matter here */
  h+='<div style="font-weight:600;margin-bottom:4px">'+esc(f.head)+'</div>';
  h+='<p class="small" style="margin:0 0 10px"><b>'+esc(f.label)+'.</b> '+esc(f.intro)+'</p>';
  if(_docDiss){
    h+='<p class="small" data-docwins="1" style="margin:0 0 10px"><b>This record\u2019s own document states the dissolution test for this form, so the form adds no criterion to it.</b> '+
       'The stages and the Q the monograph prints are in the dissolution row below and in the dissolution block at the foot of this tab, exactly as the document gives them. Nothing here replaces a figure the document states, and no form default is applied over one.</p>';
  }
  f.rows.forEach(function(r){
    h+='<div class="ftrow" data-formtest="'+esc(r.key)+'" style="padding:10px 0;border-top:1px solid var(--line)">';
    h+='<div style="font-weight:600;margin-bottom:4px">'+esc(r.label)+'</div>';
    h+='<div>'+esc(r.method)+'</div>';
    if(!(r.docKey==='dissolution'&&_docDiss)) h+='<p class="small" style="margin:4px 0 0">'+esc(r.limitFrom)+'</p>';
    h+='</div>';
  });
  return h+'</div>';
}
function finishedTestsBlock(a){
  var form=String((window.S&&S.form)||'tablet');
  /* a tablet is a tablet whatever its release: the six tests, the tablet rows
     and the chapters written for a tablet all still apply, and ftNotApplicable
     must not call hardness and friability "not applicable" on an enteric-coated
     or a matrix tablet */
  var solid=(/^capsule$/.test(form))||(typeof isTabletForm==='function'&&isTabletForm(form));
  var sp=(a&&a.spec)||{}, rows=sp.rows||[], absent={};
  /* the record's own specification wins where it holds one; otherwise the
     monograph rows read for this record (build/monograph-specs.js), with the
     absences that monograph was read for */
  var fromMono=false;
  if(!rows.length&&typeof MONOSPEC!=='undefined'&&MONOSPEC&&a&&MONOSPEC[a.id]){
    rows=MONOSPEC[a.id].rows||[]; absent=MONOSPEC[a.id].absent||{}; fromMono=true;
  }
  var used=[];
  function take(re){ for(var i=0;i<rows.length;i++){ if(used.indexOf(i)<0&&re.test(String(rows[i].test||''))){ used.push(i); return rows[i]; } } return null; }
  var by={};
  by.dissolution=take(/^dissolution/i);
  by.assay=take(/^assay/i);
  by.uniformity=take(/^uniformity/i);
  var both=take(/hardness[\s\S]*water|water[\s\S]*hardness/i);
  by.hardness=both||take(/hardness/i);
  by.water=both||take(/water/i);
  by.friability=take(/^friability/i);
  var extras=[];
  rows.forEach(function(r,i){ if(used.indexOf(i)<0) extras.push(r); });
  /* a test the monograph was read for and does not set still gets its line, so
     the absence is printed where the test would have been */
  if(absent.impurities&&!rows.some(function(r){ return /impurit|degradation/i.test(String(r.test||'')); })){
    extras.push({test:'Organic impurities',limit:absent.impurities});
  }
  var any=FT_ORDER.some(function(p){ return by[p[0]]; });
  var h='<div class="ftblock" data-tests="1">';
  /* THE FORM'S OWN TESTS COME FIRST. On a sustained-release or a floating
     tablet they are the tests the record is actually judged on, and at the foot
     of this tab they sat under the six shared rows, the dissolution block, the
     monograph references and the assay: the tab said "sustained release" and
     then put the sustained-release tests out of sight. They sit directly under
     the intro sentence now, and the six shared rows follow in their own order. */
  h+=ftFormTestsHtml(a,form,by);
  h+='<p class="small">Six tests, always in this order. Each row reads as a test, its limit, and where that limit comes from. A row whose record holds no limit says so, and under it the general chapter that governs the test is printed with what the chapter itself states: where the chapter states a criterion it is printed and labelled as the chapter\u2019s criterion for the test in general, not as this product\u2019s specification, and where the chapter gives only the method the row prints the method and leaves the limit to the monograph for this product or to your SOP. A method is what a laboratory runs and a limit is what a specification sets, so the method sits under Dissolution and the limit sits in the row; this tool computes the mass balance and the drug load, not a release figure.</p>';
  /* A monograph belongs to a marketed article. On a record that is a proposal,
     the article is one the formula might become and nobody has made, so the
     limits are introduced as the target the formula would have to meet, never as
     a result it has. A published record keeps its own sentence. */
  var _proposal=false;
  if(fromMono){
    var _cls=''; try{ _cls=(basisInfo(a)||{}).cls||''; }catch(e){ _cls=''; }
    _proposal=(_cls!=='published'&&_cls!=='docgap');
    if(_proposal){
      h+='<p class="small" data-monolabel="1">This record is a starting formula, not a marketed product. The limits below are the monograph\u2019s for the marketed article this formula would have to become, and nothing on this card says the formula meets them. They are printed so the target is visible, not as a result.</p>';
    }
  }
  /* one caveat, not two: the proposal sentence above already says the limits are a
     target and not a result, and the paragraph at the top of the tab already says
     a chapter's own criterion is the chapter's. The box below is for the records
     that get neither, so it does not print on top of the proposal sentence. */
  if(!any&&!_proposal){
    h+='<div class="msg warn" style="margin:0 0 10px">This record holds no finished-product limit of its own. Each of the six tests is listed below with the general chapter that governs it and what that chapter states. Nothing printed here is this product\u2019s specification: a limit labelled as the chapter\u2019s own criterion belongs to the chapter and to the test in general, and this product\u2019s limit comes from its monograph or from your SOP.</div>';
  }
  FT_ORDER.forEach(function(p){ h+=ftRowHtml(p[0],p[1],by[p[0]],form,solid,a,absent[p[0]]||''); });
  if(extras.length){
    h+='<div class="ftrow" style="padding:10px 0;border-top:1px solid var(--line)"><div style="font-weight:600;margin-bottom:4px">Other tests this record carries</div>';
    extras.forEach(function(r){
      h+='<div>'+esc(String(r.test||''))+'</div><div>'+esc(r.limit||FT_NO_LIMIT)+'</div>';
      if(r.src) h+='<p class="small" style="margin:4px 0 0"><span class="cite" data-cite="'+esc(r.src)+'">'+esc(specShort(r.src))+'</span></p>';
      /* only where the row is blank: a row that already states its position on the
         chapter would carry the same citation twice on one line */
      var _ek=ftExtraKey(r);
      /* a row that holds a limit still gets the chapter that governs it, the way
         the six rows do; the microbial row is the first of these to carry one */
      if(_ek==='microbial') h+=ftChapterHtml(_ek,form,!!r.limit);
      else if(_ek&&!r.limit) h+=ftChapterHtml(_ek,form,false);
      if(r.keep&&r.say) h+='<p class="small" style="margin:4px 0 0">'+esc(specSayForForm(r.say,a))+'</p>';
    });
    h+='</div>';
  }
  return h+'</div>';
}
window.methodsBlock=methodsBlock;
/* A row's sentence can carry a figure computed for the form that has a
   composition. On a form without one the figure is not this form's, and printing
   it as if it were computed here is the same defect as borrowing a limit. The
   sentence is corrected in the renderer; the record is left alone. */
function specSayForForm(txt,a){
  var t=String(txt||'');
  var f='';
  try{ f=String((typeof S!=='undefined'&&S&&S.form)||''); }catch(e){}
  if(!/_(er|sr|xr)$/i.test(f)) return t;
  return t.replace(/The tool computes the dose as a share of the unit weight \(([\d.]+)% here\)[^.]*\./i,
    'This form has no composition with quantities, so the tool cannot compute the dose as a share of a unit weight for it: that share is what decides whether weight variation is permitted, and the $1% belongs to the form whose composition it is, not to this one.');
}
function specBlock(a){
  var sp=a&&a.spec; if(!sp||!sp.rows||!sp.rows.length) return '';
  /* the monograph this record holds is written for one article, and on another
     form its limits are not that form's. That warning lives in the card itself,
     right under the sentence about the label (see formCard in app.js): inside
     this collapsed section it was a footnote to a table the reader might never
     open. The table stays here; the warning does not. */
  var h='';
  h+='<details class="spec" data-spec="1"><summary>Specification: every test, its limit, and what this tool cannot tell you</summary><div class="body">';
  h+='<p class="small">'+esc(sp.scope)+'</p>';
  /* the sentence rides inside the table, as its first row: hoisted or not, it
     cannot be separated from the limits it warns about */
  h+='<table class="mbt fmt spect"><thead><tr><th>Test</th><th>Limit</th><th>Source</th><th>What this tool can say</th></tr></thead><tbody>';
  sp.rows.forEach(function(r){
    /* the chip is the verdict. The sentence is printed only where it says
       something the chip cannot: what the tool derives from the figures, what
       it refuses to predict, or where a number on this card comes from. */
    var tag=(r.tool==='no')?'<span class="muted">measurement only</span>':((r.tool==='partly')?'<span class="okmark">partly</span>':'<span class="okmark">computed</span>');
    var say=(r.keep&&r.say)?(' '+esc(specSayForForm(r.say,a))):'';
    h+='<tr><td class="nm">'+esc(r.test)+'</td><td>'+esc(r.limit)+'</td>'+
       '<td><span class="cite" data-cite="'+esc(r.src)+'">'+esc(specShort(r.src))+'</span></td>'+
       '<td>'+tag+say+'</td></tr>';
  });
  h+='</tbody></table>';
  var d=sp.dissolution;
  if(d){
    h+='<div class="wgh" style="margin-top:12px">Dissolution: there is no single Q</div>';
    h+='<p class="small">'+esc(d.rule)+'</p>';
    h+='<p class="small"><b>1. The compendial tests, with their Q from the monograph.</b></p>';
    h+='<table class="mbt fmt spect"><thead><tr><th>Test</th><th>Apparatus</th><th>Medium</th><th>Time</th><th class="num">Q</th><th>Detection</th></tr></thead><tbody>';
    (d.tests||[]).forEach(function(t){
      h+='<tr><td class="nm">'+esc(t.n)+'</td><td>'+esc(t.app)+'</td><td>'+esc(t.med)+'</td><td>'+esc(t.t)+'</td><td class="num"><b>'+esc(t.q)+'</b></td><td>'+esc(t.det)+'</td></tr>';
    });
    h+='</tbody></table>';
    if(d.uspDb){
      h+='<p class="small"><b>2. The same conditions in the USP dissolution methods database, which carries no Q.</b> <span class="cite" data-cite="'+esc(d.uspDb.src)+'" data-cite-rows="'+esc((d.uspDb.rows||[]).map(function(r){return [r.n,r.app,r.med,r.t,r.det].map(function(x){return String(x==null?'':x).trim();}).filter(Boolean).join(', ');}).join('|'))+'">USP Dissolution Methods Database</span> '+esc(d.uspDb.note)+'</p>';
      h+='<table class="mbt fmt spect"><thead><tr><th>Database row</th><th>Apparatus</th><th>Medium</th><th>Time</th><th>Detection</th></tr></thead><tbody>';
      (d.uspDb.rows||[]).forEach(function(t){
        h+='<tr><td class="nm">'+esc(t.n)+'</td><td>'+esc(t.app)+'</td><td>'+esc(t.med)+'</td><td>'+esc(t.t)+'</td><td>'+esc(t.det)+'</td></tr>';
      });
      h+='</tbody></table>';
    }
    if(d.fda){
      h+='<p class="small"><b>3. A recommended method from the FDA database, which is not a requirement and sets no limit.</b> <span class="cite" data-cite="'+esc(d.fda.src)+'" data-cite-rows="'+esc((d.fda.rows||[]).map(function(r){return [r.n,r.app,r.t].map(function(x){return String(x==null?'':x).trim();}).filter(Boolean).join(', ');}).join('|'))+'">FDA Dissolution Methods Database</span> <span class="cite" data-cite="'+esc(d.fda.src2)+'">FDA dissolution guidance (2018)</span> '+esc(d.fda.note)+'</p>';
      h+='<table class="mbt fmt spect"><thead><tr><th>Row</th><th>Apparatus and speed</th><th>Medium</th><th>Criteria the guidance states</th><th>Status</th></tr></thead><tbody>';
      (d.fda.rows||[]).forEach(function(t){
        h+='<tr><td class="nm">'+esc(t.n)+'</td><td>'+esc(t.app)+'</td><td>'+esc(t.med)+'</td><td>'+esc(t.t)+'</td><td>'+esc(t.det)+'</td></tr>';
      });
      h+='</tbody></table>';
    }
    if(d.compare) h+='<p class="small" data-disscompare="1"><b>Where the two disagree, and why it matters.</b> '+esc(d.compare)+'</p>';
  }
  h+='<p class="small">What this tool computes is the mass balance and the drug load. It cannot predict dissolution, disintegration, assay, impurities, friability or uniformity, and it prints no predicted value for any of them. A specification is met by a measurement on a batch, and this card is not that measurement.</p>';
  h+='</div></details>';
  return h;
}
window.specBlock=specBlock;
function tabletResultHTML(res,a,list){
  res=normaliseRowFigures(res,a);
  var h='';
  h+=briefBar(a);
  h+=maillardBlock(a);
  h+=dataFlagBlock(res);
  h+=warnGroups(res);
  if(!res.ok){
    if(res.interval) h+='<div class="interval"><b>Tablet weights these constraints allow:</b> '+fmt(res.interval.lo)+' mg to '+(res.interval.hi==null?'no upper bound':fmt(res.interval.hi)+' mg')+
      '<br><span class="small">Lower bound set by '+esc(res.interval.lbWhy)+'. Upper bound set by '+esc(res.interval.ubWhy||'nothing')+'.</span></div>';
    h+=outOfRangeBlock(a);
    h+='<div class="refuse">No formula is printed for this request. The arithmetic above says why. The tablet weight can be set in the controls above, and every other input is editable in the Formula studio.</div>';
    h+='<div class="studiobar"><button type="button" class="tbtn primary" data-studio="'+esc(a.id)+'">Formula studio</button><span class="small">Change the weight basis, the drug loading range or any excipient range, and watch the mass balance.</span></div>';
    return h;
  }
  h+=basisBlock(a);
  h+=namedNotQuantifiedBlock(a);
  /* a weight the reader set does not become a formula: the rows below are the
     record's own figures, so the head may not print "Formula for 1100 mg" above
     rows that add up to 544. It prints the readout and the record's own figures
     instead, and says which is which. */
  var _recTw0=(a.tw!=null?Number(a.tw):null);
  var _myTw0=(window.S&&S.tw!=null)?Number(S.tw):null;
  var _twDiff=(_myTw0!=null&&_recTw0!=null&&Math.abs(_myTw0-_recTw0)>0.005);
  var _recLoad=(function(){ var r=(a.formula||[]).filter(function(x){return /^active$/i.test(String(x[1]||''));})[0]; return r?(Number(r[2])||null):null; })();
  /* the drug load the head prints is the one the table's rows print: the record's
     own figures. Printing the recomputed load here would put 91.91% in the head
     and 91.90% on the row it describes. */
  var _dispRec=false;
  var _dispLoad=(function(){
    var st={}; try{ st=storedRowMap(a)||{}; }catch(e){ st={}; }
    var sum=null;
    (res.rows||[]).forEach(function(r){
      var isAct=(r.kind==='api')||(a.formula||[]).some(function(f){return String(f[0])===String(r.name)&&/^active$/i.test(String(f[1]||''));});
      if(!isAct) return;
      var v=st[String(r.name)];
      if(v&&v[0]!=null) _dispRec=true;
      var p=(v&&v[0]!=null)?v[0]:(r.dispPct!=null?r.dispPct:r.pct);
      if(p!=null&&isFinite(p)) sum=(sum==null?0:sum)+Number(p);
    });
    return (sum!=null?sum:(res.dispDrug!=null?res.dispDrug:res.drug));
  })();
  var _apiSum=(function(){ var sum=0, any=false;
    /* the claim is the label's number: the drug load is on the substance mass,
       so each claim is multiplied by the salt factor the engine uses */
    [['dose',null],['dose2','api2'],['dose3','api3']].forEach(function(p){
      if(p[1]&&!(window.S&&S[p[1]])) return;
      var v=Number(window.S&&S[p[0]]); if(isFinite(v)&&v>0){
        var _r=(p[1]&&window.byId&&byId[S[p[1]]])?byId[S[p[1]]]:a;
        var _f=Number(_r&&_r.factor); if(!isFinite(_f)||_f<=0) _f=1;
        sum+=v*_f; any=true;
      }
    });
    return any?sum:null; })();
  var _loadAt=(_apiSum!=null&&_myTw0!=null&&_myTw0>0)?(_apiSum/_myTw0*100):null;
  var _headLead='<b>Formula for '+fmtMg(res.tw,res.mgDec)+' mg per tablet'+lockMark('Computed: the tablet weight this tool solved for from the constraints and the basis.')+'</b><br>Tablet weight <b>'+fmtMg(res.tw,res.mgDec)+' mg</b>'+lockMark('Computed, not typed: change it in the studio.')+' \u00b7 drug load <b>'+f2(_dispLoad)+'%</b>'+lockMark(_dispRec?'The record\u2019s own printed figure, the sum of its active rows; the calculation steps below show this tool\u2019s arithmetic on the same masses.':'Computed: API mass over tablet weight.')+
    (_twDiff?(' \u00b7 <span class="small">your '+fmt(_myTw0)+' mg is a readout'+( _loadAt!=null?(': at that weight the drug load would be '+f2(_loadAt)+'%'):'')+', and nothing on this card is rebuilt to it</span>'):'');
  h+='<div class="formula-head"><div class="fh-top">'+basisBadge(a)+'<span class="fh-basis">calculated by this tool &middot; weight basis: '+esc(twWho(a)==='rowsum-doc'?'this record\u2019s row sum; the document prints '+fmt(a.twDoc)+' mg':(res.basis==='min'?'smallest weight the constraints allow':(res.basis==='load'?'target drug loading':'target tablet weight')))+'</span></div>'+
     _headLead+
     (list.length?' \u00b7 API total <b>'+fmt(res.totalMg)+' mg</b>'+lockMark('Computed: the sum of the APIs.'):'')+'</div>';
  h+=mbStrip(res,'tablet weight',a);
  h+=mbBlock(res,'tablet weight',a);
  h+=layersFromTable(mbTable(res,'tablet weight',a),a);
  /* the engine on a tablet: built from the same result the table above is
     printed from, so the two cannot disagree about a figure */
  try{ h+=proposalTabletBlock(a,res); }catch(e){}
  try{ h+=finishedTestsBlock(a); }catch(e){}
  try{ h+=dissolutionCite(a); }catch(e){}
  h+='<div class="stack2">';
  h+='<details open><summary>Calculation steps</summary><div class="body">'+auditBlock(res,{load:_dispLoad})+'</div></details>';
  h+='<details><summary>Reference product, for comparison</summary><div class="body">'+refCompareBlock(res)+'</div></details>';
  h+='<details><summary>Saved versions ('+versFor(a.id).length+')</summary><div class="body" id="verList">'+versListHTML(a.id)+'</div></details>';
  h+='<details><summary>Sources and data status</summary><div class="body">'+provTable(a)+'</div></details>';
  h+='</div>';
  h+='<div class="studiobar"><button type="button" class="tbtn primary" data-studio="'+esc(a.id)+'">Formula studio</button><span class="small">Change the weight basis, the drug loading range or any excipient range, and watch the mass balance.</span></div>';
  return h;
}
function versListHTML(id){
  var vs=versFor(id);
  if(!vs.length) return '<p class="small">Nothing saved yet. Saving a version keeps the inputs and the result together, so a formula you were working on can be recovered exactly.</p>';
  var h='<table class="verst"><thead><tr><th>Saved</th><th>Origin</th><th class="num">Tablet</th><th class="num">Load</th><th>Note</th><th></th></tr></thead><tbody>';
  vs.forEach(function(v){
    h+='<tr><td>'+esc(v.ts.slice(0,16).replace('T',' '))+'</td><td>'+originBadge(v.origin)+'</td><td class="num">'+(v.tw==null?'-':fmt(v.tw)+' mg')+'</td><td class="num">'+(v.drug==null?'-':fmt(v.drug)+'%')+'</td><td>'+esc(v.note||'')+'</td><td><button type="button" class="mini" data-verload="'+esc(v.id)+'">Load</button> <button type="button" class="mini danger" data-verdel="'+esc(v.id)+'">Delete</button></td></tr>';
  });
  h+='</tbody></table>';
  return h;
}

/* ---------------- capsule result, rendered ---------------- */
function capsuleResultHTML(res,a){
  var h='';
  /* the brief is not a tablet-only control: a capsule card without it was the
     one card a reader could not print, and five records are capsules. It sits
     where the tablet card puts it, above the checks it summarises. */
  h+=briefBar(a);
  h+=maillardBlock(a);
  h+=dataFlagBlock(res);
  h+=warnGroups(res);
  /* the specification is not a tablet-only section: a capsule record that carries
     one renders it here, the way the tablet path does, so a card with no
     specification block is a card whose monograph was never swept and not a card
     whose block failed to render */
  try{ h+=finishedTestsBlock(a); }catch(e){}
  try{ h+=dissolutionCite(a); }catch(e){}
  if(!res.ok){
    h+='<div class="refuse">No capsule size is printed for this request. The arithmetic above says why.</div>';
    return h;
  }
  h+=basisBlock(a);
  h+='<div class="formula-head"><div class="fh-top">'+basisBadge(a)+'<span class="fh-basis">calculated by this tool &middot; '+esc(res.status)+'</span></div>';
  /* the API mass in the head is the one the rows print, not a second figure
     derived from the label claim: on azithromycin those differ by 0.4 mg because
     the fill is a whole milligram, and a reader must not meet both numbers. */
  var _capApiRow=(res.rows||[]).filter(function(r){return r.kind==='api';})[0];
  var _capApi=(_capApiRow?(_capApiRow.dispMg!=null?_capApiRow.dispMg:_capApiRow.mg):res.apiMg);
  var _capApiNote='Computed: the mass the composition delivers.';
  if(_capApi!=null&&res.apiMg!=null&&Math.abs(Number(_capApi)-Number(res.apiMg))>0.005){
    _capApiNote='Computed: the mass the composition delivers; label claim x salt or hydrate factor gives '+fmt(res.apiMg)+' mg, and the two differ because the fill is a whole milligram.';
  }
  h+='<b>Fill: '+fmt(res.fill)+' mg per capsule'+lockMark('Computed: the fill weight you set, checked against the capsule.')+'</b><br>API substance <b>'+fmt(_capApi)+' mg</b>'+lockMark(_capApiNote)+' \u00b7 drug loading in the fill <b>'+fmt(res.drug)+'%</b>'+lockMark('Computed: API mass over fill weight.')+
     (res.volume!=null?' \u00b7 blend volume <b>'+fmt(res.volume)+' mL</b>'+lockMark('Computed from the fill weight and the bulk density you measured.'):'')+
     (res.size?' \u00b7 size <b>'+esc(res.size)+'</b>'+lockMark('Computed from the blend volume against the published capsule volumes.'):'')+'</div>';
  h+=mbStrip(res,'fill weight',a);
  if(res.cap){
    h+='<table class="mbt"><thead><tr><th>Measure</th><th class="num">Value</th><th>Source</th></tr></thead><tbody>';
    h+='<tr><td class="nm">Blend volume at the bulk density</td><td class="num">'+(res.volume==null?'-':fmt(res.volume)+' mL')+'</td><td>fill weight / (1000 x bulk density)</td></tr>';
    h+='<tr><td class="nm">Capsule volume, published range</td><td class="num">'+res.cap.vLo+' - '+res.cap.vHi+' mL</td><td>manufacturers\u2019 figures, kept apart</td></tr>';
    h+='<tr><td class="nm">Estimated capacity at the bulk density</td><td class="num">'+(res.cap.mgLo==null?'-':fmt(res.cap.mgLo)+' - '+fmt(res.cap.mgHi)+' mg')+'</td><td>estimated, not confirmed</td></tr>';
    h+='<tr><td class="nm">Capacity at the tapped density</td><td class="num">'+(res.cap.tappedMgLo==null?'-':fmt(res.cap.tappedMgLo)+' - '+fmt(res.cap.tappedMgHi)+' mg')+'</td><td>if the machine tamps the blend towards its tapped density, it can fit more mass</td></tr>';
    h+='<tr><td class="nm">Fill fraction of the capsule</td><td class="num">'+(res.cap.usedFraction==null?'-':fmt(Math.min(res.cap.usedFraction,res.cap.usedFractionHi))+' - '+fmt(Math.max(res.cap.usedFraction,res.cap.usedFractionHi))+'%')+'</td><td>blend volume / capsule volume, low volume to high volume</td></tr>';
    h+='</tbody></table>';
  }
  if(!res.size&&a.capsule&&a.capsule.size){
    h+='<div class="interval"><b>No size is estimated here.</b> The reference product uses size '+esc(a.capsule.size)+', which is a fact about that product from its source, not a calculation for your blend. Enter a measured bulk density in the capsule studio and the size follows from the volume.</div>';
  }
  if(res.bulk!=null){
    h+='<div class="flowline">Bulk '+fmt(res.bulk)+' g/mL'+(res.tapped!=null?' \u00b7 tapped '+fmt(res.tapped)+' g/mL':'')+
      (res.carr!=null?' \u00b7 Carr '+fmt(res.carr)+'% ('+esc(res.carrClass||'')+')':'')+
      (res.hausner!=null?' \u00b7 Hausner '+fmt(res.hausner)+' ('+esc(res.hrClass||'')+')':'')+
      (res.aorClass?' \u00b7 angle of repose class '+esc(res.aorClass):'')+'</div>';
  }
  if(res.rows&&res.rows.length) h+=mbTable(res,'fill weight',a);
  h+='<div class="stack2">';
  h+='<details open><summary>Calculation steps</summary><div class="body">'+auditBlock(res)+'</div></details>';
  h+='<details><summary>Saved versions ('+versFor(a.id).length+')</summary><div class="body" id="verList">'+versListHTML(a.id)+'</div></details>';
  h+='<details><summary>Sources and data status</summary><div class="body">'+provTable(a)+'</div></details>';
  h+='</div>';
  h+='<div class="studiobar"><button type="button" class="tbtn primary" data-studio="'+esc(a.id)+'">Capsule studio</button><span class="small">Enter the bulk and tapped density you measured; the size follows from the blend volume, not from a fixed table.</span></div>';
  return h;
}

/* ==========================================================================
   THE STUDIO
   ========================================================================== */
var STU=null;

function studioInit(a){
  var list=(typeof isTabletForm==='function'&&isTabletForm(S.form))?others():[];
  var combo=list.length>0;
  return {
    api:a.id, kind:(S.form==='capsule'?'capsule':'tablet'),
    origin:(a.user?'user':'reference'),
    dose:(S.dose||a.refDose),
    factor:apiFactor(a),
    process:processOf(a),
    basis:(combo?'min':'weight'),
    targetWeight:(a.tw||''),
    targetLoad:'',
    loadMin:'', loadMax:'',
    fillWeight:'',
    exc:refExcipients(a).map(function(x){ return {name:x.name,role:x.role,ref:round2(x.ref),lo:(x.lo==null?'':round2(x.lo)),hi:(x.hi==null?'':round2(x.hi)),note:'',stored:x.stored}; }),
    dens:densOf(a.id),
    size:'auto',
    note:''
  };
}
function round2(x){ return (x==null||!isFinite(x))?'':Math.round(x*100)/100; }

function openStudio(a,preload){
  if(!a) return;
  STU=preload||studioInit(a);
  /* a fresh studio records the record's own state; a saved version loaded back
     is the reader's own what-if and is never treated as the record */
  if(STU._snap===undefined) STU._snap=(preload?null:stSnapshot());
  var h='';
  h+='<p class="small" style="margin:0 0 10px">Everything below is an input. The result under it is recalculated from those inputs alone: no reference drug loading is carried across, and no value is filled in for you.</p>';
  h+='<div class="sblock"><div class="sbt">1. What this formula is</div>';
  h+='<div class="fld"><label>Origin of the composition</label><select data-k="origin">';
  [['reference','Reference composition (a product, as published)'],['literature','Literature-based (a paper or a monograph)'],['user','User-defined (you wrote these percentages)'],['theoretical','Theoretical preliminary (a first pass)']].forEach(function(o){
    h+='<option value="'+o[0]+'"'+(STU.origin===o[0]?' selected':'')+'>'+esc(o[1])+'</option>';
  });
  h+='</select></div>';
  h+='<div class="grid2"><div class="fld"><label>API dose <span class="hint">('+esc(a.doseUnit||'mg')+', as the label claim)</span></label><input data-k="dose" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(STU.dose))+'"></div>';
  h+='<div class="fld"><label>Salt / base factor <span class="hint">(mg of substance per mg of base)</span></label><input data-k="factor" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(STU.factor))+'"></div></div>';
  h+='<div class="fld"><label>Manufacturing process <span class="hint">(drives which warnings apply, nothing else)</span></label><select data-k="process">';
  [['dc','Direct compression'],['wg','Wet granulation'],['rc','Dry granulation / roller compaction'],['other','Other']].forEach(function(o){
    h+='<option value="'+o[0]+'"'+(STU.process===o[0]?' selected':'')+'>'+o[1]+'</option>';
  });
  h+='</select></div></div>';

  h+='<div class="sblock"><div class="sbt">2. Tablet weight</div>';
  h+='<div class="fld"><label>Weight basis</label><select data-k="basis">';
  [['weight','A target tablet weight (checked against every constraint)'],['min','The smallest tablet that keeps every excipient at or above its minimum'],['load','A target drug loading']].forEach(function(o){
    h+='<option value="'+o[0]+'"'+(STU.basis===o[0]?' selected':'')+'>'+o[1]+'</option>';
  });
  h+='</select></div>';
  h+='<div class="grid2"><div class="fld"><label>Target tablet weight (mg)</label><input data-k="targetWeight" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(STU.targetWeight))+'"></div>';
  h+='<div class="fld"><label>Target drug loading (% w/w)</label><input data-k="targetLoad" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(STU.targetLoad))+'"></div></div>';
  h+='<div class="grid2"><div class="fld"><label>Drug loading floor (% w/w) <span class="hint">optional</span></label><input data-k="loadMin" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(STU.loadMin))+'"></div>';
  h+='<div class="fld"><label>Drug loading ceiling (% w/w) <span class="hint">optional</span></label><input data-k="loadMax" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(STU.loadMax))+'"></div></div>';
  h+='<p class="small" style="margin:0">A floor and a ceiling on the drug loading are constraints like any other: a weight that breaks them is refused, not adjusted.</p></div>';

  h+='<div class="sblock"><div class="sbt">3. Excipients</div>';
  h+='<p class="small" style="margin:0 0 8px">Percent w/w of the tablet. The reference column is the starting proportion; the minimum and maximum are the limits this excipient may be moved within. Leave a minimum and maximum empty to hold the reference percentage fixed.</p>';
  h+='<div id="stExc"></div>';
  h+='<button type="button" class="tbtn" data-exadd="1" style="margin:0 0 4px">+ Add excipient row</button></div>';

  h+='<div id="stOut"></div>';
  h+='<div class="sblock"><div class="sbt">4. Save</div>';
  h+='<div class="fld"><label>Note for this version <span class="hint">optional</span></label><input data-k="note" autocomplete="off" value="'+esc(STU.note||'')+'" placeholder="e.g. trial batch T-2026-031, 800 mg target"></div>';
  h+='<div class="studiobar"><button type="button" class="tbtn primary" id="stSave">Save this version</button><button type="button" class="tbtn" id="stClose">Close</button></div>';
  h+='<div id="stMsg"></div></div>';

  openSheet('Formula studio \u00b7 '+short(a),h);
  renderStudioExc();
  stRender();
  wireStudio(a);
}

function renderStudioExc(){
  var h='';
  if(!STU.exc.length) h='<p class="small">No excipients: the formula is the API alone.</p>';
  STU.exc.forEach(function(x,i){
    h+='<div class="exc"><div class="excHead"><span>Excipient '+(i+1)+'</span><button type="button" class="xrow xrowtext" data-exrm="'+i+'" aria-label="Remove this excipient row">Remove</button></div>';
    h+='<div class="grid2"><div class="fld" style="margin:0"><label>Ingredient</label><input data-ex="'+i+'" data-ek="name" autocomplete="off" value="'+esc(x.name)+'"></div>';
    h+='<div class="fld" style="margin:0"><label>Function</label><input data-ex="'+i+'" data-ek="role" autocomplete="off" value="'+esc(x.role)+'"></div></div>';
    h+='<div class="grid3"><div class="fld" style="margin:0"><label>Reference %</label><input data-ex="'+i+'" data-ek="ref" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(x.ref))+'"></div>';
    h+='<div class="fld" style="margin:0"><label>min %</label><input data-ex="'+i+'" data-ek="lo" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(x.lo))+'"></div>';
    h+='<div class="fld" style="margin:0"><label>max %</label><input data-ex="'+i+'" data-ek="hi" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(x.hi))+'"></div></div>';
    h+='<div class="fld" style="margin:0"><label>Formulation-specific justification <span class="hint">optional, kept in the version record</span></label><input data-ex="'+i+'" data-ek="note" autocomplete="off" value="'+esc(x.note||'')+'" placeholder="why this level, in this product"></div>';
    var rf=numOr(x.ref,null), rl=numOr(x.lo,null), rh=numOr(x.hi,null);
    if(rf!=null&&((rl!=null&&rf<rl-1e-9)||(rh!=null&&rf>rh+1e-9))){
      h+='<div class="refhint">The reference composition carries '+esc(String(x.ref))+'% w/w here, which sits outside the stored range '+esc(String(x.lo===''?'?':x.lo))+'-'+esc(String(x.hi===''?'?':x.hi))+'%. Nothing has been widened to admit it: check this row against its source.</div>';
    }
    h+='</div>';
  });
  var el=document.getElementById('stExc');
  if(el) el.innerHTML=h;
}

/* the state a studio was opened with. While every field still holds it, the
   studio is showing the record itself; the moment one changes, it is a what-if
   and the engine's constraints apply again. */
function stSnapshot(){
  try{
    return JSON.stringify([STU.dose,STU.factor,STU.basis,STU.targetWeight,STU.targetLoad,STU.loadMin,STU.loadMax,
      (STU.exc||[]).map(function(x){ return [x.name,x.role,x.ref,x.lo,x.hi]; })]);
  }catch(e){ return null; }
}
function studioEngineInput(a){
  var list=(typeof isTabletForm==='function'&&isTabletForm(S.form))?others():[];
  /* The studio opens on the record it was opened from. Handing the engine the
     bands alone let it move the record's own rows - levofloxacin's MCC 13.70%
     became 20.00% and croscarmellose 3.80% became 0.94% - and refused records
     at their own weight, because the record's figures were treated as a
     proposal that had to satisfy every band. Untouched, every row is the
     record's own figure and the record's weight is the weight; the first edit
     drops both and the constraints bite. */
  var _untouched=(STU._snap!=null&&STU._snap===stSnapshot());
  var exc=STU.exc.map(function(x){
    return {name:x.name||'Excipient',role:x.role||'Excipient',ref:x.ref,lo:(x.lo===''?null:x.lo),hi:(x.hi===''?null:x.hi),note:x.note||'',stored:(x.stored!==false)};
  }).map(function(x){ if(_untouched){ x.hold=true; x.fixedRef=true; } return x; });
  return {
    documented:_untouched,
    apis:[{name:(a.formula&&a.formula[0]?a.formula[0][0]:a.name),dose:numOr(STU.dose,null),unit:a.doseUnit||'mg',factor:numOr(STU.factor,1)}]
      .concat(list.map(function(o){ return {name:o.name,dose:o.dose,unit:o.unit||'mg',factor:apiFactor(o.api)}; })),
    excipients:exc,
    basis:STU.basis,
    targetWeight:(STU.basis==='weight'?numOr(STU.targetWeight,null):null),
    targetLoad:(STU.basis==='load'?numOr(STU.targetLoad,null):null),
    loadMin:numOr(STU.loadMin,null), loadMax:numOr(STU.loadMax,null),
    process:STU.process,
    practical:{min:100,max:1300,comfortMax:1000},
    ref:{dose:a.refDose,unit:a.doseUnit||'mg',factor:apiFactor(a),tw:a.tw},
    origin:STU.origin, form:'tablet'
  };
}

function stRender(){
  var a=byId[STU.api]; if(!a) return;
  var el=document.getElementById('stOut'); if(!el) return;
  var res=ENG.tablet(studioEngineInput(a));
  var h='<div class="sblock out"><div class="sbt">Result</div>';
  h+=dataFlagBlock(res);
  h+=warnGroups(res);
  if(!res.ok){
    if(res.interval) h+='<div class="interval"><b>Tablet weights these constraints allow:</b> '+fmt(res.interval.lo)+' mg to '+(res.interval.hi==null?'no upper bound':fmt(res.interval.hi)+' mg')+
      '<br><span class="small">Lower bound set by '+esc(res.interval.lbWhy)+'. Upper bound set by '+esc(res.interval.ubWhy||'nothing limits it')+'.</span></div>';
    h+='<div class="refuse">No formula is printed for this request. Change an input above: the tool will not adjust a number to make one appear.</div>';
  } else {
    h+='<div class="formula-head"><div class="fh-top">'+basisBadge(a)+'<span class="fh-basis">calculated by this tool &middot; '+esc(res.basis==='min'?'smallest feasible weight':(res.basis==='load'?'target drug loading':'target tablet weight'))+'</span></div>';
    h+='<b>'+fmtMg(res.tw,res.mgDec)+' mg per tablet</b><br>Drug load <b>'+f2(res.dispDrug!=null?res.dispDrug:res.drug)+'%</b> \u00b7 API substance <b>'+fmt(res.apiMg)+' mg</b> \u00b7 excipients <b>'+fmt(res.tw-res.apiMg)+' mg</b></div>';
    h+=mbBlock(res,'tablet weight',a);
    h+=layersFromTable(mbTable(res,'tablet weight',a),a);
    h+='<div class="interval"><b>Every tablet weight these constraints allow:</b> '+fmt(res.interval.lo)+' mg to '+(res.interval.hi==null?'no upper bound':fmt(res.interval.hi)+' mg')+
      '<br><span class="small">Lower bound: '+esc(res.interval.lbWhy)+'. Upper bound: '+esc(res.interval.ubWhy||'nothing limits it')+'.</span></div>';
    h+='<details open><summary>Calculation steps</summary><div class="body">'+auditBlock(res)+'</div></details>';
    h+='<details><summary>Reference product, for comparison</summary><div class="body">'+refCompareBlock(res)+'</div></details>';
  }
  h+='</div>';
  el.innerHTML=h;
}

function wireStudio(a){
  var sheet=document.getElementById('sheetBody');
  if(!sheet) return;
  sheet.addEventListener('input',function(ev){
    var t=ev.target; if(!t||!t.getAttribute) return;
    var k=t.getAttribute('data-k');
    if(k){ STU[k]=t.value; stRender(); return; }
    var ei=t.getAttribute('data-ex'), ek=t.getAttribute('data-ek');
    if(ei!=null&&ek){
      var i=parseInt(ei,10); if(isNaN(i)||!STU.exc[i]) return;
      var v=t.value;
      if(ek==='ref'||ek==='lo'||ek==='hi'){ var c=cleanNum(v); if(c!==v) t.value=c; v=c; }
      STU.exc[i][ek]=v;
      if(ek==='lo'||ek==='hi'||ek==='ref') STU.exc[i].stored=false;  /* now your own constraint, not recorded data */
      stRender();
    }
  });
  sheet.addEventListener('change',function(ev){
    var t=ev.target; if(!t||!t.getAttribute) return;
    var k=t.getAttribute('data-k');
    if(k&&(t.tagName==='SELECT')){ STU[k]=t.value; stRender(); }
  });
  sheet.addEventListener('click',function(ev){
    var t=ev.target; if(!t||!t.getAttribute) return;
    if(t.getAttribute('data-exadd')){
      STU.exc.push({name:'',role:'',ref:'',lo:'',hi:'',note:''});
      renderStudioExc(); stRender(); return;
    }
    var rm=t.getAttribute('data-exrm');
    if(rm!=null){ STU.exc.splice(parseInt(rm,10),1); renderStudioExc(); stRender(); return; }
    if(t.id==='stSave'){
      var res=ENG.tablet(studioEngineInput(a));
      var rec={api:a.id,origin:STU.origin,basis:STU.basis,note:(STU.note||''),
        inputs:{dose:STU.dose,factor:STU.factor,process:STU.process,targetWeight:STU.targetWeight,targetLoad:STU.targetLoad,loadMin:STU.loadMin,loadMax:STU.loadMax,exc:STU.exc.map(function(x){return {name:x.name,role:x.role,ref:x.ref,lo:x.lo,hi:x.hi,note:x.note,stored:x.stored};})},
        tw:res.ok?res.tw:null,drug:res.ok?res.drug:null,
        mb:res.mb?{sumMg:res.mb.sumMg,sumPct:res.mb.sumPct,ok:res.mb.ok}:null,
        ok:res.ok,errors:(res.errors||[]).map(function(e){return e.title;}),concerns:(res.concerns||[]).length,needs:(res.needs||[]).length};
      versAdd(rec);
      document.getElementById('stMsg').innerHTML='<div class="msg ok">Version saved'+(res.ok?' at '+fmt(res.tw)+' mg, '+fmt(res.drug)+'% drug load':' (refused: no formula)')+'. It is listed on the card under Saved versions.</div>';
      return;
    }
    if(t.id==='stClose'){ closeSheet(); renderCard(); return; }
  });
}

/* ---------------- capsule studio ---------------- */
function openCapsuleStudio(a){
  var d=densOf(a.id);
  var h='<p class="small" style="margin:0 0 10px">Capsule sizing from the blend you actually have. The size comes from the fill weight and the measured density, not from a fixed table of capacities.</p>';
  h+='<div class="sblock"><div class="sbt">1. Fill</div>';
  h+='<div class="grid2"><div class="fld"><label>API dose <span class="hint">('+esc(a.doseUnit||'mg')+')</span></label><input id="csDose" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(S.dose||a.refDose))+'"></div>';
  h+='<div class="fld"><label>Fill weight per capsule (mg) <span class="hint">blank = from the reference fill</span></label><input id="csFill" type="text" inputmode="decimal" dir="ltr" value=""></div></div>';
  h+='<div class="fld"><label>Capsule size <span class="hint">(auto = smallest that holds the blend)</span></label><select id="csSize"><option value="auto">Automatic</option>';
  ENG.CAPS.forEach(function(c){ h+='<option value="'+c.size+'">Size '+c.size+'</option>'; });
  h+='</select></div></div>';
  h+='<div class="sblock"><div class="sbt">2. The blend, as you measured it</div>';
  h+='<p class="small" style="margin:0 0 8px">Densities in g/mL, USP &lt;616&gt;. Leave a field empty if it has not been measured: the tool will say what it cannot estimate rather than assume a value.</p>';
  h+='<div class="grid2"><div class="fld"><label>Bulk density (g/mL)</label><input id="csBulk" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(d.bulk||''))+'"></div>';
  h+='<div class="fld"><label>Tapped density (g/mL)</label><input id="csTapped" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(d.tapped||''))+'"></div></div>';
  h+='<div class="grid2"><div class="fld"><label>True density (g/mL) <span class="hint">optional</span></label><input id="csTrue" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(d.trueD||''))+'"></div>';
  h+='<div class="fld"><label>Angle of repose (degrees)</label><input id="csAor" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(d.aor||''))+'"></div></div>';
  h+='<div class="grid2"><div class="fld"><label>Carr index (%) <span class="hint">blank = from the densities</span></label><input id="csCarr" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(d.carr||''))+'"></div>';
  h+='<div class="fld"><label>Hausner ratio <span class="hint">blank = from the densities</span></label><input id="csHausner" type="text" inputmode="decimal" dir="ltr" value="'+esc(String(d.hausner||''))+'"></div></div></div>';
  h+='<div class="sblock"><div class="sbt">3. A trial you have run</div>';
  h+='<div class="grid3"><div class="fld"><label>Size filled</label><input id="csConfSize" autocomplete="off" dir="ltr" value="'+esc(d.confirmed&&d.confirmed.size?d.confirmed.size:'')+'"></div>';
  h+='<div class="fld"><label>Mean fill (mg)</label><input id="csConfFill" type="text" inputmode="decimal" dir="ltr" value="'+esc(d.confirmed&&d.confirmed.fill?String(d.confirmed.fill):'')+'"></div>';
  h+='<div class="fld"><label>Date</label><input id="csConfDate" type="date" value="'+esc(d.confirmed&&d.confirmed.date?d.confirmed.date:'')+'"></div></div>';
  h+='<p class="small" style="margin:0">A recorded trial is the only thing that turns an estimated capacity into a confirmed one.</p></div>';
  h+='<div id="csOut"></div>';
  h+='<div class="studiobar"><button type="button" class="tbtn primary" id="csSave">Save these measurements</button><button type="button" class="tbtn" id="csClose">Close</button></div><div id="csMsg"></div>';
  openSheet('Capsule studio \u00b7 '+short(a),h);
  function read(){
    var over={
      fillWeight:document.getElementById('csFill').value,
      size:document.getElementById('csSize').value,
      bulk:document.getElementById('csBulk').value,tapped:document.getElementById('csTapped').value,
      trueD:document.getElementById('csTrue').value,aor:document.getElementById('csAor').value,
      carr:document.getElementById('csCarr').value,hausner:document.getElementById('csHausner').value
    };
    var cs=document.getElementById('csConfSize').value.trim(), cf=document.getElementById('csConfFill').value, cd=document.getElementById('csConfDate').value;
    over.confirmed=(cs&&cf)?{size:cs,fill:parseFloat(cf),date:cd}:null;
    var dose=parseFloat(cleanNum(document.getElementById('csDose').value))||a.refDose;
    return {over:over,dose:dose};
  }
  function render(){
    var r=read();
    var res=ENG.capsule(engCapsuleInput(a,r.dose,r.over));
    var el=document.getElementById('csOut');
    el.innerHTML='<div class="sblock out"><div class="sbt">Result</div>'+capsuleResultHTML(res,a)+'</div>';
  }
  ['csDose','csFill','csBulk','csTapped','csTrue','csAor','csCarr','csHausner','csConfSize','csConfFill','csConfDate'].forEach(function(id){
    var el=document.getElementById(id); if(el){ el.addEventListener('input',render); el.addEventListener('change',render); }
  });
  document.getElementById('csSize').addEventListener('change',render);
  document.getElementById('csClose').onclick=function(){ closeSheet(); renderCard(); };
  document.getElementById('csSave').onclick=function(){
    var r=read();
    DENS[a.id]={bulk:r.over.bulk,tapped:r.over.tapped,trueD:r.over.trueD,aor:r.over.aor,carr:r.over.carr,hausner:r.over.hausner,confirmed:r.over.confirmed};
    densSave();
    var res=ENG.capsule(engCapsuleInput(a,r.dose,r.over));
    versAdd({api:a.id,origin:'user',basis:'capsule',note:'measured density',inputs:r.over,tw:res.fill,drug:res.drug,ok:res.ok,size:res.size,
      mb:res.mb?{sumMg:res.mb.sumMg,sumPct:res.mb.sumPct,ok:res.mb.ok}:null,
      errors:(res.errors||[]).map(function(e){return e.title;}),concerns:(res.concerns||[]).length,needs:(res.needs||[]).length});
    document.getElementById('csMsg').innerHTML='<div class="msg ok">Saved. The card now uses these densities.</div>';
  };
  render();
}

/* ---------------- calculation test cases screen ---------------- */
function openTests(){
  var t=ENG.tests();
  var passed=t.filter(function(c){return c.pass;}).length;
  var h='';
  h+='<p class="small" style="margin:0 0 10px">Each case has the expected number written down before the engine is run against it. A failing case is shown in red rather than hidden.</p>';
  /* one case reads the clock, so the page says so: a reader comparing two builds
     must not read a different minute as a defect, and the case is written so
     that its pass condition never depends on what the clock said */
  h+='<p class="small" style="margin:0 0 10px">One case reads the clock: it checks that a saved entry\u2019s printed time is the local time of the offset printed beside it. Its expected and actual values are that answer, not the minute it was taken, so rebuilding the page never changes the result.</p>';
  h+='<div class="msg '+(passed===t.length?'ok':'bad')+'">'+passed+' of '+t.length+' assertions pass.</div>';
  t.forEach(function(c){
    h+='<div class="tcase '+(c.pass?'p':'f')+'"><div class="tch"><b>'+esc(c.name)+'</b><span class="'+(c.pass?'okmark':'badmark')+'">'+(c.pass?'pass':'fail')+'</span></div>';
    h+='<div class="twhat">'+esc(c.what)+'</div>';
    h+='<div class="tvals">expected <b>'+esc(String(c.expected))+(c.unit?' '+esc(c.unit):'')+'</b> &middot; actual <b>'+esc(String(c.actual))+(c.unit?' '+esc(c.unit):'')+'</b></div></div>';
  });
  var n=0,closed=0,failed=[],refused=[];
  DATA.forEach(function(a){
    if(a.user) return;
    var res=ENG.tablet(engTabletInput(a,a.refDose,[]));
    n++;
    if(res.ok&&res.mb&&res.mb.ok&&Math.abs(res.mb.sumMg-res.tw)<=1e-3) closed++;
    else if(!res.ok) refused.push({id:a.id,why:(res.errors[0]?res.errors[0].title:'refused')});
    else failed.push(a.id);
  });
  h+='<div class="sec">Mass balance across the built-in rows</div>';
  h+='<p class="small" style="margin:0 0 8px">Every built-in API is recalculated at its own reference dose and reference tablet weight, and the mass balance is checked: components against tablet weight, percentages against 100. A row that refuses to produce a formula is counted separately from one that produces a formula which does not balance: refusing is the correct behaviour when the stored data cannot satisfy its own constraints.</p>';
  h+='<div class="msg '+(failed.length?'bad':'ok')+'">'+closed+' of '+n+' produce a formula and every one of them closes its mass balance. '+refused.length+' produce no formula at their reference weight (the tool refuses rather than printing an unbalanced one). '+failed.length+' produce a formula that does not balance.</div>';
  if(refused.length){
    h+='<div class="msg warn"><b>Refused at their own reference weight:</b> '+refused.map(function(r){return esc(r.id)+' ('+esc(r.why)+')';}).join('; ')+'. The reason is stored data that contradicts itself, not the request: open the row and read the data note.</div>';
  }
  /* the displayed columns are asserted on every built-in row */
  var dn=0,dv=[],fine=[];
  DATA.forEach(function(a){
    if(a.user) return;
    var res=ENG.tablet(engTabletInput(a,a.refDose,[]));
    if(res.ok){
      dn++;
      var bad=ENG.checkDisplay(res);
      if(bad.length) dv.push({id:a.id,issues:bad});
      if(res.mgDec>1) fine.push(a.id);
    }
    if(a.capsule){
      var ci=engCapsuleInput(a,a.refDose,null);
      if(ci.fillWeight){
        var cr=ENG.capsule(ci);
        if(cr.ok){ dn++; var cb=ENG.checkDisplay(cr); if(cb.length) dv.push({id:a.id+' (capsule)',issues:cb}); if(cr.mgDec>1) fine.push(a.id+' (capsule)'); }
      }
    }
  });
  h+='<div class="sec">The displayed percentage and mass columns</div>';
  h+='<p class="small" style="margin:0 0 8px">On every formula the tool prints, each row\'s percentage has to be its own displayed mass over the stated weight, the percentages have to add up to 100.00, and the masses have to add up to the stated weight. The check is run here on every built-in row and capsule case, and it fails loudly rather than being rounded away. The API percentage is never moved to make the column close, and neither is a row held at a stored single value: the excipient masses absorb the remainder, and where the masses have to be shown to 0.01 mg to make the column close exactly, the table says so by printing them that way.</p>';
  h+='<div class="msg '+(dv.length?'bad':'ok')+'">'+(dn-dv.length)+' of '+dn+' formulas satisfy the displayed-column check. '+dv.length+' do not.</div>';
  if(dv.length){
    dv.slice(0,10).forEach(function(d){
      h+='<div class="msg bad"><b>'+esc(d.id)+'</b>: '+d.issues.slice(0,4).map(function(i){return esc(i.name)+' - '+esc(i.why);}).join('; ')+'</div>';
    });
  }
  if(fine.length){
    h+='<div class="msg warn">Masses shown to 0.01 mg because the percentages cannot add up to exactly 100.00 at 0.1 mg on these rows: '+fine.map(esc).join(', ')+'.</div>';
  }
  /* the factor printed on the card has to be the factor the calculation applies */
  var fn=0,nofac=0,fv=[],mwDiff=[];
  DATA.forEach(function(a){
    var c=(typeof CHEM!=='undefined'&&CHEM&&CHEM.apis)?CHEM.apis[a.id]:null;
    if(!c) return;
    fn++;
    var html=chemBlock(a);
    var m=/data-factor="([^"]+)"/.exec(html);
    var shown=(m?parseFloat(m[1]):null), applied=apiFactor(a);
    if(Math.abs(applied-1)<=1e-9) nofac++;  /* nothing to convert: no row is printed */
    else if(shown==null||!isFinite(shown)||Math.abs(shown-applied)>1e-9) fv.push(a.id+' (shows '+shown+', applies '+applied+')');
    if(c.basemw&&c.mw){
      var r=parseFloat(c.mw)/parseFloat(c.basemw);
      if(isFinite(r)&&Math.abs(r-applied)>0.005) mwDiff.push(a.id+' ('+r.toFixed(3)+' from the molecular weights, '+applied+' applied)');
    }
  });
  /* what kind of formula every record carries, listed so it can be checked */
  /* every record is counted in exactly one class, and the classes are counted
     from the same predicate the filter pills use, so the census and the pills
     cannot disagree: adapted-mass was falling out of this object entirely, which
     is why the census read 51 of 52 and letrozole was missing from it */
  var bcount={published:0,adapted:0,starting:0,docgap:0,unclassified:0}, brows=[], qbad=[];
  var rangeRows=0, rangeSourced=0, rangeSourcedNoBand=0;
  DATA.forEach(function(a){
    if(a.user) return;
    var b=basisInfo(a);
    var _k=String(b.cls||'unclassified');
    if(_k!=='published'&&_k.indexOf('adapted')===0) _k='adapted';
    bcount[_k]=(bcount[_k]||0)+1;
    /* the banner is about the class, not about the wording: a record may
       paraphrase its own sentence without changing what kind of formula it is.
       Only a class the table holds and the card does not is reported. */
    var _tcls=(BASIS_TABLE[a.id]||{}).cls;
    if(_tcls){
      var _fam=function(k){ return (k==='published'||String(k||'').indexOf('adapted')===0)?'pub':(k==='starting'?'start':(k==='docgap'?'dg':k)); };
      if(_fam(_tcls)!==_fam(b.cls)) qbad.push(a.id+' (the table holds '+_tcls+', the card says '+b.cls+')');
    }
    var docs=(b.docs||[]).map(function(d){return d.name+(d.status?' ('+d.status+')':'');}).join('; ');
    if(!docs) docs=(b.cited&&b.cited.length)?('not numbered in the sentence; the record cites '+b.cited.map(function(d){return d.name;}).join('; ')):'no document named and none cited';
    brows.push('<div class="basisrow"><div><b>'+esc(a.id)+'</b> '+basisBadge(a)+' <span class="small">'+((a.formula||[]).length-1)+' ranges</span></div>'+
      '<div class="small" style="margin-top:2px">Document: '+esc(docs)+'</div>'+
      '<div class="small" style="margin-top:2px">Record\'s words: '+esc(b.text||'')+'</div></div>');
    /* a capsule carries its rows under capsule.formula, and a range counts as
       sourced only when the row carries a citation rather than "no band" */
    var _rows=((a.formula&&a.formula.length)?a.formula:((a.capsule&&a.capsule.formula)||[]));
    /* every non-active row is one excipient range, and only those are counted:
       subtracting one row per record counted a second active as a range on every
       combination (berberine-combo 3, aescin-deas-gel 1, valsartan-hctz 1), so the
       total was 278 while the 186 below was drawn from 273. The total and the
       sourced count now run over the same rows. */
    _rows.forEach(function(r){
      if(!r||/^active$/i.test(String(r[1]||''))) return;
      rangeRows++;
      var s=String(r[8]||'').trim(), note=String(r[4]||'').trim();
      /* a row whose band text or note says the band is not from a named published
         source has no source to count, whatever else the row carries: 21 rows
         disclaim a source in so many words and were being counted as sourced */
      if(s && !/^no band/i.test(s) && !/^no guideline basis/i.test(s) && !/^no guideline basis/i.test(note)){
        rangeSourced++;
        /* some of these name where the figure came from and say in the same
           entry that it is not a published band (the aescin rows name the
           Lubrizol sheet for the ratio and claim no band). The count is of rows
           that record where the figure came from, so the sentence says that and
           says how many of them disclaim a band */
        if(/no band|not a band|not taken from a named published source/i.test(s)) rangeSourcedNoBand++;
      }
    });
  });
  var pubfam=(bcount.published||0)+(bcount.adapted||0);
  h+='<div class="sec">What kind of formula each record carries</div>';
  h+='<p class="small" style="margin:0 0 8px">The class comes from the record\'s own basis sentence, and the sentence is printed on the card with it. "Published formula, used as stated" means the percentages are the document\'s own figures. "Published formula, adapted by this tool" means they come from the document but were changed here, in the way the sentence describes. "Typical starting range, not a published formula" means the percentages are this tool\'s typical range built around a document that lists which excipients the product contains. A test fails if the quoted phrase behind any class is no longer in the record\'s sentence.</p>';
  h+='<div class="msg '+(bcount.unclassified||qbad.length?'bad':'ok')+'">'+(function(){
      var lab={published:'published as stated',adapted:'published and adapted',starting:'typical starting range',docgap:'documented composition',incomplete:'citation incomplete',unclassified:'basis not stated'};
      var keys=Object.keys(bcount).filter(function(k){ return bcount[k]; });
      keys.sort(function(x,y){ return (['published','adapted','starting','docgap','incomplete','unclassified'].indexOf(x))-(['published','adapted','starting','docgap','incomplete','unclassified'].indexOf(y)); });
      var tot=0; keys.forEach(function(k){ tot+=bcount[k]; });
      return keys.map(function(k){ return bcount[k]+' '+(lab[k]||k); }).join(', ')+' - '+tot+' records in all ('+pubfam+' from a published quantitative source). '+rangeRows+' excipient ranges in total; '+rangeSourced+' of them record where the row\u2019s figure came from rather than saying no band is claimed, and '+rangeSourcedNoBand+' of those '+rangeSourced+' say in the same entry that the figure is not a published band.';
    })()+'</div>';
  if(qbad.length) h+='<div class="msg bad">The phrase behind the class is no longer in the record: '+qbad.map(esc).join(', ')+'.</div>';
  h+='<div style="margin-top:6px">'+brows.join('')+'</div>';
  h+='<div class="sec">The salt factor shown is the salt factor applied</div>';
  h+='<p class="small" style="margin:0 0 8px">Every chemical record is rendered here, the factor printed on the card is read back out of that HTML, and it is compared with the factor the engine hands to the calculation. One number, one field: the card is not allowed to compute a second one. Where the record&rsquo;s two molecular weights do not reproduce the stored factor, the card says so on the row and the stored factor is the one used.</p>';
  /* a record whose applied factor is 1 prints no factor row on purpose: there
     is nothing to convert. Counting that as a failure made 22 passes read as 22
     failures on a screen a reader is meant to trust */
  h+='<div class="msg '+(fv.length?'bad':'ok')+'">'+fn+' chemical records were rendered and the factor row was read back out of each; '+nofac+' of them apply a factor of 1 and print no row by design, and the other '+(fn-nofac)+' show the factor the calculation applies'+(fv.length?'; '+fv.length+' do not':'')+'.</div>';
  if(fv.length) h+='<div class="msg bad">'+fv.map(esc).join('; ')+'</div>';
  if(mwDiff.length) h+='<div class="msg warn">Molecular weights that do not reproduce the stored factor, stated on the card and never used as the factor: '+mwDiff.map(esc).join('; ')+'.</div>';
  openSheet('Calculation test cases',h);
}

/* ---------------- what changed in this build ---------------- */
function aboutNotesHTML(){
  var h='';
  h+='<div class="iidpanel"><div class="iidpt">What this file is</div>';
  h+='<div class="iidp">A personal decision-support tool for formulation work: it does arithmetic you would otherwise do on paper, and it shows every step. It is <b>not</b> validated software, it carries no audit certification, no regulatory approval and no claim that a formula in it is correct. A formula here is a starting point for a trial, and the trial decides.</div>';
  h+='<div class="iidp">One HTML file. Works offline. Your entries, your measured densities and your saved versions live in this browser on this device, and the JSON export is the copy that leaves it. A trial you save is the one thing that also goes to this tool&rsquo;s database in Google Cloud, exactly as statement 5 above the search box says: the record and its name, the trial number and time, the batch rows and their percentages, and your readings.</div></div>';
  h+='<div class="sec">How this build behaves</div>';
  var changes=[
   ['Tablet calculation rebuilt around a mass balance','The tablet weight is a target you set (or the smallest weight your constraints allow), not the reference drug loading scaled to a new dose. The composition is then added up and checked against the weight: components, percentages, unallocated mass.'],
   ['The reference drug loading no longer drives anything','It is shown beside the result with its own arithmetic, including what would happen if it were carried. When it cannot be carried, the tool says so instead of growing the tablet.'],
   ['Nothing is clamped to a minimum or maximum','An earlier build held the weight at 100 mg or 1300 mg and carried on. This one refuses, names the constraint that blocks the request, and shows the interval of weights that would work.'],
   ['Warnings are split into three kinds','Mathematically impossible, mathematically possible but scientifically questionable, and needs experimental data. They were one amber box before.'],
   ['Capsule sizing from a measured density','Fill weight / bulk density against the published capsule volumes, with the capacity labelled estimated until you record a trial fill. The fixed 0.7 g/mL table is gone. Carr index, Hausner ratio and angle of repose are computed and classified against USP <1174>.'],
   ['The FDA IID is read as what it is','Maximum potency per unit dose, by dosage form, with the database date and access date. Not a limit, not a recommendation, not a typical level. Where the literature value is missing it says missing.'],
   ['Every value carries an origin and a data status','Reference composition, literature-based, user-defined or theoretical preliminary, plus one of seven source categories, the source URL, the date and what is missing.'],
   ['Every record says what kind of formula it is, at the formula','Published formula used as stated, published formula adapted by this tool, or a typical starting range that no document states as a formula. The record\'s own sentence is printed with the class, and every excipient range carries its own status: either it records where its figure came from, or it says that no band is claimed for the row.'],
   ['Formula versions and a visible audit trail','Save a version with its inputs and its result; load it back later. Every result shows its equations with the numbers substituted in.'],
   ['Calculation test cases are in the tool','Low dose, high dose, a salt form, an extreme drug load, two refusals and two capsule cases, each with the expected number written first, plus a mass-balance sweep and a displayed-column sweep over every built-in row.'],
   ['The percentage column is rounded as a column, not as rows','Each row\'s percentage is its own displayed mass over the stated weight, the percentages add up to exactly 100.00 and the masses add up to the stated weight. The API percentage and any row held at a stored single value are never moved to make the column close; the other excipient masses absorb the remainder, shown to 0.01 mg where that is what it takes.']
  ];
  changes.forEach(function(c){ h+='<div class="iidp"><b>'+esc(c[0])+'</b><br>'+esc(c[1])+'</div>'; });
  h+='<div class="sec">What this pass left out, and why</div>';
  h+='<div class="iidp">The design-of-experiments module, QbD and RPN risk scoring, the sterile, ophthalmic, otic, nasal and parenteral dosage forms, and a module navigation across the whole tool are not in this build. They are a separate piece of work, and mixing them into a correction pass would have meant shipping half of each.</div>';
  h+='<div class="sec">What could not be sourced</div>';
  var missing=[
   'A typical formulation use level for each excipient from the literature. The Handbook of Pharmaceutical Excipients is the reference and it is not open access, so the field is named as missing rather than filled with a plausible number.',
   'Pharmacopoeial monographs for the excipients (identification, limits, tests). Only the existence of a USP name in a KEGG record is shown.',
   'The route for each individual IID row: the downloadable file carries route and dosage form per row, but this build stores the dosage form only, and says so on every IID panel.',
   'Access dates for the built-in reference rows. They were not recorded when the rows were assembled, so they say "not recorded" rather than showing a date that was never taken.',
   'An experimentally confirmed capsule capacity. That is a measurement only you can make; the tool asks for it and labels everything else as estimated.'
  ];
  missing.forEach(function(m){ h+='<div class="iidp">'+esc(m)+'</div>'; });
  h+='<div class="sec">Your saved data</div>';
  h+='<div class="iidp">A JSON exported by an earlier build imports unchanged: the fields of a saved API are the same. What changed is the calculation. An older export carries the reference drug loading implicitly through the tablet weight; this build reads that weight as a target to check, so an old entry can now produce a refusal where it used to produce a number. The entry itself is not modified, and the import says when a file came from an older version.</div>';
  return h;
}

/* ---------------- loading a saved version back into the studio ---------------- */
function loadVersion(id){
  var v=VERS.filter(function(x){return x.id===id;})[0];
  if(!v) return;
  var a=byId[v.api]; if(!a) return;
  if(v.basis==='capsule'){ openCapsuleStudio(a); return; }
  var stu=studioInit(a);
  stu.origin=v.origin||stu.origin; stu.basis=v.basis||stu.basis;
  var I=v.inputs||{};
  if(I.dose!=null) stu.dose=I.dose;
  if(I.factor!=null) stu.factor=I.factor;
  if(I.process) stu.process=I.process;
  if(I.targetWeight!=null) stu.targetWeight=I.targetWeight;
  if(I.targetLoad!=null) stu.targetLoad=I.targetLoad;
  if(I.loadMin!=null) stu.loadMin=I.loadMin;
  if(I.loadMax!=null) stu.loadMax=I.loadMax;
  if(I.exc&&I.exc.length) stu.exc=I.exc;
  stu.note='loaded from '+String(v.ts||'').slice(0,16).replace('T',' ');
  openStudio(a,stu);
}

/* ---------------- sources and data quality ---------------- */
function openSources(){
  var list=PROV.list();
  var by={};
  list.forEach(function(s){ if(!s) return; (by[s.status]=by[s.status]||[]).push(s); });
  var h='';
  h+='<p class="small" style="margin:0 0 10px">Every source this build cites, with the data status it was given and the rule that gave it. The status says what kind of source a value came from. It is not a verification, and nothing here has been independently verified.</p>';
  h+='<div class="iidpanel"><div class="iidpt">The seven data status categories</div>';
  PROV.STATUSES.forEach(function(st){
    h+='<div class="iidp"><b>'+esc(st)+'</b> &middot; '+(by[st]?by[st].length:0)+' source'+((by[st]&&by[st].length===1)?'':'s')+'</div>';
  });
  h+='</div>';
  PROV.STATUSES.forEach(function(st){
    var arr=by[st]||[];
    if(!arr.length) return;
    h+='<div class="sec">'+esc(st)+' ('+arr.length+')</div>';
    h+='<table class="provt"><thead><tr><th>Source</th><th>Date</th><th>Accessed</th><th>Rule</th></tr></thead><tbody>';
    arr.forEach(function(s){
      /* a source with no URL is printed as its name: an anchor with an empty
         href reloads the page and looks like a source that can be opened,
         which is worse than saying nothing */
      h+='<tr><td class="nm">'+(s.url?('<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.name)+'</a>'):esc(s.name))+'</td><td>'+(s.date?esc(s.date):'<span class="muted">not stated</span>')+'</td><td>'+(s.accessed?esc(s.accessed):'<span class="muted">not recorded</span>')+'</td><td class="small">'+esc(s.rule)+'</td></tr>';
    });
    h+='</tbody></table>';
  });

  /* data-quality review list: rows stored with a minimum equal to a maximum */
  var fixed=[];
  DATA.forEach(function(a){
    (a.formula||[]).slice(1).forEach(function(r){
      if(r[5]!=null&&r[6]!=null&&Math.abs(r[5]-r[6])<1e-9) fixed.push({api:a.name,id:a.id,exc:r[0],val:r[5]});
    });
  });
  var fixedApis={}; fixed.forEach(function(f){ fixedApis[f.id]=1; });
  h+='<div class="sec">Data quality: excipient rows stored as a single value</div>';
  h+='<p class="small" style="margin:0 0 8px">These rows carry the same number as a minimum and as a maximum, so the tool holds that excipient at exactly that percentage instead of moving it inside a range. A single value is a legitimate record, but it is not a range: it cannot absorb a change of dose, and where it differs from the reference composition the difference is the rounding of the stored figure. This list is here so each one can be checked against its source.</p>';
  if(!fixed.length){ h+='<div class="msg ok">No rows are stored as a single value.</div>'; }
  else {
    h+='<div class="msg warn">'+fixed.length+' rows across '+Object.keys(fixedApis).length+' records are stored as a single value.</div>';
    h+='<table class="provt"><thead><tr><th>Record</th><th>Excipient</th><th class="num">Stored value</th></tr></thead><tbody>';
    fixed.forEach(function(f){
      h+='<tr><td class="nm"><a href="#api='+esc(f.id)+'" data-openapi="'+esc(f.id)+'">'+esc(f.api)+'</a>'+markChip(byId[f.id]||{})+'</td><td>'+esc(f.exc)+'</td><td class="num">'+f.val+'%</td></tr>';
    });
    h+='</tbody></table>';
  }

  h+='<div class="sec">Values used by the calculators</div>';
  h+='<table class="provt"><thead><tr><th>Source</th><th>Status</th><th>Date</th><th>Accessed</th></tr></thead><tbody>';
  Object.keys(PROV.REFS).forEach(function(k){
    var r=PROV.REFS[k];
    h+='<tr><td class="nm"><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.name)+'</a><div class="small">'+esc(r.note||'')+'</div></td><td><span class="sstatus '+PROV.statusClass(r.status)+'">'+esc(r.status)+'</span></td><td>'+esc(r.published||'not stated')+'</td><td>'+(r.accessed?esc(r.accessed):'<span class="muted">not recorded</span>')+'</td></tr>';
  });
  h+='</tbody></table>';
  h+='<p class="small">Access dates are recorded only where this build actually opened the page. Where a date is missing it says "not recorded" rather than carrying a date that was never taken.</p>';
  openSheet('Sources and data quality',h);
}

/* ---------------- global wiring ---------------- */
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.getAttribute) return;
  var st=t.getAttribute('data-studio');
  if(st){
    var a=byId[st];
    if(a){ if(S.form==='capsule') openCapsuleStudio(a); else openStudio(a); }
    return;
  }
  var oa=t.getAttribute('data-openapi');
  if(oa){ closeSheet(); select(oa); return; }
  var vl=t.getAttribute('data-verload');
  if(vl){ loadVersion(vl); return; }
  var vd=t.getAttribute('data-verdel');
  if(vd){ if(confirm('Delete this saved version? The formula itself is not affected.')){ versDelete(vd); renderCard(); } return; }
});

try{
  if(window.cfConfigured&&cfConfigured()){ setTimeout(function(){ try{ cfFlush(); }catch(e){} },1500); }
  window.addEventListener('online',function(){ try{ if(window.cfConfigured&&cfConfigured()) cfFlush(); }catch(e){} });
}catch(e){}

/* ---------------- reference numbering ----------------
   Every figure on a row is a document's figure, and the document is named on
   the row. This puts a number beside the row and one numbered list under the
   table, so a reader can find the document, its page or claim, and what kind
   of source it is without reading a paragraph per row.

   Two rules decide the numbering:
   - one number per document, page or claim, AND band. Two rows citing the same
     patent claim with different bands are different references: sharing a
     number would print a citation that does not support the figure beside it.
   - the entry keeps the wording of the row that first claimed it, so the band
     written in the list is the band that row is actually measured against.

   In the adapted state (a published formula re-solved at another dose) no
   figure on the table is the document's any more, so no number is shown: each
   row says "adapted by this tool" instead. The API row never carries a number:
   its figure is the reader's input, not a document's.

   The list prints the document's own numbers as written, including a band
   given in milligrams. It makes no comparison of its own, so it cannot
   reintroduce a comparison across units: the row's CHECK does that, and it
   already converts a milligram band before comparing. */
function refParse(text){
  var x=String(text||'').replace(/\s+/g,' ').trim();
  x=x.replace(/^(unverified\s*\/\s*requires confirmation)\s*/i,'');
  /* only a kind label is stripped from the front, never a document's own name:
     the general rule for a run of capitals also ate the FDA, USP and EMA names
     off the front of the documents that carry them */
  /* a label is only a label when a separator follows it: the manufacturer guide's
     own name begins with the word Manufacturer and must stay, SPC: is a label */
  var _LABEL=/^(GUIDELINE|SPC|LABEL|PATENT|MANUFACTURER|PAPER|PROPOSAL|REMAINDER|NO BAND FOR THIS ROW|NO SOURCE|NAMED, AMOUNT NOT PUBLISHED|DERIVED FROM THE SPC|DERIVED FROM THE DOCUMENT)\s*[:\u00b7]/i;
  for(var g=0;g<4;g++){
    var before=x;
    x=x.replace(_LABEL,'');
    x=x.replace(/^(named in the|stated in the|listed in the)\s+/i,'');
    x=x.trim();
    if(x===before) break;
  }
  x=x.split(/\s*This row's\s/i)[0].replace(/[\s,;]+$/,'').trim();
  var mPage=x.match(/\bpp?\.\s*(\d+(?:\s*[-\u2013]\s*\d+)?)/i);
  var mClaim=x.match(/\bclaims?\s+(\d+)/i);
  var mTable=x.match(/\bTable\s+(\d+)/i);
  var mSec=x.match(/\bsection\s+(\d+(?:\.\d+)*)/i);
  var loc=mPage||mClaim||mTable||mSec;
  var doc=x, locator='', pages=[];
  if(loc){
    doc=x.slice(0,loc.index).replace(/[,:;\s]+$/,'').trim();
    if(mPage){
      locator='p.'+mPage[1].replace(/\s*[-\u2013]\s*/,'-');
      var a=mPage[1].split(/\s*[-\u2013]\s*/).map(Number);
      if(a.length>1){ for(var i=a[0];i<=a[1];i++) pages.push(i); } else { pages.push(a[0]); }
    } else if(mClaim){ locator='claim '+mClaim[1]; }
    else if(mTable){ locator='Table '+mTable[1]; }
    else { locator='section '+mSec[1]; }
  }
  var after=loc?x.slice(loc.index):x;
  var mBand=after.match(/([0-9]+(?:\.[0-9]+)?\s*[-\u2013]\s*[0-9]+(?:\.[0-9]+)?\s*(?:%|mg))/i);
  var band=mBand?mBand[1].replace(/\s*/g,''):'';
  /* the key ignores the parenthetical detail a citation may or may not carry -
     the strength of the product, a registration number - because the same
     document is cited with it and without it, and both name one document */
  var docKey=String(doc||x).replace(/\([^)]*\)/g,' ').replace(/^\s*manufacturer technical guide:\s*/i,'')
    .toLowerCase().replace(/[^a-z0-9\/]+/g,' ').trim();
  return {doc:doc||x, docKey:docKey, locator:locator, band:band, pages:pages, text:x};
}
function refSplit(text){
  var parts=String(text||'').split(/[.;,]\s*(?=\bpp?\.\s*\d)/i);
  if(parts.length<2) return [text];
  if(!/\bpp?\.\s*\d/i.test(parts[0])){
    parts[1]=parts[0].replace(/[,;.\s]+$/,'')+', '+parts[1];
    parts.shift();
  }
  var doc=(parts[0].match(/^(.*?)\bpp?\.\s*\d/i)||[])[1]||'';
  doc=doc.replace(/[,:;\s]+$/,'').trim();
  /* A note can cite one document and then another. When a part is a bare
     locator ("pp.82-83."), its document is the one named at the end of the part
     before it, not the first part's document: the sentence that names the second
     book closes the part that carries the first locator. Without this the second
     entry printed the first document's sentence with the second locator, which is
     two different claims in one citation. */
  function docNamedLate(prev){
    var t=String(prev||'').trim();
    var m=t.match(/\bin\s+([A-Z][\s\S]{7,120})$/);
    if(!m) return '';
    var cand=m[1].replace(/[,;.\s]+$/,'').trim();
    /* a phrase that names a document carries a year, an edition, a volume or a
       title colon; anything else is prose that happens to end in "in ..." */
    if(!/(\(\d{4}\)|\bed\.|\bvol\.|:)/i.test(cand)) return '';
    return cand;
  }
  return parts.map(function(p,i){
    if(i===0) return p.trim();
    var own=(p.match(/^(.*?)\bpp?\.\s*\d/i)||[])[1]||'';
    own=own.replace(/[\s,;.]+$/,'').trim();
    if(own) return p.trim();
    var late=docNamedLate(parts[i-1]);
    var use=late||doc;
    return (use?use+', ':'')+p.trim();
  });
}
/* a document's stable token: the patent or publication number when there is
   one, otherwise the leading words of its title. Two mentions of the same
   document share a token, so they share a number. */
function normSrc(t){ return String(t||'').replace(/[\s\/]/g,'').toUpperCase(); }
function docToken(text){
  var t=String(text||'');
  var m=t.match(/\b(WO|EP|CN|US|JP|KR)\s?\d{4,}[A-Z0-9\/]*/i);
  if(m) return m[0].replace(/[\s\/]/g,'').toUpperCase();
  /* a document's own number is its identity whatever wording surrounds it: a
     guide cited once as "document 20-237402, Table 1" and once as "document
     20-237402, p.2" is one document, and a reference list carries it once */
  var m3=t.match(/\b(?:document|doc\.?|TDS|CosIng|CID)\s*[-\u2013]?\s*(\d[0-9A-Za-z\/\-]*)/i);
  if(m3) return 'DOC:'+m3[1].replace(/[^0-9A-Za-z]/g,'').toUpperCase();
  var m4=t.match(/\b(FDA-\d{4}-D-\d+)/i); if(m4) return 'DOC:'+m4[1].toUpperCase();
  var m5=t.match(/\b(EMA\/[A-Z0-9\/]+)/i); if(m5) return 'DOC:'+m5[1].toUpperCase();
  var m6=t.match(/\bUSP\s*<?\s*(\d{3,5})\s*>?/i); if(m6) return 'DOC:USP'+m6[1];
  var m7=t.match(/\bR\/\d{2,}/); if(m7) return 'DOC:'+m7[0].toUpperCase();
  var m2=t.match(/^[^,;]{8,70}/);
  return m2?m2[0].toLowerCase().replace(/[^a-z0-9]+/g,' ').trim():'';
}
/* put a number immediately after the first place a document is named */
/* the same, but insensitive to the spaces and slashes a document number is
   written with: a source list writes "CN 1682720 A" and a sentence writes
   "CN1682720A", and both name one document. Without this the number is
   silently dropped wherever the spelling differs. */
function insertSupAfterTextLoose(root,needle,n){
  if(!root||!needle) return false;
  var norm=function(t){ return String(t).replace(/[\s\/]/g,'').toUpperCase(); };
  var target=norm(needle);
  if(target.length<6) return false;
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false), node;
  while((node=walker.nextNode())){
    var txt=node.nodeValue||''; var nt=norm(txt);
    var at=nt.indexOf(target);
    if(at<0) continue;
    /* map the normalised match back to a position in the original text */
    var seen=0,start=-1,end=-1;
    for(var i=0;i<txt.length;i++){
      if(start<0&&seen===at) start=i;
      if(/[\s\/]/.test(txt[i])) continue;
      seen++;
      if(seen===at+target.length){ end=i+1; break; }
    }
    if(start<0||end<0) continue;
    var after=node.splitText(end);
    var sup=document.createElement('sup'); sup.className='rn'; sup.setAttribute('data-ref',n); sup.textContent='['+n+']';
    after.parentNode.insertBefore(sup,after);
    return true;
  }
  return false;
}
function insertSupAfterText(root,needle,n){
  if(!root||!needle) return false;
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false), node;
  var low=needle.toLowerCase();
  while((node=walker.nextNode())){
    var i=node.nodeValue.toLowerCase().indexOf(low);
    if(i<0) continue;
    var after=node.splitText(i+needle.length);
    var sup=document.createElement('sup'); sup.className='rn'; sup.setAttribute('data-ref',String(n)); sup.textContent='['+n+']';
    after.parentNode.insertBefore(sup,after);
    return true;
  }
  return false;
}
window.numberReferences=numberReferences;

/* PHASE 1 PILOT, ONE RECORD: the references as a table, built where the numbered
   list actually lands rather than where the entries are made.
   Four columns, and every one of them comes from the entry itself. A cell the
   record does not carry prints "not recorded": never blank, never guessed. No
   country column, because no source record carries a jurisdiction.

   The split into document / locator / value follows the shape the entries are
   written in: the citation, then a colon, then what the document says. Three
   rules, in order, and nothing else:
     1. the entry's own locator, at its last occurrence, when a colon follows it;
     2. the record's own phrase "As this record records it:" where a record
        states what it took from the document;
     3. the first colon outside brackets, and only when no full stop comes
        before it: a colon in a later sentence is not the citation's colon.
   An entry that matches none of them keeps its whole sentence as the value. */
function vfSplitEntry(e){
  var t=String(e.text||'').trim().replace(/[.\s]+$/,'');
  var loc=String(e.locator||'').trim();
  var doc=t, val='', cut=-1, colonAt=-1;
  if(loc){
    var low=t.toLowerCase(), l=loc.toLowerCase(), i=low.lastIndexOf(l);
    while(i>=0){
      /* the locator may be written inside brackets - "(p.2): value" - so the
         colon is allowed to sit past a closing bracket */
      var after=t.slice(i+loc.length);
      var mm=after.match(/^\s*[)\]]?\s*:/);
      if(mm){ cut=i; colonAt=i+loc.length+mm[0].length-1; break; }
      i=(i>0)?low.lastIndexOf(l,i-1):-1;
    }
  }
  if(cut<0){
    var m=t.match(/As this record records it(?:,?\s*read on [^:]{4,40})?:/);
    if(m){ cut=m.index; colonAt=m.index+m[0].length-1; }
  }
  if(cut<0){
    var depth=0, at=-1;
    for(var k=0;k<t.length;k++){
      var ch=t.charAt(k);
      if(ch==='('||ch==='[') depth++;
      else if(ch===')'||ch===']') depth=Math.max(0,depth-1);
      else if(ch===':'&&depth===0&&t.charAt(k+1)===' '){ at=k; break; }
      else if(ch==='.'&&t.charAt(k+1)===' '&&depth===0){ break; }
    }
    if(at>=0){ cut=at; colonAt=at; }
  }
  if(cut>=0){ doc=t.slice(0,cut); val=t.slice(colonAt+1); }
  if(loc&&cut>=0){
    /* "printed p.110" is one locator, not a document ending in the word
       "printed": the lowercase word that runs straight into a page reference
       moves with it */
    if(/^(p|pp)\./i.test(loc)){
      var pm=doc.match(/(?:^|[,(]\s*)([a-z][a-z.]{2,12})\s+$/);
      if(pm){ loc=pm[1]+' '+loc; doc=doc.slice(0,pm.index+(pm[0].length-pm[1].length-1)).replace(/[\s,;(]+$/,''); }
    }
  }
  /* a bracket left open by the cut belongs to the locator, not to the name */
  doc=doc.replace(/[\s(\[]+$/,'').replace(/[\s,;:.\u00b7\-]+$/,'').trim();
  val=val.replace(/^[\s:;\-\u2013.,]+/,'').replace(/[.;,\s]+$/,'').trim();
  /* a trailing clause that says what the record did with the figure ("which is
     this record's level for that active") is the record talking, not the
     document; the value cell stops before it and the full sentence stays in
     the list below */
  val=val.replace(/,\s*which is this record's [^.;]*[.;]?$/i,'').replace(/[.;,\s]+$/,'').trim();
  var locOut=loc;
  if(!locOut){
    /* the entry names its own part of the document in words ("Boiling Point
       section"); that phrase is the locator as written, so it is moved, not
       invented */
    var m2=doc.match(/,\s*([A-Z][A-Za-z0-9 \-\/]{1,40} section)$/);
    if(m2){ locOut=m2[1]; doc=doc.slice(0,m2.index).trim(); }
  }
  var dm=t.match(/(?:read on|retrieved|queried|read)\s+(\d{4}-\d{2}-\d{2}|\d{1,2}\s+\w+\s+\d{4})/i);
  return { doc:doc, loc:locOut, date:dm?dm[1]:'', val:val };
}
/* the references panel is built after the tab bar, sometimes after the pass
   that calls this, so the table waits for the panel rather than being lost */
function vfRefTableWhenReady(a){
  vfRefTable(a);
  if(document.querySelector('.reftabwrap')) return;
  if(window.__vfRefWatch) return;
  try{
    var host=document.getElementById('card')||document.body;
    var mo=new MutationObserver(function(){
      vfRefTable(a);
      if(document.querySelector('.reftabwrap')){ window.__vfRefWatch=0; mo.disconnect(); }
    });
    window.__vfRefWatch=1;
    mo.observe(host,{childList:true,subtree:true});
  }catch(e){}
}
/* PHASE 1 PILOT, ONE RECORD: the fields, source by source.
   One row per field the record carries, one column per source it cites for
   those fields. Where two sources state different things, both are in their own
   column and neither is chosen over the other: the record's own note for that
   field is printed beside them. Nothing is ranked, nothing is averaged and no
   cell is filled from anywhere but the field itself. */
function vfSrcReg(){
  try{
    if(window.__vfSrcReg) return window.__vfSrcReg;
    var found=null;
    function scan(o,d){
      if(!o||typeof o!=='object'||d>5||found) return;
      var ks=Object.keys(o);
      if(ks.indexOf('eda-leaflet')>=0){ found=o; return; }
      for(var i=0;i<ks.length;i++) scan(o[ks[i]],d+1);
    }
    if(typeof REFPROD!=='undefined') scan(REFPROD,0);
    window.__vfSrcReg=found||{};
    return window.__vfSrcReg;
  }catch(e){ return {}; }
}
function vfSrcLabel(id){
  try{
    var s=vfSrcReg()[id]||{};
    var t=String(s.type||'').replace(/\s*\([^)]*\)\s*$/,'').trim();
    if(!t) t=String(id||'');
    return t.charAt(0).toUpperCase()+t.slice(1);
  }catch(e){ return String(id||''); }
}
var VF_FIELDS=[['Composition','qualitativeComposition'],['Physical','physical'],['Form and route','dosageFormRoute'],
  ['Strengths','availableStrengths'],['Packaging','packaging'],['Shelf life','shelfLife'],['Storage','storage'],
  ['Dissolution','dissolution'],['Lab data','labData']];
/* one cell's worth of a field, in the field's own words: an excipient row keeps
   its name and the function the record gives it, a descriptive value keeps its
   parts, and nothing is summarised */
function vfCell(v){
  function one(x){
    if(x==null) return '';
    if(typeof x==='object'){
      if(x.n) return '<b>'+esc(String(x.n))+'</b>'+(x.f?(' <span class="rbfn">'+esc(String(x.f))+'</span>'):'');
      var parts=[];
      ['text','shape','colour','imprint','score','coat'].forEach(function(k){ if(x[k]) parts.push(esc(String(x[k]))); });
      if(parts.length) return parts.join(' \u00b7 ');
      var keys=Object.keys(x).filter(function(k){ return x[k]!=null&&x[k]!==''; });
      return keys.map(function(k){ return esc(k+': '+String(x[k])); }).join('; ');
    }
    return esc(String(x));
  }
  if(Array.isArray(v)) return v.map(function(x){ return '<div class="disli">'+one(x)+'</div>'; }).join('');
  return one(v);
}
/* the URL the record stores for a source: the registry entry's own url when it
   is a real one, otherwise the record-level field the placeholder points at.
   A source with neither keeps no link and says so rather than showing a dead
   control. */
function vfSrcUrl(id, ref){
  try{
    var e=vfSrcReg()[id]||{}, u=String(e.url||'').trim();
    if(/^https?:\/\//i.test(u)) return u;
    var m=u.match(/per record, see (.+)$/i);
    if(m){
      var paths=String(m[1]).split(/\s+or\s+/);
      for(var i=0;i<paths.length;i++){
        var p=paths[i].trim().replace(/^ref\./,'');
        var v=p.split('.').reduce(function(o,k){ return (o&&typeof o==='object')?o[k]:null; }, ref||{});
        if(typeof v==='string'&&/^https?:\/\//i.test(v)) return v;
      }
    }
  }catch(e){}
  return '';
}
/* the section or page as the field's own sentence writes it; a page-deep link
   is not built, because no record stores a page number to link to */
function vfLocator(text){
  var m=String(text||'').match(/\b(sections?\s+\d[\d.,\s]*(?:and\s+\d[\d.]*)?|printed\s+p\.\s?\d+|pp?\.\s?\d+)/i);
  return m?m[1].replace(/[\s,]+$/,'').replace(/\s+/g,' ').trim():'';
}
function vfCellText(v){
  function one(x){
    if(x==null) return '';
    if(typeof x==='object'){
      if(x.n) return String(x.n)+(x.f?(' ('+String(x.f)+')'):'');
      var parts=[];
      ['text','shape','colour','imprint','score','coat'].forEach(function(k){ if(x[k]) parts.push(String(x[k])); });
      if(parts.length) return parts.join(' ');
      return Object.keys(x).filter(function(k){ return x[k]!=null&&x[k]!==''; }).map(function(k){ return k+': '+x[k]; }).join('; ');
    }
    return String(x);
  }
  if(Array.isArray(v)) return v.map(one).join(' \u00b7 ');
  return one(v);
}
/* the physical field is one sentence with a repetition in it: the appearance,
   the form noun and the odour are separated here, and everything the sentence
   also carries (shape, colour, imprint, score, coat) is kept verbatim in an
   "also recorded" line rather than dropped or forced into a slot */
function vfPhysical(v){
  var text=(v&&typeof v==='object')?String(v.text||''):String(v==null?'':v);
  var out=[], also=[];
  var m=text.match(/^(.*?)\s+(gel|cream|ointment|solution|suspension|lotion|paste|emulsion)\s+with\s+(?:an?\s+)?(.*odou?r)\s*$/i);
  if(m){
    out.push(['Appearance', m[1].trim()]);
    out.push(['Dosage form', m[2].trim()]);
    out.push(['Odour', m[3].trim()]);
  } else {
    out.push(['Appearance', text]);
    out.push(['Odour', 'not recorded']);
  }
  if(v&&typeof v==='object'){
    [['shape','Shape'],['colour','Colour'],['imprint','Imprint'],['score','Score'],['coat','Coat']].forEach(function(kv){
      if(v[kv[0]]) also.push(kv[1]+': '+String(v[kv[0]]));
    });
  }
  return '<div class="physrows">'+out.map(function(r){
    return '<div class="physrow"><span class="physk">'+esc(r[0])+'</span><span class="physv">'+esc(r[1])+'</span></div>';
  }).join('')+'</div>'+(also.length?('<div class="physalso"><b>Also recorded for this field:</b> '+esc(also.join('; '))+'</div>'):'');
}
/* the record's own sentence about a disagreement, matched to the field it names.
   It marks the disagreement and never chooses between the sources. */
function vfConflictFor(ref, label){
  var list=(ref&&ref.conflicts)||[], hit='';
  list.forEach(function(c){
    if(hit) return;
    var m=String(c).match(/^\s*([A-Za-z][A-Za-z \-\/]{2,28}):\s/);
    if(m&&m[1].trim().toLowerCase()===String(label).toLowerCase()) hit=String(c);
  });
  return hit;
}
function vfDisagreeTable(a){
  try{
    if(!a||a.id!=='aescin-deas-gel') return;
    var root=document.getElementById('card');
    if(!root) return;
    var panel=root.querySelector('.mdpanel[data-tab="References & Source Records"]');
    if(!panel) return;
    Array.prototype.forEach.call(document.querySelectorAll('.disagwrap'),function(o){ if(o.parentNode) o.parentNode.removeChild(o); });
    var byId=(typeof REFPROD!=='undefined'&&REFPROD.byId)?REFPROD.byId:{};
    var rec=typeof byId==='function'?byId(a.id):byId[a.id];
    var ref=(rec&&rec.ref)||{};
    var fields=ref.fields||{};
    var rows=[], cols=[];
    VF_FIELDS.forEach(function(pair){
      var f=fields[pair[1]];
      if(!f) return;
      if(pair[1]==='labData'&&(f.v==null)) return;
      var srcs=[f.src,f.src2].filter(function(x){ return !!x; });
      srcs.forEach(function(id){ if(cols.indexOf(id)<0) cols.push(id); });
      rows.push({label:pair[0],key:pair[1],f:f,srcs:srcs});
    });
    if(!rows.length||!cols.length) return;
    var body=rows.map(function(r){
      var f=r.f;
      var vals=Array.isArray(f.v)?f.v.slice():(f.v==null?[]:[f.v]);
      var map={};
      if(r.srcs.length>1&&vals.length===r.srcs.length){ vals.forEach(function(v,i){ map[r.srcs[i]]=v; }); }
      else if(r.srcs.length){ map[r.srcs[0]]=(vals.length>1?vals:vals[0]); }
      var present=[], silent=[];
      cols.forEach(function(id){
        var v=map[id];
        if(v===undefined||v===null||(Array.isArray(v)&&!v.length)) silent.push(id);
        else present.push(id);
      });
      var srcsHtml=present.map(function(id){
        var v=map[id], e=vfSrcReg()[id]||{};
        /* the section can be in the value's own sentence or in the record's note
           for the field; the note speaks for the field, so it is used only when
           one source speaks for it, never spread across two */
        var url=vfSrcUrl(id,ref), loc=vfLocator(vfCellText(v)), rd=String(e.retrieved||'').trim();
        if(!loc&&present.length===1) loc=vfLocator(String(f.note||''));
        /* the registry entry's own read date, or the date its own sentence gives
           ("... as this record records it, read on 2026-12-24: ..."); a source
           with neither says so rather than borrowing another source's date */
        if(!rd){
          var dm=String(e.name||'').match(/read on (\d{4}-\d{2}-\d{2})/i);
          if(dm) rd=dm[1];
        }
        var body=(r.key==='physical')?vfPhysical(v):vfCell(v);
        return '<div class="disagpair"><div class="dissrc">'+esc(vfSrcLabel(id))+'</div>'+
          '<div class="disval">'+body+'</div>'+
          '<div class="dissrcline">'+
            (url?('<a class="dissrclink" href="'+esc(url)+'" target="_blank" rel="noopener">View original source<span class="disarw">\u2197</span></a>'+(e.urlNote?' <span class="disurlnote">'+esc(e.urlNote)+'</span>':''))
                :'<span class="disno">No document link stored for this source</span>')+
            '<span class="disdot">\u00b7</span><span>'+(loc?esc(loc):'section or page not recorded')+'</span>'+
            '<span class="disdot">\u00b7</span><span>'+(rd?('Read on '+esc(rd)):
                (String(ref.retrieved||'').trim()?('Read on '+esc(String(ref.retrieved).trim())+' (record\u2019s date)'):'Read date not recorded'))+'</span>'+
          '</div></div>';
      }).join('');
      var silentHtml=silent.length?('<div class="dissilent" hidden><b>The other '+silent.length+
        (silent.length===1?' source says':' sources say')+' nothing for this field:</b> '+
        silent.map(function(id){ return esc(vfSrcLabel(id)); }).join(', ')+
        '. That is what the record shows; it does not record whether they were looked at for this field.</div>'):'';
      var count=silent.length?('<button type="button" class="disagcount" aria-expanded="false">'+
        '<span class="disagct">'+present.length+' of '+cols.length+' sources</span>'+
        '<span class="disagdot">\u00b7</span><span class="disagsil">'+silent.length+' say nothing</span>'+
        '<span class="disagchev" aria-hidden="true">\u25be</span></button>'):'';
      var conf=vfConflictFor(ref,r.label);
      var badge=conf?('<span class="disagbadge" title="'+esc(conf)+'">Sources disagree</span>'):'';
      var note=f.note?('<div class="disagnote"><span class="rbk2">What the record says about this field</span>'+
        esc(String(f.note))+'</div>'):'';
      return '<div class="disagfield"><div class="disaghead"><span class="disaglabel">'+esc(r.label)+'</span>'+
        badge+count+'</div><div class="disagsrcs">'+srcsHtml+'</div>'+silentHtml+note+'</div>';
    }).join('');
    var legend=cols.map(function(id){
      var s=vfSrcReg()[id]||{};
      var nm=String(s.name||id).split(/\.\s*As this record records it/)[0].trim();
      return '<li><b>'+esc(vfSrcLabel(id))+'</b>: '+esc(nm)+(s.retrieved?', read '+esc(String(s.retrieved)):'')+'</li>';
    }).join('');
    var wrap=document.createElement('div');
    wrap.className='disagwrap';
    wrap.innerHTML='<div class="sec">The fields, source by source</div>'+
      '<div class="reftabnote">One block per field this record carries. A block shows only the sources that carry something for that field, each named above what it says, with the link the record stores for it, the section or page its own sentence names, and the date it was read. Sources that say nothing are behind the count. Where two sources state different things, both stand, the field is marked, and neither is chosen.</div>'+
      '<div class="disaglist">'+body+'</div>'+
      '<div class="disagreeg"><div class="rbk2">The sources, in order</div><ol>'+legend+'</ol></div>';
    wrap.addEventListener('click',function(ev){
      var b=ev.target;
      while(b&&b!==wrap&&!(b.classList&&b.classList.contains('disagcount'))) b=b.parentNode;
      if(!b||b===wrap) return;
      var field=b.closest('.disagfield'); if(!field) return;
      var sil=field.querySelector('.dissilent'); if(!sil) return;
      var open=sil.hasAttribute('hidden');
      if(open) sil.removeAttribute('hidden'); else sil.setAttribute('hidden','');
      b.setAttribute('aria-expanded',open?'true':'false');
    });
    var list=panel.querySelector('.refnumlist');
    if(list&&list.parentNode===panel) panel.insertBefore(wrap,list);
    else panel.appendChild(wrap);
  }catch(e){}
}

function vfRefTable(a){
  try{
    if(!a||a.id!=='aescin-deas-gel') return;
    var root=document.getElementById('card');
    if(!root) return;
    var panel=root.querySelector('.mdpanel[data-tab="References & Source Records"]');
    if(!panel) return;
    Array.prototype.forEach.call(document.querySelectorAll('.reftabwrap'),function(o){ if(o.parentNode) o.parentNode.removeChild(o); });
    var entries=window.__vfRefEntries||[];
    if(!entries.length) return;
    var rows=entries.slice().sort(function(x,y){return x.n-y.n;}).map(function(e){
      var p=vfSplitEntry(e);
      return '<tr><td><span class="rtname"><span class="rtn">['+e.n+']</span> '+esc(p.doc||e.text)+'</span></td>'+
        '<td>'+esc(p.loc||'not recorded')+'</td>'+
        '<td>'+esc(p.date||'not recorded')+'</td>'+
        '<td>'+esc(p.val||'not recorded')+'</td></tr>';
    }).join('');
    var wrap=document.createElement('div');
    wrap.className='reftabwrap';
    /* the four words are printed once, above the numbered list, by
       build/app.js: a chip row here said "Extracted" for every entry on this
       one record while the entries themselves now carry their own state, and
       two answers to one question on one tab is the fault this pass exists to
       remove */
    wrap.innerHTML='<div class="sec">References, as a table</div>'+
      '<div class="reftabnote">Each row is one entry from the reference list: the source, the section or page read, the date it was read, and the value it states there. A cell the record does not carry says so rather than being left blank.</div>'+
      '<table class="reftab"><thead><tr><th>Document</th><th>Section or page</th><th>Date read</th><th>Source value</th></tr></thead><tbody>'+
      rows+'</tbody></table>';
    panel.insertBefore(wrap,panel.firstChild);
  }catch(e){}
}
function numberReferences(root){
  if(!root||!root.querySelector) return;
  var badge=root.querySelector('.obadge');
  var adapted=!!(badge&&/adapted/i.test(badge.textContent||''));
  var entries=[], num=0;
  /* ONE PASS, ONE NUMBERING.
     This function is called more than once on a card: the render numbers the
     card, and the finished-tests fill numbers it again because that panel is
     written after the first pass. Each pass mints numbers from the pointers it
     reads, so a pass that skipped the pointers an earlier pass had already
     numbered minted only the new ones, replaced the card's list with those, and
     left every earlier number on the card pointing at nothing: cefixime printed
     [7] to [16] against a six-entry list, metformin [23] against eight. The
     markers this function made are therefore cleared here, before anything is
     read, so every pass numbers every pointer on the card and the list is the
     card's list. A marker is this function's own: it carries sup.rn with a
     data-ref, and nothing else on the card writes that pair. */
  try{
    Array.prototype.forEach.call(root.querySelectorAll('sup.rn[data-ref]'),function(sup){
      if(sup.parentNode) sup.parentNode.removeChild(sup);
    });
  }catch(e){}
  /* two names for one page are one document: the register search is cited as a
     verification route in one place and as the public register in another, and a
     reference list carries the page once */
  function srcUrlFor(text){
    var t=String(text||'').toLowerCase(), hit='';
    if(typeof SRC==='undefined') return '';
    SRC.forEach(function(src){
      if(hit||!src||!src.title||!src.url) return;
      /* a citation is written with the title the record was read under. An entry
         renamed since then keeps the old wording as an alias, so the citation
         still resolves to its link: without this, renaming a title turned its
         entry into one with no address and no read. */
      var full=String(src.title).slice(0,26).toLowerCase().replace(/\s+$/,'');
      if(full.length>=18&&t.indexOf(full)>=0){ hit=String(src.url); return; }
      /* an alias is a whole earlier title of this entry. The citation on the
         card is that title at the start of the entry, so an alias is matched
         only there: anywhere else it would claim citations of other documents
         that happen to begin the same way. */
      var ak=src.aka||[];
      for(var i=0;i<ak.length;i++){
        var a=String(ak[i]||'').toLowerCase().replace(/\s+$/,'');
        if(a&&t.indexOf(a)===0){ hit=String(src.url); return; }
      }
    });
    return hit;
  }
  function findEntry(p){
    for(var i=0;i<entries.length;i++){
      var e=entries[i];
      if(e.text===p.text) return e;
      if(p.url&&e.url&&p.url===e.url) return e;
      /* a document number is one document whatever wording surrounds it, but one
         number per document-and-page, as the note above says: two citations of
         one document that each name a different page or table are two entries,
         because the entry has to carry the page the row's own sentence names. A
         citation that names no page still joins the document's entry, so a
         document cited with and without a page is not printed twice. */
      if(p.tok&&e.tok&&p.tok===e.tok&&(!p.locator||!e.locator||p.locator===e.locator)) return e;
      /* THE SAME PAGE IS THE SAME SECTION, WHATEVER ROW WAS READ FROM IT. One
         table carries one row per excipient and every one of those rows cites
         the table, not a document of its own: seven rows of the lacosamide
         table made seven entries until this line stopped reading the band as
         part of the document's identity. The band a row names is a claim the
         entry carries, so the row's sentence joins the entry and its figure
         travels as a claim under it. Two citations that name different pages or
         tables are still two entries - that is the section - and a document
         cited with and without a page is still one entry. */
      if(p.tok&&e.tok===p.tok&&e.locator===p.locator) return e;
      if(e.docKey===p.docKey&&e.locator===p.locator) return e;
      if(e.docKey===p.docKey&&e.pages.length&&p.pages.length&&
         p.pages.some(function(x){return e.pages.indexOf(x)>=0;})) return e;
    }
    return null;
  }
  /* NUMBERS ARE PER CARD, NOT GLOBAL.
     A document takes the number its first citation on THIS card gives it, so the
     same paper is [1] on one record and [4] on another. Never write a reference
     number into prose by hand: it would be wrong the moment either card gains a
     reference. Cite by pointer (data-cite) and let this mint the number, and if a
     sentence must point at another card's list, write "the reference on the
     atorvastatin card" rather than a number. */
  /* what a citation asserts about the document: where in it to look, and what
     it says there. A claim is only made when the record's own text carries a
     locator - no locator, no claim, and the entry stays as it was. */
  /* A LOCATOR IS A TOKEN, NOT A SUBSTRING. "Table 1" sits inside "Table 10" and
     "p.55" inside "p.558", so slicing from the first indexOf match began the
     claim inside whatever word the locator was a fragment of, and the claim
     printed as the tail of that word. The locator is taken where it stands
     alone, and the claim after it starts on a word boundary. */
  function locatorAt(t,loc){
    var from=0, i;
    while((i=t.indexOf(loc,from))>=0){
      var before=i>0?t.charAt(i-1):'', after=t.charAt(i+loc.length);
      if(!/[A-Za-z0-9]/.test(before)&&!/[A-Za-z0-9]/.test(after)) return i;
      from=i+1;
    }
    return -1;
  }
  function refClaim(txt,locator){
    if(!locator) return null;
    var t=String(txt||'').replace(/\s+/g,' ');
    var loc=String(locator);
    var i=locatorAt(t,loc);
    if(i<0) i=t.indexOf(loc);
    if(i<0) return null;
    var start=i+loc.length;
    /* the fallback can still land inside a longer token; if it does, the claim
       starts at the next word, never in the middle of one */
    if(start>0&&/[A-Za-z0-9]/.test(t.charAt(start-1))&&/[A-Za-z0-9]/.test(t.charAt(start))){
      var sp=t.indexOf(' ',start);
      if(sp<0) return null;
      start=sp;
    }
    var after=t.slice(start).replace(/^[\s:;\u00b7\-\u2013),.]+/,'').split(/[;(]/)[0].trim();
    if(!after) return null;
    after=after.replace(/[.;,]+$/,'').trim();
    /* the row's own chip already carries the role, so "sodium starch glycolate as
       disintegrant 2-8%" says it twice: drop the role, keep the name and the band */
    after=after.replace(/\s+as\s+(?:a\s+|an\s+|the\s+)?(?:disintegrant|lubricant|glidant|diluent|binder|filler|coating agent|coating|solvent|thickener|preservative|sweetener|colourant|colorant)\b/i,'').trim();
    /* A CLAIM IS PRINTED WHOLE. A phrase that stops in an ellipsis leaves the
       reader unable to tell whether the entry is quoting the document or hiding
       part of it, so the 90-character cap that cut it is gone: the claim runs to
       the end of its own sentence, which is where the row's figure is stated. */
    return {locator:String(locator), phrase:after};
  }
  function claimKey(c){ return (c.locator+'|'+c.phrase).toLowerCase(); }
  function addClaim(e,c){
    if(!c) return;
    e.claims=e.claims||[];
    var k=claimKey(c);
    for(var i=0;i<e.claims.length;i++){ if(claimKey(e.claims[i])===k) return; }
    e.claims.push(c);
  }
  /* the claims an entry has to print under itself: every one the record makes
     that the entry's own sentence does not already carry */
  function entryExtraClaims(e){
    /* the entry's own sentence and the note a fold wrote on it are both printed,
       so a claim either of them already carries is not printed again below */
    var out=[], t=(String(e.text||'')+' '+String(e.note||'')).replace(/\s+/g,' ').toLowerCase();
    (e.claims||[]).forEach(function(c){
      var head=c.phrase.toLowerCase().slice(0,24);
      if(t.indexOf(c.locator.toLowerCase())>=0 && head && t.indexOf(head)>=0) return;
      out.push(c);
    });
    return out;
  }
  /* RULE 7. A row's provenance note is not a document, so it may not be
     numbered among the references. Where the note names the document it is
     talking about, the entry is that document: the citation opens with the
     document and the note closes it. Where the note names no document ("no band
     for this row: this row is the blend as supplied"), it never reaches this
     function as a citation and stays on the row. */
  function noteAsCitation(t){
    var s=String(t||'').trim();
    var m=s.match(/^no band for this row\s*[-\u2013]\s*(.+)$/i);
    if(!m) return s;
    var rest=m[1].replace(/\.\s*$/,'').trim();
    if(!rest) return s;
    return rest+' (no band for this row).';
  }
  function addRefs(raw,forceUnv,kindHint){
    if(!raw) return [];
    var out=[], unv=!!forceUnv||/Unverified/i.test(raw);
    refSplit(raw).forEach(function(part){
      part=noteAsCitation(part);
      var p=refParse(part);
      if(!p.docKey) return;
      p.tok=docToken(part);
      p.url=srcUrlFor(part);
      var e=findEntry(p);
      if(!e){
        e={n:++num, docKey:p.docKey, tok:p.tok, locator:p.locator, band:p.band, pages:p.pages.slice(), text:p.text, kind:kindHint||'', unv:unv, url:p.url||'', claims:[]};
        addClaim(e,refClaim(p.text,p.locator));
        entries.push(e);
      } else {
        p.pages.forEach(function(x){ if(e.pages.indexOf(x)<0) e.pages.push(x); });
        if(unv) e.unv=true;
        if(kindHint&&!e.kind) e.kind=kindHint;
        /* the entry carries the fullest citation of the document: a later
           citation that also records what the document says adds it, rather than
           being dropped because the first one was shorter. It takes the entry's
           own sentence only when it says the same thing at greater length - the
           same claim, or no claim yet - because two rows of one table are two
           claims, and the entry keeps the row it opened with instead of trading
           one row's sentence for another's. */
        var _sameClaim=(e.claims||[]).every(function(c){
          var head=String(c.phrase||'').toLowerCase().slice(0,24);
          return !head||p.text.toLowerCase().indexOf(head)>=0;
        });
        if(p.text.length>e.text.length&&_sameClaim){ e.text=p.text; e.locator=p.locator||e.locator; }
        /* one document, one entry, and every claim the record makes about it:
           the page and the band a row is judged against live in the row's own
           citation, so they are carried here rather than replaced by whichever
           citation happened to be longest */
        addClaim(e,refClaim(p.text,p.locator));
      }
      out.push(e);
    });
    return out;
  }
  /* a sentence read off a chip is the sentence only: the chip's own kind label
     and any citation numbers already printed in it are the chip's, not the
     reference entry's */
  function refsubText(x){
    if(!x) return '';
    var c=x.cloneNode(true);
    Array.prototype.slice.call(c.querySelectorAll('[data-kind]')).forEach(function(k){ if(k.parentNode) k.parentNode.removeChild(k); });
    Array.prototype.slice.call(c.querySelectorAll('sup.rn')).forEach(function(n){ if(n.parentNode) n.parentNode.removeChild(n); });
    return String(c.textContent||'').replace(/\s+/g,' ').trim();
  }
  /* the trailing kind is printed only when the entry does not already say what
     kind of source it is: "(proposal)" after a sentence that opens "this tool's
     proposal:" is the same label twice */
  var KIND_WORD={proposal:"this tool's proposal",derived:'derived',report:'report',named:'named',leaflet:'',label:'label',patent:'patent',manufacturer:'manufacturer',guideline:'guideline',paper:'paper',remainder:'remainder',noband:'no band',none:'no source'};
  function statesKind(text,k){
    if(!k) return true;
    var t=String(text||'').toLowerCase();
    var lab=String((typeof KIND_LABEL!=='undefined'&&KIND_LABEL[k])||'').toLowerCase();
    var w=KIND_WORD[k]||'';
    return !!((lab&&t.indexOf(lab)>=0)||(w&&t.indexOf(w)>=0));
  }
  function sups(nums){
    var out='';
    nums.slice().sort(function(a,b){return a-b;}).forEach(function(n){
      out+='<sup class="rn" data-ref="'+n+'">['+n+']</sup>';
    });
    return out;
  }
  /* the rows of the formula table: each row names its own document and band */
  Array.prototype.forEach.call(root.querySelectorAll('.mbt tr'),function(tr){
    var cell=tr.querySelector('.nm')||tr.querySelector('td'); if(!cell) return;
    var srcs=Array.prototype.slice.call(cell.querySelectorAll('[data-rangesrc]'));
    var alts=Array.prototype.slice.call(cell.querySelectorAll('[data-altrange]'));
    function kindOf(el){
      var box=el.closest?el.closest('.refsub'):null;
      var k=box?box.querySelector('[data-kind]'):null;
      return k?(k.getAttribute('data-kind')||''):'';
    }
    var _kinds={};
    var texts=srcs.map(function(s){return {el:s,t:s.getAttribute('data-rangesrc')||'',k:kindOf(s)};})
      .concat(alts.map(function(s){ var t=(s.textContent||'').replace(/^\s*range:\s*/i,''); return {el:s,t:t,k:kindOf(s)}; }));
    if(!texts.length){
      /* a documented composition states its source inside the row, with no
         band attribute to read it from: take the row's own source line */
      Array.prototype.slice.call(tr.querySelectorAll('.refsub')).forEach(function(x){
        var cand=Array.prototype.slice.call(x.querySelectorAll('span')).filter(function(sp){return /^\s*source:/i.test(sp.textContent||'');});
        var raw=((cand.length?cand[0].textContent:refsubText(x))||'').replace(/\s+/g,' ').trim().replace(/^source:\s*/i,'');
        if(/\bpp?\.\s*\d|claims?\s+\d|Table\s+\d|section\s+\d|doi\s|PMC\d/i.test(raw)&&raw.length>15){
          var kk=x.querySelector('[data-kind]');
          var kv=kk?(kk.getAttribute('data-kind')||''):'';
          /* a row's own proposal is not a reference: the card says in the row
             that the level is this tool's, and a numbered reference list entry
             that begins "this tool's proposal" cites nothing a reader can open */
          /* only a documented composition's own source line takes the marker: a
             row's note is not a document, and the fallback also catches notes */
          var _dg=x.querySelector('[data-docgap-src]');
          if(kv!=='proposal'&&kv!=='none'&&kv!=='remainder') texts.push({t:raw,k:kv,el:_dg?x:null});
        }
      });
    }
    /* a row that names a document this build holds a reference for is a
       citation even when it names no page: the number is the point */
    function srcFor(t){
      var hit=null;
      SRC.forEach(function(src){
        if(hit||!src||!src.title) return;
        var f=String(src.title).split(/\s+[\u2014-]\s+/)[0].trim();
        if(f.length>=10&&String(t).indexOf(f)>=0) hit=src;
      });
      return hit;
    }
    texts=texts.filter(function(o){ return /\d/.test(o.t)&&(/\bpp?\.\s*\d|claims?\s+\d|Table\s+\d|section\s+\d|doi\s|PMC\d|ed\.|\(\d{4}\)|\b(WO|EP|CN|US|JP|KR)\s?\d{4,}/i.test(o.t)||!!srcFor(o.t)); });
    if(!texts.length) return;
    /* one number per document, computed once and written where the source is
       cited: the chip for a band, never a second time against the component
       name. Two passes over the same citation used to mint two numbers. */
    var nums=[];
    texts.forEach(function(o){
      var src=srcFor(o.t);
      /* the chip's own sentence is the citation, even when it names a document
         the build holds a global source for: the global title carries no page,
         no table and no band, so citing it mints a number against an entry that
         cannot carry the band the chip prints. srcFor is used to recognise the
         document, not to replace what the row says about it. */
      var es=addRefs(o.t,null,src?null:o.k);
      o.ns=es.map(function(e){return e.n;});
      o.ns.forEach(function(n){ if(nums.indexOf(n)<0) nums.push(n); });
    });
    /* A ROW WHOSE CITATION SITS IN ITS OWN SOURCE LINE CARRIES THE NUMBER THERE.
       The fallback above reads a documented composition's "source:" line, which
       is a span and not a chip, so the number was minted and the list gained
       the entry while the row printed nothing to point at it. The orphan pass
       then removed those entries from the list, and the document stayed named
       in the row with no entry and no state anywhere on the card. That is what
       happened to the EMA assessment report and the Rybelsus SmPC on
       semaglutide. The number goes where the citation is, on the same rule the
       chips below follow. */
    texts.forEach(function(o){
      if(!o.el||!o.ns||!o.ns.length) return;
      if(o.el.querySelector&&o.el.querySelector('sup.rn')) return;
      /* one sentence can cite two places in one document ("p.39: ... p.15: ..."),
         and both numbers are minted from it: the row carries both, or the
         second entry prints in the list with nothing pointing at it */
      o.el.appendChild(document.createTextNode(' '));
      o.el.insertAdjacentHTML('beforeend',sups(o.ns));
    });
    if(adapted&&!cell.querySelector('.chipadapt')){
      var ch=document.createElement('span'); ch.className='chipadapt'; ch.textContent='adapted by this tool'; cell.appendChild(ch);
    }
    if(nums.length){
      /* a chip cites by number, not by bibliography: the full entry lives in the
         reference list, and a book citation inside a 200 px chip is reference
         content where a reference pointer belongs */
      function shortPhrase(k){
        /* a row with no band does not get a chip that calls its citation a band:
           the dash says there is none, and the number still points at the
           document, whose full entry is in the reference list */
        return k==='noband'?'\u2013':(k==='patent'?'the document\u2019s band':(k==='manufacturer'?'the manufacturer\u2019s band':'the cited band'));
      }
      srcs.concat(alts).forEach(function(el){
        var kk=kindOf(el);
        if(kk) _kinds[kk]=1;
        var o=null;
        texts.forEach(function(x){ if(!o&&x.el===el) o=x; });
        if(!o||!o.ns||!o.ns.length){
          /* A chip whose document was not numbered above may still not print the
             citation itself: a long source sentence becomes a pointer, and the
             [data-cite] pass below mints its number and its entry in the
             reference list. A short chip - a document's name - is left alone. */
          var _raw=String(el.textContent||'').replace(/\s+/g,' ').trim();
          var _src=_raw.replace(/^range:\s*/,'');
          if(_raw.length>90&&_src&&typeof citeLabel==='function'){
            el.innerHTML='range: <span class="cite" data-cite="'+esc(_src)+'">'+esc(citeLabel(_src))+'</span>';
          }
          return;
        }
        el.innerHTML='range: '+shortPhrase(kk)+' '+sups(o.ns);
        if(kk==='noband'){
          var _t=el.getAttribute('data-rangesrc')||'';
          el.setAttribute('title','no band is claimed for this row: '+_t);
        }
      });
      /* chips that say the same thing are one chip: the numbers together, one
         verdict. Where the verdicts differ the chips stay apart, because then
         the difference is the point. */
      var _wraps=[].slice.call(cell.querySelectorAll('.refsub[data-alt]'));
      var _groups={};
      _wraps.forEach(function(w){
        var k=w.querySelector('[data-kind]'), c=w.querySelector('[data-altcmp]'), rc=w.querySelector('[data-altrange]');
        /* what makes two chips the same chip: the kind each names, the verdict
           each carries, and the sentence each puts its numbers against. The
           kind is read from the attribute, not the printed label, because a
           compact layout can print one label over two chips; the sentence is
           compared because two bands that happen to fall on the same side of
           the range are still two bands. Without both, a number ends up under
           a kind word that does not label it. */
        var kind=k?(k.getAttribute('data-kind')||k.textContent||''):'';
        var sent=(rc?(rc.textContent||''):'').replace(/\[\d+\]/g,'').replace(/^\s*range:\s*/i,'').replace(/\s+/g,' ').trim().toLowerCase();
        /* the band itself is part of what makes two chips one chip: two
           documents' bands that differ are two bands, and merging them leaves a
           reader unable to pair a band with the document that states it. */
        var key=kind+'|'+(c?(c.getAttribute('data-altcmp')||''):'')+'|'+sent+'|'+(rc?(rc.getAttribute('data-altrange')||''):'');
        (_groups[key]=_groups[key]||[]).push(w);
      });
      /* a row whose bands come from more than one kind of document says so, so
         the layout prints one labelled line per kind instead of letting two
         labels and two numbers share a line. The kinds are read from the row's
         own chips, because a composition table names its documents in the chip
         rather than in a band attribute. */
      var _seen={};
      Array.prototype.slice.call(cell.querySelectorAll('.refsub [data-kind]')).forEach(function(k){
        var v=k.getAttribute('data-kind')||''; if(v) _seen[v]=1;
      });
      if(Object.keys(_seen).length>1) cell.setAttribute('data-mixedkinds','1');
      Object.keys(_groups).forEach(function(key){
        var g=_groups[key]; if(g.length<2) return;
        var first=g[0], rc=first.querySelector('[data-altrange]'), vc=first.querySelector('[data-altcmp]');
        var ns=[];
        g.forEach(function(w){ Array.prototype.forEach.call(w.querySelectorAll('sup.rn'),function(sp){
          var t=parseInt(String(sp.textContent).replace(/[^0-9]/g,''),10); if(t&&ns.indexOf(t)<0) ns.push(t); }); });
        if(rc&&ns.length){
          var phrase=String(rc.textContent||'').replace(/\[\d+\]/g,'').replace(/\s+$/,'');
          rc.innerHTML=esc(phrase)+' '+sups(ns);
        }
        if(vc&&g.length>1) vc.textContent='this row\u2019s level is '+((vc.getAttribute('data-altcmp')||'')==='inside'?'inside all of them':'outside all of them');
        g.slice(1).forEach(function(w){ if(w.parentNode) w.parentNode.removeChild(w); });
      });

      /* the number sits beside the name, above the citation blocks, so the row
         reads as one line: component [n], then the documents behind it */
      /* the rule: a number is printed where its source is cited, in the chip or
         the prose, and never again beside the component name. The name carries
         no numbers, so the three sets cannot drift apart. */
    }
  });
  /* a documented composition states its figures in boxes rather than rows */
  if(!adapted){
    Array.prototype.slice.call(root.querySelectorAll('.refsub')).forEach(function(x){
      if(x.closest&&x.closest('.mbt')) return;
      if(x.offsetParent===null) return;
      var cand=Array.prototype.slice.call(x.querySelectorAll('span')).filter(function(sp){return /^\s*source:/i.test(sp.textContent||'');});
      var raw=(cand.length?cand[0].textContent:refsubText(x)).replace(/\s+/g,' ').trim().replace(/^source:\s*/i,'');
      if(!/\bpp?\.\s*\d|claims?\s+\d|Table\s+\d|section\s+\d|doi\s|PMC\d/i.test(raw)||raw.length<15) return;
      var es=addRefs(raw,/Unverified/i.test(x.textContent||''));
      if(es.length) x.innerHTML=sups(es.map(function(e){return e.n;}));
    });
  }
  /* every other place a document is named on the card: the basis sentence, the
     coverage block, the conflict and alternate blocks, the process note. One
     number per document-and-page, and the number sits where the document is
     named. Documents that are not in this build's reference list cannot be
     numbered, and are left alone rather than given an invented number. */
  var _isGap=!!(root.querySelector('.card.docgap')||root.querySelector('[data-no-formula]'));
  if(!_isGap){
    var _blocks=[];
    ['[data-basis]','[data-coverage]','[data-docconflict]','[data-process]','[data-saltbasis]','[data-refband]','[data-analysis]','[data-check]'].forEach(function(sel){
      Array.prototype.forEach.call(root.querySelectorAll(sel),function(el){ _blocks.push(el); });
    });
    _blocks.forEach(function(block){
      var txt=String(block.textContent||'');
      if(!txt) return;
      var low=txt.toLowerCase();
      SRC.forEach(function(src){
        if(!src||!src.title) return;
        var raw=(String(src.title).match(/\b(WO|EP|CN|US|JP|KR)\s?\d{4,}[A-Z0-9\/]*(?:\s?[A-Z]\d*(?!\w))?/i)||[])[0];
        var _whole=String(src.title).trim();
        var _full=String(src.title).split(/\s+[\u2014-]\s+/)[0].trim();
        if(_full.length>90) _full=_full.slice(0,90).replace(/\s+\S*$/,'');
        /* a source whose full title appears verbatim in the block is cited at its
           end, not cut short mid-title: the short form is only the fallback */
        var needle=raw||((low.indexOf(_whole.toLowerCase())>=0)?_whole:_full);
        if(!needle||needle.length<6) return;
        var _verbatim=(low.indexOf(needle.toLowerCase())>=0);
        if(!_verbatim&&normSrc(low).indexOf(normSrc(needle))<0) return;
        var es=addRefs(src.title);
        if(!es.length) return;
        var _done=insertSupAfterText(block,needle,es[0].n)||insertSupAfterTextLoose(block,needle,es[0].n);
        /* a row's band sentence cites by pointer too: the number is the citation,
           the entry is in the list, and the page range does not sit in the row */
        if(_done&&block.hasAttribute&&block.hasAttribute('data-refband')){
          Array.prototype.forEach.call(block.querySelectorAll('sup.rn'),function(sp){
            var prev=sp.previousSibling;
            if(prev&&prev.nodeType===3){
              var txt=prev.nodeValue;
              var i=txt.toLowerCase().lastIndexOf(needle.toLowerCase());
              if(i>=0) prev.nodeValue=txt.slice(0,i)+'the cited band';
            }
          });
        }
      });
    });
  }
  /* a block that cites by pointer carries the document's name in the attribute
     and the number in the text: the reader gets the number, the list gets the
     full entry, and no title sits mid-sentence */
  Array.prototype.forEach.call(root.querySelectorAll('[data-cite]'),function(sp){
    if(sp.querySelector('sup.rn')) return;
    /* THE NUMBER GOES IN THE SENTENCE AND THE CITATION GOES TO THE LIST.
       A pointer whose own text is long enough to be the citation is showing the
       citation inline, which prints one document twice on one card. Such a
       pointer keeps the document's name and gains its number; the entry itself
       is minted below and read in the record's reference list. A short pointer -
       a document's name, a row's chip - is left exactly as it is. */
    try{
      var _own=String(sp.textContent||'').replace(/\s+/g,' ').trim();
      if(_own.length>90&&typeof citeLabel==='function') sp.textContent=citeLabel(sp.getAttribute('data-cite'));
    }catch(e){}
    var es=addRefs(sp.getAttribute('data-cite')); if(!es||!es.length) return;
    /* a database entry that stands for the rows under it carries their conditions:
       "1,947 rows, conditions only" is what the database is, not what the row says */
    var _rows=sp.getAttribute('data-cite-rows');
    if(_rows){
      es.forEach(function(e){
        String(_rows).split('|').forEach(function(line){
          line=String(line||'').trim(); if(!line) return;
          addClaim(e,{locator:'', phrase:line});
        });
      });
    }
    var s=document.createElement('sup'); s.className='rn'; s.setAttribute('data-ref',String(es[0].n)); s.textContent='['+es[0].n+']';
    sp.appendChild(document.createTextNode(' ')); sp.appendChild(s);
  });
  /* A POINTER THAT CARRIES ANOTHER POINTER'S NUMBER, NOT A NEW ONE.
     The reference product's brand card cites the register record the block
     already cites, and the card sits above that citation. Minting here would put
     the register first in the numbered list and renumber every entry after it on
     the 29 cards that have one - a change to sheets nobody asked to change. A
     pointer marked data-cite-after="<the document's own citation>" waits for the
     block's pointer to be numbered and then takes that number, so the list keeps
     the order and the numbers it had. */
  Array.prototype.forEach.call(root.querySelectorAll('[data-cite-after]'),function(sp){
    if(sp.querySelector('sup.rn')) return;
    var key=sp.getAttribute('data-cite-after'), src=null;
    Array.prototype.forEach.call(root.querySelectorAll('[data-cite]'),function(x){
      if(src) return;
      if(x.getAttribute('data-cite')===key && x.querySelector('sup.rn')) src=x;
    });
    if(!src) return;
    var n=src.querySelector('sup.rn').getAttribute('data-ref');
    if(!n) return;
    var s2=document.createElement('sup'); s2.className='rn'; s2.setAttribute('data-ref',String(n)); s2.textContent='['+n+']';
    sp.appendChild(document.createTextNode(' ')); sp.appendChild(s2);
  });
  var old=root.querySelector('.refnumlist'); if(old) old.parentNode.removeChild(old);
  var oldT=root.querySelector('.refnumhead'); if(oldT) oldT.parentNode.removeChild(oldT);
  if(adapted){
    /* the percentages are the document's, the masses are this tool's: say which
       column is which, beside the numbers themselves */
    /* the marker now lives on the column head and in the figures' own style; a
       cell that departs from its column's rule would carry the word form here,
       and no row in the current data departs from it */
  }
  if(!entries.length) return;
  /* RULE 7, ONE DOCUMENT ONE ENTRY, APPLIED WHERE THE NUMBERS ARE MADE.
     A row's note names a document the card already cites, so the note is that
     document's and may not mint a second number for it. The pairs below are
     written out because this is a reading, not a string test: "Ars Pharmaceutica,
     Table 1" and "Maize starch in metronidazole tablets, Ars Pharm (Univ.
     Granada)" are one paper, and no rule over the words could know that. A pair
     folds only when both halves are on the same card: the note's opening, and
     words only the owning entry carries. Every pointer is reissued with the
     entry, so a row's number still lands on the row's own source. */
  var NOTE_OWNER=[
    ['ars pharmaceutica','maize starch in metronidazole tablets',null,'claims'],
    ['the smpc','suprax 200 mg tablets',null,'claims'],
    ['section 2 of the smpc','suprax 200 mg tablets'],
    ['the paper this record cites','amoxicillin ir tablet formulation study'],
    ['the approved label','shenzhen gaozhuo'],
    /* one label, two registry records: the NMPA entry and the manufacturer's own
       entry describe the same approved label, so the second is carried on the
       first rather than numbered beside it */
    ['\u56fd\u836f\u51c6\u5b57 h44021349','shenzhen gaozhuo','Also cited as: '],
    /* the same Polish summary of product characteristics cited twice on the
       aescin card: once with the sections the composition is read from, once
       with section 2 alone and a reading date. One document, one entry. */
    ['reparil-gel n, summary of product characteristics, polish register of medicinal products (r/1166), section 2','sections 2, 4.4','Also cited as: '],
    /* one paper, two citations: the rows cite the journal issue and Table 5, and
       the record's own basis sentence names the paper by its authors and title.
       The rows' citation is the same document as the titled one, so it is
       carried on it rather than printed beside it. */
    ['world journal of pharmaceutical research 15(2) 2026','sen, maurya et al','Also cited as: ',true],
    /* ONE LABEL, TWO REGISTRY ENTRIES: ONE SET ID.
       The openFDA record and the DailyMed page carry the same DailyMed set id,
       so they are one document and the DailyMed citation is carried on the
       entry rather than numbered beside it. Same for the two DailyMed titles
       the Lipitor and Cozaar labels are cited under. */
    ['dailymed, diovan 80 mg','fda label, diovan (valsartan) tablets','Also cited as: '],
    ['dailymed, lipitor * 80 mg','dailymed, lipitor','Also cited as: '],
    ['dailymed, cozaar. as this record','dailymed, cozaar 50 mg','Also cited as: ']
  ];
  (function(){
    var foldMap={}, folded=0;
    for(var i=entries.length-1;i>=0;i--){
      var e=entries[i], t=String(e.text||'').toLowerCase();
      for(var k=0;k<NOTE_OWNER.length;k++){
        var from=NOTE_OWNER[k][0], to=NOTE_OWNER[k][1];
        if(t.indexOf(from)!==0) continue;
        var owner=null;
        for(var j=0;j<entries.length;j++){
          if(j===i) continue;
          if(String(entries[j].text||'').toLowerCase().indexOf(to)>=0){ owner=entries[j]; break; }
        }
        if(!owner) continue;
        /* each folded sentence keeps its own label: the row's note and a second
           registry record for the same label are different things and must not
           print under one heading */
        owner.note=(owner.note?owner.note+' ':'')+(NOTE_OWNER[k][2]||'The note on this row: ')+String(e.text).trim();
        /* the folded entry's own address travels with it: the record's read of
           that document is filed against the address it was read at, and the
           merged entry has to be able to find it (build/app.js, one document
           one state) */
        if(e.url) owner.altUrls=(owner.altUrls||[]).concat([String(e.url)]);
        /* A PAIR MAY CARRY THE FOLDED ENTRY'S CLAIMS AND ITS NUMBER. Folding is
           about which entry a document is printed in, not about what it
           supports, so a pair that carries claims takes the folded entry's with
           it and keeps the earlier of the two numbers: the paper the telmisartan
           rows cite was [1] and must not become [2] because the entry it was
           folded into was minted later. It is a flag on the pair, not the rule
           for every pair, because carrying claims on the older pairs would add a
           claim to two other cards (cefixime, metronidazole-200) that this change
           was not asked to touch. */
        /* the flag says which of the two things a folded pair may carry: its
           claims, and its number. 'claims' carries the claims and leaves the
           numbering alone; true carries both, which is what the telmisartan pair
           needs because the paper its rows cite was [1] and must not become [2].
           A pair whose folded entry is later in the list than its owner needs
           only the claims: taking the number there would renumber the owner and
           every entry after it, and reissue every pointer on the card, for a
           sentence that changed none of them. */
        if(NOTE_OWNER[k][3]){
          (e.claims||[]).forEach(function(c){ addClaim(owner,c); });
          if(NOTE_OWNER[k][3]===true) owner.n=Math.min(owner.n,e.n);
        }
        foldMap[e.n]=owner;
        entries.splice(i,1); folded++; break;
      }
    }
    if(!folded) return;
    /* the list is numbered in the order the documents were first cited, and a
       fold gives its owner the earlier of the two numbers, so the order is the
       entry's own number, not the order the fold happened to leave behind */
    entries.sort(function(a,b){ return a.n-b.n; });
    var renum={};
    entries.forEach(function(en,idx){ renum[en.n]=idx+1; en.n=idx+1; });
    Array.prototype.forEach.call(root.querySelectorAll('sup.rn[data-ref]'),function(sup){
      var old=String(sup.getAttribute('data-ref'));
      var target=foldMap[old]?foldMap[old].n:renum[old];
      if(target&&String(target)!==old){ sup.setAttribute('data-ref',String(target)); sup.textContent='['+target+']'; }
    });
  })();
  try{ window.__vfRefEntries=entries; }catch(e){}
  var head=document.createElement('div'); head.className='sec refnumhead'; head.textContent='References';
  var ol=document.createElement('ol'); ol.className='reflist refnumlist';
  entries.slice().sort(function(a,b){return a.n-b.n;}).forEach(function(e){
    var li=document.createElement('li');
    var _extra=entryExtraClaims(e);
    var _more='';
    if(_extra.length){
      /* the locator is printed once and the bands sit under it: four rows judged
         against p.1-28 read as one page that supplied four rows, not as four
         repetitions of p.1-28 */
      var _groups=[], _byLoc={};
      _extra.forEach(function(c){
        var own=/^(section|table|claim|p\.|pp\.)/i.test(String(c.phrase||''));
        var key=(c.locator&&!own)?c.locator:'';
        if(!_byLoc[key]){ _byLoc[key]={loc:key, items:[]}; _groups.push(_byLoc[key]); }
        _byLoc[key].items.push(String(c.phrase||''));
      });
      /* the claim list is a sentence of its own, so it opens one: a citation
         that ends without punctuation ("... World Journal of Pharmaceutical
         Research 15(2) 2026") ran straight into "Also cited on this card" */
      var _sep=/[.!?;:\u2026]$/.test(String(e.text||'').trim())?' ':'. ';
      _more='<span class="refmore">'+_sep+'Also cited on this card: '+_groups.map(function(g){
        /* one table read for eight rows is one table named once. Every claim
           below came off the same table, so the table is printed before the
           list instead of in front of each item: the eight rows of the
           lacosamide table printed "Table 1:" eight times in a row. */
        var pre='';
        if(g.items.length>1){
          var m0=String(g.items[0]).match(/^((?:Table|Section|Claim|Figure|Fig)\.?\s?\d+[A-Za-z]?)\s*:\s*/i);
          if(m0&&g.items.every(function(t){ return String(t).toLowerCase().indexOf((m0[1]+':').toLowerCase())===0; })) pre=m0[1]+': ';
        }
        var items=g.items.map(function(t){
          /* the prefix is cut at the length it actually had in this item, not at
             the length the first item's had: a sliced string that does not start
             where the prefix ended is a claim that starts mid-word */
          var v=String(t);
          if(pre){ var mm=/^((?:Table|Section|Claim|Figure|Fig)\.?\s?\d+[A-Za-z]?)\s*:\s*/i.exec(v); if(mm) v=v.slice(mm[0].length); }
          return esc(v);
        });
        return (g.loc?esc(g.loc)+': ':'')+(pre?esc(pre):'')+items.join('; ');
      }).join('; ')+'.</span>';
    }
    /* RULE 15, IN THE LIST A READER LANDS ON.
       A source that can change under the reader says when it was read, and the
       entry in the numbered list is where a reader lands. The source registry
       carries a retrieval date for 144 of its records, but the entry printed the
       record's name only, so a live database and a captcha-gated leaflet both
       printed as though nothing about them had moved since. The date - and the
       record's own gate sentence, where it has one - is appended here, at the
       one place a citation becomes an entry, so the card, the printed sheet and
       the export cannot disagree about it. A book or a journal has an edition,
       not a reading, so a source with no retrieval date is left exactly as it
       was, and an entry that already carries a date is never given a second. */
    var _et=String(e.text||'');
    if(!/\b\d{4}-\d{2}-\d{2}\b/.test(_et)){
      try{
        var _SRC=(typeof REFPROD!=='undefined'&&REFPROD.meta&&REFPROD.meta.sources)||{};
        var _best=null,_bl=0;
        var _etl=_et.toLowerCase();
        /* a citation whose wording does not begin with the registry's own name
           still cites that source: "FDA label, Norvasc (openFDA)" is the FDA's
           approved labelling, which the registry holds with a reading date under
           its full name. The alias is exact and one-way - it only ever adds the
           date of the source the citation names. */
        var _ALIAS={'fda label, ':'fda-label','fda label ':'fda-label'};
        if(!/\b\d{4}-\d{2}-\d{2}\b/.test(_et)){
          for(var _ak in _ALIAS){
            if(_etl.indexOf(_ak)===0){
              var _as=_SRC[_ALIAS[_ak]];
              if(_as&&_as.retrieved){
                _et=_et.replace(/\.?\s*$/,'')+', retrieved '+_as.retrieved+(_as.gated?('. '+_as.gated):'.');
                e.text=_et; _etl=_et.toLowerCase();
              }
              break;
            }
          }
        }
        Object.keys(_SRC).forEach(function(k){
          var sc=_SRC[k]; if(!sc||!sc.retrieved) return;
          var nm=String(sc.name||'').replace(/\s+/g,' ').trim();
          if(nm.length<6) return;
          var pre=nm.slice(0,Math.min(40,nm.length)).toLowerCase();
          if(_etl.indexOf(pre)!==0) return;
          /* a short name is only a match when the entry ends it there: "DailyMed"
             is the whole name, so "DailyMed, Norvasc" is the same document and
             "DailyMedicine Weekly" is not */
          if(pre.length<18&&!/[,.(\s:;\u00b7]/.test(_etl.charAt(pre.length))) return;
          if(pre.length>_bl){ _best=sc; _bl=pre.length; }
        });
        if(_best){
          _et=_et.replace(/\.?\s*$/,'')+', retrieved '+_best.retrieved+(_best.gated?('. '+_best.gated):'.');
          e.text=_et;
        }
      }catch(_x){}
    }
    var _un=srcUrlNote(e.url);
    li.innerHTML=esc(_et)+_more+(e.note?' <span class="refnote">'+esc(String(e.note))+'</span>':'')+(_un?' <span class="refurlnote">'+esc(_un)+'</span>':'')+(((KIND_WORD[e.kind]||'')&&!statesKind(_et,e.kind))?' <span class="rk">('+esc(KIND_WORD[e.kind])+')</span>':'')+(e.unv?'<span class="unv">unverified / requires confirmation</span>':'');
    /* the entry's own number, so the source's state and last-verification date
       can be printed beside it once the list is final (build/app.js) */
    li.setAttribute('data-ref',String(e.n));
    ol.appendChild(li);
  });
  var table=root.querySelector('.mbt');
  if(table&&table.parentNode){
    table.parentNode.insertBefore(head,table.nextSibling);
    table.parentNode.insertBefore(ol,head.nextSibling);
  } else {
    root.appendChild(head); root.appendChild(ol);
  }
  /* AN ENTRY NOTHING POINTS AT IS NOT IN THE LIST.
     A pass mints an entry from a citation it reads, and a later pass of the same
     card can read a panel that has been rebuilt: the citation is gone from the
     card, its entry is not. Three cards did this - metformin and losartan each
     with one entry the text never points at, semaglutide with four - and the list
     printed documents no sentence on the card cites. The entries the card still
     points at are kept in their order, the numbers close up over the gap, and
     every marker is reissued with its entry, so the list and the card agree by
     construction rather than by luck. */
  try{
    var _printed={};
    Array.prototype.forEach.call(root.querySelectorAll('sup.rn[data-ref]'),function(sup){
      var k=String(sup.getAttribute('data-ref')||'').trim(); if(k) _printed[k]=1;
    });
    var _lis=Array.prototype.slice.call(root.querySelectorAll('.refnumlist li'));
    var _map={}, _next=0, _dropped=0;
    _lis.forEach(function(li,i){
      var k=String(i+1);
      if(_printed[k]){ _next++; _map[k]=String(_next); }
      else { _dropped++; if(li.parentNode) li.parentNode.removeChild(li); }
    });
    if(_dropped){
      Array.prototype.forEach.call(root.querySelectorAll('sup.rn[data-ref]'),function(sup){
        var old=String(sup.getAttribute('data-ref')||'').trim(), to=_map[old];
        if(to&&to!==old){ sup.setAttribute('data-ref',to); sup.textContent='['+to+']'; }
      });
    }
  }catch(e){}
  /* THE LIST AND THE CARD HAVE TO AGREE, AND THIS IS WHERE THEY ARE CHECKED.
     A number printed on the card with no entry under it is a dead end, and an
     entry nothing points at is a citation the reader cannot find in the text.
     Both are silent failures: nothing throws, and the card looks finished. The
     check runs at the end of every pass and writes its verdict on the card, so a
     test can assert it for every record rather than a person reading 54 cards.
     A pass over a card that is still being built may find a mismatch and say so;
     the last pass is the one that counts, and it clears the mark when the two
     sides agree. */
  /* THE SENTENCE THAT INTRODUCES THE REFERENCES PRINTS THEM IN NUMBER ORDER.
     The sentence is written from the record's own reference list, and that is
     not the order the card numbers the documents in: the reader met [2], [3],
     [4] and only then [1]. The items are wrapped where the sentence is built,
     so they are sorted here, after the numbers exist and before the sheet is
     printed or exported. An item with no number keeps its place after the
     numbered ones. */
  try{
    Array.prototype.forEach.call(root.querySelectorAll('[data-citedrefs]'),function(box){
      var items=Array.prototype.slice.call(box.querySelectorAll('[data-citeditem]'));
      if(items.length<2) return;
      var keyed=items.map(function(it,i){
        var s=it.querySelector('sup.rn[data-ref]');
        var n=s?Number(s.getAttribute('data-ref')):NaN;
        return {it:it,n:isFinite(n)?n:null,i:i};
      });
      var sorted=keyed.slice().sort(function(x,y){
        if(x.n==null&&y.n==null) return x.i-y.i;
        if(x.n==null) return 1;
        if(y.n==null) return -1;
        return x.n-y.n;
      });
      var same=true;
      for(var i=0;i<sorted.length;i++){ if(sorted[i]!==keyed[i]){ same=false; break; } }
      if(same) return;
      Array.prototype.slice.call(box.childNodes).forEach(function(n){
        if(n.nodeType===3||(n.nodeType===1&&n.getAttribute&&n.getAttribute('data-citeditem'))) box.removeChild(n);
      });
      box.appendChild(document.createTextNode(' '));
      sorted.forEach(function(k,i){
        if(i) box.appendChild(document.createTextNode('; '));
        box.appendChild(k.it);
      });
    });
  }catch(e){}
  try{
    var _au=refAudit(root);
    window.__refAudit=_au;
    var _host=(root.closest&&root.closest('.card'))||root;
    if(_au.dangling.length||_au.orphans.length){
      _host.setAttribute('data-refaudit','dangling:'+_au.dangling.join(',')+';orphans:'+_au.orphans.join(','));
      if(window.console&&console.warn) console.warn('reference audit: dangling ['+_au.dangling.join(',')+'] orphans ['+_au.orphans.join(',')+']');
    } else {
      _host.removeAttribute('data-refaudit');
    }
  }catch(e){}
}

/* what the card prints against what its list holds, in one place so the pass
   above and any test read the same rule */
function refAudit(root){
  var printed={}, listed={};
  if(!root||!root.querySelectorAll) return {printed:0,listed:0,dangling:[],orphans:[]};
  Array.prototype.forEach.call(root.querySelectorAll('sup.rn[data-ref]'),function(sup){
    var k=String(sup.getAttribute('data-ref')||'').trim();
    if(k) printed[k]=1;
  });
  Array.prototype.forEach.call(root.querySelectorAll('.refnumlist li'),function(li,i){ listed[String(i+1)]=1; });
  var dangling=Object.keys(printed).filter(function(k){ return !listed[k]; }).sort(function(a,b){return Number(a)-Number(b);});
  var orphans=Object.keys(listed).filter(function(k){ return !printed[k]; }).sort(function(a,b){return Number(a)-Number(b);});
  return {printed:Object.keys(printed).length,listed:Object.keys(listed).length,dangling:dangling,orphans:orphans};
}
window.refAudit=refAudit;

/* About: what the tool is, in the same voice as the block at the top of the page,
   then the owner view that used to be its own row in the Tools list, then the
   build notes folded away so nothing is lost. */
function aboutSheet(){
  var st='<div class="iidp">A personal decision-support tool for formulation work: it does arithmetic you would otherwise do on paper, and it shows every step. It is <b>not</b> validated software, it carries no audit certification and no regulatory approval, and a formula in it is a starting point for a trial. The trial decides.</div>'+
         '<div class="iidp">One HTML file, and it works offline. What you type and your saved versions stay in this browser on this device, and the JSON export is the copy that leaves it. One exception, and the trial form says it where you save: a trial you save is sent to this tool&rsquo;s database, without your name, your email or your notes, unless you tick the box on that form to keep it on this device.</div>';
  var h=st+'<div class="sec">The owner view</div>';
  if(!ownerIs()){
    h+='<div class="iidp">The questions people leave for the person who maintains this tool are readable only from the owner account.</div>'+ownerFormHTML();
    openSheet('About',h); return;
  }
  h+='<div id="aboutAsks"><div class="iidp">Reading the lists.</div></div>';
  h+='<details class="aboutmore"><summary>What this build changed, and what it left out</summary>'+aboutNotesHTML()+'</details>';
  h+='<div class="askbtns" style="margin-top:12px"><button type="button" class="btn ghost" id="about_out">Sign out of the owner view</button></div>';
  openSheet('About',h);
  var out=document.getElementById('about_out');
  if(out) out.onclick=function(){ ownerSave(null); aboutSheet(); };
  Promise.all([ownerRead('asks'), ownerRead('api_requests').catch(function(){ return []; })]).then(function(res){
    var asks=res[0]||[], box=document.getElementById('aboutAsks');
    if(!box) return;
    var a='<div class="iidp">Questions people left for you. Searches are no longer collected here: a search that finds nothing stays on the device that typed it, where that person can read and delete it.</div>';
    a+='<h3 style="margin-top:12px">Questions sent to you</h3>';
    if(!asks.length) a+='<div class="iidp">None yet.</div>';
    else asks.slice().reverse().forEach(function(x){
      a+='<div class="refsub" style="margin-top:6px"><b>'+esc(String(x.text||''))+'</b><div class="tcite">'+esc(String(x.ts||'').slice(0,16).replace('T',' '))+
        (x.contact?(' &middot; '+esc(String(x.contact))):' &middot; no contact left')+'</div></div>';
    });
    a+=apiRequestsHTML(res[1]);
    box.innerHTML=a;
  }).catch(function(err){
    var box=document.getElementById('aboutAsks');
    if(box) box.innerHTML='<div class="iidp">The lists could not be read just now: '+esc(String(err&&err.message||err))+'. The rules allow only the owner to read them, so if this persists the account may not be the owner account.</div>';
  });
}
/* The wordmark used to open a second About carrying the build notes and nothing
   else: one control, no owner route. There is one About, and the wordmark and the
   drawer's About both open it. */
function openAbout(){ aboutSheet(); }
window.aboutSheet=aboutSheet; window.openAbout=openAbout;
