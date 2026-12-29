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
 },
 "ibuprofen": {
  "lead": "The composition is a published direct-compression formula for a 200 mg tablet, used as printed. The entries below are what the record's own documents raise; none is a check this tool runs.",
  "items": [
   {
    "t": "This is a 200 mg tablet, and the dose line above it runs to 400 mg",
    "d": "The composition is the published formula for a 200 mg tablet weighing 360 mg, printed as it is reported. The record’s dose field names 200-400 mg per dose, and its own caution states that the 400 and 600 mg strengths need granulation or roller compaction because direct compression stops working. The numbers on this card therefore describe the 200 mg tablet only; a 400 mg tablet is a different process, and this composition does not carry to it. <i>What this does not establish:</i> that a granulated 400 mg tablet behaves like this one.",
    "s": "JRS Pharma formulation example 4282-013 (the composition on this card); this record’s cautions and dose field."
   },
   {
    "t": "The monograph sets no disintegration time, so nothing on this card bounds how fast the tablet breaks up",
    "d": "Ibuprofen Tablets sets Assay, Organic Impurities and Uniformity of Dosage Units, and no Disintegration <701>, Water <921>, breaking force or friability test. The only release criterion on this card is the monograph’s dissolution Q, printed in the dissolution block at the foot of the tests tab. Break-up time and breaking force are therefore yours to set from your own trial, and this tool computes neither. <i>What this does not do:</i> say what break-up time a 55.5% waxy load needs.",
    "s": "USP-NF, Ibuprofen Tablets, currently official as of 1 Dec 2016 (read for this card); the same monograph’s Dissolution <711> in the dissolution block."
   }
  ]
 },
 "metronidazole": {
  "lead": "No quantitative composition is published for a 400 mg metronidazole tablet: the label this record starts from lists ingredients and no amounts, and the granulation study it cites made 200 mg tablets in a 500 mg tablet. Every level on this card is this tool’s proposal.",
  "items": [
   {
    "t": "No amount on this card is a document’s: the two documents behind it give none",
    "d": "The 500 mg label lists inactive ingredients and states no amounts, and the granulation study’s tablets are 200 mg in a 500 mg tablet, not a 400 mg tablet. Every percentage here is this tool’s starting figure; the only documented numbers on the rows are functional bands, which say what level a use usually takes, not what a product contains. <i>What this does not establish:</i> that a marketed 400 mg tablet uses any of these levels.",
    "s": "This record’s basis, naming the 500 mg label and the granulation study; Handbook of Pharmaceutical Excipients, 6th ed. (2009) for the bands."
   },
   {
    "t": "The colour change this record calls the first stability failure has no test on this card",
    "d": "The record’s caution says light protection is needed from granulation onwards because yellow-brown discolouration is the first sign of failure. The monograph sets no colour, appearance or photostability test, and this tool models no degradation: the only place that change would be seen is your own stability study, with the tablet in the container you intend to sell it in. <i>What this does not do:</i> predict whether this formula discolours.",
    "s": "USP-NF, Metronidazole Tablets, currently official as of 1 Aug 2023 (read for this card); this record’s caution."
   },
   {
    "t": "The formula carries no film coat, so nothing in it addresses the bitterness the record names",
    "d": "The composition table is a core of six rows and no coating row, and the record’s caution says the bitterness is strong enough that a tablet not swallowed whole should be film coated. A coat is a composition step this card does not carry; if the tablet is to be chewed or dispersed, that is a different formula. <i>What this does not establish:</i> that an uncoated tablet is unacceptable.",
    "s": "This record’s composition table and cautions."
   }
  ]
 },
 "losartan": {
  "lead": "The composition is the 50 mg SmPC’s declared formula, section 1.4.1.2.2, as declared per tablet. A declared formula is not a validated process, and the entries below say where that shows.",
  "items": [
   {
    "t": "The reference product’s coat is applied from an organic solvent system, and the card’s coating row does not record it",
    "d": "The SmPC declares isopropyl alcohol 32.00 mg and dichloromethane 48.00 mg per tablet as coating solvents. The card’s coating row is the colour system, 4.000 mg of erythrosin pink, and nothing on it carries the solvents. A coat applied from water is a different process with a different residual-solvent position, and this tool models neither. <i>What this does not claim:</i> that a water-based coat gives the same tablet.",
    "s": "The 50 mg SmPC, section 1.4.1.2.2, as quoted in this record’s basis and cautions."
   },
   {
    "t": "The tablet carries about 4.2 mg of potassium, and this card does not assess what that means clinically",
    "d": "Losartan potassium at 50 mg carries roughly 4.2 mg of potassium, about 0.11 mEq, from the salt conversion the basis prints (50 × 422.91/461.01 = 45.87 mg losartan free acid). The record’s caution notes it as clinically minor. This tool does no clinical assessment and the number is not a safety finding: it is arithmetic on the salt. <i>What this does not do:</i> say whether that load matters for any patient.",
    "s": "This record’s basis (the salt conversion) and its caution; the SmPC’s declared 50.00 mg losartan potassium."
   },
   {
    "t": "The monograph limits two dimers, and nothing in this composition is aimed at them",
    "d": "Losartan Potassium Tablets sets 1H-dimer and 2H-dimer at not more than 0.5% each, total impurities at not more than 1.0%, and an assay window of 95.0-105.0%. The excipient rows on this card are MCC, lactose, croscarmellose, magnesium stearate, colloidal silicon dioxide and the colour system; none is there to hold those levels, and the composition arithmetic says nothing about them. <i>What this does not do:</i> predict an impurity or an assay result.",
    "s": "USP-NF, Losartan Potassium Tablets, currently official as of 1 Aug 2023, Assay and Impurities."
   }
  ]
 },
 "hctz": {
  "lead": "The composition is a starting range built around one documented interaction: a DSC study this record cites reports that both lactose and mannitol interact with hydrochlorothiazide, and the card carries neither.",
  "items": [
   {
    "t": "The card carries no lactose, and the reference product does",
    "d": "The composition uses microcrystalline cellulose and dibasic calcium phosphate and no lactose or mannitol, because the cited DSC compatibility study reports an interaction between hydrochlorothiazide and both. The reference product’s own label lists lactose, which the record’s caution says plainly. So the interaction is a documented finding and not a disqualification, and the excipient list alone does not settle it: stability data does. <i>What this does not do:</i> say that lactose is safe or unsafe with this API.",
    "s": "Oliveira et al., Molecules 2014;19:16824, as cited on this record; the DailyMed label for the 25 mg tablet named in this record’s references."
   },
   {
    "t": "This is a 25 mg tablet; the dose line starts at 12.5 mg, which is a different product",
    "d": "The dose field runs from 12.5 mg once daily. A 12.5 mg tablet is half this drug load with its own weight, its own content uniformity and its own dissolution; the record’s caution says the marketed 12.5 mg tablet is a different product that would need its own formula. Nothing here is scaled to it. <i>What this does not establish:</i> how a 12.5 mg tablet of this composition would behave.",
    "s": "This record’s basis, dose field and caution."
   },
   {
    "t": "The monograph sets one impurity limit, and neither it nor the assay can be computed here",
    "d": "Hydrochlorothiazide Tablets sets benzothiadiazine related compound A at not more than 1.0%, and that is the only impurity test in the monograph; it also sets assay, uniformity and the dissolution criterion printed at the foot of the tests tab, and no Disintegration, Water, breaking force or friability test. At a 20.8% drug load in a 120 mg tablet, those batch tests are what would show a problem, and this tool computes the mass balance and the drug load, not any of them. <i>What this does not do:</i> predict an assay, an impurity or a release figure.",
    "s": "USP-NF, Hydrochlorothiazide Tablets, Official Prior to 2013 as the site words it (read for this card)."
   }
  ]
 },
 "ciprofloxacin": {
  "lead": "The composition is EP 1 207 857 B1, Example 4, Table IX, the 500 mg column, printed in milligrams per tablet and used as printed.",
  "items": [
   {
    "t": "The composition carries no polyvalent-metal filler, and that is the point of the entry",
    "d": "Ciprofloxacin chelates calcium, magnesium, iron and aluminium, and the record’s caution says a calcium phosphate filler or a talc carrying metal traces can quietly reduce the absorbed fraction. The rows here are the hydrochloride monohydrate, sodium carboxymethyl starch, maltodextrin, silicon dioxide, magnesium stearate and an Opadry coat: the lubricant’s 6 mg is a lubricant level, not a filler, and the caution draws that line itself. <i>What this does not claim:</i> that this composition avoids chelation in a patient.",
    "s": "EP 1 207 857 B1, Example 4, Table IX, 500 mg column (the composition); this record’s caution and its pH-stability field."
   },
   {
    "t": "The monograph’s dissolution medium is the one where this drug dissolves most easily",
    "d": "Ciprofloxacin Tablets sets its dissolution test in 0.01 N hydrochloric acid, 900 mL, Apparatus 2 at 50 rpm, 30 min. The record’s caution says the medium matters because solubility is high in acid, and that a pH 6.8 method tells you more about the risk. The card prints the monograph’s method because that is the compendial criterion; the second method is not on this card and is not a requirement. <i>What this does not do:</i> predict how this tablet releases at pH 6.8.",
    "s": "USP-NF, Ciprofloxacin Tablets, currently official as of 1 Aug 2017, Dissolution <711> (as printed in the dissolution block); this record’s caution."
   },
   {
    "t": "A class IV API gets no biowaiver, so the monograph’s Q is a quality test and nothing more",
    "d": "The record’s BCS field puts ciprofloxacin in class IV, low solubility and low permeability, and its caution states that no BCS biowaiver is allowed for class IV and an in vivo bioequivalence study is required. Meeting the monograph’s Q therefore says the batch is consistent; it does not stand in for a bioequivalence study, and this tool neither runs nor interprets one. <i>What this does not claim:</i> anything about absorption in a patient.",
    "s": "This record’s BCS field and caution; USP-NF, Ciprofloxacin Tablets, Dissolution <711>."
   }
  ]
 },
 "diclofenac": {
  "lead": "The composition is a published 50 mg delayed-release formula, with the coating levels as tested in the study this record cites. The coat is what the entries below are about.",
  "items": [
   {
    "t": "The enteric coat level is the study’s tested level, and the monograph sets no coat weight at all",
    "d": "The record’s caution reports that in the published study a 7% and a 10% enteric coat both failed the acid stage and only a 15% weight gain passed. The monograph sets no coating level: it sets the acid stage and the buffer stage, and nothing about how the coat is built. So 15% is one study’s finding, printed on this card as the record’s coat level, and not a compendial requirement. <i>What this does not establish:</i> that 15% is the right level for your core.",
    "s": "The published 50 mg delayed-release study this record’s basis cites; USP-NF, Diclofenac Sodium Delayed-Release Tablets, currently official as of 1 May 2016, Dissolution <711>."
   },
   {
    "t": "The composition table is the core; the subcoat and the enteric coat are not rows on it",
    "d": "The five rows on this card add to the 230 mg tablet weight and none of them is a coating: the coat sits in the record’s coating line as Opadry subcoat at 4% plus acrylic copolymer at 15% weight gain. A reader who adds the rows gets the core, not the finished tablet, and the two coating steps are process decisions with their own weight gains. <i>What this does not do:</i> compute the coated weight or check the coat’s adhesion.",
    "s": "This record’s composition table, its tablet weight and its coating line; the study’s own coating levels."
   }
  ]
 }
};
