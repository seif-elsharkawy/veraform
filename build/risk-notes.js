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
    "t": "The document’s ten-minute release figures cannot be set against the monograph’s thirty-minute Q of 80%",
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
  "lead": "The composition is EP 1 207 857 B1, Example 6, Table IX, the 500 mg column, printed in milligrams per tablet and used as printed.",
  "items": [
   {
    "t": "The composition carries no polyvalent-metal filler, and that is the point of the entry",
    "d": "Ciprofloxacin chelates calcium, magnesium, iron and aluminium, and the record’s caution says a calcium phosphate filler or a talc carrying metal traces can quietly reduce the absorbed fraction. The rows here are the hydrochloride monohydrate, sodium carboxymethyl starch, maltodextrin, silicon dioxide, magnesium stearate and an Opadry coat: the lubricant’s 6 mg is a lubricant level, not a filler, and the caution draws that line itself. <i>What this does not claim:</i> that this composition avoids chelation in a patient.",
    "s": "EP 1 207 857 B1, Example 6, Table IX, 500 mg column (the composition); this record’s caution and its pH-stability field."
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
 },
 "amlodipine": {
  "lead": "This card carries no composition at all: the label names four inactive ingredients and no amounts, and the only quantitative composition found is a different strength. The entries below are what that leaves open.",
  "items": [
   {
    "t": "There are no amounts on this card, and the one published composition is a 10 mg tablet, not this 5 mg one",
    "d": "The FDA label names the strength as amlodipine and four inactive ingredients, with no amount for any of them and no tablet weight. The only quantitative composition found is EP 1 458 384 B1, Example 1, a 10 mg tablet of 280 mg. So nothing on this card is a documented composition for the marketed 5 mg tablet, and this tool has not computed one. <i>What this does not establish:</i> that the marketed 5 mg tablet looks like the 10 mg example.",
    "s": "This record’s basis, naming the FDA label and EP 1 458 384 B1 Example 1."
   },
   {
    "t": "5 mg of amlodipine is 6.94 mg of besylate, and the monograph’s limit is written on amlodipine",
    "d": "The monograph’s assay is 90.0-110.0% of the labelled amount of amlodipine, while the salt in the product is amlodipine besylate: the record’s caution gives the factor, 5 mg of base is 6.94 mg of besylate. A batch record that confuses the two is off by the salt factor on every weighing, and no arithmetic on this card catches it. <i>What this does not do:</i> check a batch record against the salt factor.",
    "s": "USP-NF, Amlodipine Besylate Tablets, currently official as of 1 May 2021, Assay; this record’s caution."
   },
   {
    "t": "The monograph limits an amlodipine lactose adduct, and this card cannot say whether lactose is even present",
    "d": "The monograph sets amlodipine related compound A at not more than 1.0% and an amlodipine lactose adduct at not more than 0.5%. The adduct limit only matters for a formulation carrying lactose, and this card carries no composition, so it can neither confirm nor exclude it. <i>What this does not do:</i> say whether the marketed tablet contains lactose.",
    "s": "USP-NF, Amlodipine Besylate Tablets, currently official as of 1 May 2021, Impurities."
   }
  ]
 },
 "atorvastatin": {
  "lead": "No document states a 20 mg atorvastatin tablet composition, so every percentage here is this tool’s starting range, and one row is a deliberate substitution the card names.",
  "items": [
   {
    "t": "One row is this tool’s substitution: the label’s disintegrant is croscarmellose, this row is sodium starch glycolate",
    "d": "The Lipitor label names croscarmellose sodium as its disintegrant, and the row on this card is sodium starch glycolate at 4.07%. The record’s basis says so plainly. The patent examples the cautions cite compared exactly that choice against the lactone result, so the substitution is not neutral here: it is the variable the caution is about. <i>What this does not establish:</i> that sodium starch glycolate gives the same lactone level in your process.",
    "s": "This record’s basis; the label’s inactive ingredients; the patent examples quoted in this record’s cautions."
   },
   {
    "t": "The lactone is the impurity the process controls, and the alkaliser on this card is 4.07% calcium carbonate",
    "d": "The record’s cautions say the lactone is the main degradation product and the main stability specification, and that an alkaline micro-environment suppresses it; they also report the patent’s examples, where croscarmellose at low alkaliser levels gave 5.5% lactone and pregelatinised starch gave 0.2%. This card holds calcium carbonate at 4.07% and sodium starch glycolate, so it is in the same region the patent tested and not a known result. <i>What this does not do:</i> predict a lactone level.",
    "s": "This record’s cautions, quoting the patent’s examples; the composition rows on this card."
   },
   {
    "t": "Amorphous API is hygroscopic, and no water limit on this card bounds the granulation",
    "d": "The record’s caution says the amorphous API crystallises and that granulation water and drying temperature must be controlled. The monograph as read sets no water or loss on drying limit, so the moisture target is the process’s, not a compendial one, and this tool has no drying model. <i>What this does not do:</i> say what residual moisture a drying time leaves.",
    "s": "USP-NF, Atorvastatin Calcium Tablets, currently official as of 1 Sep 2023 (no Water or Loss on Drying section); this record’s caution."
   }
  ]
 },
 "carvedilol": {
  "lead": "The composition is the tool’s proposal on a published excipient list: the one quantitative composition found is a 50 mg controlled-release tablet, not this 25 mg immediate-release record.",
  "items": [
   {
    "t": "The only published quantitative composition is a controlled-release 50 mg tablet, so it is not this record",
    "d": "The excipient list comes from the carvedilol tablet label, which prints names and no amounts. WO 02/065834 A2, Table 1 prints a quantitative composition in milligrams per tablet, but it is a 50 mg controlled-release tablet: a different strength and a different release mechanism. Every level on this card is therefore this tool’s proposal. <i>What this does not establish:</i> that a marketed 25 mg immediate-release tablet uses these levels.",
    "s": "This record’s basis, naming the FDA label and WO 02/065834 A2 Table 1."
   },
   {
    "t": "A weak base at a 10% load: an alkaline excipient would raise the micro-environmental pH and the drug stops dissolving",
    "d": "The record’s pH field says the base is soluble only in the acidic stomach, and its caution says any alkaline excipient raises the micro-environmental pH and cuts dissolution. The seven rows on this card carry no alkaline filler, so the composition is consistent with the caution; that consistency is arithmetic on the row list, not a dissolution result. <i>What this does not claim:</i> that this tablet dissolves well.",
    "s": "This record’s pH field and caution; the composition rows."
   },
   {
    "t": "All three monograph dissolution tests are in acid, where this base dissolves; the pH 6.8 question the caution raises has no test on this card",
    "d": "Carvedilol Tablets sets three tests, in dilute hydrochloric acid at pH 1.45, simulated gastric fluid, and simulated gastric fluid with pepsin: all acidic. The record’s caution says dissolution across pH 1.2, 4.5 and 6.8 changes by orders of magnitude, and that if the pH 6.8 profile is flat the reference method adds a surfactant rather than changing the formula. The card prints the acid tests because they are the compendial ones; the near-neutral behaviour is not a requirement here. <i>What this does not do:</i> predict release at pH 6.8.",
    "s": "USP-NF, Carvedilol Tablets, currently official as of 1 Feb 2024, Dissolution <711> (as printed in the dissolution block); this record’s caution."
   }
  ]
 },
 "enalapril": {
  "lead": "The composition is the tool’s proposal on a published excipient list; the whole formula is built around keeping water out of a molecule that hydrolyses.",
  "items": [
   {
    "t": "The impurity the formula is built around has a 5.0% sum limit that names enalaprilat and the diketopiperazine",
    "d": "The monograph limits the sum of all impurities, including those from enalaprilat and enalapril diketopiperazine, to not more than 5.0%. The record’s caution says the diketopiperazine appears before the assay moves, and that the control is moisture: LOD below 1%, no water in the process, and a 40 C/75% RH check. The composition carries sodium bicarbonate at 5.3% for the micro-environment, which is a buffer and not a moisture control. <i>What this does not do:</i> predict an impurity result.",
    "s": "USP-NF, Enalapril Maleate Tablets, currently official as of 1 Oct 2026, Impurities; this record’s caution."
   },
   {
    "t": "Sodium bicarbonate at 5.3% is in the reference product for a reason, and the caution says not to replace it with an acid filler",
    "d": "The record’s caution states that the bicarbonate buffers the micro-environment away from acid and must not be replaced with an acid filler. The row carries it at 5.3%, which is the reference product’s level as the label lists it; the label gives no amounts, so the level is this tool’s. <i>What this does not establish:</i> that 5.3% is the marketed level.",
    "s": "This record’s caution and basis; the composition row."
   },
   {
    "t": "No water in the process and LOD below 1% is a process target: the monograph sets no water limit",
    "d": "The monograph as read sets no Water <921> and no Loss on Drying <731> limit, so the moisture target on this card is the record’s own caution and not a compendial requirement. The tool has no drying model, so it cannot say what a process leaves behind. <i>What this does not do:</i> turn the caution into a specification.",
    "s": "USP-NF, Enalapril Maleate Tablets, currently official as of 1 Oct 2026 (no Water or Loss on Drying section); this record’s caution."
   }
  ]
 },
 "valsartan": {
  "lead": "The composition is US 6,294,197 B1, Example 3, printed in milligrams per tablet with its own percentages and used as printed. It is a 200 mg tablet at a 40% drug load, which is not the high-load case the record’s cautions warn about.",
  "items": [
   {
    "t": "The cautions warn about 160 and 320 mg tablets; this card is a 200 mg tablet at a 40% load",
    "d": "The record’s caution says that at 160 mg and 320 mg the drug load passes 70%, so sticking and capping should be expected and a roller compaction step planned. The composition on this card is the patent’s 200 mg tablet with valsartan at 40%, so the load is well below that threshold and the warning describes other strengths, not this one. <i>What this does not establish:</i> that a 40% load presses without trouble.",
    "s": "This record’s cautions and its basis (US 6,294,197 B1 Example 3, the 200.0 mg tablet); the composition rows."
   },
   {
    "t": "Both monograph dissolution tests are at pH 6.8, which the caution calls the discriminating medium for this weak acid",
    "d": "Valsartan Tablets sets two tests, in pH 6.8 phosphate buffer and in 0.067 M phosphate buffer, both near neutral. The record’s caution says a pH 1.2-only method passes almost anything, so the card happens to print the tests that discriminate. <i>What this does not do:</i> predict how this composition releases.",
    "s": "USP-NF, Valsartan Tablets, currently official as of 1 May 2023, Dissolution <711> (as printed in the dissolution block); this record’s caution."
   },
   {
    "t": "The monograph’s assay window is 95.0-105.0 and total degradation products 0.4%",
    "d": "Valsartan Tablets sets assay at 95.0-105.0%, any unspecified degradation product at not more than 0.2%, and total degradation products at not more than 0.4%. The record’s pH field notes that the substance is not inert to hydrolysis under forced conditions. The composition carries no control aimed at those figures, and the arithmetic says nothing about them. <i>What this does not do:</i> predict an assay or an impurity result.",
    "s": "USP-NF, Valsartan Tablets, currently official as of 1 May 2023, Assay and Impurities."
   }
  ]
 },
 "glimepiride": {
  "lead": "The composition is CN 101433524 A, Example 2, printed as grams per 1000 tablets with the patent’s own percentages and used as printed. It is a 2 mg tablet at a 3.1% drug load.",
  "items": [
   {
    "t": "A 3.1% drug load is a low-dose blend, and the caution says so in its own terms",
    "d": "The record’s caution calls a 3.1% load a low-dose blend by any definition and asks for validated uniformity and a common blend across strengths; 3.1% is the load this card computes, from the patent’s own percentages, so the caution and the card agree. Nothing on the card computes a blend uniformity, and the monograph’s uniformity test is a measurement on the batch. <i>What this does not do:</i> predict content uniformity.",
    "s": "This record’s basis (CN 101433524 A Example 2) and cautions; USP-NF, Glimepiride Tablets, currently official as of 1 May 2018, Uniformity of Dosage Units."
   },
   {
    "t": "The monograph’s related compound B limit is 2.5%, and nothing in this composition is aimed at it",
    "d": "Glimepiride Tablets sets glimepiride related compound B at not more than 2.5%, related compound C at not more than 0.5%, and further individual limits. The six rows on this card are the API, lactose, MCC, pregelatinised starch, hypromellose and magnesium stearate; none is there to hold an impurity level, and the composition arithmetic says nothing about it. <i>What this does not do:</i> predict an impurity result.",
    "s": "USP-NF, Glimepiride Tablets, currently official as of 1 May 2018, Impurities."
   },
   {
    "t": "The lubricant is 0.9% on this card, and the caution warns that 1.3% already puts dissolution at risk",
    "d": "The row carries magnesium stearate at 0.9%, the patent’s figure. The record’s caution says that at 1.3% magnesium stearate the dissolution of a 2 mg tablet is already at risk, which is the record’s statement and carries no reference on this card. The two numbers are different kinds: one is a composition level, the other a warning threshold. <i>What this does not do:</i> say that 0.9% is safe.",
    "s": "CN 101433524 A Example 2 (the 0.9% row); this record’s caution."
   }
  ]
 }
,
 "metformin": {
 "lead": "The composition is one paper's Table 1, formulation F1, and that paper's own figures do not agree with each other: its masses add to 643.75 mg against the 650 mg its text states, and its text gives the disintegrant and the lubricant as shares its table does not. Both are printed as the paper gives them.",
 "items": [
  {
   "t": "The rows add to 643.75 mg and the paper's text states a 650 mg tablet",
   "d": "The six rows are the paper's masses and they total 643.75 mg. The same paper's text calls the tablet 650 mg, 6.25 mg more. Neither figure is moved to meet the other and neither is averaged: the percentages in the first column are this tool's arithmetic on the masses over the stated 650 mg, so the column sums to 99.04% rather than 100.00%. <i>What this does not establish:</i> which of the two is the tablet's real mass; the paper does not say where the 6.25 mg sits.",
   "s": "Metformin 500 mg tablets by wet granulation, Rev Cienc Farm Basica Apl 30(2) 2009."
  },
  {
   "t": "The paper states 1% croscarmellose and 2% magnesium stearate in its text, and 12.5 mg and 6.25 mg in its table",
   "d": "Over the stated 650 mg those masses are 1.92% and 0.96%, which is what the rows print. The rows carry the table's masses, not the text's shares. <i>What this does not establish:</i> which pair the authors actually ran; the paper prints both and reconciles neither.",
   "s": "Metformin 500 mg tablets by wet granulation, Rev Cienc Farm Basica Apl 30(2) 2009."
  },
  {
   "t": "The lubricant on this card is 0.96%, just under the 1% its own caution names",
   "d": "The caution beside this table says sticking is common at this drug load and to keep magnesium stearate at 1%. The row is 6.25 mg, 0.96% of the stated tablet mass, so the card prints the paper's figure rather than rounding it up to the caution's. <i>What this does not establish:</i> that 0.96% behaves like 1% on a given press; that is what a trial on this card records.",
   "s": "Metformin 500 mg tablets by wet granulation, Rev Cienc Farm Basica Apl 30(2) 2009; this record's caution."
  },
  {
   "t": "The monograph sets an assay and two impurity limits, and this card carries no result against any of them",
   "d": "USP-NF sets the assay at 95.0 to 105.0%, any individual impurity at not more than 0.1% and total impurities at not more than 0.6% for this dosage form. The paper's composition says nothing about assay or impurities and no measurement of either is on this card. <i>What this does not establish:</i> that the paper's formulation fails any of them; nothing here was measured.",
   "s": "USP-NF, Metformin Hydrochloride Tablets, currently official as of 1 May 2020 — Assay and Impurities."
  }
 ]
},
 "atorvastatin-80": {
 "lead": "The composition is one formulation from a patent example, printed in milligrams, and the release figures beside it are the patent's own in a medium the monograph's dissolution test does not use.",
 "items": [
  {
   "t": "The release figures are the patent's, at pH 2.2 and 75 rpm; the monograph's test is at pH 6.8",
   "d": "The caution on this card says the dissolution data is the patent's own at pH 2.2 and 75 rpm and is not a specification. The USP monograph for Atorvastatin Calcium Tablets sets its tests in pH 6.8 phosphate buffer, 15 minutes, Q 80 (Test 1) and in Solution C and buffer (Test 3). A figure measured at pH 2.2 cannot be read as passing or failing either. <i>What this does not establish:</i> that this formulation meets the monograph's Q at fifteen minutes in pH 6.8; no measurement in that medium is on this card.",
   "s": "US 2009/0226515 A1 - Statin compositions (atorvastatin, four 80 mg variants, Example 1); USP-NF, Atorvastatin Calcium Tablets, currently official as of 1 Sep 2023 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The release test is run in acid, and this record's own pH field says the molecule degrades to the lactone in acid",
   "d": "The record's pH-stability field states that atorvastatin degrades to lactone under acidic conditions and that the Eudragit E100 is in the formula to keep the drug in solution and away from that route. The patent's ten-minute figure is measured in pH 2.2 medium. <i>What this does not establish:</i> that lactone forms inside those ten minutes, or that the assay behind the patent's 81% separates lactone from the parent; the figure does not say which it measured.",
   "s": "US 2009/0226515 A1 - Statin compositions (atorvastatin, four 80 mg variants, Example 1); this record's pH field."
  },
  {
   "t": "Formulation IV releases 17% at ten minutes against this one's 81%, and the two rows differ in more than the Eudragit",
   "d": "The patent's own ten-minute figures are 81% for formulation I and 17% for formulation IV, which carries no Eudragit E100. The card prints IV as the comparison the patent draws, not as a formula to copy. <i>What this does not establish:</i> that the Eudragit alone accounts for the difference; Eudragit E100 at 30.54% against none is the largest difference, but the croscarmellose levels differ too and the patent attributes nothing.",
   "s": "US 2009/0226515 A1 - Statin compositions (atorvastatin, four 80 mg variants, Example 1)."
  },
  {
   "t": "The active is a fifth of the tablet and the polymer is the largest single component",
   "d": "82.9 mg of atorvastatin calcium in a 392.9 mg tablet is 21.1% of the mass, and Eudragit E100 at 120 mg is 30.54%: this is a matrix tablet in which the excipient outweighs the drug. <i>What this does not establish:</i> anything about scale-up or about compression behaviour; the patent prints a laboratory example and this card prints it as one.",
   "s": "US 2009/0226515 A1 - Statin compositions (atorvastatin, four 80 mg variants, Example 1)."
  }
 ]
}
,
 "omeprazole": {
 "lead": "This record's own data leaves two things open, and both come from the same place: the document prints the pellet's layers but not the core's mass, so nothing on this card can be weighed against a limit.",
 "items": [
  {
   "t": "The card's own caution sets the pellets' water at or below 1.5%, and no water result is on the card",
   "d": "The caution beside this record says to keep the finished pellets' water content at or below 1.5% and to add a desiccant to the pack. The document the composition comes from prints the layers and the fill, not a water result. <i>What this does not establish:</i> that these pellets meet 1.5%; nothing on this card was measured.",
   "s": "EP 0 519 144 B1, New galenic process for omeprazole containing pellets (Ilsan Ilac, published 23 December 1992); this record's caution."
  },
  {
   "t": "The monograph sets two dissolution tests, both are printed, and which one a 20 mg capsule must pass is the label's to say",
   "d": "USP-NF gives Omeprazole Delayed-Release Capsules two tests: Test 1, Q 75% for 10 and 20 mg and 70% for 40 mg, and Test 2, Q 75%. Both are printed on this card with their media and apparatus. <i>What this does not establish:</i> that this record's pellet passes either of them; the document reports no release result.",
   "s": "USP-NF, Omeprazole Delayed-Release Capsules, official prior to 2013 — Performance Tests, Dissolution <711>."
  }
 ]
},
 "metronidazole-50ec": {
 "lead": "The document behind this record reports one test, and it is the acid stage: the capsule's resistance to gastric fluid is measured and its release in buffer is not.",
 "items": [
  {
   "t": "The only dissolution result the document reports is the acid stage: 6% at 120 minutes against a limit of 10%",
   "d": "The document reports one test at pH 1.0 (0.1 N HCl) on the capsules, mean of six, 6% released after 120 minutes against a maximum of 10% after 120 minutes (Ph. Eur.). That is the enteric film holding in acid. <i>What this does not establish:</i> the release in buffer after the acid stage, which is where an enteric capsule has to deliver the dose; no such figure is in the document or on this card.",
   "s": "WO 2013/186191 A1, Example 2 — the single dissolution test the document reports."
  },
  {
   "t": "The fill weight is printed as 187.5 g, not mg, and the card prints it as the document gives it",
   "d": "The document's fill weight is \"187.5 g (± 3 %)\" while the rows of its own table are milligrams per capsule that sum to 188.19 mg. The card prints both figures as printed and computes its percentage column over the rows' sum, not over the stated fill weight. <i>What this does not establish:</i> whether 187.5 g is a batch fill or a per-capsule figure with the unit mistyped; the document does not say, and neither figure is moved to meet the other.",
   "s": "WO 2013/186191 A1, Example 1, Table 3 and its fill-weight sentence."
  }
 ]
}
,
 "metronidazole-200": {
 "lead": "This record's composition is a study's reference batch rather than a product, and its strength sits in a tablet twice its own mass; the one criterion here that does not depend on the strength is the monograph's.",
 "items": [
  {
   "t": "The composition is a study's reference batch, not a marketed tablet",
   "d": "The rows are Table 1, batch II of a maize-starch granulation study, which the study calls its reference formula, and they add up to the 500 mg tablet weight it prints. <i>What this does not establish:</i> that any marketed 200 mg metronidazole tablet is made this way; the study compares its own batches with each other, not with a product.",
   "s": "Maize starch in metronidazole tablets, Ars Pharm (Univ. Granada) (2019)."
  },
  {
   "t": "A 200 mg dose in a 500 mg tablet, and the study reports no release result",
   "d": "The active is 200 mg of a 500 mg tablet, so 300 mg of the tablet is excipient. The monograph's dissolution test is 0.1 N hydrochloric acid, basket at 100 rpm, 60 minutes, Q 85%, and it is written for the labelled strength, not for the tablet weight. <i>What this does not establish:</i> that this batch meets Q 85%; the study reports no dissolution figure, and none is on this card.",
   "s": "USP-NF, Metronidazole Tablets, currently official as of 1 Aug 2023 — Performance Tests, Dissolution <711>."
  }
 ]
},
 "losartan-100": {
 "lead": "This is the strength where the monograph's criterion changes: the 100 mg tablet carries a higher Q at a longer time than the 25 and 50 mg tablets, and the card prints both bands.",
 "items": [
  {
   "t": "Test 3 reads 80% at 45 minutes for 100 mg against 75% at 30 minutes for 25 and 50 mg",
   "d": "USP-NF sets Losartan Potassium Tablets Test 3 at 30 minutes and Q 75% for the 25 and 50 mg strengths, and at 45 minutes and Q 80% for 100 mg. This card is the 100 mg strength, so the second band is the one written for it, and both are printed because the test's own wording carries them. <i>What this does not establish:</i> that this formulation meets either band; the patent behind the composition reports no dissolution result.",
   "s": "USP-NF, Losartan Potassium Tablets, currently official as of 1 Aug 2023 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The document prints 111 mg of deionised water inside its table, and the card leaves it out of the tablet mass",
   "d": "The patent's table carries 111 mg of deionised water as process water. The core sums to 300.00 mg and the coating adds 9.05 mg, which is the 309.05 mg the document prints as the tablet. <i>What this does not establish:</i> the residual water in the finished tablet; the document reports none, and the Water row on this card's tests tab carries no limit of its own.",
   "s": "US 2009/0215756 A1 - Losartan potassium tablet, Tables 1 and 2 (100 mg)."
  }
 ]
}
,
 "azithromycin-250": {
 "lead": "This card is the capsule, and the monograph writes a different dissolution test for it than for the tablet: the capsule's medium carries an enzyme the tablet's does not.",
 "items": [
  {
   "t": "The capsule's dissolution medium carries trypsin, and the tablet's does not",
   "d": "USP-NF's Azithromycin Capsules test is pH 6.0 sodium phosphate buffer with trypsin, paddle at 100 rpm, 45 minutes, Q 75%; its Azithromycin Tablets test is pH 6.0 phosphate buffer without the enzyme, paddle at 75 rpm, 30 minutes, Q 80%. This card is the capsule, so the enzyme medium is the one written for it. <i>What this does not establish:</i> that this fill meets Q 75%; the patent behind the composition reports no release figure.",
   "s": "USP-NF, Azithromycin Capsules, currently official — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The document prints 262.05 mg of the dihydrate to deliver 250 mg of azithromycin",
   "d": "The row is the patent's own mass per capsule: 262.05 mg of azithromycin dihydrate, which is the 250 mg the record's name states, with lactose anhydrous 151.55 mg, corn starch 47.00 mg and the magnesium stearate/SLS blend 9.40 mg. <i>What this does not establish:</i> the fill weight or the capsule size of a marketed 250 mg capsule; the document prints masses, not a fill.",
   "s": "EP 0 679 400 A1 (Pfizer), Example 2, Table II — the composition this record prints."
  }
 ]
},
 "amlodipine-10": {
 "lead": "The composition is a patent example printed as a 100,000-tablet batch in kilograms, and its two dissolution tests differ only in the material the paddles are made of.",
 "items": [
  {
   "t": "The document prints the batch in kilograms, and every per-tablet mass here is this tool's division",
   "d": "EP 1 458 384 B1, Example 1 prints a batch of 100,000 tablets in kilograms, compressed to tablets of 280 mg, each carrying 13.9 mg of amlodipine besylate, which the patent states is 10 mg of the base. The per-tablet excipient masses on this card are that division. <i>What this does not establish:</i> that the marketed 10 mg tablet is this composition; the label names four inactive ingredients with no amounts, and no document read for this record prints a mass for the marketed tablet.",
   "s": "EP 1 458 384 B1, Example 1 — the composition this record prints."
  },
  {
   "t": "Both monograph tests are written for this card, and they differ only in the paddle material",
   "d": "USP-NF sets Amlodipine Besylate Tablets two tests, neither banded by strength: Test 1, 0.01 N hydrochloric acid, 500 mL, paddle at 75 rpm, 30 minutes, Q 75%, with paddles that are not stainless steel; and Test 2, the same conditions in every other respect, Q 80%. Both are printed on this card, and because neither carries a strength band, both are written for the 10 mg tablet as much as for any other. <i>What this does not establish:</i> that this formulation meets either Q; the patent reports no release result.",
   "s": "USP-NF, Amlodipine Besylate Tablets, currently official as of 1 May 2021 — Performance Tests, Dissolution <711>."
  }
 ]
}
,
 "cefuroxime": {
 "lead": "This record is a 250 mg tablet whose monograph limits are written in strength bands, and the only quantitative composition in the sources is a 500 mg tablet.",
 "items": [
  {
   "t": "The monograph's limits are banded by strength, and this card is written into the 'other strengths' band",
   "d": "USP-NF sets no single Q for Cefuroxime Axetil Tablets: at 15 minutes it sets not less than 50% dissolved for the 500 mg strength and not less than 60% for other strengths, and at 45 minutes not less than 70% for the 500 mg strength. This card is 250 mg, so the 60% at 15 minutes is the band written for it; the 500 mg bands are printed beside it as the monograph states them, and nothing here picks one for the reader. <i>What this does not establish:</i> that this proposal meets 60% at fifteen minutes; the card holds no release result.",
   "s": "USP-NF, Cefuroxime Axetil Tablets, currently official as of 1 Aug 2017 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The one quantitative composition the sources hold is a 500 mg tablet, and halving it would be arithmetic on another strength",
   "d": "EP 1 231 903 B1, Example 1 prints a 500 mg cefuroxime axetil tablet in milligrams per tablet. That document is not this record: the percentages on this card are this tool's proposal, built on the label's excipient names, and the 500 mg masses are not divided down to fit. <i>What this does not establish:</i> that any amount on this card is the document's; none of them is.",
   "s": "EP 1 231 903 B1, Example 1 — the 500 mg composition this record does not print."
  }
 ]
},
 "doxycycline": {
 "lead": "No quantitative composition for this strength and form was found, so every percentage on this card is the tool's proposal, and the monograph's one criterion is not banded.",
 "items": [
  {
   "t": "The label prints excipient names and no amounts, and no quantitative composition for a 100 mg capsule was found",
   "d": "The FDA label for doxycycline hyclate capsules lists the inactive ingredients without amounts, and the sources searched hold no quantitative composition for this strength and form. The rows here are this tool's proposal on that list. <i>What this does not establish:</i> that a marketed 100 mg capsule is made to these levels; no document read for this record states any.",
   "s": "FDA label, doxycycline hyclate capsules (openFDA) — the excipient list this record's proposal rests on."
  },
  {
   "t": "The monograph's criterion is one Q, 80% at 30 minutes, and the card holds no release result",
   "d": "USP-NF's Doxycycline Hyclate Capsules test is water, 900 mL, paddle at 75 rpm, 30 minutes, Q 80%. It carries no strength band, so it is written for this capsule as much as for any other strength of it. <i>What this does not establish:</i> that this proposal meets Q 80%; the card holds no measurement.",
   "s": "USP-NF, Doxycycline Hyclate Capsules, currently official as of 1 Jul 2022 — Performance Tests, Dissolution <711>."
  }
 ]
}
,
 "bisoprolol": {
 "lead": "This record is a 5 mg tablet with the API at 4.1% of its mass, and the monograph it is measured against sets three dissolution tests, none of which measures that.",
 "items": [
  {
   "t": "The monograph has three dissolution tests and the database prints four rows for them",
   "d": "USP-NF's Bisoprolol Fumarate Tablets monograph sets three tests, all Q 80%: water 900 mL and 0.5 M sodium chloride 900 mL, paddle at 75 rpm, 20 minutes; and 0.1 N hydrochloric acid 500 mL, basket at 100 rpm or paddle at 50 rpm, 20 or 30 minutes. The USP Dissolution Methods Database prints that third test as two rows, one pairing basket 100 rpm with 20 minutes and one pairing paddle 50 rpm with 30 minutes, and the monograph pairs neither: it allows either apparatus with either time. <i>What this does not establish:</i> that the two rows are two acceptance decisions; the criterion is Q 80% either way.",
   "s": "USP-NF, Bisoprolol Fumarate Tablets, currently official as of 1 Apr 2026 — Performance Tests, Dissolution <711>; USP Dissolution Methods Database, last updated August 2026."
  },
  {
   "t": "The API is 4.1% of the tablet, so uniformity carries this card and the dissolution tests do not",
   "d": "The 5 mg claim is the fumarate salt in 123.2 mg of tablet, which is 4.1% of the mass. The card's basis says the label prints excipient names and no amounts and that no published quantitative composition for a 5 mg tablet was opened, so the percentages are this tool's proposal. At that level the geometric dilution and the blend decide whether a batch is good, and none of the three tests measures it: each asks for 80% at 20 minutes from a tablet that is almost all filler. <i>What this does not establish:</i> that the proposed levels are the ones a marketed tablet uses; no source read for this record states a composition.",
   "s": "FDA label, bisoprolol fumarate tablets (openFDA) — the excipient list this record's proposal rests on."
  }
 ]
},
 "sitagliptin": {
 "lead": "This record's monograph sets no dissolution test at all, and the one published composition for it is a different salt.",
 "items": [
  {
   "t": "The monograph has no dissolution test, so nothing in this record's sources sets a Q",
   "d": "USP-NF's Sitagliptin Tablets monograph, official since 1 April 2024, carries no dissolution test: its performance tests are uniformity of dosage units only, and that is what the tests tab prints. The USP Dissolution Methods Database row for the product gives a 5-minute time and nothing else, no medium, no apparatus and no criterion, so it is a method reference and not a limit. <i>What this does not establish:</i> that no dissolution limit applies to this product; a monograph with no test leaves the product's own specification as the place a limit would live, and this record holds none.",
   "s": "USP-NF, Sitagliptin Tablets, currently official as of 1 Apr 2024 — Performance Tests; USP Dissolution Methods Database, last updated August 2026."
  },
  {
   "t": "The published quantitative composition is the hydrochloride, not the phosphate this card is built on",
   "d": "EP 3 102 187 B1, Examples 5-7, print a quantitative composition in milligrams per tablet for a 100 mg sitagliptin tablet, and it is built on sitagliptin hydrochloride monohydrate at 108.95 mg. This record is the phosphate monohydrate at 128.5 mg for the same 100 mg of base, so the patent's masses are not this card's: the percentages here are this tool's proposal on the label's excipient names, and the patent's figures are not scaled across the salt. <i>What this does not establish:</i> that the patent's excipient levels would not work on the phosphate; no source read for this record prints that composition.",
   "s": "EP 3 102 187 B1, Examples 5-7 — the composition built on the hydrochloride, which this record does not print."
  }
 ]
}
,
 "levofloxacin": {
 "lead": "This record's monograph carries four dissolution tests that read as one condition, and its composition is a validation paper's tablet rather than a marketed product's.",
 "items": [
  {
   "t": "Three of the monograph's four tests are recorded with the same medium, apparatus, time and Q",
   "d": "USP-NF's Levofloxacin Tablets monograph sets four tests, all in 0.1 N hydrochloric acid 900 mL for 30 minutes at Q 80%: Test 1 on the paddle at 75 rpm, and Tests 2, 3 and 4 on the basket at 100 rpm. As this record carries them, the last three are the same test written three times, so the tests tab prints three rows that say the same thing. <i>What this does not establish:</i> that the monograph repeats itself; this record carries no strength or condition that tells the three apart, and nothing here guesses one.",
   "s": "USP-NF, Levofloxacin Tablets, currently official as of 1 May 2021 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The paper's API figure is about 3.5% above the stoichiometric one, and the paper gives no reason",
   "d": "The composition is J. Pharm. Res. 2019;18(1):7-12, a process-validation study of a 500 mg levofloxacin tablet, printed in milligrams per tablet and used here as printed: 530.5 mg of levofloxacin hemihydrate. 500 mg of levofloxacin base is 512.4 mg of the hemihydrate, and the paper's figure is about 3.5% above that without saying why. The card keeps the paper's figure because it is what the paper prints. <i>What this does not establish:</i> that the paper is wrong, or that the tablet is overage; the paper states neither, and this record holds no second composition to check it against. It is also the paper's own tablet from a validation study, not the marketed Egyptian product the brand list names.",
   "s": "J. Pharm. Res. 18(1) 2019, pp. 7-12: Process Validation of Solid Oral Dosage Form of Levofloxacin Tablet I.P 500mg (published 28 March 2019)."
  }
 ]
},
 "clarithromycin": {
 "lead": "This record's monograph sets one dissolution test, at a pH the drug is stable at rather than the acid it degrades in, and the one published composition for it is a 24-hour matrix.",
 "items": [
  {
   "t": "The monograph's single test sits at pH 5, on a drug this record says degrades in gastric acid",
   "d": "USP-NF's Clarithromycin Tablets monograph sets one test: buffer 900 mL, paddle at 50 rpm, 30 minutes, Q 80%, and the USP Dissolution Methods Database names that buffer as acetate at pH 5. The record's own lines say clarithromycin is practically insoluble in water at 0.342 micrograms per millilitre and degrades in gastric acid by acid-catalysed hydrolysis, stable between pH 4 and 7. So the only limit on the card is measured where the drug is stable, and the card holds no result against it. <i>What this does not establish:</i> that the medium was chosen to keep the drug intact; no source read for this record says why pH 5 was chosen.",
   "s": "USP-NF, Clarithromycin Tablets, currently official as of 1 Aug 2016 — Performance Tests, Dissolution <711>; USP Dissolution Methods Database, last updated August 2026."
  },
  {
   "t": "The published quantitative composition is a 24-hour lipid matrix, not this immediate-release tablet",
   "d": "US 2006/0083759 A1, Example 1, prints a quantitative composition in milligrams per tablet, and it is a lipid skeleton - glyceryl behenate 250 mg and hypromellose 200 mg - that the patent describes as controlling release over 24 hours. This card is an immediate-release 500 mg tablet whose rows are this tool's proposal on the label's excipient names, so the patent's masses are not carried: a matrix built to release over a day is not the same tablet with different numbers. <i>What this does not establish:</i> that the patent's levels would not work here; no source read for this record prints an immediate-release composition.",
   "s": "US 2006/0083759 A1, Example 1 — the 24-hour matrix this record does not print."
  }
 ]
}
,
 "celecoxib": {
 "lead": "This record has no monograph and one recommended dissolution method, and that method is written for a molecule the record says never dissolves at gut pH.",
 "items": [
  {
   "t": "The only dissolution method here is the FDA's recommended one, and it sets no criterion",
   "d": "The FDA Dissolution Methods Database row for celecoxib capsules, last updated 1 July 2010, gives Tier 1 as 1000 mL of 0.04 M tribasic sodium phosphate at pH 12 with 1% sodium lauryl sulfate, paddle at 50 rpm for the 50, 100 and 200 mg strengths, with readings at 10, 20, 30, 45 and 60 minutes; Tier 2 starts in 750 mL of simulated gastric fluid and adds sodium lauryl sulfate and 1.2 N sodium hydroxide to reach pH 12. The database publishes recommended methods and carries no acceptance criteria for any drug, and USP-NF has no Celecoxib Capsules monograph, so nothing in this record sets a Q. <i>What this does not establish:</i> that the product fails or passes anything; the card holds no result and no limit.",
   "s": "FDA Dissolution Methods Database, row updated 1 Jul 2010; USP-NF 2026 Issue 6, searched 24 Dec 2026 — Celecoxib drug-substance monograph only, no capsules or tablets monograph."
  },
  {
   "t": "The method sits above the molecule's pKa with a surfactant, which is what this record says it takes",
   "d": "The record's own lines say celecoxib is practically insoluble in water at about 3 mg per litre, is a weak acid with a pKa about 11, does not ionise at any gut pH and therefore never becomes soluble. The method's medium is pH 12 with 1% sodium lauryl sulfate, which is above that pKa and carries the wetting agent the record's challenge line names as the reference approach. So the one method on this card measures release in a medium built to dissolve the drug rather than in the fluid it meets. <i>What this does not establish:</i> that the product behaves differently in the gut than in the vessel; no source read for this record compares the two, and this card holds no release result either way.",
   "s": "FDA label, celecoxib capsules (openFDA) — the excipient list this record's proposal rests on; FDA Dissolution Methods Database, row updated 1 Jul 2010."
  }
 ]
},
 "celecoxib-200-tablet": {
 "lead": "This record is a tablet of a product whose marketed form is the capsule, with no monograph for either form and no published composition for the tablet.",
 "items": [
  {
   "t": "No composition for this tablet was found, so the weight and every percentage on it are the tool's proposal",
   "d": "The card's basis says no published quantitative composition for the celecoxib 200 mg tablet was opened in the sources searched, that the capsule is the marketed form in Egypt, and that the one tablet product, Eurocox, appears in the Egyptian listings by strength only. So the 340 mg tablet weight and every level in the rows are this tool's proposal, not a document's figures. <i>What this does not establish:</i> that the tablet does not exist or is not made to some composition; it says only that no source read for this record prints one.",
   "s": "Egyptian Drug Database (CC0) as published by adwya.iegy.net, market snapshot June 2026 — the listing that carries Eurocox by strength and no formula."
  },
  {
   "t": "The one dissolution method that exists is written for the capsule, and the monograph covers neither form",
   "d": "USP-NF carries a celecoxib drug-substance monograph and no Celecoxib Capsules or Tablets monograph, so there is no compendial test or Q for either form. The FDA Dissolution Methods Database row is filed under the capsule, with Tier 1 at pH 12 with 1% sodium lauryl sulfate and a paddle at 50 rpm, and it carries no acceptance criteria. This card is the tablet: nothing in its sources gives it a method, and the card's tests tab says so rather than borrowing the capsule's. <i>What this does not establish:</i> that the tablet has no method anywhere; it says that no source read for this record gives it one.",
   "s": "USP-NF 2026 Issue 6, searched 24 Dec 2026 — Celecoxib drug-substance monograph only, no capsules or tablets monograph; FDA Dissolution Methods Database, row updated 1 Jul 2010."
  }
 ]
}
,
 "esomeprazole": {
 "lead": "This record's monograph sets three delayed-release tests whose Q differs between them, and the one published composition for it is the free acid rather than the magnesium salt on this card.",
 "items": [
  {
   "t": "The monograph's three tests do not share one Q, and the card does not say which test is its own",
   "d": "USP-NF's Esomeprazole Magnesium Delayed-Release Capsules sets three tests, all on the paddle at 100 rpm. The first is 0.1 N hydrochloric acid 300 mL for 2 hours and then pH 6.8 phosphate buffer for 30 minutes, Q 75%; the second is the acid stage then buffer for 30 minutes, Q 80%; the third is the same acid stage and buffer with no Q recorded, only the acid-stage limit of not more than 10% dissolved. So the number this capsule has to meet depends on which test is applied, and nothing in this record says which. <i>What this does not establish:</i> that the tests are interchangeable or that one is the product's; the record carries no assignment, and the tests tab prints each test with its own Q rather than picking one.",
   "s": "USP-NF, Esomeprazole Magnesium Delayed-Release Capsules, currently official as of 1 Nov 2026 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The published composition is the free acid with potassium hydroxide and meglumine, not this magnesium salt",
   "d": "EP 2 345 408 A2, Examples 1-2, print a quantitative composition in milligrams per capsule, and they print the active as esomeprazole 20 mg dissolved with potassium hydroxide and meglumine, which is the free acid. This record is esomeprazole magnesium trihydrate at 22.4 mg for the same 20 mg of base, so the patent's masses are not this card's: the percentages here are this tool's proposal on the label's excipient names, and the patent's figures are not scaled across the salt. <i>What this does not establish:</i> that the patent's levels would not work on the magnesium salt; no source read for this record prints that composition.",
   "s": "EP 2 345 408 A2, Examples 1-2 — the free-acid composition this record does not print."
  }
 ]
},
 "pantoprazole": {
 "lead": "This record's monograph sets four delayed-release tests, two of them recorded identically, and every percentage on the card is this tool's division of a patent's masses.",
 "items": [
  {
   "t": "Two of the monograph's four tests are recorded with the same apparatus, time and Q",
   "d": "USP-NF's Pantoprazole Sodium Delayed-Release Tablets sets four tests. Test 1 is the acid stage then pH 6.8 buffer, paddle at 75 rpm, 120 then 30 minutes, Q 75%. Tests 2 and 3 are both the acid stage then buffer, paddle at 100 rpm, 120 then 45 minutes, Q 75%. Test 4 is the acid stage alone, paddle with sinkers at 100 rpm for 120 minutes, with no Q. As this record carries them, tests 2 and 3 are the same test written twice, and all three limits that exist are 75%. <i>What this does not establish:</i> that the monograph repeats itself; this record carries nothing that tells tests 2 and 3 apart, and nothing here guesses one.",
   "s": "USP-NF, Pantoprazole Sodium Delayed-Release Tablets, currently official as of 1 Oct 2025 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "Every percentage on this card is the tool's division of a patent's masses, not a figure the patent states",
   "d": "US 5,997,903, Example 1, prints masses in milligrams for a 40 mg tablet: a 155.0 mg core, a 20.00 mg intermediate layer and a 15.00 mg coat resistant to gastric juice, adding to the 190.00 mg it prints as the total weight. The patent states no percentages at all, so each percentage on this card is this tool's division of a printed mass by that printed total. The card is therefore the patent's example tablet, not the marketed product, and a reader comparing it to a marketed tablet is comparing to an example. <i>What this does not establish:</i> that the example is what is sold; no source read for this record prints a marketed composition.",
   "s": "this card's own basis sentence, which prints the patent's masses"
  }
 ]
}
,
 "rosuvastatin": {
 "lead": "This record's monograph sets four tests with two different Q values and no statement of which applies, and the published composition for the family is percentages with no tablet weight.",
 "items": [
  {
   "t": "Four monograph tests, two Q values, and nothing on the card that assigns one to it",
   "d": "USP-NF's Rosuvastatin Tablets sets four tests. Test 1 is citrate buffer at pH 6.6, 900 mL, paddle at 50 rpm, 30 minutes, Q 75%; Test 2 is 0.05 M citrate buffer at pH 6.6, same volume and paddle, 30 minutes, Q 80%; Test 3 is the same but 45 minutes at Q 80%; Test 4 is 0.05 M sodium citrate at pH 6.6 with the basket at 100 rpm for 30 minutes, Q 80%. So the figure this tablet has to meet is 75% or 80% depending on the test, and the record carries nothing that says which one is its own. <i>What this does not establish:</i> that the tests are interchangeable; they differ in buffer strength, time and apparatus, and the card prints each with its own Q rather than choosing.",
   "s": "USP-NF, Rosuvastatin Tablets, currently official as of 1 Aug 2024 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The published composition is a family of weight percentages with no tablet weight, and it is not this card's",
   "d": "EP 2 063 868 B1, Examples 9-11, give a quantitative composition as weight percentages for a 5, 10, 20 and 40 mg family and print no tablet weight at all. The card's basis records that this is not the composition on this card, so the percentages and the 171.8 mg tablet weight here are this tool's proposal on the label's excipient names. <i>What this does not establish:</i> that the patent's percentages would not work here; the record does not say why they were set aside, only that they were, and no source read for this record prints a composition at a stated weight.",
   "s": "EP 2 063 868 B1, Examples 9-11 — the percentage composition this record does not print."
  }
 ]
},
 "simvastatin": {
 "lead": "This record's single dissolution test is measured at a pH where the record says the molecule hydrolyses, and its composition is a table of masses with no percentages and no stated tablet weight.",
 "items": [
  {
   "t": "The one limit is measured at pH 7 with a surfactant, where the record says the lactone opens",
   "d": "USP-NF's Simvastatin Tablets sets one test: pH 7.0 buffer with 0.5% sodium dodecyl sulfate, 900 mL, paddle at 50 rpm, 30 minutes, Q 75%, and the USP Dissolution Methods Database row names the same conditions with a 0.01 M phosphate buffer. The record's own line says simvastatin hydrolyses to the hydroxy acid in alkaline media, and its solubility line says the molecule is a lactone that does not ionise, so the surfactant is what puts it into solution. <i>What this does not establish:</i> that the medium was chosen to keep the lactone intact, or that the assay measures the intact molecule; no source read for this record says either, and the card holds no release result.",
   "s": "USP-NF, Simvastatin Tablets, currently official as of 1 Dec 2019 — Performance Tests, Dissolution <711>; USP Dissolution Methods Database, last updated August 2026."
  },
  {
   "t": "The tablet weight is the sum of the document's own rows, and every percentage is this tool's division of them",
   "d": "The composition is the table US 2003/0153617 A1 prints for the commercially available ZOCOR 20 mg tablet, in masses: 20 mg of simvastatin, 141.50 mg of lactose anhydrate, 10.0 mg of microcrystalline cellulose and the rest, adding to 207.555 mg. The document prints no percentages and no tablet weight, so the 207.555 mg on this card is the sum of the printed rows rather than a figure the document states, and each percentage is this tool's division of a printed mass by that sum. <i>What this does not establish:</i> that the marketed tablet weighs 207.555 mg; the document never says so, and the card's rounded percentages add to 99.98 for that reason.",
   "s": "this card's own basis sentence, which prints the document's masses"
  }
 ]
}
,
 "cetirizine": {
 "lead": "This record's monograph sets three dissolution tests in the same medium, two of them the same test, and no source read for it prints a composition.",
 "items": [
  {
   "t": "Three monograph tests in water, two of them identical but for the word degassed",
   "d": "USP-NF's Cetirizine Hydrochloride Tablets sets three tests, all in water 900 mL for 30 minutes at Q 80%: Test 1 on the paddle at 50 rpm with the medium recorded as degassed, Test 2 on the paddle at 75 rpm, and Test 3 on the paddle at 50 rpm with the medium not marked degassed. As this record carries them, tests 1 and 3 are the same test with one word of difference, and the tests tab prints all three. <i>What this does not establish:</i> that the compendium means them as one test; this record carries nothing that says whether deaeration is a condition of the method or a note about the water, and nothing here guesses.",
   "s": "USP-NF, Cetirizine Hydrochloride Tablets, currently official as of 1 Oct 2024 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "No composition was found, so the 129.3 mg weight and every percentage are the tool's proposal",
   "d": "The card's basis says the label prints excipient names and no amounts and that no published quantitative composition for a 10 mg cetirizine tablet was opened in the sources searched, so the 129.3 mg tablet weight and every level in the rows are this tool's proposal. At 7.7% the API is a small share of a small tablet, which is what the record's own challenge line calls the whole job. <i>What this does not establish:</i> that no such composition exists; it says that none was found and read for this record.",
   "s": "FDA label, cetirizine hydrochloride tablets (openFDA) — the excipient list this record's proposal rests on."
  }
 ]
},
 "desloratadine": {
 "lead": "The FDA database carries two rows for this product and only one of them is this tablet's; the card prints both, each named for the dosage form it belongs to.",
 "items": [
  {
   "t": "The FDA row that states conditions is the orally disintegrating tablet's, not this tablet's",
   "d": "USP-NF's Desloratadine Tablets sets one test: 0.1 N hydrochloric acid 500 mL, paddle at 50 rpm, 45 minutes, Q 80%, and the USP Dissolution Methods Database row names the same conditions. The FDA Dissolution Methods Database carries two desloratadine tablet rows. The plain tablet's row gives no conditions of its own: it says \u201cRefer to FDA's Dissolution Guidance, 2018\u201d (row updated 07/02/2020). The row that gives 900 mL of 0.1 N hydrochloric acid at 50 rpm with readings at 3, 6, 10 and 15 minutes is the orally disintegrating tablet's (row updated 06/18/2007), and the card prints it named for that form. This card is the conventional film-coated tablet, which the record's own caution line says is not the common form in Egypt. <i>What this does not establish:</i> that the monograph's test is the one FDA expects for a generic of this form; the plain tablet's row defers to the guidance, and this card does not read the guidance.",
   "s": "USP-NF, Desloratadine Tablets, currently official as of 1 May 2018 — Performance Tests, Dissolution <711>; FDA Dissolution Methods Database, Desloratadine Tablet row updated 07/02/2020 and Desloratadine Tablet (Orally Disintegrating) row updated 06/18/2007."
  },
  {
   "t": "At a 3.1% drug load and no published composition, every level on this card is the tool's proposal",
   "d": "The card's basis says the label prints excipient names and no amounts and that no published quantitative composition for a 5 mg desloratadine tablet was opened in the sources searched, so the 159 mg tablet weight and every level in the rows are this tool's proposal. The record's own challenge line calls this the lowest drug load in the tool, and its caution says the reference lubricant is zinc stearate and that switching to magnesium stearate calls for the dissolution to be re-checked at this tablet size. <i>What this does not establish:</i> that the proposed levels are a marketed tablet's; no source read for this record states a composition.",
   "s": "FDA label, desloratadine tablets (openFDA) — the excipient list this record's proposal rests on."
  }
 ]
}
,
 "telmisartan": {
 "lead": "This record's monograph sets three tests in two media with three different limits, and its composition comes from a table whose amount column is headed in the wrong unit.",
 "items": [
  {
   "t": "Three monograph tests in two media, with three limits, and nothing that says which applies here",
   "d": "USP-NF's Telmisartan Tablets sets three tests, all on the paddle at 75 rpm: Test 1 in pH 7.5 phosphate buffer 900 mL for 30 minutes at Q 75%; Test 2 in 0.1 N hydrochloric acid 900 mL for 45 minutes at Q 80%; Test 3 recorded as 'as Test 2' for 20 minutes at Q 80%. So the same tablet is asked for 75% in buffer at 30 minutes, 80% in acid at 45 minutes and 80% in acid at 20 minutes, and this record carries nothing that assigns one of the three to it. <i>What this does not establish:</i> that the tests are interchangeable or that the acid pair is one test at two times; the record does not say, and the card prints each with its own medium and limit.",
   "s": "USP-NF, Telmisartan Tablets, currently official as of 1 Nov 2023 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The paper's amount column is headed 'Ingredients(mg/ml)', which cannot be right for a tablet",
   "d": "The composition is World Journal of Pharmaceutical Research 15(2) 2026, Table 5, column T1, printed in milligrams per tablet, and the table heads its amount column 'Ingredients(mg/ml)'. Milligrams per millilitre is a concentration, not an amount in a tablet, and the card reads every figure as milligrams per tablet because that is what makes the rows close on the 200 mg tablet weight. The record's own caution says the same thing. <i>What this does not establish:</i> that the figures are wrong; it says the column heading and the arithmetic disagree, and that a reader should check the paper before trusting any amount here.",
   "s": "this card's own basis sentence, which names the table and its column"
  }
 ]
},
 "lacosamide-gr": {
 "lead": "No compendial criterion covers this dosage form, and the only release figure on the card is one optimised batch's result in acid.",
 "items": [
  {
   "t": "No official criterion covers a gastro-retentive tablet, and the one database method is the immediate-release tablet's",
   "d": "USP-NF's Lacosamide Tablets monograph is for the immediate-release tablet, and this record is a gastro-retentive floating tablet, so the tool records no criterion for this form and the tests tab says so rather than attaching the immediate-release Q. The USP Dissolution Methods Database row names Lacosamide Tablets, 0.1 N hydrochloric acid 900 mL, paddle at 50 rpm with sinkers for 30 minutes, which is that product's method and not this form's. <i>What this does not establish:</i> that the floating tablet should not be tested that way; it says that nothing read for this record sets a limit for it.",
   "s": "USP-NF, Lacosamide Tablets, currently official as of 1 Oct 2022 — the immediate-release monograph, which does not cover this form; USP Dissolution Methods Database, last updated August 2026."
  },
  {
   "t": "The one release figure is a single batch's result in acid, and the card holds no limit for a 12-hour tablet",
   "d": "The card's basis quotes the paper's own sentence about LGT8: 99.34% drug release at 12 hours, a floating lag time of 8 seconds and acceptable drug content. The paper's dissolution is in 0.1 N hydrochloric acid only, which the record's caution notes is the right medium for a tablet that stays in the stomach. But a 12-hour result from the one batch the paper calls optimised is a result, not a criterion: nothing in this record sets a limit at 12 hours or at any other time, and the tests tab carries no Q for this form. <i>What this does not establish:</i> that other batches behave the same way; the paper reports its optimised batch, and the card holds no specification.",
   "s": "this card's own basis sentence, which quotes the paper's release figure"
  }
 ]
}
,
 "lacosamide-sr": {
 "lead": "No compendial criterion covers this release profile, and the whole profile rests on one ethylcellulose grade at one strength.",
 "items": [
  {
   "t": "No official criterion covers a sustained-release tablet, and the only database method is a 30-minute acid test",
   "d": "USP-NF's Lacosamide Tablets monograph is for the immediate-release tablet, and this record is a sustained-release one, so the tool records no criterion for this form and the tests tab says so rather than attaching the immediate-release Q. The USP Dissolution Methods Database row names Lacosamide Tablets in 0.1 N HCl 900 mL, paddle at 50 rpm with sinkers for 30 minutes, which is a single time point for the immediate-release product. This tablet is built to release over hours, and the paper measured release in water and at pH 1.2, 4.0 and 6.8. <i>What this does not establish:</i> that the 30-minute method is wrong for this form; it says that nothing read for this record sets a limit for it, and that a one-point test does not describe a release profile.",
   "s": "USP-NF, Lacosamide Tablets, currently official as of 1 Oct 2022 — the immediate-release monograph, which does not cover this form; USP Dissolution Methods Database, last updated August 2026."
  },
  {
   "t": "The release rests on 35 mg of one ethylcellulose grade, and this column is the only formulation in the paper that uses it alone",
   "d": "The composition is Bull. Korean Chem. Soc. 2014, 35(2) 557, Table 1, column 1: the lowest strength, 100 mg of lacosamide in a 204 mg tablet, and the only column in which the standard grade of ethylcellulose is absent. The record's caution says the one grade present, ethylcellulose std 7 FP, is the only rate-control polymer here, so the profile rests on its 35 mg, and the paper's other strengths change both the grade and the amount. <i>What this does not establish:</i> that this composition can be scaled to the 200 mg strength the dose line covers; the record carries one column, and the paper's own columns differ in the rate-control system.",
   "s": "this card's own basis sentence, which names the table and its column"
  }
 ]
},
 "valsartan-hctz": {
 "lead": "This record's composition is a patent example whose tablet weight the patent never states, and whose printed percentages do not add to 100.",
 "items": [
  {
   "t": "The patent never says the words tablet weight, and the 150.0 mg is the sum of its printed rows",
   "d": "The composition is Example 1 of US 6,485,745 B1, and the patent says 150 mg of the homogeneous mixture is compressed into tablets without ever calling that a tablet weight. The card's 150.0 mg is the sum of the printed rows, which the record's own caution states, and the row figures are the patent's own. <i>What this does not establish:</i> that the patent states a tablet weight; it does not, and the card says so wherever it reports the figure rather than presenting the sum as the document's word.",
   "s": "this card's own cautions, which say the patent never uses the words tablet weight"
  },
  {
   "t": "The printed percentages add to 99.9%, not 100, and the card corrects neither column",
   "d": "The patent prints each amount and each percentage for Example 1. The amounts add to exactly 150.0 mg, and the printed percentages add to 99.9% because the document rounds each to one decimal place. The card prints both columns as the patent states them and does not correct either, so a reader adding the percentage column will find a tenth of a percent missing and a reader adding the amounts will not. <i>What this does not establish:</i> that anything is missing from the tablet; the gap is rounding in the document, and the record says so in those terms.",
   "s": "this card's own cautions, which record the printed percentages adding to 99.9%"
  }
 ]
}
,
 "berberine": {
 "lead": "No compendial criterion exists for this molecule at all, and the tablet weight on this card is the tool's reading of a bulk table rather than a figure the document prints.",
 "items": [
  {
   "t": "No berberine monograph exists, so there is no Q anywhere, and neither database carries a method",
   "d": "USP-NF has no berberine monograph: searches return botanical extracts such as barberry, goldenseal and coptis, so there is no compendial dissolution test or Q for any of the five berberine records, and the tests tab says so. Neither the USP nor the FDA dissolution database carries a method for this product and this dosage form in this build, which is a statement about what was matched rather than a claim that none exists. <i>What this does not establish:</i> that no method exists anywhere; it says that nothing read for this record sets a limit, and the card holds no release result.",
   "s": "USP-NF 2026 Issue 6, searched 24 Dec 2026 — no berberine monograph; USP Dissolution Methods Database, last updated August 2026; FDA Dissolution Methods Database."
  },
  {
   "t": "The document prints grams per 100 g of batch, and the 148.52 mg tablet is the tool's reading of that table",
   "d": "The composition is a published dispersible-tablet patent formula for a 100 mg tablet, and the patent prints its table in grams per 100 g batch rather than as per-tablet weights. The 148.5225 mg tablet on this card is this tool's reading of that table at the 100 mg label claim, so the per-tablet figure and every mass derived from it are the tool's, not numbers the document prints. <i>What this does not establish:</i> that the patent's batch table would not give this tablet; it says the conversion is arithmetic on a batch formula, and the record says so in those words.",
   "s": "this card's own basis sentence, which states the table's unit and what was done with it"
  }
 ]
},
 "berberine-500": {
 "lead": "This record's composition was transcribed from text rather than read off the document's own table, and the document gives one excipient twice with different amounts.",
 "items": [
  {
   "t": "The table could not be checked against the document, because the copy available prints it as an image",
   "d": "The composition is WO 2019/024949 A1, Example 1, Table 1, and the record's basis says the figures were transcribed from the patent's text where that text was readable because the copy available prints Table 1 as an image. So the masses on this card rest on a transcription that was never compared with the table itself, and the document calls the active 'Berberine' without saying whether the 500 mg is free base or a salt. <i>What this does not establish:</i> that any figure is wrong; it says the transcription is unchecked against the table, and that the salt form is the document's silence rather than this record's choice.",
   "s": "this card's own basis sentence, which says the table is an image and the figures were transcribed"
  },
  {
   "t": "The document gives the disintegrant twice, 18.00 mg in its table and 9 mg in its description, and the card prints the table's figure",
   "d": "The disintegrant appears twice in the document: 18.00 mg in Table 1, which is the figure its own 900.0 mg core adds up to, and 9 mg in the description and in Example 5's comparative table, which the patent says is not part of the invention. The row carries the table's 18.00 mg and the record prints both, so a reader comparing this card with the patent's prose will find two numbers for one excipient. <i>What this does not establish:</i> which figure the inventors meant; the document does not say, and the card follows the table because that is the column the rest of the core agrees with.",
   "s": "this card's own cautions, which record both figures and where each appears"
  }
 ]
}
,
 "berberine-100-marketed": {
 "lead": "This record is a three-ingredient marketed tablet whose weight the label never states, and it sits at the same strength as a patent formula that is a different product.",
 "items": [
  {
   "t": "The label prints three amounts and no tablet weight, and names no disintegrant and no coating",
   "d": "The approved label for Shenzhen Gaozhuo's berberine hydrochloride tablets prints berberine hydrochloride 100 mg, starch 47.5 mg and magnesium stearate 1.4 mg, and nothing else: no tablet weight, no disintegrant, no coating. The 148.9 mg on this card is the sum of those three rows, which the record's own caution states, and the tablet's disintegration rests on the starch because nothing else is listed. <i>What this does not establish:</i> that the tablet weighs 148.9 mg or that it has no disintegrant in fact; the label prints what it prints, and a reader should not read the absence of a listed excipient as proof it is absent from the product.",
   "s": "this card's own basis sentence, which lists the label's three amounts and says the weight is arithmetic"
  },
  {
   "t": "Two records at 100 mg, and they are two products rather than two versions of one",
   "d": "This card is a three-ingredient marketed tablet from an approved label, and the other 100 mg berberine record on this tool is a dispersible-tablet patent formula with a different excipient set, a different document and a different tablet weight. The record says so in its own caution and neither is an average of the other. <i>What this does not establish:</i> which of the two is the better tablet; nothing in either record compares them, and a reader comparing the two cards is comparing a marketed label with a patent example.",
   "s": "this card's own cautions, which say the two 100 mg records are two products"
  }
 ]
},
 "berberine-300": {
 "lead": "This record's binder has no stated amount, so the tablet weight is unknown and every percentage on the card is a share of the rows that can be quantified.",
 "items": [
  {
   "t": "The binder is a 2% solution in an amount the patent never states, so the tablet weight is unknown",
   "d": "The composition is CN 103301084 B, Example 1, printed in grams per batch of 1000 tablets, and one row cannot be quantified: the binder is a 2% hypromellose solution in an amount the patent does not state. The quantified rows add to 364.8 mg before binder solids, and the patent says the core was designed at 315 to 380 mg, so the sum sits inside that window without being the tablet weight. Every percentage on this card is therefore a share of the quantified rows, not of the real tablet. <i>What this does not establish:</i> the tablet's true weight or the binder's solids; the patent is silent on both, and the record does not close the gap with an invented figure.",
   "s": "this card's own basis sentence, which says the binder has no stated amount"
  },
  {
   "t": "No monograph and no dissolution specification anywhere, on a tablet that is about 78% drug",
   "d": "USP-NF has no berberine monograph, so no compendial test or Q exists for this form, and neither dissolution database carries a method for it in this build. The patent itself gives no dissolution specification and no stability data beyond its own tables, which the record's caution records. So a 300 mg tablet at about 78% drug load carries no criterion on the card at all, and the tests tab says no method was found rather than borrowing one. <i>What this does not establish:</i> that none exists in the world; it says that nothing read for this record sets a limit.",
   "s": "USP-NF 2026 Issue 6, searched 24 Dec 2026 — no berberine monograph; USP Dissolution Methods Database, last updated August 2026; FDA Dissolution Methods Database."
  }
 ]
}
,
 "berberine-combo": {
 "lead": "This record is a withdrawn application's example that its own claim does not cover, and its printed rows do not add up to the tablet weight it prints.",
 "items": [
  {
   "t": "The claim requires a fifth active that this example does not contain",
   "d": "The composition is EP 3117825 A1, Example 1, with four actives: berberine chloride 320 mg, Morus alba extract 300 mg, red yeast rice 30 mg and policosanol 5.5 mg. Claim 1 of the same application requires folic acid as a fifth active principle, and Example 1 contains none, so the card is a composition the patent's own claim does not cover. The application was withdrawn and no product was marketed. <i>What this does not establish:</i> that the example is invalid or that the claim is wrong; it says the two parts of the document describe different tablets, and that neither was ever approved.",
   "s": "this card's own basis sentence, which records the claim and the example's actives"
  },
  {
   "t": "The printed rows add to 899.5 mg against a stated 900 mg, and the document gives no performance data",
   "d": "The document prints a tablet weight of 900 mg and the rows as printed add to 899.5 mg; the card shows both figures and corrects neither. The document gives no dissolution and no stability data, so there is no result on this card to read, and no method for this product and form was found in either database in this build. <i>What this does not establish:</i> where the missing 0.5 mg belongs; the document does not say, and the card does not close the gap with an invented figure.",
   "s": "this card's own basis sentence, which prints both the stated weight and the row sum"
  }
 ]
},
 "aescin-deas-gel": {
 "lead": "Dissolution does not apply to this form, and the only level on the card that a document states is the carbomer's.",
 "items": [
  {
   "t": "The performance test for a topical gel is in vitro release, not dissolution, and this record holds no result",
   "d": "USP-NF has no monograph for this gel, and dissolution does not apply to a topical product: the relevant performance test is in vitro release by diffusion cell under general chapter <1724>, not <711>. The card's tests tab says dissolution does not apply rather than printing a Q for a form it cannot be measured on. Nothing read for this record carries an in vitro release result or a criterion, so the card holds no performance figure at all. <i>What this does not establish:</i> that the product releases as it should; it says that no source read for this record states a release profile, and the card does not borrow one from an oral product.",
   "s": "USP-NF 2026 Issue 6, searched 24 Dec 2026 — no monograph for a topical gel, and the performance test for this form is in vitro release under <1724>"
  },
  {
   "t": "Only the carbomer's level is a document's number; every other level is this tool's starting proposal",
   "d": "The carbomer's 0.80% sits inside both bands published for that use, 0.5-2.0% as a gelling agent and 0.5-3.0% for topical gels, and that is the only row on this card whose level a document states. Every other level is this tool's starting proposal, and the leaflet prints no step order for the disodium edetate step in the process. The record says both things in its own words. <i>What this does not establish:</i> that the proposed levels will hold viscosity, clarity or shelf life; the tool states that it does not predict those, and the salt-versus-carbomer effect is a loss to measure rather than a bar.",
   "s": "this card's own basis sentence, which says only the carbomer's level is a document's number"
  }
 ]
}
,
 "cefixime": {
 "lead": "This record is a film-coated tablet, the EDA register's product at this strength is a capsule, and the card prints no dissolution Q for the tablet.",
 "items": [
  {
   "t": "The reference product at this strength is the Egyptian capsule, and this record's composition is the UK film-coated tablet",
   "d": "The EDA register holds SUPRAX 200 mg as a hard gelatin capsule (registration 18264), and the reference block prints that capsule and its leaflet's ingredient list. The composition on this card is a different product: the UK Suprax 200 mg Tablets SmPC (PL 12762/0684), section 6.1, which describes a film-coated tablet, and the card is built as that tablet at a 322 mg core weight. The two are not the same product, and the card says so in the reference block rather than presenting the capsule as this tablet. <i>What this does not establish:</i> that the Egyptian capsule and the UK tablet hold the same amounts; the capsule's leaflet states no amounts at all.",
   "s": "this card's own basis sentence (Suprax 200 mg Tablets SmPC, UK) and the EDA register record printed in the reference block (SUPRAX 200 mg, hard gelatin capsule)"
  },
  {
   "t": "Section 6.1 prints the excipient names and no amounts, and they are one UK product's list",
   "d": "The excipients are the ones section 6.1 lists for Suprax 200 mg Tablets: microcrystalline cellulose, pregelatinised starch, calcium hydrogen phosphate dihydrate and magnesium stearate in the core, hypromellose, Macrogol 6000 and titanium dioxide in the coat. Section 6.1 states no amount for any of them, so every level on this card is this tool's proposal for a 200 mg tablet, and the product is a UK one, which makes even the ingredient list that product's rather than a generic tablet's. <i>What this does not establish:</i> that a marketed 200 mg cefixime tablet elsewhere is made to these levels; no source read for this record prints a composition with amounts.",
   "s": "this card's own basis sentence, which says section 6.1 states no amounts"
  },
  {
   "t": "No Q is printed for this tablet, because the monograph's acceptance criterion was not recorded",
   "d": "The Cefixime Tablets monograph is the one that covers this record's form, and the dissolution test this card holds for it was read: Apparatus 1 at 100 rpm, potassium phosphate buffer pH 7.2, 900 mL, 45 min, UV. Its acceptance criterion was not recorded in this pass, so the card prints the method and no Q rather than a figure carried over from another form or assumed. <i>What this does not establish:</i> what the monograph's Q is; it says only that this card does not hold it.",
   "s": "this card's reference block (dissolution, as this record holds it); USP-NF 2026 Issue 6, Cefixime Tablets."
  }
 ]
},
 "empagliflozin": {
 "lead": "Nothing on this card sets a release limit for a 10 mg tablet, and the record's own line says a dissolution limit would not stand in for absorption.",
 "items": [
  {
   "t": "No monograph exists for this molecule, and the FDA database sets no separate method",
   "d": "USP-NF has no empagliflozin monograph: a search returns the site's substitution notice pointing at dapagliflozin, which makes this an absence rather than a miss, and the card says so instead of carrying another product's Q. The FDA Dissolution Methods Database row for the product gives no conditions of its own and says to refer to the FDA's dissolution guidance, so it adds nothing but the fact that FDA sets no separate method for it. <i>What this does not establish:</i> that no limit applies to a marketed tablet; it says that nothing read for this record sets one, and the card holds no release result.",
   "s": "USP-NF 2026 Issue 6, searched 24 Dec 2026 — no empagliflozin monograph; FDA Dissolution Methods Database, row updated 2 Jul 2020."
  },
  {
   "t": "The record says a dissolution limit is not a surrogate for absorption here, so the one number it could carry would not answer the question",
   "d": "Empagliflozin is classified BCS III in this record, high solubility and low permeability, and the record's own caution says that low permeability means the dissolution specification is not a surrogate for absorption and that the profile should not be optimised at the expense of the coat. At a 6.9% drug load in a 144 mg tablet the card's rows are the tool's proposal on the label's excipient names, with no published quantitative composition found. <i>What this does not establish:</i> that release does not matter; it says that on this record a release figure would not tell a reader whether the drug is absorbed, and the card holds neither.",
   "s": "this card's own cautions, which say the dissolution specification is not a surrogate for absorption"
  }
 ]
}
,
 "ketoprofen": {
 "lead": "No monograph covers this tablet, and the quantitative ketoprofen compositions that were found are a different, sustained-release form.",
 "items": [
  {
   "t": "No monograph for this form, and the only tablet method is the FDA's recommended one with no criteria",
   "d": "USP-NF has no Ketoprofen Tablets monograph: only the drug substance, Ketoprofen Capsules and Ketoprofen Extended-Release Capsules exist, so the capsule's Q is not carried across and the card prints that no monograph exists for this dosage form. The only tablet method read for this record is the FDA Dissolution Methods Database row, updated 5 February 2004: simulated intestinal fluid buffer without enzyme at pH 7.4, 900 mL, paddle at 50 rpm, readings at 10, 20, 30, 45 and 60 minutes, published as a recommended method with no acceptance criteria for any drug. <i>What this does not establish:</i> that no limit applies to a marketed tablet; it says that nothing read for this record sets one, and the card holds no release result.",
   "s": "USP-NF 2026 Issue 6, searched 24 Dec 2026 — no Ketoprofen Tablets monograph; FDA Dissolution Methods Database, row updated 5 Feb 2004."
  },
  {
   "t": "The quantitative tables that were found are 200 mg sustained-release tablets, not this 100 mg immediate-release form",
   "d": "The card's basis says the label prints names and no amounts, and that the quantitative ketoprofen tables found in the sources searched are sustained-release 200 mg tablets - Pak. J. Pharm. Sci. 2019;32(3 Suppl):1245-1251, Table 1 - so they are not this record and were not carried across. Every level on this card is therefore the tool's proposal for a 100 mg immediate-release tablet. <i>What this does not establish:</i> that a published immediate-release composition does not exist; it says none was opened for this record, and a sustained-release table would not have been the same tablet even if it had been used.",
   "s": "this card's own basis sentence, which names the sustained-release table and says it is not this form"
  }
 ]
},
 "letrozole": {
 "lead": "This record's monograph sets three tests that differ only in paddle speed or in how the same acid medium is described, and its tablet weight is the tool's arithmetic on a percentage-only patent.",
 "items": [
  {
   "t": "Three monograph tests in the same acid medium, two of them the same but for paddle speed",
   "d": "USP-NF's Letrozole Tablets sets three tests, all at Q 80% after 30 minutes: Test 1 in 0.1 N hydrochloric acid 500 mL on the paddle at 100 rpm; Test 2 in an acidic medium adjusted to pH 1.2, 500 mL, at 75 rpm; Test 3 in 0.1 N hydrochloric acid 500 mL at 75 rpm. Tests 1 and 3 differ only in paddle speed, and Test 2 differs from Test 3 in how the medium is named. Nothing on this card says which of the three applies to it, and the tests tab prints all three. <i>What this does not establish:</i> that the compendium means them as one test; this record carries nothing that tells them apart, and nothing here guesses.",
   "s": "USP-NF, Letrozole Tablets, currently official as of 1 May 2016 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The patent prints percentages only, so the 250 mg weight is the tool's, and the example sits at the edge of the patent's own disintegrant range",
   "d": "The composition is CN 107737112 B, Example 1, printed as percentages by weight with no tablet weight. The 250 mg tablet on this card is this tool's arithmetic from the 2.5 mg dose at 1.0% w/w, and every mass on the record follows from it, so the tablet weight is the tool's figure rather than the document's. The same example carries 2.0% disintegrant while the patent's description gives 2 to 8% with 6% preferred, so the composition on this card sits at the bottom of its own document's range. <i>What this does not establish:</i> that the example is outside the patent's teaching; it is inside the range, at its floor, and the card says so rather than presenting it as the preferred case.",
   "s": "this card's own basis sentence, which says the patent prints percentages and no tablet weight"
  }
 ]
}
,
 "azithromycin": {
 "lead": "This card is the film-coated tablet, whose monograph test differs from the capsule's in the medium, the speed, the time and the Q, and its percentages are a starting range rather than the product's composition.",
 "items": [
  {
   "t": "The tablet's test and the capsule's differ in every condition, and the capsule's medium digests the shell",
   "d": "USP-NF's Azithromycin Tablets, official since 1 April 2025, sets one test: pH 6.0 phosphate buffer 900 mL, paddle at 75 rpm, 30 minutes, Q 80%. The Azithromycin Capsules monograph sets a different test: pH 6.0 sodium phosphate buffer with trypsin, 900 mL, paddle at 100 rpm, 45 minutes, Q 75%, and the trypsin is there to digest the gelatin shell. This card is the 500 mg film-coated tablet and prints the tablet's conditions, so the capsule's medium is not a stricter version of this test but a different one that would attack a shell this product does not have. <i>What this does not establish:</i> that one form dissolves better than the other; the two tests are not comparable, and the card does not compare them.",
   "s": "USP-NF, Azithromycin Tablets, currently official as of 1 Apr 2025 — Performance Tests, Dissolution <711>; USP-NF, Azithromycin Capsules, currently official prior to 2013 — Performance Tests, Dissolution <711>."
  },
  {
   "t": "The percentages are a typical starting range, not the reference product's composition",
   "d": "The card's basis says the excipient list is the Zithromax 500 mg tablet labelling's, which is the reference product's, and that the percentages are a typical starting range for a 500 mg film-coated tablet. So the ingredient names come from one product and the levels do not: they are a starting range this tool carries, and the 792 mg tablet weight follows from them. <i>What this does not establish:</i> that the reference product is made to these levels; its labelling prints no amounts, and no source read for this record prints a composition with them.",
   "s": "this card's own basis sentence, which says the percentages are a typical starting range"
  }
 ]
},
 "semaglutide": {
 "lead": "This record has no formula and no monograph, and it keeps two bioavailability figures apart that any release work would have to be judged against.",
 "items": [
  {
   "t": "No monograph exists, and the newer of the two database methods is for strengths this product does not have",
   "d": "USP-NF has no semaglutide monograph: a search on 26 December 2026 returned nothing for the tablets and nothing for the substance, so this is an absence rather than a miss, and there is no criterion to cite. The FDA Dissolution Methods Database carries two tablet rows: one updated 19 August 2021, paddle at 70 rpm, 500 mL of 50 mM phosphate buffer at pH 6.8 with 0.05% Brij 35, readings to 75 minutes; and one updated 25 March 2026, basket at 75 rpm, 500 mL of 50 mM potassium phosphate at pH 6.8 with sodium thiosulphate and Brij 35, readings from 3 to 20 minutes, naming strengths of 1.5, 4, 9 and 25 mg. Rybelsus is 3, 7 and 14 mg, so that second row belongs to a different product. <i>What this does not establish:</i> that the first row is this product's either; it names Semaglutide Tablets and no strength, and the card holds no release result against any method.",
   "s": "USP-NF, searched 26 Dec 2026 — no semaglutide monograph for the tablets or the substance; FDA Dissolution Methods Database, rows updated 19 Aug 2021 and 25 Mar 2026."
  },
  {
   "t": "The record keeps two bioavailability figures apart, and neither is the one a release test would be judged against",
   "d": "This record carries two statements of how much of the dose reaches circulation: about 0.8%, estimated under the recommended dosing conditions in a 2021 clinical pharmacokinetics paper, and 1 to 2% in section 5.2 of the Rybelsus summary of product characteristics. The record keeps them apart, states that neither is averaged or chosen over the other, and says they are not the same measurement. So the figure a dissolution result would be read against is itself unsettled on this card, and the record holds no formula, no tablet weight and no release result to test against either figure. <i>What this does not establish:</i> that the two figures conflict; the record says they are different measurements, and it does not decide which one describes this tablet.",
   "s": "this card's own basis sentence, which sets the two bioavailability figures side by side"
  }
 ]
}
,
 "vitamind3": {
  "lead": "The composition is a published direct-compression formula: 10 mg of a 100,000 IU/g cholecalciferol blend with 190 mg of a co-processed excipient in a 200 mg tablet. The entries below come from that composition and from the monograph for this dosage form; neither is a check this tool runs.",
  "items": [
   {
    "t": "The row marked Active is a 5% pre-diluted blend, not cholecalciferol, so the limits fall on a quantity this card cannot weigh",
    "d": "The active row prints 10 mg of a 100,000 IU/g blend. At that titre the 10 mg carries 1000 IU, about 25 micrograms of cholecalciferol, so the 5% the row shows is the blend\u2019s share of the tablet: the vitamin itself is 0.25% of that blend and 0.0125% of the tablet. The Cholecalciferol Tablets monograph limits assay to 90.0%\u2013115.0% of the labelled amount and applies <905> content uniformity, stating no T, so T is 100.0% by the chapter\u2019s default, and its dissolution is one condition: 0.1% octoxynol-9 in water, 500 mL, Apparatus 2 at 75 rpm for 30 min, Q 75%. Every one of those limits is written on the vitamin, and this card\u2019s arithmetic scales the blend. <i>What this does not do:</i> predict whether a blend at this dilution passes <905> or meets the assay range; both are measurements on your own batch.",
    "s": "USP-NF, Cholecalciferol Tablets, currently official as of 1 Aug 2018 \u2014 Assay, Uniformity of Dosage Units <905>, Dissolution <711>. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026); this record\u2019s own formula row."
   },
   {
    "t": "The only vitamin D product row found for the market comparison is the D2 form, and it cannot stand in for this D3 record",
    "d": "The product table searched for these records carries one vitamin D entry, \u201cvitamin d, ergocalciferol (Drisdol)\u201d, which is vitamin D2, and no cholecalciferol row was found in it. This record is cholecalciferol, D3, so the market comparison is left empty rather than filled from a different substance. The limits printed on this card are the Cholecalciferol Tablets monograph\u2019s, written for cholecalciferol; this build holds no monograph for a D2 tablet, and an ergocalciferol product\u2019s assay and release are not governed by the cholecalciferol limits. <i>What this does not claim:</i> that no 1000 IU cholecalciferol tablet is sold in Egypt; only that the table consulted carries none, and that a D2 row would not describe this record.",
    "s": "this card\u2019s own source note for that table, which records the ergocalciferol row and states that no colecalciferol row was seen; USP-NF, Cholecalciferol Tablets, currently official as of 1 Aug 2018."
   }
  ]
 },
 "pregabalin": {
  "lead": "The composition is Table 1 of a paper on a controlled-release pregabalin tablet, the TL1 column, printed in milligrams per tablet and used as printed: 60 mg of pregabalin in the upper layer, 30 mg in the middle and 60 mg in the lower, 150 mg in a 530 mg tablet. The entries below come from that document and from what this build holds on the monograph.",
  "items": [
   {
    "t": "No Pregabalin Tablets monograph is official, and the extended-release monograph found is not carried onto this card",
    "d": "A search of USP-NF Online on 29 Dec 2026 returned the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and no Pregabalin Tablets monograph. This record is a three-layer controlled-release tablet, so the extended-release monograph is the one that would come closest, and this build holds none of its conditions or limits: this card prints no Q and no medium. Whether those conditions describe a three-layer matrix tablet of this design is not established here. The absence note this card prints is worded for an immediate-release tablet, which this record is not, so read it as the search result it is and not as a statement about this dosage form. <i>What this does not do:</i> give a compendial release criterion for this tablet.",
    "s": "USP-NF Online searched 29 Dec 2026 \u2014 Pregabalin (drug substance) and Pregabalin Extended-Release Tablets returned, no Pregabalin Tablets monograph; this record\u2019s own monograph note."
   },
   {
    "t": "The 150 mg claim is split across three layers, two of them at 60 mg, with an acid layer between them",
    "d": "The tablet is three compressed layers: upper 60 mg pregabalin with 150 mg polyethylene oxide and 2 mg magnesium stearate, middle 30 mg pregabalin with 30 mg L-tartaric acid, 45 mg D-mannitol and 1 mg magnesium stearate, lower 60 mg pregabalin with 150 mg polyethylene oxide and 2 mg magnesium stearate. The rows add to exactly the 530 mg the page prints, and the three active rows add to the 150 mg label claim, so no figure here is this tool\u2019s refit. What the composition leaves open is the interfaces: the dose sits in three places with a tartaric acid layer between two polymer layers, and release depends on how those layers bond and erode rather than on any one row. The paper is a formulation study with pharmacokinetics in dogs and humans, not a marketed product, so this card is a research composition. <i>What this does not do:</i> predict layer adhesion, interface erosion or a release profile.",
    "s": "Development of a Novel Controlled-Release Tablet of Pregabalin: Formulation Variation and Pharmacokinetics in Dogs and Humans, Drug Design, Development and Therapy 2020 (doi 10.2147/DDDT.S222505), page 3, Table 1, TL1 column; this record\u2019s own layer rows."
   }
  ]
 }
};
