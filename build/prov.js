/* ==========================================================================
   API Formulation Tool v10 - data status and provenance
   A label is a claim about where a number came from. The categories below are
   the only ones this tool uses, and nothing is called verified unless a
   verification step actually happened.
   ========================================================================== */
var PROV=(function(){
"use strict";

var STATUSES=[
 'Primary Regulatory Source',
 'Official Pharmacopoeia',
 'Peer-Reviewed Literature',
 'Manufacturer Technical Documentation',
 'Secondary Database',
 'User-Entered Data',
 'Patent Document',
 'Unverified / Requires confirmation'
];

var STATUS_NOTE='"Secondary Database" covers aggregator databases and secondary compilations such as textbooks. Data status says what kind of source a value came from. It is not a judgement that the value is correct, and it is not a verification. "Primary Regulatory Source" means the value is published by a medicines regulator; "Secondary Database" means an aggregator whose record may lag or mis-transcribe its own sources; "Unverified / Requires confirmation" means this build could not classify the source, and the value should be checked before it is used for a decision. "Patent Document" means the source is a patent: it prints a composition, and it is not a regulatory, pharmacopoeial or peer-reviewed text. The entry says which of the two cases the patent is - a marketed product\u2019s own composition, or an example that was never a product - in its own words.';

/* Ordered rules. The first match wins, and the rule that matched is shown,
   so a reader can disagree with the classification and see why it was made. */
var RULES=[
 {re:/(inactive ingredient database|inactive ingredients database|iig\b|iid\b)/i, status:'Primary Regulatory Source', why:'FDA Inactive Ingredient Database'},
 {re:/(orange book|drugs@fda|dailymed|openfda|accessdata\.fda|fda\.gov|\bfda\b)/i, status:'Primary Regulatory Source', why:'US FDA publication'},
 {re:/(summary of product characteristics|\bsmpc\b|prescribing information|product information|product labelling|product labeling)/i, status:'Primary Regulatory Source', why:'regulator-approved product information'},
 {re:/(public assessment report|assessment report|\bwho\b|world health organization|trs\s*\d|\bich\b|\bema\b|european medicines agency|\bmhra\b|\bhpra\b|\bnafdac\b|egyptian drug authority|\beda\b|\biso\s*\d|australian commission|medicine finder|\bnmpa\b|national medical products administration|国药准字)/i, status:'Primary Regulatory Source', why:'regulator, intergovernmental body or international standard'},
 /* A biowaiver monograph is a review article published by FIP or in J Pharm Sci,
    not a pharmacopoeial text. The rule below matches the bare word "monograph",
    so without this line every biowaiver monograph on the site is stamped
    Official Pharmacopoeia: 14 sources were, before this line existed. */
 {re:/(biowaiver monograph|biowaiver list)/i, status:'Peer-Reviewed Literature', why:'biowaiver monograph: peer-reviewed literature, not a pharmacopoeial text'},
 {re:/(ph\.?\s*eur|european pharmacopoeia|united states pharmacop|\busp\b|british pharmacop|\bjp\b|pharmacopoeia)/i, status:'Official Pharmacopoeia', why:'pharmacopoeial text'},
 {re:/(pubchem|kegg|drugbank|chemspider|chembl|wikipedia|wikidata|egyptian drug database|\beddb\b|market snapshot)/i, status:'Secondary Database', why:'aggregator database'},
 {re:/(j pharm sci|jpharmsci|aaps|int j pharm|eur j pharm|pharm res|pharmaceutics|pharm dev technol|dissolution technol|j pharm anal|asian j pharm|afr j pharm|ars pharm|rev cienc|acta pharm|quim nova|iistj|journal|et al\.|\bpmc\b|chem eng|int j powder metall|trans metall soc|colloids and interfaces|chem pharm bull)/i, status:'Peer-Reviewed Literature', why:'journal article'},
 /* A journal article whose title opens with its author list names no journal
    at all ("Ahn, Kim, Nam, ... , Preparation of ..."). Two sources sat
    unclassified for that reason. */
 {re:/^(?:[A-Z][A-Za-z\-']+(?:,\s*|\s+and\s+)){2,}/i, status:'Peer-Reviewed Literature', why:'author list before the title: a journal article'},
 {re:/(edition|\bed\.|handbook|a practical guide|crc press|informa|elsevier|springer|wiley)/i, status:'Secondary Database', why:'book or secondary compilation'},
 {re:/(jrs|basf|ashland|iff\b|roquette|colorcon|dow\b|dupont|merck kgaa|capsugel|lonza|torpac|technical|formulation example|application note|data ?sheet|brochure|vivion|lfamachines|lubrizol)/i, status:'Manufacturer Technical Documentation', why:'manufacturer document'},
 /* A patent is a document that prints a composition, and that is all this
    status says about it: it is not a regulator's text, a pharmacopoeia or a
    peer-reviewed paper, and the status is not a judgement that the figures are
    right or wrong. Which of the two cases it is - a marketed product's own
    composition, or an example that was never a product - is a fact about the
    document, so the source entry carries it in its own words and the list
    prints that sentence beside the status. */
 {re:/(\b(?:US|EP|CN|WO|JP|KR)\s?[\d][\d,\/\s]{4,}|patent)/i, status:'Patent Document', why:'a patent: it prints a composition, and it is not a regulatory, pharmacopoeial or peer-reviewed text'}
];

function classify(name){
  var s=String(name||'');
  for(var i=0;i<RULES.length;i++){
    if(RULES[i].re.test(s)) return {status:RULES[i].status,rule:RULES[i].why};
  }
  return {status:'Unverified / Requires confirmation',rule:'no rule matched'};
}
function statusClass(st){
  if(st==='Primary Regulatory Source') return 's1';
  if(st==='Official Pharmacopoeia') return 's2';
  if(st==='Peer-Reviewed Literature') return 's3';
  if(st==='Manufacturer Technical Documentation') return 's4';
  if(st==='Secondary Database') return 's5';
  if(st==='User-Entered Data') return 's6';
  if(st==='Patent Document') return 's7';
  return 's7';
}
function yearOf(s){
  var m=/(19|20)\d{2}/.exec(String(s||''));
  return m?m[0]:null;
}

/* Access dates are recorded only where this build actually opened the page.
   Everything else says so, rather than borrowing a date. */
var ACCESS={
 'accessdata.fda.gov':'2026-12-21',
 'www.fda.gov':'2026-12-21',
 'fda.gov':'2026-12-21',
 'www.usp.org':'2026-12-21',
 'usp.org':'2026-12-21',
 'vivion.com':'2026-12-21',
 'www.lfamachines.com':'2026-12-21',
 'pharmlabs.unc.edu':'2026-12-21',
 'www.pharmaexcipients.com':'2026-12-21'
};
function hostOf(url){
  var m=/^https?:\/\/([^\/]+)/i.exec(String(url||''));
  return m?m[1].toLowerCase():'';
}
function accessedOf(url){
  var h=hostOf(url);
  return ACCESS[h]||null;
}

/* the source records for values that are not in the per-API reference list */
var REFS={
 iid:{name:'FDA Inactive Ingredient Database (IID), Inactive Ingredient Search for Approved Drug Products',url:'https://www.accessdata.fda.gov/scripts/cder/iig/index.cfm',status:'Primary Regulatory Source',published:'Database last updated 19 October 2026; data through 21 September 2026',accessed:'2026-12-21',
   note:'Quarterly updates. The "maximum potency" figure is the highest amount of that inactive ingredient seen per unit dose in an approved product of that dosage form and route. It is not a recommended level, a typical level, a safety limit or an allowed maximum.'},
 iidfile:{name:'FDA Inactive Ingredient Database download (fields: inactive ingredient, route, dosage form, CAS, UNII, potency amount, potency unit)',url:'https://www.fda.gov/drug-approvals-and-databases/inactive-ingredients-database-download',status:'Primary Regulatory Source',published:'quarterly file, April/July/October/January',accessed:'2026-12-21',note:'The downloadable file the per-ingredient values were read from.'},
 ob:{name:'FDA Orange Book: Approved Drug Products with Therapeutic Equivalence Evaluations',url:'https://www.fda.gov/drugs/drug-approvals-and-databases/orange-book-data-files',status:'Primary Regulatory Source',published:'monthly edition',accessed:null,note:'Access date for the built-in rows was not recorded when this tool was assembled.'},
 usp1174:{name:'USP <1174> Powder Flow, harmonized text official 1 May 2024 (Table 1 angle of repose, Table 2 compressibility index and Hausner ratio)',url:'https://www.usp.org/sites/default/files/usp/document/harmonization/gen-chapter/20230428HSm99885.pdf',status:'Official Pharmacopoeia',published:'1 May 2024',accessed:'2026-12-21',
   note:'The classification bands used here are this chapter\'s. It states that compressibility index and Hausner ratio are not intrinsic properties of a powder: they depend on the method, the cylinder, the sample mass and the number of taps. It also notes that flow is rarely acceptable for manufacturing above an angle of repose of 50 degrees.'},
 usp616:{name:'USP <616> Bulk Density and Tapped Density of Powders',url:'https://www.usp.org/',status:'Official Pharmacopoeia',published:'harmonized text',accessed:null,note:'The method behind the density figures the capsule calculator asks for. The text itself is not reproduced here.'},
 capsVivion:{name:'Vivion capsule size chart: empty capsule volume capacity per size (gelatin and vegetarian)',url:'https://vivion.com/capsule-size-guide/',status:'Manufacturer Technical Documentation',published:'current supplier chart',accessed:'2026-12-21',note:'Nominal fill volume: 000 1.37, 00 0.90, 0 0.68, 1 0.48, 2 0.36, 3 0.27, 4 0.20, 5 0.13 mL.'},
 capsLFA:{name:'LFA Machines, Hard Empty Gelatin Capsules specification sheet',url:'https://www.lfacapsulefillers.com/media/contentmanager/content/documents/Gelatin_Capsules_One_Page_Flyer_1.3.pdf',status:'Manufacturer Technical Documentation',published:'2022',accessed:'2026-12-21',note:'Same nominal volumes as the other manufacturer chart: 000 1.37, 00 0.90, 0 0.68, 1 0.48, 2 0.36, 3 0.27, 4 0.20, 5 0.13 mL.'},
 capsAnsel:{name:'Ansel\u2019s Pharmaceutical Dosage Forms and Drug Delivery Systems, 11th ed., chapter 7 (capsule volumes)',url:'https://uomustansiriyah.edu.iq/media/lectures/4/4_2024_03_15!07_21_23_AM.pdf',status:'Peer-Reviewed Literature',published:'11th edition',accessed:'2026-12-21',note:'Volume: 000 1.40, 00 0.95, 0 0.68, 1 0.50, 2 0.37, 3 0.30, 4 0.21, 5 0.13 mL, and the rule fill weight = tapped density x capsule volume.'},
 capsUNC:{name:'UNC Pharmlabs, Capsules (hard gelatin capsule capacity table)',url:'https://pharmlabs.unc.edu/labexercises/compounding/capsules/',status:'Peer-Reviewed Literature',published:'teaching laboratory text',accessed:'2026-12-21',note:'Volume: 000 1.37, 00 0.95, 0 0.68, 1 0.50, 2 0.37, 3 0.30, 4 0.20, 5 0.13 mL.'}
};

var VOLUME_DISCREPANCY='The two published sets of capsule volumes disagree for sizes 00, 1, 2, 3 and 4 (for size 1, 0.48 mL against 0.50 mL; for size 00, 0.90 against 0.95). This tool keeps both figures and sizes on the smaller one, so a fill is not called fitting when it only fits the larger number. The difference comes from what is being measured: the body volume a filling machine doses into, the total internal volume, and the plug volume a tamping machine can form. Which figure applies depends on the machine, so confirm it with the shell supplier and with a trial fill.';

return {
  STATUSES:STATUSES, STATUS_NOTE:STATUS_NOTE, REFS:REFS, ACCESS:ACCESS,
  VOLUME_DISCREPANCY:VOLUME_DISCREPANCY,
  CHEM_DATE:'PubChem records, pulled for this tool; access date not recorded for the built-in rows',
  classify:classify, statusClass:statusClass, yearOf:yearOf, accessedOf:accessedOf,
  source:function(ref){
    var s=(typeof srcById==='function')?srcById(ref):null;
    if(!s) return null;
    var c=classify(s.title);
    return {id:s.id,name:s.title,url:s.url,status:c.status,rule:c.why,date:yearOf(s.title),accessed:accessedOf(s.url),
            patentNote:(c.status==='Patent Document')?(s.patentNote||''):''};
  },
  list:function(){
    var out=[];
    if(typeof SRC==='undefined') return out;
    SRC.forEach(function(s){ var m=PROV.source(s.id); if(m) out.push(m); });
    return out;
  }
};
})();
