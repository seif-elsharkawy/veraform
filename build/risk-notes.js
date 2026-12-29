/* ---- what a record's own data raises --------------------------------------
   The generic block above is true of every record. This file is the one that can
   only be written for a record whose own figures and documents have been read:
   each entry names something the record itself carries that is still open, cites
   the document behind it, and says what it does not establish. A record with
   nothing of its own is left without an entry rather than given a manufactured
   one, and a record absent from this object prints exactly what it printed
   before. Keyed by record id, so the other records are untouched. */
var RISKNOTES={
 "paracetamol": {
  "lead": "The composition is Generic Drug Formulations (BASF), Paracetamol Tablets 500 mg, formula No. 1, printed in milligrams per tablet and used as printed. The entries below come from that document and from the monograph for this dosage form. Neither is a check this tool runs, and neither invents a figure to fill a slot.",
  "items": [
   {
    "t": "4-aminophenol: the monograph limits it to 0.15%, and no row on this card is aimed at it",
    "d": "The monograph for Acetaminophen Tablets sets 4-aminophenol at not more than 0.15%, any unspecified impurity at not more than 0.15%, and total impurities at not more than 0.60%. The six rows on this card are paracetamol, microcrystalline cellulose, copovidone, crospovidone, magnesium stearate and colloidal silicon dioxide: none of them is there to hold that level, and the composition arithmetic says nothing about whether a batch would meet it. The record’s pH-stability field names hydrolysis to p-aminophenol as the route; that field carries no reference on this card, so it is the record’s statement here and not a citation. <i>What this does not do:</i> predict the impurity result. That is an assay on your own batch.",
    "s": "USP-NF, Acetaminophen Tablets, currently official as of 1 Oct 2021 — Impurities, Organic Impurities, Table 3. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026)."
   },
   {
    "t": "The document’s ten-minute release figures cannot be set against the monograph’s thirty-minute Q",
    "d": "This record’s caution prints the document’s own results: formula No. 1 releases 84% at ten minutes, and No. 2, with the binder at 20 mg instead of 35 mg, the disintegrant at 15 mg instead of 21 mg and 15 mg of PEG 6000 added, releases 73%. The monograph for this dosage form sets its dissolution criterion as not less than 80% (Q) at 30 min, in pH 5.8 phosphate buffer 900 mL, Apparatus 2 at 50 rpm. The times differ, and the document’s ten-minute figure is printed on this card without its medium, so 84% cannot be read as passing the compendial criterion and 73% cannot be read as failing it. <i>What this does not claim:</i> that this formula passes, or that the document measured under the compendial conditions.",
    "s": "Generic Drug Formulations (BASF), Paracetamol Tablets 500 mg, formulae No. 1 and No. 2 (2nd ed. 1998); USP-NF, Acetaminophen Tablets, currently official as of 1 Oct 2021 — Performance Tests, Dissolution <711>."
   },
   {
    "t": "The lubricant is the document’s 0.43%; the 1% over-lubrication threshold beside it is this record’s statement, not a published limit",
    "d": "The row prints 3 mg of magnesium stearate, 0.43% of the tablet, and that figure is the document’s. This record’s caution adds a threshold: above 1% magnesium stearate, disintegration and dissolution slow down. That threshold carries no reference on this card, and the only published magnesium stearate range read for these records is 0.25–5.0% w/w as a tablet lubricant, which is a functional range and not a point at which release slows. The two are different kinds of number and this card does not merge them. <i>What this does not do:</i> give a sourced over-lubrication limit for this tablet.",
    "s": "Generic Drug Formulations (BASF), Paracetamol Tablets 500 mg, formula No. 1 (2nd ed. 1998); Handbook of Pharmaceutical Excipients, 6th ed. (2009), p.404; this record’s caution."
   }
  ]
 },
 "amoxicillin": {
  "lead": "The label this record starts from prints names and no amounts, so every percentage on this card is this tool’s proposal. The entries below say what that leaves open and name the document behind each; where this record’s own caution carries no reference, the entry says so.",
  "items": [
   {
    "t": "No row here is a document’s composition: the one published quantitative composition found is a different tablet",
    "d": "The only quantitative composition found for a 500 mg amoxicillin tablet is EP 3 046 548 B1, Example 1, and it is a dispersible tablet: amoxicillin trihydrate 574 mg with aspartame, crospovidone, magnesium stearate, microcrystalline cellulose and strawberry flavour. This record is a film-coated tablet, so that composition is not on this card. What the rows do carry is a documented functional band for each excipient, which says what level a function usually takes, not what any product uses. <i>What this does not establish:</i> that a marketed film-coated tablet uses these levels.",
    "s": "This record’s basis (EP 3 046 548 B1, Example 1); Handbook of Pharmaceutical Excipients, 6th ed. (2009), pp.131, 206, 404, 582; Reynir Eyjolfsson, Design and Manufacture of Pharmaceutical Tablets, 1st ed. (2015), Chapter One, sections 1.3.3 and 1.3.13."
   },
   {
    "t": "The monograph sets no limit on amoxicillin-related impurities, while this record’s process caution is built around one of them",
    "d": "The Amoxicillin Tablets monograph as read has Identification, Assay, Dissolution, Microbial Enumeration and Tests for Specified Microorganisms, Packaging and Storage, and no Impurities section: there is no penicilloic acid limit on this card to test against. This record’s caution keeps the granule at 1–2% LOD and below 60 C because overheating is what generates penicilloic acid, and that caution carries no reference on this card. So the control on that degradation product is the process, and this tool models no degradation rate. <i>What would show it:</i> impurity results on your own batch.",
    "s": "USP-NF, Amoxicillin Tablets, currently official as of 1 Nov 2021 (Revision Bulletin posted 29 Oct 2021), read from USP-NF Online, USPNF 2026 Issue 6, on 29 Dec 2026; this record’s caution."
   },
   {
    "t": "The 1–2% moisture end point is a process target, not a specification: this monograph sets no water limit",
    "d": "The monograph for this form sets no water limit and no loss on drying limit, so 1–2% LOD is not a compendial requirement and nothing on this card turns it into one. The tool has no drying model: it cannot say what a given inlet temperature or drying time leaves in the granule. The figure is a target for your dryer and the measurement is yours. <i>What this does not do:</i> turn a process caution into a test your batch must pass.",
    "s": "USP-NF, Amoxicillin Tablets, currently official as of 1 Nov 2021 — Specific Tests (no Water or Loss on Drying section); this record’s caution."
   },
   {
    "t": "The capsule this label names cannot be sized from anything published, so no capsule composition can be checked against it",
    "d": "Amoxicillin 500 mg capsules are marketed in Egypt and the summary of product characteristics this record cites states a size 0 hard capsule, but the fill amounts are not published. The quantitative composition on this card is therefore a tablet’s: 731 mg, film-coated. Nothing here sizes a capsule fill, and a capsule made to these percentages would carry this tool’s proposal, not a documented fill. <i>What this does not claim:</i> that the capsule and the tablet share a composition.",
    "s": "This record’s capsule note; ZIMOX capsules 500 mg SmPC (amoxicillin trihydrate), NAFDAC, December 2022."
   },
   {
    "t": "The monograph’s Q of 75% is a quality criterion, not a biowaiver",
    "d": "Amoxicillin Tablets sets not less than 75% (Q) dissolved at 30 min in water, 900 mL, Apparatus 2 at 75 rpm. Meeting that is a quality test on the batch. This record’s caution states that a biowaiver holds only up to 875 mg and only with the usual excipients in usual amounts; this record is 500 mg with ordinary excipients, but a biowaiver is a regulatory judgement with conditions, and this tool neither runs one nor says one applies. <i>What this does not claim:</i> anything about absorption in a patient.",
    "s": "USP-NF, Amoxicillin Tablets, currently official as of 1 Nov 2021 — Performance Tests, Dissolution <711>; this record’s caution; Amoxicillin trihydrate biowaiver monograph, J Pharm Sci (2017)."
   }
  ]
 }
};
