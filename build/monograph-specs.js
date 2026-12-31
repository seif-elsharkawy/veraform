/* ---- the monograph limits, read one monograph at a time ----------------
   Ten monographs, read in USP-NF Online's currently official issue (USPNF 2026
   Issue 6, published 29 May 2026) on 29 Dec 2026, one page view each. For each
   record the rows are the tests its own monograph states: Assay, Organic
   Impurities, Uniformity of Dosage Units (the chapter's T, or the chapter's
   default where the monograph states none), and Water where the monograph sets
   it. Nothing here is carried across from another strength, another form or a
   sister monograph: a row exists only where this monograph prints it.

   absent: the tests this monograph was read for and does not set. The point of
   the map is that a blank says why it is blank. "The monograph was read and sets
   no disintegration test" is a different fact from "nobody has read it yet", and
   a reader must be able to tell the two apart.

   Dissolution is deliberately not here: its Q and conditions are in uspdiss.js,
   already read for these substances, and the card points at them rather than
   printing a second copy. */
var MONOSPEC={
 "paracetamol": {
  "doc": "USP-NF, Acetaminophen Tablets monograph. Currently official as of 1 Oct 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of acetaminophen",
    "src": "USP-NF, Acetaminophen Tablets monograph. Currently official as of 1 Oct 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "4-aminophenol not more than 0.15%; any unspecified impurity not more than 0.15%; total impurities not more than 0.60%",
    "src": "USP-NF, Acetaminophen Tablets monograph. Currently official as of 1 Oct 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 3.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "ibuprofen": {
  "doc": "USP-NF, Ibuprofen Tablets monograph. Currently official as of 1 Dec 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of ibuprofen",
    "src": "USP-NF, Ibuprofen Tablets monograph. Currently official as of 1 Dec 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "ibuprofen related compound J not more than 0.2%; ibuprofen related compound C not more than 0.25%; any unspecified degradation product not more than 0.2%; total degradation products not more than 1.5%",
    "src": "USP-NF, Ibuprofen Tablets monograph. Currently official as of 1 Dec 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "diclofenac": {
  "doc": "USP-NF, Diclofenac Sodium Delayed-Release Tablets monograph. Currently official as of 1 May 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of diclofenac sodium",
    "src": "USP-NF, Diclofenac Sodium Delayed-Release Tablets monograph. Currently official as of 1 May 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "diclofenac related compound A not more than 0.5%; any individual unspecified impurity not more than 0.5%; total impurities not more than 1.5%",
    "src": "USP-NF, Diclofenac Sodium Delayed-Release Tablets monograph. Currently official as of 1 May 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "losartan": {
  "doc": "USP-NF, Losartan Potassium Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "95.0%–105.0% of the labelled amount of losartan potassium",
    "src": "USP-NF, Losartan Potassium Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "1H-dimer not more than 0.5%; 2H-dimer not more than 0.5%; total impurities not more than 1.0%, the total being the sum of the specified and the unspecified impurities",
    "src": "USP-NF, Losartan Potassium Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 4.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "ciprofloxacin": {
  "doc": "USP-NF, Ciprofloxacin Tablets monograph. Currently official as of 1 Aug 2017. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of ciprofloxacin",
    "src": "USP-NF, Ciprofloxacin Tablets monograph. Currently official as of 1 Aug 2017. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "ciprofloxacin ethylenediamine analog not more than 0.5%; 7-chloro-6-piperazinyl analog not more than 0.3%; chlorociprofloxacin not more than 0.3%; any individual unspecified impurity not more than 0.2%; total impurities not more than 1.0%",
    "src": "USP-NF, Ciprofloxacin Tablets monograph. Currently official as of 1 Aug 2017. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "azithromycin-250": {
  "doc": "USP-NF, Azithromycin Capsules monograph. Official Prior to 2013, which is how USP-NF Online states the date; the site gives no later official date for this monograph. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of azithromycin",
    "src": "USP-NF, Azithromycin Capsules monograph. Official Prior to 2013, which is how USP-NF Online states the date; the site gives no later official date for this monograph. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Water",
    "limit": "Not more than 5.0%, by Water Determination Method I",
    "src": "USP-NF, Azithromycin Capsules monograph. Official prior to 2013. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Specific Tests, Water Determination Method I <921>.",
    "tool": "no",
    "say": "Water is a measurement of the batch. This tool does not predict it, and no figure on the composition above says anything about it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit.",
   "impurities": "The monograph was read and sets no organic impurities test: it has no Impurities section, so no impurity limit is on file and none is missing from the reading."
  }
 },
 "metronidazole-200": {
  "doc": "USP-NF, Metronidazole Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of metronidazole",
    "src": "USP-NF, Metronidazole Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "tinidazole related compound A not more than 0.5%; any individual unspecified degradation product not more than 0.10%; total impurities not more than 2.0%",
    "src": "USP-NF, Metronidazole Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it. The table in this monograph names a tinidazole related compound: the name sits in Table 1 of the Metronidazole Tablets monograph.",
    "keep": true
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "glimepiride": {
  "doc": "USP-NF, Glimepiride Tablets monograph. Currently official as of 1 May 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of glimepiride",
    "src": "USP-NF, Glimepiride Tablets monograph. Currently official as of 1 May 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "glimepiride related compound B not more than 2.5%; related compound C not more than 0.5%; any other individual impurity not more than 0.5%; total impurities excluding related compound B not more than 1.0%, including it not more than 3.5%; the reporting threshold is 0.1%",
    "src": "USP-NF, Glimepiride Tablets monograph. Currently official as of 1 May 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "simvastatin": {
  "doc": "USP-NF, Simvastatin Tablets monograph. Currently official as of 1 Dec 2019. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of simvastatin",
    "src": "USP-NF, Simvastatin Tablets monograph. Currently official as of 1 Dec 2019. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "tenivastatin not more than 1.0%; individual unspecified impurity not more than 0.5%; total impurities not more than 2.0%",
    "src": "USP-NF, Simvastatin Tablets monograph. Currently official as of 1 Dec 2019. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "telmisartan": {
  "doc": "USP-NF, Telmisartan Tablets monograph. Currently official as of 1 Nov 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of telmisartan",
    "src": "USP-NF, Telmisartan Tablets monograph. Currently official as of 1 Nov 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "not more than 0.2% of any individual impurity",
    "src": "USP-NF, Telmisartan Tablets monograph. Currently official as of 1 Nov 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "atorvastatin-80": {
  "doc": "USP-NF, Atorvastatin Calcium Tablets monograph. Currently official as of 1 Sep 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "94.5%–105.0% of the labelled amount of atorvastatin",
    "src": "USP-NF, Atorvastatin Calcium Tablets monograph. Currently official as of 1 Sep 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "atorvastatin pyrrolidone analog not more than 0.5%; atorvastatin related compound H not more than 1.0%; atorvastatin epoxy pyrrolooxazin 6-hydroxy analog not more than 0.5%; atorvastatin epoxy pyrrolooxazin 7-hydroxy analog, if present, not more than 1.0%; atorvastatin epoxy THF analog not more than 1.0%; atorvastatin related compound D not more than 0.5%; any other unspecified degradation product not more than 0.2%; total degradation products not more than 4.0%",
    "src": "USP-NF, Atorvastatin Calcium Tablets monograph. Currently official as of 1 Sep 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 4.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "vitamind3": {
  "doc": "USP-NF, Cholecalciferol Tablets monograph. Currently official as of 1 Aug 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–115.0% of the labelled amount of cholecalciferol",
    "src": "USP-NF, Cholecalciferol Tablets monograph. Currently official as of 1 Aug 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit.",
   "impurities": "The monograph was read and sets no organic impurities test: it has no Impurities section, so no impurity limit is on file and none is missing from the reading."
  }
 },
 "levofloxacin": {
  "doc": "USP-NF, Levofloxacin Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of levofloxacin",
    "src": "USP-NF, Levofloxacin Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "decarboxy levofloxacin not more than 0.3%; levofloxacin related compound A not more than 0.7%; diamine derivative not more than 0.3%; levofloxacin N-oxide not more than 0.7%; any unspecified impurity not more than 0.2%; total impurities not more than 1.0%",
    "src": "USP-NF, Levofloxacin Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "valsartan": {
  "doc": "USP-NF, Valsartan Tablets monograph. Currently official as of 1 May 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "95.0%–105.0% of the labelled amount of valsartan",
    "src": "USP-NF, Valsartan Tablets monograph. Currently official as of 1 May 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "any unspecified degradation product not more than 0.2%; total degradation products not more than 0.4%, the total being the sum of all individual degradation products",
    "src": "USP-NF, Valsartan Tablets monograph. Currently official as of 1 May 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "pantoprazole": {
  "doc": "USP-NF, Pantoprazole Sodium Delayed-Release Tablets monograph. Currently official as of 1 Oct 2025. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of pantoprazole sodium",
    "src": "USP-NF, Pantoprazole Sodium Delayed-Release Tablets monograph. Currently official as of 1 Oct 2025. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "pantoprazole related compounds D and F not more than 0.5%; related compound A not more than 0.5%; related compound B not more than 0.3%; any other individual impurity not more than 0.2%; total impurities not more than 1.0%; the reporting threshold is 0.1%",
    "src": "USP-NF, Pantoprazole Sodium Delayed-Release Tablets monograph. Currently official as of 1 Oct 2025. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "valsartan-hctz": {
  "doc": "USP-NF, Valsartan and Hydrochlorothiazide Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amounts of valsartan and hydrochlorothiazide",
    "src": "USP-NF, Valsartan and Hydrochlorothiazide Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "benzothiadiazine related compound A not more than 1.0%; any other impurity not more than 0.2%, excluding valsartan related compound A; total impurities not more than 1.3%, excluding valsartan related compound A",
    "src": "USP-NF, Valsartan and Hydrochlorothiazide Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "amlodipine-10": {
  "doc": "USP-NF, Amlodipine Besylate Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of amlodipine",
    "src": "USP-NF, Amlodipine Besylate Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "amlodipine related compound A not more than 1.0%; amlodipine lactose adduct not more than 0.5%; amlodipine glucose/galactose adduct not more than 0.5%; any unspecified degradation product not more than 0.2%; total impurities not more than 1.5%, the benzenesulfonic acid peak being the counterion and excluded",
    "src": "USP-NF, Amlodipine Besylate Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "losartan-100": {
  "doc": "USP-NF, Losartan Potassium Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "95.0%–105.0% of the labelled amount of losartan potassium",
    "src": "USP-NF, Losartan Potassium Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "1H-dimer not more than 0.5%; 2H-dimer not more than 0.5%; total impurities not more than 1.0%, the total being the sum of the specified and the unspecified impurities",
    "src": "USP-NF, Losartan Potassium Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 4.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "lacosamide-gr": {
  "doc": "USP-NF, Lacosamide Tablets monograph (immediate release), currently official as of 1 Oct 2022. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). It does not describe either Lacosamide record on this tool, which are a gastro-retentive tablet and a sustained-release tablet.",
  "rows": [],
  "absent": {
   "assay": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "uniformity": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "hardness": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "friability": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "water": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "disintegration": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "dissolution": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record."
  }
 },
 "lacosamide-sr": {
  "doc": "USP-NF, Lacosamide Tablets monograph (immediate release), currently official as of 1 Oct 2022. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). It does not describe either Lacosamide record on this tool, which are a gastro-retentive tablet and a sustained-release tablet.",
  "rows": [],
  "absent": {
   "assay": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "uniformity": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "hardness": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "friability": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "water": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "disintegration": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record.",
   "dissolution": "The USP monograph read is for immediate-release Lacosamide Tablets, and this record is not that form, so the monograph sets no limit for this record."
  }
 },
 "berberine": {
  "doc": "No USP monograph for berberine. Searched USP-NF Online on 24 Dec 2026; the returns were botanical extracts only (barberry, goldenseal, coptis).",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "uniformity": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "hardness": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "friability": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "water": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "disintegration": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "dissolution": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss."
  }
 },
 "berberine-500": {
  "doc": "No USP monograph for berberine. Searched USP-NF Online on 24 Dec 2026; the returns were botanical extracts only (barberry, goldenseal, coptis).",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "uniformity": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "hardness": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "friability": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "water": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "disintegration": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "dissolution": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss."
  }
 },
 "berberine-100-marketed": {
  "doc": "No USP monograph for berberine. Searched USP-NF Online on 24 Dec 2026; the returns were botanical extracts only (barberry, goldenseal, coptis).",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "uniformity": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "hardness": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "friability": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "water": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "disintegration": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "dissolution": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss."
  }
 },
 "berberine-300": {
  "doc": "No USP monograph for berberine. Searched USP-NF Online on 24 Dec 2026; the returns were botanical extracts only (barberry, goldenseal, coptis).",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "uniformity": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "hardness": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "friability": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "water": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "disintegration": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "dissolution": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss."
  }
 },
 "berberine-combo": {
  "doc": "No USP monograph for berberine. Searched USP-NF Online on 24 Dec 2026; the returns were botanical extracts only (barberry, goldenseal, coptis).",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "uniformity": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "hardness": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "friability": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "water": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "disintegration": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss.",
   "dissolution": "No monograph limit exists for this record: USP has no berberine monograph, and a search of USP-NF Online returns only botanical extracts (barberry, goldenseal, coptis). Read on 24 Dec 2026, so this is an absence and not a miss."
  }
 },
 "hctz": {
  "doc": "USP-NF, Hydrochlorothiazide Tablets monograph. Official Prior to 2013, which is how USP-NF Online states the date; the site gives no later official date for this monograph. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of hydrochlorothiazide",
    "src": "USP-NF, Hydrochlorothiazide Tablets monograph. Official Prior to 2013, which is how USP-NF Online states the date; the site gives no later official date for this monograph. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "benzothiadiazine related compound A not more than 1.0%, the only impurity test in the monograph",
    "src": "USP-NF, Hydrochlorothiazide Tablets monograph. Official Prior to 2013, which is how USP-NF Online states the date; the site gives no later official date for this monograph. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "amoxicillin": {
  "doc": "USP-NF, Amoxicillin Tablets monograph. Currently official as of 1 Nov 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–120.0% of the labelled amount of amoxicillin",
    "src": "USP-NF, Amoxicillin Tablets monograph. Currently official as of 1 Nov 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Microbial limits",
    "limit": "Total aerobic microbial count not more than 10³ cfu/g; total combined molds and yeasts not more than 10² cfu/g",
    "src": "USP-NF, Amoxicillin Tablets monograph. Currently official as of 1 Nov 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Specific Tests, Microbial Enumeration Tests <61> and Tests for Specified Microorganisms <62>.",
    "tool": "no",
    "say": "A microbial count is a measurement on the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit.",
   "impurities": "The monograph was read and sets no organic impurities test: it has no Impurities section, so no impurity limit is on file and none is missing from the reading."
  }
 },
 "azithromycin": {
  "doc": "USP-NF, Azithromycin Tablets monograph. Currently official as of 1 Apr 2025. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of azithromycin",
    "src": "USP-NF, Azithromycin Tablets monograph. Currently official as of 1 Apr 2025. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "azithromycin N-oxide not more than 1.0%; 3-(N,N-didemethyl)-3-N-formylazithromycin not more than 1.0% for the sum of its two rotamers; aminoazithromycin not more than 0.5%; azithromycin related compound F not more than 1.0%; desosaminylazithromycin not more than 0.5%; N-demethylazithromycin not more than 0.7%; 3-de(dimethylamino)-3-oxoazithromycin not more than 1.0%; any individual unspecified impurity not more than 0.2%; total impurities not more than 5.0%; the reporting threshold is 0.1%",
    "src": "USP-NF, Azithromycin Tablets monograph. Currently official as of 1 Apr 2025. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "bisoprolol": {
  "doc": "USP-NF, Bisoprolol Fumarate Tablets monograph. Currently official as of 1 Apr 2026. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–105.0% of the labelled amount of bisoprolol fumarate",
    "src": "USP-NF, Bisoprolol Fumarate Tablets monograph. Currently official as of 1 Apr 2026. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit.",
   "impurities": "The monograph was read and sets no organic impurities test: it has no Impurities section, so no impurity limit is on file and none is missing from the reading."
  }
 },
 "cefuroxime": {
  "doc": "USP-NF, Cefuroxime Axetil Tablets monograph. Currently official as of 1 Aug 2017. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of cefuroxime (as cefuroxime axetil)",
    "src": "USP-NF, Cefuroxime Axetil Tablets monograph. Currently official as of 1 Aug 2017. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "cefuroxime not more than 0.70%; cefuroxime lactone not more than 0.30%; cefuroxime axetil delta-3 isomers not more than 1.20% for the sum; cefuroxime axetil E-isomers not more than 1.0%; any other individual impurity not more than 0.30%; total impurities not more than 3.0%",
    "src": "USP-NF, Cefuroxime Axetil Tablets monograph. Currently official as of 1 Aug 2017. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 4.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "clarithromycin": {
  "doc": "USP-NF, Clarithromycin Tablets monograph. Currently official as of 1 Aug 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of clarithromycin",
    "src": "USP-NF, Clarithromycin Tablets monograph. Currently official as of 1 Aug 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "any individual impurity not more than 1.0%, and not more than four impurities exceed 0.4%; total impurities not more than 3.5%; the reporting threshold is 0.1%",
    "src": "USP-NF, Clarithromycin Tablets monograph. Currently official as of 1 Aug 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   },
   {
    "test": "Loss on drying",
    "limit": "Not more than 6.0%",
    "src": "USP-NF, Clarithromycin Tablets monograph. Currently official as of 1 Aug 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Specific Tests, Loss on Drying <731>.",
    "tool": "no",
    "say": "Loss on drying is a measurement of the batch. This tool does not predict it."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets a loss on drying limit rather than a water limit: not more than 6.0% by Loss on Drying <731>, printed above.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "doxycycline": {
  "doc": "USP-NF, Doxycycline Hyclate Capsules monograph. Currently official as of 1 Jul 2022. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–120.0% of the labelled amount of doxycycline",
    "src": "USP-NF, Doxycycline Hyclate Capsules monograph. Currently official as of 1 Jul 2022. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "4-epidoxycycline not more than 1.0%; any individual unspecified impurity not more than 0.5%; total impurities not more than 2.0%",
    "src": "USP-NF, Doxycycline Hyclate Capsules monograph. Currently official as of 1 Jul 2022. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "pregabalin": {
  "doc": "No USP monograph for pregabalin tablets. Searched USP-NF Online on 29 Dec 2026: the returns were Pregabalin (drug substance) and Pregabalin Extended-Release Tablets.",
  "rows": [],
  "absent": {
   "assay": "No Pregabalin Tablets monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and neither covers an immediate-release pregabalin tablet, so no monograph limit applies to this record.",
   "uniformity": "No Pregabalin Tablets monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and neither covers an immediate-release pregabalin tablet, so no monograph limit applies to this record.",
   "hardness": "No Pregabalin Tablets monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and neither covers an immediate-release pregabalin tablet, so no monograph limit applies to this record.",
   "friability": "No Pregabalin Tablets monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and neither covers an immediate-release pregabalin tablet, so no monograph limit applies to this record.",
   "water": "No Pregabalin Tablets monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and neither covers an immediate-release pregabalin tablet, so no monograph limit applies to this record.",
   "disintegration": "No Pregabalin Tablets monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and neither covers an immediate-release pregabalin tablet, so no monograph limit applies to this record.",
   "dissolution": "No Pregabalin Tablets monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns the Pregabalin drug-substance monograph and a Pregabalin Extended-Release Tablets monograph, and neither covers an immediate-release pregabalin tablet, so no monograph limit applies to this record."
  }
 },
 "cefixime": {
  "doc": "No USP monograph for cefixime capsules. Searched USP-NF Online on 29 Dec 2026; no Cefixime Capsules monograph was returned.",
  "rows": [],
  "absent": {
   "assay": "No Cefixime Capsules monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns no Cefixime Capsules monograph, so no monograph limit applies to this record.",
   "uniformity": "No Cefixime Capsules monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns no Cefixime Capsules monograph, so no monograph limit applies to this record.",
   "hardness": "No Cefixime Capsules monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns no Cefixime Capsules monograph, so no monograph limit applies to this record.",
   "friability": "No Cefixime Capsules monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns no Cefixime Capsules monograph, so no monograph limit applies to this record.",
   "water": "No Cefixime Capsules monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns no Cefixime Capsules monograph, so no monograph limit applies to this record.",
   "disintegration": "No Cefixime Capsules monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns no Cefixime Capsules monograph, so no monograph limit applies to this record.",
   "dissolution": "No Cefixime Capsules monograph is currently official. A search of USP-NF Online on 29 Dec 2026 returns no Cefixime Capsules monograph, so no monograph limit applies to this record."
  }
 },
 "sitagliptin": {
  "doc": "USP-NF, Sitagliptin Tablets monograph. Currently official as of 1 Apr 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "95.0%–105.0% of the labelled amount of sitagliptin",
    "src": "USP-NF, Sitagliptin Tablets monograph. Currently official as of 1 Apr 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "sitagliptin acid not more than 0.2%; N-succinyl sitagliptin, if present, not more than 0.2%; sitagliptin triazecine analog not more than 0.2%; sitagliptin phenylcrotonyl analog not more than 0.2%; sitagliptin styrylacetyl analog not more than 0.2%; any unspecified degradation product not more than 0.2%; total degradation products not more than 0.6%; the reporting threshold is 0.1%",
    "src": "USP-NF, Sitagliptin Tablets monograph. Currently official as of 1 Apr 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "rosuvastatin": {
  "doc": "USP-NF, Rosuvastatin Tablets monograph. Currently official as of 1 Aug 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of rosuvastatin",
    "src": "USP-NF, Rosuvastatin Tablets monograph. Currently official as of 1 Aug 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "any unspecified degradation product not more than 0.2%; total degradation products not more than 3.6%; the table names rosuvastatin related compound A as a process impurity provided for information only, with no limit of its own, not calculated, not reported and not included in the total, and the other specified impurities carry their own limits; the reporting threshold is 0.1%",
    "src": "USP-NF, Rosuvastatin Tablets monograph. Currently official as of 1 Aug 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "cetirizine": {
  "doc": "USP-NF, Cetirizine Hydrochloride Tablets monograph. Currently official as of 1 Oct 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of cetirizine dihydrochloride",
    "src": "USP-NF, Cetirizine Hydrochloride Tablets monograph. Currently official as of 1 Oct 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "cetirizine lactose ester not more than 0.5%; cetirizine ethanol not more than 0.4%; any unspecified degradation product not more than 0.2%; total impurities not more than 1.0%",
    "src": "USP-NF, Cetirizine Hydrochloride Tablets monograph. Currently official as of 1 Oct 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "desloratadine": {
  "doc": "USP-NF, Desloratadine Tablets monograph. Currently official as of 1 May 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "93.0%–105.0% of the labelled amount of desloratadine",
    "src": "USP-NF, Desloratadine Tablets monograph. Currently official as of 1 May 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "desloratadine related compound F not more than 0.30%; any unspecified degradation product not more than 0.2%; total impurities not more than 0.50%; peaks below 0.05% are disregarded",
    "src": "USP-NF, Desloratadine Tablets monograph. Currently official as of 1 May 2018. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "esomeprazole": {
  "doc": "USP-NF, Esomeprazole Magnesium Delayed-Release Capsules monograph. Currently official as of 1 Nov 2026. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of esomeprazole",
    "src": "USP-NF, Esomeprazole Magnesium Delayed-Release Capsules monograph. Currently official as of 1 Nov 2026. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit.",
   "impurities": "The monograph was read and sets no organic impurities test: it has no Impurities section, so no impurity limit is on file and none is missing from the reading.",
   "uniformity": "The monograph was read and sets no uniformity of dosage units test: it carries Identification, Assay and Dissolution only, so no uniformity limit is on file and none is missing from the reading."
  }
 },
 "enalapril": {
  "doc": "USP-NF, Enalapril Maleate Tablets monograph. Currently official as of 1 Oct 2026. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of enalapril maleate",
    "src": "USP-NF, Enalapril Maleate Tablets monograph. Currently official as of 1 Oct 2026. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "not more than 5.0% for the sum of all impurities, including those from enalaprilat and enalapril diketopiperazine",
    "src": "USP-NF, Enalapril Maleate Tablets monograph. Currently official as of 1 Oct 2026. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "carvedilol": {
  "doc": "USP-NF, Carvedilol Tablets monograph. Currently official as of 1 Feb 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of carvedilol",
    "src": "USP-NF, Carvedilol Tablets monograph. Currently official as of 1 Feb 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "individual impurities, specified or unspecified, not more than 0.2%; total impurities not more than 1.0%",
    "src": "USP-NF, Carvedilol Tablets monograph. Currently official as of 1 Feb 2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "atorvastatin": {
  "doc": "USP-NF, Atorvastatin Calcium Tablets monograph, currently official as of 1 Sep 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). The record states no dosage form, so the monograph\u2019s limits are printed as the monograph states them and are not applied here as this product\u2019s specification.",
  "rows": [],
  "absent": {
   "assay": "The monograph\u2019s assay limit belongs to the tablet article, and this record states no dosage form, so it is not applied here.",
   "uniformity": "The monograph\u2019s uniformity criteria belong to the tablet article, and this record states no dosage form, so they are not applied here.",
   "hardness": "Breaking force is a tablet measurement, and this record states no dosage form, so the monograph\u2019s limit is printed and not applied.",
   "friability": "Friability is a tablet test, and this record states no dosage form, so the monograph\u2019s limit is printed and not applied.",
   "water": "The monograph\u2019s water limit belongs to the tablet article, and this record states no dosage form, so it is not applied here.",
   "disintegration": "Disintegration is form-dependent, and this record states no dosage form, so the monograph\u2019s limit is printed and not applied.",
   "dissolution": "The dissolution conditions belong to the tablet article, and this record states no dosage form, so the monograph\u2019s limit is not applied here."
  }
 },
 "empagliflozin": {
  "doc": "No USP monograph for empagliflozin. Searched USP-NF Online on 24 Dec 2026; the site returned a substitution notice pointing at dapagliflozin.",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has no empagliflozin monograph, and a search of USP-NF Online on 24 Dec 2026 returned the site's substitution notice pointing at dapagliflozin, so this is an absence and not a miss.",
   "uniformity": "No monograph limit exists for this record: USP has no empagliflozin monograph, and a search of USP-NF Online on 24 Dec 2026 returned the site's substitution notice pointing at dapagliflozin, so this is an absence and not a miss.",
   "hardness": "No monograph limit exists for this record: USP has no empagliflozin monograph, and a search of USP-NF Online on 24 Dec 2026 returned the site's substitution notice pointing at dapagliflozin, so this is an absence and not a miss.",
   "friability": "No monograph limit exists for this record: USP has no empagliflozin monograph, and a search of USP-NF Online on 24 Dec 2026 returned the site's substitution notice pointing at dapagliflozin, so this is an absence and not a miss.",
   "water": "No monograph limit exists for this record: USP has no empagliflozin monograph, and a search of USP-NF Online on 24 Dec 2026 returned the site's substitution notice pointing at dapagliflozin, so this is an absence and not a miss.",
   "disintegration": "No monograph limit exists for this record: USP has no empagliflozin monograph, and a search of USP-NF Online on 24 Dec 2026 returned the site's substitution notice pointing at dapagliflozin, so this is an absence and not a miss.",
   "dissolution": "No monograph limit exists for this record: USP has no empagliflozin monograph, and a search of USP-NF Online on 24 Dec 2026 returned the site's substitution notice pointing at dapagliflozin, so this is an absence and not a miss."
  }
 },
 "celecoxib": {
  "doc": "Only the Celecoxib drug-substance monograph exists in USP. Searched USP-NF Online on 24 Dec 2026; no capsules or tablets monograph was returned.",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "uniformity": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "hardness": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "friability": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "water": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "disintegration": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "dissolution": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026."
  }
 },
 "celecoxib-200-tablet": {
  "doc": "Only the Celecoxib drug-substance monograph exists in USP. Searched USP-NF Online on 24 Dec 2026; no capsules or tablets monograph was returned.",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "uniformity": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "hardness": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "friability": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "water": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "disintegration": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026.",
   "dissolution": "No monograph limit exists for this record: only the Celecoxib drug-substance monograph exists, and there is no Celecoxib Capsules or Celecoxib Tablets monograph. Read on 24 Dec 2026."
  }
 },
 "ketoprofen": {
  "doc": "No Ketoprofen Tablets monograph in USP. Searched USP-NF Online on 24 Dec 2026: Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules.",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules, and none of them covers a ketoprofen tablet. Read on 24 Dec 2026.",
   "uniformity": "No monograph limit exists for this record: USP has Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules, and none of them covers a ketoprofen tablet. Read on 24 Dec 2026.",
   "hardness": "No monograph limit exists for this record: USP has Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules, and none of them covers a ketoprofen tablet. Read on 24 Dec 2026.",
   "friability": "No monograph limit exists for this record: USP has Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules, and none of them covers a ketoprofen tablet. Read on 24 Dec 2026.",
   "water": "No monograph limit exists for this record: USP has Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules, and none of them covers a ketoprofen tablet. Read on 24 Dec 2026.",
   "disintegration": "No monograph limit exists for this record: USP has Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules, and none of them covers a ketoprofen tablet. Read on 24 Dec 2026.",
   "dissolution": "No monograph limit exists for this record: USP has Ketoprofen (drug substance), Ketoprofen Capsules and Ketoprofen Extended-Release Capsules, and none of them covers a ketoprofen tablet. Read on 24 Dec 2026."
  }
 },
 "metronidazole": {
  "doc": "USP-NF, Metronidazole Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of metronidazole",
    "src": "USP-NF, Metronidazole Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "tinidazole related compound A not more than 0.5%; any individual unspecified degradation product not more than 0.10%; total impurities not more than 2.0%",
    "src": "USP-NF, Metronidazole Tablets monograph. Currently official as of 1 Aug 2023. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it. The table in this monograph names a tinidazole related compound: the name sits in Table 1 of the Metronidazole Tablets monograph.",
    "keep": true
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "omeprazole": {
  "doc": "USP-NF, Omeprazole Delayed-Release Capsules monograph. Official Prior to 2013, which is how USP-NF Online states the date. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of omeprazole",
    "src": "USP-NF, Omeprazole Delayed-Release Capsules monograph. Official Prior to 2013. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "omeprazole related compounds F and G not more than 0.5% together; 5-methoxy-1H-benzimidazole-2-thiol not more than 0.5%; any other individual impurity not more than 0.5%; total impurities not more than 2.0%",
    "src": "USP-NF, Omeprazole Delayed-Release Capsules monograph. Official Prior to 2013. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 3.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "letrozole": {
  "doc": "USP-NF, Letrozole Tablets monograph. Currently official as of 1 May 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "95.0%–105.0% of the labelled amount of letrozole",
    "src": "USP-NF, Letrozole Tablets monograph. Currently official as of 1 May 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "any unspecified impurity not more than 0.1%; total unspecified impurities not more than 0.3%; peaks below 0.05% are disregarded",
    "src": "USP-NF, Letrozole Tablets monograph. Currently official as of 1 May 2016. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 2.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "amlodipine": {
  "doc": "USP-NF, Amlodipine Besylate Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of amlodipine",
    "src": "USP-NF, Amlodipine Besylate Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "amlodipine related compound A not more than 1.0%; amlodipine lactose adduct not more than 0.5%; amlodipine glucose/galactose adduct not more than 0.5%; any unspecified degradation product not more than 0.2%; total impurities not more than 1.5%, the benzenesulfonic acid peak being the counterion and excluded",
    "src": "USP-NF, Amlodipine Besylate Tablets monograph. Currently official as of 1 May 2021. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities, Table 1.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 },
 "metronidazole-50ec": {
  "doc": "USP-NF, Metronidazole Capsules monograph (immediate release), official as of 01-Jun-2024. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). It does not describe an enteric-coated pellet capsule.",
  "rows": [],
  "absent": {
   "assay": "The monograph read is Metronidazole Capsules, an immediate-release capsule test with one 30-minute acid-stage dissolution test and no acid-resistance stage. This record is an enteric-coated pellet capsule, so the monograph sets no limit for this record.",
   "uniformity": "The monograph read is Metronidazole Capsules, an immediate-release capsule test with one 30-minute acid-stage dissolution test and no acid-resistance stage. This record is an enteric-coated pellet capsule, so the monograph sets no limit for this record.",
   "hardness": "The monograph read is Metronidazole Capsules, an immediate-release capsule test with one 30-minute acid-stage dissolution test and no acid-resistance stage. This record is an enteric-coated pellet capsule, so the monograph sets no limit for this record.",
   "friability": "The monograph read is Metronidazole Capsules, an immediate-release capsule test with one 30-minute acid-stage dissolution test and no acid-resistance stage. This record is an enteric-coated pellet capsule, so the monograph sets no limit for this record.",
   "water": "The monograph read is Metronidazole Capsules, an immediate-release capsule test with one 30-minute acid-stage dissolution test and no acid-resistance stage. This record is an enteric-coated pellet capsule, so the monograph sets no limit for this record.",
   "disintegration": "The monograph read is Metronidazole Capsules, an immediate-release capsule test with one 30-minute acid-stage dissolution test and no acid-resistance stage. This record is an enteric-coated pellet capsule, so the monograph sets no limit for this record.",
   "dissolution": "The monograph read is Metronidazole Capsules, an immediate-release capsule test with one 30-minute acid-stage dissolution test and no acid-resistance stage. This record is an enteric-coated pellet capsule, so the monograph sets no limit for this record."
  }
 },
 "semaglutide": {
  "doc": "No USP monograph for semaglutide. Searched USP-NF Online on 24 Dec 2026: 0 results for Semaglutide Tablets and 0 for Semaglutide.",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: USP has no semaglutide monograph. Searched USP-NF Online on 24 Dec 2026; both Semaglutide Tablets and Semaglutide returned 0 results, so this is an absence and not a miss.",
   "uniformity": "No monograph limit exists for this record: USP has no semaglutide monograph. Searched USP-NF Online on 24 Dec 2026; both Semaglutide Tablets and Semaglutide returned 0 results, so this is an absence and not a miss.",
   "hardness": "No monograph limit exists for this record: USP has no semaglutide monograph. Searched USP-NF Online on 24 Dec 2026; both Semaglutide Tablets and Semaglutide returned 0 results, so this is an absence and not a miss.",
   "friability": "No monograph limit exists for this record: USP has no semaglutide monograph. Searched USP-NF Online on 24 Dec 2026; both Semaglutide Tablets and Semaglutide returned 0 results, so this is an absence and not a miss.",
   "water": "No monograph limit exists for this record: USP has no semaglutide monograph. Searched USP-NF Online on 24 Dec 2026; both Semaglutide Tablets and Semaglutide returned 0 results, so this is an absence and not a miss.",
   "disintegration": "No monograph limit exists for this record: USP has no semaglutide monograph. Searched USP-NF Online on 24 Dec 2026; both Semaglutide Tablets and Semaglutide returned 0 results, so this is an absence and not a miss.",
   "dissolution": "No monograph limit exists for this record: USP has no semaglutide monograph. Searched USP-NF Online on 24 Dec 2026; both Semaglutide Tablets and Semaglutide returned 0 results, so this is an absence and not a miss."
  }
 },
 "aescin-deas-gel": {
  "doc": "No USP monograph for aescin with diethylamine salicylate as a topical gel. Its performance test is in-vitro release under USP <1724> Semisolid Drug Products, Performance Tests, which carries no limit for this product.",
  "rows": [],
  "absent": {
   "assay": "No monograph limit exists for this record: there is no USP monograph for this topical gel. Its performance test is in-vitro release under <1724>, which is a method chapter and sets no limit for a product.",
   "uniformity": "No monograph limit exists for this record: there is no USP monograph for this topical gel. Its performance test is in-vitro release under <1724>, which is a method chapter and sets no limit for a product.",
   "hardness": "No monograph limit exists for this record: there is no USP monograph for this topical gel. Its performance test is in-vitro release under <1724>, which is a method chapter and sets no limit for a product.",
   "friability": "No monograph limit exists for this record: there is no USP monograph for this topical gel. Its performance test is in-vitro release under <1724>, which is a method chapter and sets no limit for a product.",
   "water": "No monograph limit exists for this record: there is no USP monograph for this topical gel. Its performance test is in-vitro release under <1724>, which is a method chapter and sets no limit for a product.",
   "disintegration": "No monograph limit exists for this record: there is no USP monograph for this topical gel. Its performance test is in-vitro release under <1724>, which is a method chapter and sets no limit for a product.",
   "dissolution": "No monograph limit exists for this record: there is no USP monograph for this topical gel. Its performance test is in-vitro release under <1724>, which is a method chapter and sets no limit for a product."
  }
 },
 "metformin": {
  "doc": "USP-NF, Metformin Hydrochloride Tablets monograph. Currently official as of 1 May 2020. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "95.0%–105.0% of the labelled amount of metformin hydrochloride",
    "src": "USP-NF, Metformin Hydrochloride Tablets monograph. Currently official as of 1 May 2020. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
    "tool": "no",
    "say": "Assay is a measurement. This tool computes the drug load and the mass balance and cannot predict an assay result."
   },
   {
    "test": "Organic impurities",
    "limit": "Any individual impurity not more than 0.1%; total impurities not more than 0.6%",
    "src": "USP-NF, Metformin Hydrochloride Tablets monograph. Currently official as of 1 May 2020. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Impurities, Organic Impurities.",
    "tool": "no",
    "say": "Impurity is a measurement of the batch. Nothing in the composition arithmetic says anything about it, and this tool does not predict it."
   },
   {
    "test": "Uniformity of dosage units",
    "limit": "Complies with USP-NF <905>. The monograph states no T, so T is 100.0% by the chapter’s default.",
    "src": "USP-NF <905> Uniformity of Dosage Units, official as of 1 Aug 2023, in USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026).",
    "tool": "partly",
    "keep": true,
    "say": "The tool computes the dose as a share of the unit weight, which is what decides whether weight variation is permitted. It cannot measure the uniformity of a batch."
   }
  ],
  "absent": {
   "disintegration": "The monograph was read and sets no disintegration test: it has no Disintegration <701> section, so no time is on file and none is missing from the reading.",
   "water": "The monograph was read and sets no water or loss on drying limit: it has no Water <921> or Loss on Drying <731> section.",
   "hardness": "The monograph was read and sets no breaking force or hardness limit.",
   "friability": "The monograph was read and sets no friability limit."
  }
 }
};
