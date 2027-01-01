/* ---------------------------------------------------------------------------
   CORRECTIONS TO A RECORD'S OWN FIGURES (his point 15)

   "Any correction to existing scientific values must be documented and
   supported by an appropriate source."

   One entry per correction, and only where one actually happened: the date it
   was made, which figure changed, what it printed before, what it prints now,
   the source the new value comes from, and why the change was made. The block
   prints on the Sources tab, newest first, and a record with no corrections
   prints nothing at all - no heading, no empty list.

   Two rules the renderer enforces rather than trusts:

   * an entry with no source never prints. A correction nobody can check is not
     a correction, it is a claim about a change.
   * nothing here is generated from the record at render time except the list
     itself. The values below are the values the record printed before and
     prints now, written down when the change was made; if a record moves again,
     the entry is edited here, in the same commit as the record.

   The dates are the commits that made the changes: 6c24a59 (26 December 2026)
   for the berberine 500 percentage, and 29df212 and 4e4be88 (1 January 2027)
   for the band precision and the pKa split. They are read off the repository's
   own history, not typed from memory.
   --------------------------------------------------------------------------- */
var CORRECTIONS={};

(function(){
  /* ---- the magnesium stearate band, printed at the document's precision ----
     The Handbook prints "0.25% to 5.0% w/w". The stored endpoints are numbers
     and the band was formatted to one decimal place, so the card printed
     "0.3-5%": a band the document does not state, on the row where a reader
     decides whether a level sits inside it. The fix prints an endpoint from the
     band's own sentence when that sentence carries it, and changes no stored
     figure. It reached every record whose row cites that band, so the entry
     prints on each of them. */
  var band={
    date:'2027-01-01',
    figure:'Magnesium stearate, the band this row cites',
    was:'0.3-5%',
    now:'0.25-5.0% w/w',
    source:'Handbook of Pharmaceutical Excipients, 6th ed. (Pharmaceutical Press, London, Chicago, 2009), p.404: capsule and tablet lubricant 0.25-5.0% w/w, stated in the monograph in prose',
    why:'the band was formatted to one decimal place, so it printed a limit the monograph does not state. The endpoints now print as the monograph prints them; no stored figure was changed, and no band was widened.'
  };
  ['metformin','diclofenac','metronidazole','atorvastatin','losartan','hctz','amoxicillin','cefixime','cefuroxime','clarithromycin','bisoprolol','carvedilol','enalapril','empagliflozin','ketoprofen','celecoxib-200-tablet','rosuvastatin','cetirizine','amlodipine-10'].forEach(function(id){
    (CORRECTIONS[id]=CORRECTIONS[id]||[]).push(band);
  });

  /* ---- the aescin gel: a pKa that belonged to another substance ---- */
  (CORRECTIONS['aescin-deas-gel']=CORRECTIONS['aescin-deas-gel']||[]).push({
    date:'2027-01-01',
    figure:'pKa, in Properties',
    was:'2.97, salicylic acid\u2019s value, printed under aescin\u2019s own heading',
    now:'aescin\u2019s row states that the sources record no pKa for it, and salicylic acid\u2019s 2.97 prints in its own row, labelled as the acid this record\u2019s counter-ion comes from',
    source:'PubChem CID 338, salicylic acid, pKa 2.97; PubChem CID 4555259, aescin, no pKa recorded. Both read 26 December 2026.',
    why:'a number printed under the wrong substance\u2019s name is a number somebody acts on. The split keeps both values and says which substance each one belongs to; neither is dropped.'
  });

  /* ---- berberine 500: the document's figure put back, the arithmetic beside it ---- */
  (CORRECTIONS['berberine-500']=CORRECTIONS['berberine-500']||[]).push({
    date:'2027-01-01',
    figure:'Croscarmellose sodium, % w/w',
    was:'1.92%, the row\u2019s 18.00 mg recomputed on the 936 mg coated tablet, which replaced the figure the patent prints',
    now:'2.00%, exactly as WO 2019/024949 A1 Table 1 prints it, with the row\u2019s own note stating that 18.00 mg of the 936 mg coated tablet is 1.92% and that the patent\u2019s 2.0% is 18.00 mg of the 900 mg core',
    source:'WO 2019/024949 A1, Example 1, Table 1: berberine 500.00 mg, SMCC 332.50 mg, colloidal silica 27.00 mg, croscarmellose sodium 18.00 mg and 2.0%, magnesium stearate 22.50 mg, Opadry 36.00 mg, the five core rows adding to exactly 900 mg',
    why:'his rule, set on this record on 24 December 2026 and applied to every API: a document\u2019s figures stay as printed, at the document\u2019s own precision, and a mismatch between a printed figure and the arithmetic is noted in words rather than the printed figure being replaced by a computed one. The 26 December change did the opposite; this restores it.'
  });
})();

/* newest first, and an entry with no source is never printed */
function correctionsFor(id){
  var list=(id&&CORRECTIONS[id])?CORRECTIONS[id].slice():[];
  list=list.filter(function(c){ return c&&c.source&&String(c.source).trim(); });
  list.sort(function(a,b){ return String(b.date||'').localeCompare(String(a.date||'')); });
  return list;
}
/* one line per correction: the date, the figure, what it was, what it is now,
   the source of the new value, and why. Nothing is printed when the list is
   empty, and the block is drawn inside the Sources tab's own render pass, so
   the tab's print carries it without a second code path. */
function correctionsBlock(a){
  var list=correctionsFor(a&&a.id);
  if(!list.length) return '';
  /* the heading is the section's own: the Sources tab draws the section from
     this block, so a second heading inside it printed the same words twice,
     one line above the other */
  var h='<div class="srcsec" data-srcsec="corrections">';
  list.forEach(function(c){
    h+='<div class="corrline" data-corr="1">'+
       '<span class="corrdate">'+esc(c.date||'')+'</span> '+
       '<span class="corrfig">'+esc(c.figure||'')+'</span>: was '+esc(c.was||'')+'; now '+esc(c.now||'')+
       '. <span class="corrsrc">Source for the new value: '+esc(String(c.source).replace(/\.$/,''))+'.</span> '+
       '<span class="corrwhy">Why: '+esc(c.why||'')+'</span></div>';
  });
  h+='<p class="small">Every line above is a change to a figure this record printed, kept where a reader meets the figure itself. A correction with no source is not printed.</p></div>';
  return h;
}
