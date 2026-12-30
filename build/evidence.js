/* The evidence layer: what kind of claim each sentence on a card is making.
 *
 * The five classes are the owner's, named by him on 26 December 2026:
 *   Established chemistry, Literature-supported, Mechanistic inference,
 *   Formulation recommendation, Experimental requirement.
 *
 * The statements live in evidence.json, next to this file, and are inlined into
 * the page by assemble.py. They are slices of the record's own text, in the
 * record's own order, split only at spaces so that joining them back reproduces
 * the field character for character. build/evidence-check.py asserts that for
 * every entry before the build writes a page, so a sentence cannot be reworded
 * here, and a record whose text has changed since it was classified loses its
 * tags instead of keeping a label that no longer matches what it labels.
 *
 * A statement is [text, class, refId?]. class is one of the five keys below, or
 * null for a statement that makes no claim (it records what this record does
 * not hold), which is the one shape the five classes do not cover.
 */
var EV_CLASS = {
  ec: {n:'Established chemistry', p:'established chemistry'},
  ls: {n:'Literature-supported', p:'literature-supported'},
  mi: {n:'Mechanistic inference', p:'mechanistic inferences'},
  fr: {n:'Formulation recommendation', p:'formulation recommendations'},
  er: {n:'Experimental requirement', p:'experimental requirements'},
  none: {n:'Absence, not a claim', p:'absences'}
};

/* The statements for one field, or null when this record has none or when the
   stored text no longer matches what was classified. A mismatch is not
   repaired and not guessed at: the card falls back to printing the sentence
   without a class, because a class on a sentence nobody classified is the
   failure this layer exists to prevent. */
function evStatements(a, field, src){
  var e = (typeof EVIDENCE === 'object' && EVIDENCE) ? EVIDENCE[a && a.id] : null;
  if(!e || !e.fields || !e.fields[field]) return null;
  var st = e.fields[field];
  var joined = st.map(function(x){ return x[0]; }).join(' ');
  return joined === String(src == null ? '' : src) ? st : null;
}
function evCaution(a, i, src){
  var e = (typeof EVIDENCE === 'object' && EVIDENCE) ? EVIDENCE[a && a.id] : null;
  if(!e || !e.cautions || !e.cautions[i]) return null;
  var st = e.cautions[i];
  var joined = st.map(function(x){ return x[0]; }).join(' ');
  return joined === String(src == null ? '' : src) ? st : null;
}
/* the pointer to a reference is the position that reference holds in this
   card's own list, so a tag cannot point at a number the card does not print */
function evRefN(a, refId){
  var refs = (a && a.refs) || [];
  var i = refs.indexOf(refId);
  return i < 0 ? null : i + 1;
}
/* What a statement shows, and where. Three visible states, which is the whole
 * convention: a reference number (a document on this card states it), a grey
 * label (this tool's reasoning, a proposal, a test still to be run, or an
 * absence), and neither (established chemistry).
 *
 * Literature-supported statements carry no label: the reference number is the
 * label. Established chemistry carries no label and no number: there is no
 * document to point at, and a label would make textbook fact look like an
 * opinion. The other four keep the label, because without it a reader would
 * take them for the document's.
 */
function evState(a, st){
  var cls = st[1];
  if(!cls) return {k:'absence', lead:true, html:'<span class="evt evn" data-ev="none">absence, not a claim</span>'};
  if(cls === 'ls'){
    var n = st[2] ? evRefN(a, st[2]) : null;
    return n ? {k:'ref' + n, lead:false, html:' <span class="evref" data-ev="ls">(ref ' + n + ')</span>'}
             : {k:'ref', lead:false, html:''};
  }
  /* 'plain' is a statement that makes no claim about the drug: the card
     describing its own arithmetic or its own editorial choice. It is unmarked,
     the same way established chemistry is unmarked, because a label on it would
     read as a class of evidence and it is not one. */
  if(cls === 'ec' || cls === 'plain') return {k:'plain', lead:false, html:''};
  var m = EV_CLASS[cls];
  if(!m) return {k:'plain', lead:false, html:''};
  return {k:'label:' + cls, lead:true, html:'<span class="evt" data-ev="' + cls + '">' + esc(m.n) + '</span>'};
}
/* Statements that show the same thing are one line: with the labels thinned
   out, splitting an unlabelled run into separate lines would break the
   sentence for no reader-visible reason. */
function evBlocks(a, sts){
  var out = [];
  (sts || []).forEach(function(st){
    var s = evState(a, st);
    var last = out.length ? out[out.length - 1] : null;
    if(last && last.k === s.k) last.texts.push(st[0]);
    else out.push({k:s.k, lead:s.lead, tag:s.html, texts:[st[0]]});
  });
  return out;
}
function evBlocksHtml(a, sts){
  return evBlocks(a, sts).map(function(b){
    var txt = esc(b.texts.join(' '));
    /* the label is its own element and the sentence is the text beside it: with
       nothing between them the two print as one run of words ("Formulation
       recommendationSticking is common..."), on the card and on any sheet built
       from it. The separator is a space, so no wording changes. */
    return '<span class="evs">' + (b.lead ? b.tag + ' ' + txt : txt + b.tag) + '</span>';
  }).join('');
}
/* the whole field as HTML: the record's sentence, with the mark each part of it
   has earned. Returns null when the field is not classified, so the caller
   prints what it printed before this layer existed. */
function evHtml(a, field, src){
  var st = evStatements(a, field, src);
  return st ? evBlocksHtml(a, st) : null;
}
function evCautionHtml(a, i, src){
  var st = evCaution(a, i, src);
  return st ? evBlocksHtml(a, st) : null;
}
/* what this card's classified statements add up to, counted from the same
   entries the tags are drawn from, and only for statements whose text still
   matches the record */
function evCounts(a){
  var e = (typeof EVIDENCE === 'object' && EVIDENCE) ? EVIDENCE[a && a.id] : null;
  if(!e) return null;
  var out = {ec:0, ls:0, mi:0, fr:0, er:0, none:0, total:0}, any = false;
  function add(list){
    (list || []).forEach(function(x){
      out[x[1] ? x[1] : 'none']++;
      out.total++;
      any = true;
    });
  }
  Object.keys(e.fields || {}).forEach(function(k){
    if(evStatements(a, k, a[k])) add(e.fields[k]);
  });
  (e.cautions || []).forEach(function(list, i){
    var src = ((a.cautions || [])[i]);
    if(src != null && evCaution(a, i, src)) add(list);
  });
  return any ? out : null;
}
