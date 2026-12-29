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
  "doc": "USP-NF, Azithromycin Capsules monograph. Official prior to 2013, which is the date USP-NF Online gives for it. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
  "rows": [
   {
    "test": "Assay",
    "limit": "90.0%–110.0% of the labelled amount of azithromycin",
    "src": "USP-NF, Azithromycin Capsules monograph. Official prior to 2013, which is the date USP-NF Online gives for it. USP-NF Online, USPNF 2026 Issue 6 (published 29 May 2026). Section: Assay, Acceptance criteria.",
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
 }
};
