/* Finished-product tests: the patent method a record's own document discloses.
   The sixth tab carries six tests; dissolution prints two labelled methods side
   by side and never merged - the reference method the public databases hold for
   this product, and the method the record's own document used, which is not
   binding on anything. Only three records' documents give one today, so the map
   is short on purpose: an absent entry means the document discloses no method,
   and the tab prints the reference method alone rather than an empty heading.

   Transcribed from finished-tests-patch-2026-12-28.json. A condition the paper
   does not state is absent here rather than filled with a default: the tab says
   what the paper says and no more. */
var FT_PATENT={
 "atorvastatin-80": {
  "label": "Patent method",
  "stated": "The patent reports its own dissolution data at pH 2.2 and 75 rpm, and the best of its four formulations released 81% at ten minutes.",
  "conditions": {
   "medium_pH": "2.2",
   "speed": "75 rpm",
   "timepoint": "10 min, 81% (formulation I)"
  },
  "apparatus": null,
  "apparatusNote": "The record's summary states no apparatus, so none is recorded.",
  "source": "the record's own document (the patent), as summarised in the record's cautions; the patent was not re-read in this pass",
  "binding": false
 },
 "metronidazole-50ec": {
  "label": "Patent method",
  "stated": "The document reports one dissolution test on the capsules at pH 1.0 (0.1 N HCl), 120 minutes, n=6, mean release 6% against a specification of not more than 10% at 120 minutes (Ph. Eur.).",
  "conditions": {
   "medium": "0.1 N HCl (pH 1.0)",
   "time": "120 min",
   "replicates": "6",
   "result": "6% mean",
   "spec": "not more than 10% at 120 min (Ph. Eur.)"
  },
  "apparatus": null,
  "apparatusNote": "The document prints no apparatus or volume, so none is recorded.",
  "source": "the record's own document, quoted in its docgap field",
  "binding": false
 },
 "lacosamide-gr": {
  "label": "Patent method",
  "stated": "The paper's dissolution medium is 0.1 N HCl. It gives a medium and nothing else.",
  "conditions": {
   "medium": "0.1 N HCl"
  },
  "apparatus": null,
  "apparatusNote": "No apparatus, volume or time is stated in the paper as the record summarises it, so none is recorded. This is a medium, not a full method.",
  "source": "the record's own document, as summarised in its cautions",
  "binding": false
 }
};

/* ---- what the general chapter itself says --------------------------------
   Six tests, and for each one the general chapter that governs it, read in
   USP-NF Online's currently official issue (USPNF 2026 Issue 6, published
   29 May 2026) on 29 Dec 2026. Each entry carries the chapter's own official
   date, the section the statement sits in, and the statement itself.

   The rule these entries exist for: a limit is printed only where the chapter
   states one, and then it is labelled as the chapter's criterion for the test
   in general, never as this product's specification. Where the chapter gives
   the method and no limit, the row prints the method and leaves the limit open,
   naming where it would come from. No figure here was recalled or inferred: each
   one is transcribed from the chapter text, and the wording of the chapter is
   quoted where the exact phrasing decides the meaning.

   forms: the forms the chapter is written for. On a form it is not written for
   the row prints `outside` instead, rather than a criterion that does not apply.
   -------------------------------------------------------------------------- */
var FT_CHAPTER={
 dissolution:{
  num:'<711>',title:'Dissolution',kind:'general test',official:'1 May 2023',
  section:'Interpretation, Acceptance Table 1',
  criterion:'Acceptance Table 1 sets the stages in terms of Q: at S1 (6 units) each unit is not less than Q + 5%; at S2 (6 more units) the average of 12 is not less than Q and no unit is below Q - 15%; at S3 (12 more units) the average of 24 is not less than Q, not more than 2 units are below Q - 15%, and no unit is below Q - 25%.',
  states:'The chapter sets no Q for an immediate-release product: \u201cThe quantity (Q) is the amount of dissolved active ingredient specified in the individual monograph, expressed as a percentage of the labeled content of the dosage unit\u201d. For a delayed-release buffer stage it does set one, Q = 75% dissolved unless the individual monograph specifies otherwise. For an immediate-release product it also sends the apparatus, the medium, the volume, the rotation speed and the time to the individual monograph, and states none of them itself. For a delayed-release product it states the medium and the times itself: 750 mL of 0.1 N hydrochloric acid for Method A and 1000 mL for Method B, 2 h in the acid stage, the buffer brought to pH 6.8 ± 0.05, and 45 min in the buffer stage or the time the monograph gives. The rotation speed it sends to the monograph either way.',

  limitFrom:'Q comes from the monograph for this product, or from the company\u2019s SOP.',
  forms:['tablet','capsule'],
  outside:'It is written for dosage forms administered orally, so it sets nothing for this form.'
 },
 assay:{
  num:null,
  states:'No general chapter sets an assay limit for a product: the Assay test, its method and its limit are the monograph\u2019s own.',
  limitFrom:'The assay limit comes from the monograph for this product, or from the company\u2019s SOP.',
  forms:['tablet','capsule','gel'],
  outside:''
 },
 uniformity:{
  num:'<905>',title:'Uniformity of Dosage Units',kind:'general test',official:'1 Aug 2023',
  section:'Criteria, Solid, Semi-Solid, and Liquid Dosage Forms',
  criterion:'The requirements are met if the acceptance value of the first 10 dosage units is less than or equal to L1%. If it is greater, the next 20 units are tested, and the requirements are met if the final acceptance value of the 30 units is at most L1% and no individual content is less than [1 - (0.01)(L2)]M nor more than [1 + (0.01)(L2)]M. Unless otherwise specified, L1 is 15.0 and L2 is 25.0; the acceptability constant k is 2.4 at n = 10 and 2.0 at n = 30, and T is 100.0% unless the monograph or the manufacturer states otherwise.',
  states:'The chapter chooses the method: weight variation for uncoated tablets, film-coated tablets and hard capsules containing 25 mg or more of a drug substance that is 25% or more by weight of the dosage unit, and content uniformity for the forms that do not meet those conditions.',
  limitFrom:'L1, L2 and T apply as the chapter states them unless the monograph for this product specifies otherwise; the record\u2019s own limit, where it holds one, is the monograph\u2019s.',
  forms:['tablet','capsule'],
  outside:'It states that its specification is not intended to apply to solutions, suspensions, emulsions or gels in unit-dose containers intended for local action following external, cutaneous administration, so it sets nothing for this form.'
 },
 disintegration:{
  num:'<701>',title:'Disintegration',kind:'general test',official:'1 Oct 2026',
  section:'Procedure and Criteria',
  criterion:null,
  states:'It sets no time for a product: \u201cCompliance with the limits on Disintegration stated in the individual monographs is required\u201d, and the test is read at \u201cthe time limit specified in the monograph\u201d. It gives the method and the apparatus: a basket-rack assembly in the immersion fluid at 37 \u00b1 2 \u00b0C, raised and lowered 29 to 32 times a minute through 53 to 57 mm, in usually 700 mL of fluid, with the disks used only where the monograph specifies them. All of the units should have disintegrated completely; if 1 or 2 fail, the test is repeated on 12 more.',
  limitFrom:'The disintegration time comes from the monograph for this product, or from the company\u2019s SOP.',
  forms:['tablet','capsule'],
  outside:'It is written for tablets, capsules and granules, so it sets nothing for this form.'
 },
 hardness:{
  num:'<1217>',title:'Tablet Breaking Force',kind:'general information',official:'1 May 2019',
  section:'Introduction',
  criterion:null,
  states:'It says \u201cAn acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient(s) from the dosage form\u201d, and it gives the test and the instruments. It also says that \u201chardness\u201d, the name this row carries, is not the preferred term for the measurement: breaking force is.',
  limitFrom:'A breaking force limit is set for the product, by its development work, its monograph or the company\u2019s SOP.',
  forms:['tablet'],
  outside:'It is written for tablets, so it sets nothing for this form.'
 },
 friability:{
  num:'<1216>',title:'Tablet Friability',kind:'general information',official:'1 Aug 2023',
  section:'Procedure',
  criterion:'\u201cA weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products.\u201d The chapter adds: \u201cTypically, in the case of effervescent and chewable tablets, the friability specification may be different.\u201d',
  states:'This is a general information chapter, not a requirement, and the 1.0% is the chapter\u2019s expectation for most products, not a specification for this one. The test itself is stated in full: a drum 283.0 to 291.0 mm in internal diameter rotating at 24 to 26 rpm, 100 rotations, a sample of whole tablets near 6.5 g or 10 tablets above 650 mg each.',
  limitFrom:'The friability specification for this product is set by its own development work, its monograph or the company\u2019s SOP.',
  forms:['tablet'],
  outside:'It is written for compressed, uncoated tablets, so it sets nothing for this form.'
 },
 microbial:{
  num:'<61>',title:'Microbial Enumeration Tests',kind:'general test',official:'1 May 2025',
  section:'Interpretation of the Results',
  criterion:'When an acceptance criterion for microbiological quality is prescribed, the chapter says it is interpreted as follows: 10\u00b9 cfu, maximum acceptable count = 20; 10\u00b2 cfu, maximum acceptable count = 200; 10\u00b3 cfu, maximum acceptable count = 2000; and so forth. On that reading a monograph limit of 10\u00b3 cfu/g allows a maximum acceptable count of 2000 cfu/g.',
  states:'The chapter defines the two counts it enumerates: the total aerobic microbial count is the number of cfu found using Soybean\u2013Casein Digest Agar, with any fungal colonies found on that medium counted as part of it, and the total combined yeasts and molds count is the number of cfu found using Sabouraud Dextrose Agar, with any bacterial colonies found on that medium counted as part of it. It gives the enumeration methods (membrane filtration, plate count, most-probable-number) and leaves the numbers to the individual monograph.',
  limitFrom:'The microbial limits come from the monograph for this product, or from the company\u2019s SOP.',
  forms:['tablet','capsule'],
  outside:'It is written for nonsterile products, so it sets nothing for this form.'
 },
 water:{
  num:'<921>',title:'Water Determination',kind:'general test',official:'1 Dec 2025',
  section:'Introduction, Method I to Method III',
  criterion:null,
  states:'It gives the methods only: it says the requirement is given in the individual monograph under the heading Water, and that unless the monograph specifies otherwise the water is determined by Method Ia, direct titration.',
  limitFrom:'The water limit comes from the monograph for this product, or from the company\u2019s SOP.',
  forms:['tablet','capsule','gel'],
  outside:''
 }
};

/* ---- the tests a release form adds ---------------------------------------
   The six rows above are the tests every solid oral form takes. A form whose
   release is engineered takes more, and the six rows are not where that shows:
   an enteric coat is judged on an acid stage a plain tablet never sees, a matrix
   is judged on a profile rather than on one time point, and a floating tablet is
   judged on staying in the stomach. So each form adds its own rows, and each row
   says two things and only two: what the test is, and where its limit comes
   from.

   NO NUMBER IS INTRODUCED HERE. The only figures in these rows are the ones
   <711> already states on this tab - 0.1 N hydrochloric acid, 2 h, pH 6.8 +
   0.05, 45 min - and they are written as the chapter states them, in the same
   words the dissolution row above uses. Nothing is recalled, inferred or
   widened: where a test has a limit, the row says where that limit comes from
   and does not supply it.

   A DOCUMENTED FIGURE WINS. Where the record's own document states the test,
   the block prints the document's position and says the form adds no criterion
   to it, so a form default never overwrites a printed figure. */
var FT_FORM={
 tablet_ec:{
  head:'The coat is what the test is about: the acid stage first, then the buffer stage',
  label:'Tablet, enteric-coated (delayed release)',
  intro:'An enteric-coated tablet is not judged on an immediate-release dissolution limit. The coat is what the test is about, so the test runs in two stages and the criterion belongs to the second one.',
  rows:[
   {key:'acid',docKey:'dissolution',label:'Acid-resistance stage',
    method:'The tablet is held in 0.1 N hydrochloric acid before the buffer stage, and the stage is passed only if the units keep their content in it. USP-NF <711> states the medium and the time for a delayed-release product itself: 0.1 N hydrochloric acid for 2 h, and no buffer before it.',
    limitFrom:'The acid-stage limit is <711> Table 3\u2019s, and the monograph prints the one this product must meet. This record holds no acid-stage limit of its own unless it prints one.'},
   {key:'buffer',docKey:'dissolution',label:'Buffer stage, and the criterion for the whole test',
    method:'The medium is brought to pH 6.8 \u00b1 0.05 after the acid stage and the test continues for 45 min or the time the monograph gives. Q belongs to the buffer stage and counts the active dissolved across both stages, so one figure describes the whole test.',
    limitFrom:'Q comes from the monograph for this product, or from the company\u2019s SOP. The chapter\u2019s own default for a delayed-release buffer stage is printed with the dissolution row above and is not repeated here as this product\u2019s limit.'}
  ]
 },
 tablet_sr:{
  head:'Release is judged per time point, and the matrix makes two more tests part of the specification',
  label:'Tablet, sustained release',
  intro:'A sustained-release tablet is judged on a profile rather than on one time point, and the polymer that carries the release makes two further tests part of the specification.',
  rows:[
   {key:'profile',docKey:'dissolution',label:'Dissolution profile, per time point',
    method:'Release is measured at several time points across the profile, and each time point carries its own criterion; a single end-point reading does not describe a release that is meant to last. This tool computes the mass balance and the drug load, not a release figure.',
    limitFrom:'The time points and their criteria come from the monograph for this product or from the company\u2019s SOP, and none is held on this record unless its own document prints them.'},
   {key:'hardness',docKey:'hardness',label:'Breaking force (matrix hardness)',
    method:'On a matrix tablet the breaking force is not cosmetic: it sets the porosity and the erosion that carry the release, so it is measured on the batch and held inside a band the development work sets.',
    limitFrom:'The band is set by the development work, by the monograph or by the company\u2019s SOP.'},
   {key:'alcohol',label:'Alcohol-induced dose dumping',
    method:'A release-controlling matrix can give up its dose at once in alcohol. The test runs the profile in the alcohol concentrations the guidance in force names and compares it with the aqueous profile, and the comparison decides rather than one reading.',
    limitFrom:'No alcohol study and no limit for one are held on this record; the comparison is set by the development work and the guidance in force.'}
  ]
 },
 tablet_gr:{
  head:'Staying in the stomach is the test: the float, the residence and the fed state',
  label:'Tablet, gastro-retentive (floating)',
  intro:'A gastro-retentive tablet is judged on staying in the stomach and on releasing there, so the float, the residence and the fed state belong to the tests rather than to the notes about the design.',
  rows:[
   {key:'float',label:'Floating behaviour: lag time and total floating time',
    method:'The tablet is placed in the medium and two times are measured: the time until it rises, and the time it stays up. Both are recorded per unit and reported for the batch, and neither is a single observation.',
    limitFrom:'This record holds no floating limit. Its own paper reports the floating lag time of the batch it optimised, and a result on one batch is not a criterion for a batch you make.'},
   {key:'profile',docKey:'dissolution',label:'Release profile, per time point',
    method:'Release is measured at several time points across the intended residence, each with its own criterion, in the medium the tablet sits in.',
    limitFrom:'The time points and their criteria come from the monograph or from the SOP; none is held on this record.'},
   {key:'residence',label:'Gastric residence',
    method:'The design only works if the tablet is still in the stomach hours after it is swallowed. Residence is measured in vivo by the method the study names, and no in-vitro float stands in for it.',
    limitFrom:'No residence study and no limit for one are held on this record.'},
   {key:'fed',label:'Fed-state dissolution comparison',
    method:'The same profile is run in the fed state and compared with the fasted one, because a meal changes the gastric volume, the pH and the emptying the tablet depends on.',
    limitFrom:'No fed-state study and no limit for one are held on this record; the comparison is set by the development work and the guidance in force.'}
  ]
 }
};
