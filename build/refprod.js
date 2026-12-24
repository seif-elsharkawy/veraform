/* EDA reference products, merged from the 2026-12-24 EDA pull (final3).
   One block per tool record, keyed by the record id. The pull's provisional key
   azithromycin-250-capsule is the record now called azithromycin-250, mapped here.
   Only the pull's ref blocks are kept: its copies of formula, tw and name are stale
   and the build's own record data governs. */
var REFPROD={
 "meta": {
  "title": "EDA reference product (RLD) record per API",
  "generated": "2026-12-24",
  "market": "Egypt",
  "source": "Egyptian Drug Authority public register, https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
  "caveats": [
   "Cozaar 50 mg and Cozaar 100 mg leaflet PDFs are scans whose text layer is empty and whose Arabic pages render with broken glyphs, so their excipient lists were not captured in this run.",
   "Metronidazole 400 mg, the second page of the ciprofloxacin and amoxicillin result sets, and the herbal-medicine register for berberine remain open."
  ],
  "sources": {
   "eda-register": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "EDA-approved leaflet for the product named in the record's eda.leaflet",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24"
   },
   "ob": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "fileDate": "2026-12-11",
    "retrieved": "2026-12-24"
   },
   "dailymed": {
    "type": "product label (SPL)",
    "name": "DailyMed",
    "url": "per record, see label.url",
    "retrieved": "2026-12-24"
   },
   "usp-diss": {
    "type": "dissolution database",
    "name": "USP Dissolution Methods Database",
    "url": "https://www.usp.org/resources/dissolution-methods-database",
    "note": "conditions only, never an acceptance criterion; carried from this tool's existing methods field (database last updated August 2026)",
    "retrieved": "2026-12-24"
   },
   "fda-diss": {
    "type": "dissolution database",
    "name": "FDA Dissolution Methods Database",
    "url": "https://www.fda.gov/drugs/drug-approvals-and-databases/dissolution-methods-database",
    "note": "recommended methods only, nonbinding, no acceptance criteria; carried from this tool's existing methods field",
    "retrieved": "2026-12-24"
   },
   "excref": {
    "type": "internal reference dataset",
    "name": "Veraform excipient reference, function field (excref.fn)",
    "note": "the function labels this tool already uses in its formula rows; not a page-level handbook citation"
   },
   "zithromax-label": {
    "type": "regulator-approved product labelling (Pfizer)",
    "name": "ZITHROMAX 500 mg Tablets, product labelling (Pfizer)",
    "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=1062",
    "retrieved": "2026-12-24"
   }
  }
 },
 "byId": {
  "metformin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Glucophage 500 mg",
     "api": "Metformin hydrochloride",
     "strength": "500 mg",
     "dosageForm": "Film-coated tablet",
     "route": "Oral",
     "manufacturer": "Minapharm company for pharmaceuticals and chemical industries",
     "licensor": [],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "23436",
     "mktStatus": [
      "Applied for Re-Registration",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/110087196_15101229482025221.pdf",
     "note": "EDA lists this product as metformin hydrochloride 500 mg and metformin base 390 mg. The leaflet is an EDA translation of the ANSM (France) SmPC and PIL."
    },
    "usRld": {
     "state": "found",
     "trade": "GLUCOPHAGE",
     "applicant": "EMD SERONO INC",
     "ingredient": "METFORMIN HYDROCHLORIDE",
     "strength": "500MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020357",
     "teCode": "",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "Mar 3, 1995",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "Orange Book still marks it RLD Yes, with the Federal Register note that it was not discontinued or withdrawn for safety or effectiveness. The TE column is empty on the RLD row itself."
    },
    "label": {
     "state": "none",
     "finding": "No Glucophage SPL in DailyMed: a drug_name search for 'glucophage' returned 0 of 0, and 568 metformin titles across all pages contained no Glucophage, EMD Serono or Bristol-Myers Squibb label.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 500 mg film-coated tablet (Minapharm); 1000 mg film-coated tablet (Minapharm); Glucophage XR 500 mg and XR 780 mg prolonged-release tablets (Merck Limited - Egypt)",
       "US (Orange Book, Glucophage tablets): 500, 625, 750, 850 mg and 1 g"
      ],
      "src": "eda-register",
      "note": "Egyptian strengths from a trade-name search for 'Glucophage' in the EDA register; US strengths from the Glucophage rows in the Orange Book file."
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Povidone K30",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Purified water",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference; the leaflet marks it as completely evaporated during manufacture"
       }
      ],
      "src": "eda-leaflet",
      "note": "Section 6.1 of the leaflet: tablet core povidone K30 and magnesium stearate; film-coating hypromellose and purified water. No quantities are printed. No US label was available to compare against."
     },
     "physical": {
      "v": {
       "text": "White, circular, convex film-coated tablets",
       "shape": "circular",
       "colour": "white",
       "imprint": null,
       "score": null,
       "coat": "film-coated"
      },
      "src": "eda-leaflet",
      "note": "Leaflet section 3. The leaflet prints no imprint or score, so both stay null: nothing says the tablet carries neither."
     },
     "packaging": {
      "v": "Carton box containing 5 blisters (Al/transparent PVC) of 10 film-coated tablets, with the leaflet",
      "src": "eda-leaflet"
     },
     "shelfLife": {
      "v": null,
      "reason": "Leaflet section 6.3 says 'See outer pack' and refers to the EXP date marked on the pack; no numeric shelf life is stated anywhere in it."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-leaflet"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020), so there is no FDA method or medium to copy for this product.",
       "usp": "Metformin HCl Tablets: Apparatus 1 at 100 rpm, 45 min, or Apparatus 2 at 50 rpm, 30 min, or Apparatus 2 at 75 rpm, 30 min; medium phosphate buffer pH 6.8, 1000 mL; UV"
      },
      "src": "fda-diss",
      "note": "USP conditions are the operative method; the FDA row adds only that FDA sets no separate one."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The US product is a discontinued (DISCN) entry that remains the RLD; the Egyptian product is marketed and Under License, applied for re-registration. Both are recorded, neither replaces the other."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Metformin hydrochloride (the 500 mg is the hydrochloride, not the base) and the claim is 500; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "atorvastatin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "LIPITOR",
     "api": "Atorvastatin calcium",
     "strength": "20 mg",
     "dosageForm": "Film-coated tablet",
     "route": "Oral",
     "manufacturer": "Viatris Egypt",
     "licensor": [
      "Pfizer PFE Switzerland GmbH"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "21800",
     "mktStatus": [
      "Applied for Re-Registration",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/76427624_612147332025369.pdf",
     "note": "The EDA leaflet is the US Lipitor Patient Information (EDA states 'According to: FDA'), with an Arabic version alongside."
    },
    "usRld": {
     "state": "found",
     "trade": "LIPITOR",
     "applicant": "UPJOHN",
     "ingredient": "ATORVASTATIN CALCIUM",
     "strength": "EQ 20MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020702",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Dec 17, 1996",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "LIPITOR (ATORVASTATIN CALCIUM) TABLET, FILM COATED",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "a60cc18b-0631-4cf0-b021-9f52224ece65",
     "published": "2026-07-15",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a60cc18b-0631-4cf0-b021-9f52224ece65",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 10, 20, 40 and 80 mg film-coated tablets (all Viatris Egypt)",
       "US: 10, 20, 40 and 80 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Calcium carbonate",
        "f": "Alkaliser",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Opadry White YS-1-7040 (hypromellose, polyethylene glycol, talc, titanium dioxide)",
        "f": "Film coat",
        "fs": "excref"
       },
       {
        "n": "Polysorbate 80",
        "f": null,
        "fr": "the tool's excipient reference records it only as 'Preservative', a purpose from a different product context, so no function is claimed here"
       },
       {
        "n": "Simethicone emulsion",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Candelilla wax",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "dailymed",
      "note": "DailyMed section 11 lists candelilla wax; the Egyptian leaflet's inactive-ingredient list does not. Names only, no quantities."
     },
     "physical": {
      "v": {
       "text": "20 mg: white, elliptical, film-coated tablet debossed with '20' on one side and 'VLE 156' on the other",
       "shape": "elliptical",
       "colour": "white",
       "imprint": "20 / VLE 156",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed",
      "note": "From DailyMed section 3. The Egyptian leaflet has a 'Physical description' line whose content is an image, not text, so it was not read."
     },
     "packaging": {
      "v": "US: bottles of 90 (NDC 58151-156-77). Egypt: carton of 1, 2, 3 or 4 opaque Al/PVC/Al-foil blisters of 7 film-coated tablets (10, 20 and 40 mg); the 80 mg pack is 1 or 2 Al/(OPA-film/PVC) blisters of 7",
      "src": "dailymed",
      "note": "US pack from DailyMed section 16; Egyptian packs from the leaflet's pack line."
     },
     "shelfLife": {
      "v": null,
      "reason": "Neither the DailyMed label nor the Egyptian leaflet states a shelf life."
     },
     "storage": {
      "v": "US label: store at controlled room temperature 20-25 C. Egyptian leaflet: store at a temperature not exceeding 30 C in a dry place",
      "src": "dailymed"
     },
     "dissolution": {
      "v": {
       "fda": "Atorvastatin Calcium, Tablet: Apparatus II (paddle), 75 rpm, 0.05 M phosphate buffer pH 6.8, 900 mL, time points 5, 10, 15 and 30 min (row updated 01/15/2004)",
       "usp": "Atorvastatin Calcium Tablets: Apparatus 2 at 75 rpm, 0.05 M phosphate buffer pH 6.8, 900 mL, 15 or 30 min, UV; also a 30 min variant in phosphate buffer with Tween 80, HPLC"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Composition: the US label lists candelilla wax, the Egyptian leaflet does not. Both lists are kept as printed; nothing here decides which is right."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The label claim is atorvastatin, the acid. The active on this card is atorvastatin calcium at 20.7 mg, the amount of salt that carries a 20 mg atorvastatin claim (the anhydrous calcium salt is 96.5% atorvastatin by mass). The 20.7 is this tool's division of the record's own 80 mg figure: the 80 mg record prints 82.9 mg of atorvastatin calcium for 80.0 mg of atorvastatin, and 82.9 mg / 4 = 20.7 mg.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "atorvastatin-80": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Lipitor * 80 mg",
     "api": "Atorvastatin calcium",
     "strength": "80 mg",
     "dosageForm": "Film-coated tablet",
     "route": "Oral",
     "manufacturer": "Viatris Egypt",
     "licensor": [
      "Viatris Pharma GmbH (Switzerland)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "25106",
     "mktStatus": [
      "Applied for Re-Registration",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/147830304_612149272025425.pdf",
     "note": "Separate EDA registration from the 20 mg product, with a different licensor entity. The leaflet is the US Lipitor Patient Information (EDA states 'According to: FDA')."
    },
    "usRld": {
     "state": "found",
     "trade": "LIPITOR",
     "applicant": "UPJOHN",
     "ingredient": "ATORVASTATIN CALCIUM",
     "strength": "EQ 80MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020702",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "Apr 7, 2000",
     "obStatus": "RX",
     "src": "ob",
     "note": "Same application as the 20 mg tablet (N020702), different product number and a later approval date; this is the strength the Orange Book marks RS Yes."
    },
    "label": {
     "state": "found",
     "title": "LIPITOR (ATORVASTATIN CALCIUM) TABLET, FILM COATED",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "a60cc18b-0631-4cf0-b021-9f52224ece65",
     "published": "2026-07-15",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a60cc18b-0631-4cf0-b021-9f52224ece65",
     "src": "dailymed",
     "note": "One label covers all four strengths."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 10, 20, 40 and 80 mg film-coated tablets (all Viatris Egypt)",
       "US: 10, 20, 40 and 80 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Calcium carbonate",
        "f": "Alkaliser",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Opadry White YS-1-7040 (hypromellose, polyethylene glycol, talc, titanium dioxide)",
        "f": "Film coat",
        "fs": "excref"
       },
       {
        "n": "Polysorbate 80",
        "f": null,
        "fr": "the tool's excipient reference records it only as 'Preservative', a purpose from a different product context, so no function is claimed here"
       },
       {
        "n": "Simethicone emulsion",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Candelilla wax",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "dailymed",
      "note": "Same qualitative list as the 20 mg tablet: the label prints one inactive-ingredient list for all strengths."
     },
     "physical": {
      "v": {
       "text": "80 mg: white, elliptical, film-coated tablet debossed with '80' on one side and 'VLE 158' on the other",
       "shape": "elliptical",
       "colour": "white",
       "imprint": "80 / VLE 158",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottles of 90 (NDC 58151-158-77). Egypt: carton of 1 or 2 Al/(OPA-film/PVC) blisters of 7 film-coated tablets",
      "src": "dailymed",
      "note": "US pack from DailyMed section 16; Egyptian pack from the leaflet's own pack line, which differs from the 10/20/40 mg packs."
     },
     "shelfLife": {
      "v": null,
      "reason": "Neither the DailyMed label nor the Egyptian leaflet states a shelf life."
     },
     "storage": {
      "v": "US label: store at controlled room temperature 20-25 C. Egyptian leaflet: store at a temperature not exceeding 30 C in a dry place",
      "src": "dailymed"
     },
     "dissolution": {
      "v": {
       "fda": "Atorvastatin Calcium, Tablet: Apparatus II (paddle), 75 rpm, 0.05 M phosphate buffer pH 6.8, 900 mL, time points 5, 10, 15 and 30 min (row updated 01/15/2004)",
       "usp": "Atorvastatin Calcium Tablets: Apparatus 2 at 75 rpm, 0.05 M phosphate buffer pH 6.8, 900 mL, 15 or 30 min, UV"
      },
      "src": "fda-diss",
      "note": "The FDA and USP rows are strength-independent, so the 80 mg tablet uses the same conditions as the 20 mg."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Composition: the US label lists candelilla wax, the Egyptian leaflet does not. Both kept as printed."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The label claim is atorvastatin, the acid. The active on this card is atorvastatin calcium at 82.9 mg, which carries 80.0 mg of atorvastatin: the anhydrous calcium salt is 96.5% atorvastatin by mass.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "losartan": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "COZAAR 50 mg",
     "api": "Losartan potassium",
     "strength": "50 mg",
     "dosageForm": "Film-coated tablet",
     "route": "Oral",
     "manufacturer": "Organon Pharma (UK) Ltd",
     "licensor": [],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "19460",
     "mktStatus": [
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/2673-COZAAR%2050%20mg.pdf",
     "note": "Applicant is Organon pharmaceuticals Egypt LLC; two Egyptian storage sites (Sovico Pharm, El-Motaheda). The EDA leaflet PDF is a scan with an empty text layer, so nothing in this record comes from it."
    },
    "usRld": {
     "state": "found",
     "trade": "COZAAR",
     "applicant": "ORGANON",
     "ingredient": "LOSARTAN POTASSIUM",
     "strength": "50MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020386",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Apr 14, 1995",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "COZAAR (LOSARTAN POTASSIUM) TABLET, FILM COATED",
     "labeler": "ORGANON LLC",
     "setid": "9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "published": "2026-01-21",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 50 mg (Organon pharmaceuticals Egypt LLC) and 100 mg (Global NAPI Pharmaceuticals)",
       "US: 25, 50 and 100 mg"
      ],
      "src": "eda-register",
      "note": "A trade-name search for 'Cozaar' in the EDA register returned exactly these two Egyptian registrations; no 25 mg product is registered in Egypt."
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Lactose hydrous",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Pregelatinised starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Carnauba wax",
        "f": "Polishing / stiffening",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "DailyMed section 11. The label says the tablets 'may also contain carnauba wax', so carnauba wax is optional, not certain, in the product. No quantities are printed."
     },
     "physical": {
      "v": {
       "text": "50 mg: white, oval, film-coated tablet with code 952 on one side and scored on the other",
       "shape": "oval",
       "colour": "white",
       "imprint": "952",
       "score": "scored on the reverse face",
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottles of 30 and 90 (50 mg: NDC 78206-122-01 and 78206-122-02)",
      "src": "dailymed",
      "note": "Egyptian pack not recorded: the EDA leaflet is a scan and its packaging section was not read."
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life, and the Egyptian leaflet is a scan that could not be read."
     },
     "storage": {
      "v": "Store at 25 C; excursions permitted to 15-30 C. Keep the container tightly closed. Protect from light",
      "src": "dailymed"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Losartan K Tablets: Apparatus 2 at 50 rpm, water, 900 mL, 30 min, UV/HPLC; also 75 rpm for 30 min, HPLC; one row gives 30 min for 25 and 50 mg and 45 min for 100 mg"
      },
      "src": "fda-diss",
      "note": "USP conditions are the operative method; the FDA row adds only that FDA sets no separate one."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "None between sources: the Egyptian and US products are the same Organon product at the same strength. Only the source coverage differs, because the Egyptian leaflet could not be read."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The label claim is losartan potassium, the salt. 50 mg of losartan potassium is 45.85 mg of losartan.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "losartan-100": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Cozaar",
     "api": "Losartan potassium",
     "strength": "100 mg",
     "dosageForm": "Film-coated tablet",
     "route": "Oral",
     "manufacturer": "Organon Pharma (UK) Ltd",
     "licensor": [
      "Organon"
     ],
     "country": "Egypt",
     "regType": "Secondary Bulk",
     "reg": "194",
     "mktStatus": [
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/8077120256_101552719202390.pdf",
     "note": "Applicant and storage site are Global NAPI Pharmaceuticals (GNP); the product is Organon's Cozaar 100 mg packed by GNP, not an Organon-applicant record. The EDA leaflet PDF is a scan with an empty text layer."
    },
    "usRld": {
     "state": "found",
     "trade": "COZAAR",
     "applicant": "ORGANON",
     "ingredient": "LOSARTAN POTASSIUM",
     "strength": "100MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020386",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "Oct 13, 1998",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "COZAAR (LOSARTAN POTASSIUM) TABLET, FILM COATED",
     "labeler": "ORGANON LLC",
     "setid": "9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "published": "2026-01-21",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 50 mg (Organon pharmaceuticals Egypt LLC) and 100 mg (Global NAPI Pharmaceuticals)",
       "US: 25, 50 and 100 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Lactose hydrous",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Pregelatinised starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Carnauba wax",
        "f": "Polishing / stiffening",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "One inactive-ingredient list covers all three US strengths; carnauba wax is optional in the label's wording."
     },
     "physical": {
      "v": {
       "text": "100 mg: white, teardrop-shaped, film-coated tablet with code 960 on one side",
       "shape": "teardrop",
       "colour": "white",
       "imprint": "960",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed",
      "note": "The label states a score only for the 50 mg tablet, so score stays null for this strength."
     },
     "packaging": {
      "v": "US: bottles of 30 and 90 (100 mg: NDC 78206-123-01 and 78206-123-02)",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life, and the Egyptian leaflet is a scan that could not be read."
     },
     "storage": {
      "v": "Store at 25 C; excursions permitted to 15-30 C. Keep the container tightly closed. Protect from light",
      "src": "dailymed"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Losartan K Tablets: Apparatus 2 at 50 rpm, water, 900 mL; one row gives 30 min for 25 and 50 mg and 45 min for 100 mg, HPLC"
      },
      "src": "fda-diss",
      "note": "The 100 mg strength has its own time point (45 min) in the USP row."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Registration type: this Egyptian record is Secondary Bulk with GNP as applicant, while the US RLD is Organon's own application. Both kept; the earlier caution on this record still stands."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The label claim is losartan potassium, the salt. 100 mg of losartan potassium is 91.7 mg of losartan, as the product's own SmPC states - the reverse of the atorvastatin convention, where the claim is the acid.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "letrozole": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Femara",
     "api": "Letrozole",
     "strength": "2.5 mg",
     "dosageForm": "Film-coated tablet",
     "route": "Oral",
     "manufacturer": "Novartis Pharma",
     "licensor": [
      "Novartis Pharma Schweiz AG (Switzerland)"
     ],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "19964",
     "mktStatus": [
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/3135-Femara%202.5mgtablet-10042021095652.pdf",
     "note": "The EDA leaflet PDF is a scan with an empty text layer; its section 6.1 excipient list was already captured in this record's existing excipients field and is cross-checked below."
    },
    "usRld": {
     "state": "found",
     "trade": "FEMARA",
     "applicant": "NOVARTIS PHARMS",
     "ingredient": "LETROZOLE",
     "strength": "2.5MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020726",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "Jul 25, 1997",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "FEMARA (LETROZOLE) TABLET, FILM COATED",
     "labeler": "NOVARTIS PHARMACEUTICALS CORPORATION",
     "setid": "82b77d74-085f-45ac-a7dd-1f5c038bf406",
     "published": "2026-06-15",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=82b77d74-085f-45ac-a7dd-1f5c038bf406",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 2.5 mg only",
       "US: 2.5 mg only"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Ferric oxide",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Hydroxypropyl methylcellulose (hypromellose)",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Maize starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol (macrogol)",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade; PEG 400 and 4000 entries are a different grade"
       },
       {
        "n": "Sodium starch glycolate",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "DailyMed section 11. The EDA leaflet list already in this record names the same substances (lactose monohydrate, microcrystalline cellulose, maize starch, sodium starch glycolate, magnesium stearate, colloidal silica; coat hypromellose, talc, macrogol 8000, titanium dioxide, iron oxide yellow). The two agree; only the naming differs. Iron oxide yellow in the EDA list is the ferric oxide in the US list."
     },
     "physical": {
      "v": {
       "text": "2.5 mg: dark yellow, film-coated, round, slightly biconvex tablet with beveled edges, imprinted 'FV' on one side and 'CG' on the other",
       "shape": "round, slightly biconvex, beveled edges",
       "colour": "dark yellow",
       "imprint": "FV / CG",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: HDPE bottle with safety screw cap, bottles of 30 (NDC 0078-0249-15)",
      "src": "dailymed",
      "note": "Egyptian pack not recorded: the EDA leaflet is a scan and its packaging section was not read."
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life, and the Egyptian leaflet is a scan that could not be read."
     },
     "storage": {
      "v": "Store at 20-25 C (68-77 F); excursions permitted between 15 and 30 C",
      "src": "dailymed"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Letrozole Tablets: Apparatus 2 at 100 rpm, 0.1 N HCl, 500 mL, 30 min, HPLC; also 75 rpm, 0.1 N HCl pH 1.2, 900 mL, 30 min, HPLC"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "None: the US label and the Egyptian leaflet describe the same composition; the Egyptian leaflet's other sections could not be read because the PDF is a scan."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Letrozole and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "aescin-deas-gel": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Reparil-Gel N",
     "api": "Aescin with diethylamine salicylate",
     "strength": "Aescin 1 g + diethylamine salicylate 5 g per 100 g",
     "dosageForm": "Gel",
     "route": "Topical (external use)",
     "manufacturer": "Chemical Industries Development (CID)",
     "licensor": [
      "Meda Pharma GmbH & Co. KG (Sweden)",
      "Cooper Consumer Health Deutschland GmbH (Germany)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "24521",
     "mktStatus": [
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/135407316_114106522026498.pdf",
     "note": "Pack 40 g tube, 58.00 EGP at retrieval. The leaflet is an EDA translation of the German SmPC/PIL."
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry. A search of the whole products file for AESCIN and for ESCIN returned no product (the three 'ESCIN' hits are RESCINNAMINE products), and the only DIETHYLAMINE row is ceruletide diethylamine, an unrelated injection. This topical combination is not a US-marketed product, so there is no RLD and no TE code.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "DailyMed has no aescin product: a drug_name search for 'aescin' returned 0 of 0.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Gel, topical",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Reparil-Gel N, aescin 1 g + diethylamine salicylate 5 g per 100 g, 40 g tube (CID). The same applicant also registers Reparil 40 mg enteric-coated tablets (aescin only)",
       "US: none registered"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Lavender oil",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Orange-flower oil (neroli oil)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Carbomer 980",
        "f": "Gel former",
        "fs": "excref"
       },
       {
        "n": "Macrogol-6-glycerol caprylocaprate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Disodium edetate",
        "f": "Chelating agent / stabiliser",
        "fs": "excref"
       },
       {
        "n": "Trometamol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Isopropyl alcohol",
        "f": "Solvent",
        "fs": "excref"
       },
       {
        "n": "Purified water",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 6.1, names only. No quantities are printed for any excipient."
     },
     "physical": {
      "v": {
       "text": "Transparent, colourless to light yellow gel with an aromatic odour",
       "shape": "not applicable (gel)",
       "colour": "colourless to light yellow, transparent",
       "imprint": null,
       "score": null,
       "coat": null
      },
      "src": "eda-leaflet"
     },
     "packaging": {
      "v": "Carton box containing 1 aluminium sealed collapsible tube of 40 g gel with an HDPE cap, with the leaflet",
      "src": "eda-leaflet"
     },
     "shelfLife": {
      "v": "3 years; 6 months after opening the container",
      "src": "eda-leaflet",
      "note": "Leaflet section 6.3 is the only document in this set that states a numeric shelf life."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C",
      "src": "eda-leaflet"
     },
     "dissolution": {
      "v": null,
      "reason": "Not applicable to a topical gel, and neither the USP nor the FDA dissolution database holds a method for it (this tool's existing methods field already records that)."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "None: there is no US counterpart, so every field here has one source. This is the one record in the set where the Egyptian product stands alone."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Aescin ; Diethylamine salicylate and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "metronidazole": {
   "state": "none",
   "finding": "Not located in this run. A trade-name search for \"Flagyl\" returned only the oral suspension and the 500 mg film-coated tablet; a generic search for metronidazole returned 50 rows on page 1 with no 400 mg tablet, and page 2 was not captured before the run ended.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No metronidazole 400 mg product is registered. A generic-name search for 'METRONIDAZOLE' in the human-pharmaceutical register returned 37 products; every oral film-coated tablet in that set is 250 mg or 500 mg (Flagyl 500 mg Sanofi Egypt, Flagellat Forte 500 MUP, Metrozole 500 Memphis, Metrogypton 500 Gypto, Metronidazole-Mepaco 250, plus spiramycin combinations). A trade-name search for 'Flagyl' returned only Flagyl 2.5 g oral suspension and Flagyl 500 mg film-coated tablets, both Sanofi Egypt. The originator brand is registered in Egypt, but at 500 mg, not at this record's 400 mg.",
     "queries": [
      "generic=METRONIDAZOLE (37 rows)",
      "trade=Flagyl (2 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "FLAGYL",
     "applicant": "PFIZER",
     "ingredient": "METRONIDAZOLE",
     "strength": "250MG and 500MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "012623",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Approved Prior to Jan 1, 1982",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "The US oral tablet RLD is 250 mg and 500 mg; 400 mg is not a US tablet strength. The 375 mg capsule (N020334, May 3, 1995) is a separate RLD in a different dosage form."
    },
    "label": {
     "state": "none",
     "finding": "No US tablet label to use. DailyMed carries only FLAGYL (metronidazole) CAPSULE [PFIZER], 375 mg (setid a2883ca1-5a9a-4259-9d80-46ab67274384, published 2026-05-25); the Flagyl tablet labels are discontinued and not published there. Using the capsule label for a 400 mg tablet record would be a different dosage form, so nothing was taken from it.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral (the 500 mg Egyptian product and the US 250/500 mg tablets are all oral tablets; no 400 mg product exists in either market)",
      "src": "ob"
     },
     "availableStrengths": {
      "v": [
       "Egypt: oral film-coated tablets 250 mg and 500 mg; oral suspension 2.5 g; plus I.V. infusion forms and combination products",
       "US: oral tablets 250 mg and 500 mg; oral capsule 375 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Povidone",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Colloidal anhydrous silica",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Maize starch",
        "f": "Diluent / binder",
        "fs": "excref"
       }
      ],
      "src": "emc",
      "note": "Section 6.1 of the SmPC. Names only, no quantities. This is a UK product, not an Egyptian or US one."
     },
     "physical": {
      "v": {
       "text": "Off-white, round, biconvex uncoated tablet engraved MZ 400 with a break line on one side and plain on the other",
       "shape": "round, biconvex",
       "colour": "off-white",
       "imprint": "MZ 400",
       "score": "break line",
       "coat": "uncoated"
      },
      "src": "emc",
      "note": "Section 3 of the SmPC."
     },
     "packaging": {
      "v": "HDPE containers with polythene caps in 28 to 1000 tablets; PP containers with polythene bellows and/or polyurethane wads and/or polythene film in 28 to 1000 tablets; PVdC-coated PVC/aluminium blisters of 7, 14, 15, 21, 28, 42, 56, 70 and 84 tablets",
      "src": "emc",
      "note": "Section 6.5 of the SmPC."
     },
     "shelfLife": {
      "v": "2 years in HDPE or PP containers; 3 years in PVdC-coated PVC/aluminium blisters",
      "src": "emc",
      "note": "Section 6.3 of the SmPC. The shelf life depends on the container, so both figures are kept."
     },
     "storage": {
      "v": "Do not store above 25 C. Containers: store in the original container and keep tightly closed. Blisters: store in the original package",
      "src": "emc",
      "note": "Section 6.4 of the SmPC."
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Metronidazole Tablets: Apparatus 1 at 100 rpm, 0.1 N HCl, 900 mL, 60 min, UV"
      },
      "src": "fda-diss",
      "note": "The USP row names the product and dosage form without a strength, so it is the product's method, not a strength-specific one."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Strength mismatch across markets: Egypt registers 250 and 500 mg metronidazole tablets, the US registers 250 and 500 mg tablets plus a 375 mg capsule, and this record is 400 mg. Nothing was substituted. The 400 mg fields come from a UK SmPC, named and tagged as the fourth source.",
     "Coating conflict inside the tool: this record's own coat line says \"Section 3 of the UK SmPC describes the marketed 400 mg tablet as film-coated\", but the UK SmPC for Metronidazole Tablets BP 400 mg (emc 12817) describes an UNCOATED tablet. Either the tool cites a different product or the coat line is wrong. Not changed here: recorded as found, for Seif to decide."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Metronidazole and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "sources_extra": {
     "emc": {
      "type": "regulatory product information (SmPC)",
      "name": "Metronidazole Tablets BP 400 mg, Summary of Product Characteristics, emc (UK)",
      "url": "https://www.medicines.org.uk/emc/product/12817/smpc",
      "retrieved": "2026-12-24",
      "note": "Fourth source, allowed by the user on 2026-12-24. UK product information for a 400 mg metronidazole tablet, used because neither Egypt nor the US registers one."
     }
    }
   }
  },
  "omeprazole": {
   "state": "none",
   "finding": "No innovator registered, and no single-ingredient omeprazole 20 mg product registered either. The full generic search for \"omeprazole\" returned 43 rows, all of them either esomeprazole products, single-ingredient omeprazole 40 mg capsules or I.V. forms, or fixed combinations that happen to contain omeprazole 20 mg. Losec and Prilosec are not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No single-ingredient omeprazole 20 mg product is registered. A generic-name search for 'OMEPRAZOLE' in the human-pharmaceutical register returned 43 products: every single-ingredient omeprazole in that set is 40 mg (Epirazole 40 mg EIPICO, Napizole 40 mg GNP, Omegastazole 40 mg RIVA, all hard capsules of enteric-coated pellets; Glasbopump 40 mg/1680 mg sachet; Omez and Gastromedzole as I.V. forms), and the rest are esomeprazole products or fixed combinations in which omeprazole 20 mg is one component (Heli-cure 500/20/500, Peptic Care). No omeprazole 20 mg monotherapy exists in the Egyptian register, so there is no Egyptian reference product at this record's strength.",
     "queries": [
      "generic=OMEPRAZOLE (43 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "PRILOSEC",
     "applicant": "ASTRAZENECA",
     "ingredient": "OMEPRAZOLE",
     "strength": "20MG",
     "dfRoute": "CAPSULE, DELAYED REL PELLETS;ORAL",
     "applType": "N",
     "applNo": "019810",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Sep 14, 1989",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "Prilosec 10, 20 and 40 mg delayed-release capsules are all RLD Yes, all DISCN. Prilosec OTC is a different product: omeprazole magnesium 20 mg delayed-release tablets (N021229, OTC)."
    },
    "label": {
     "state": "none",
     "finding": "No Prilosec (omeprazole) 20 mg delayed-release capsule label in DailyMed. A drug_name search for 'prilosec' returned 8 SPLs: Prilosec OTC (omeprazole magnesium) delayed-release tablets from Procter & Gamble and repackagers, Prilosec (omeprazole magnesium) granules from Covis Pharma, and one Prilosec (omeprazole magnesium) capsule from a 2010 repackager. None is the AstraZeneca omeprazole 20 mg capsule. Generic omeprazole 20 mg capsule labels exist in DailyMed but they are other manufacturers' products, not the RLD, so nothing was taken from them.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Delayed-release (gastro-resistant) oral capsule, oral (US RLD form); the Egyptian single-ingredient products at 40 mg are hard capsules of enteric-coated pellets",
      "src": "ob"
     },
     "availableStrengths": {
      "v": [
       "Egypt: omeprazole 40 mg as the only single-ingredient strength; omeprazole 20 mg only inside fixed combinations",
       "US: Prilosec 10, 20 and 40 mg delayed-release capsules; Prilosec OTC 20 mg (omeprazole magnesium) tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No source for this record's product: no Egyptian 20 mg product exists to have a leaflet, and the US RLD label is not published in DailyMed. A generic omeprazole capsule label is a different manufacturer's product, so nothing was copied from it."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": null,
      "reason": "This tool's existing methods field records no method from either the USP or the FDA dissolution database for this product and dosage form; it was not re-checked in this pass, so no conditions are claimed."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Strength mismatch: the record is omeprazole 20 mg gastro-resistant, Egypt registers only 40 mg as a single ingredient, and the US RLD is 20 mg but discontinued. Nothing was substituted."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Omeprazole and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "ciprofloxacin": {
   "state": "none",
   "finding": "No innovator registered: the page-1 result set of 50 rows (page 2 of 2 not captured) contains no Bayer or originator applicant, and every 500 mg tablet on it is from an Egyptian manufacturer. The trade name Cipro belongs to Memphis in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No originator product is registered. A generic-name search for 'CIPROFLOXACIN' returned only Egyptian-manufacturer products; 500 mg film-coated tablets are made by Memphis (CIPRO 500 mg), ED Pharma, EGPI, HP Pharma, Riva (Ciproriv), Gypto (Quinospan 500), Nali, Mash, Hero (Heroxacin), Spimaco Misr, Egyptian Canadian and SEA Pharm, among others. A trade-name search for 'Ciprobay', Bayer's brand, returned 'No Data Found'. So the Bayer product is not registered in Egypt and there is no Egyptian reference product; the nearest name match, CIPRO 500 mg by Memphis, is a local brand, not the originator.",
     "queries": [
      "generic=CIPROFLOXACIN",
      "trade=Ciprobay (No Data Found)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "CIPRO",
     "applicant": "BAYER HLTHCARE",
     "ingredient": "CIPROFLOXACIN HYDROCHLORIDE",
     "strength": "EQ 500MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "019537",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "Oct 22, 1987",
     "obStatus": "RX",
     "src": "ob",
     "note": "250 mg is also RLD Yes (RS No). The strength is expressed as ciprofloxacin base: 500 mg base is 582 mg ciprofloxacin hydrochloride monohydrate."
    },
    "label": {
     "state": "found",
     "title": "CIPRO (CIPROFLOXACIN HYDROCHLORIDE) TABLET, FILM COATED",
     "labeler": "BAYER HEALTHCARE PHARMACEUTICALS INC.",
     "setid": "888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0",
     "published": "2026-03-04",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 250, 500, 750 mg and 1 g (1 g as extended-release) film-coated tablets, all from Egyptian manufacturers; no originator product",
       "US: CIPRO tablets 250 mg and 500 mg; oral suspension 5% and 10%"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Corn starch",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference under this name"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade; the PEG 400 and 4000 entries are different grades"
       },
       {
        "n": "Silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "DailyMed section 11, names only. The label prints one list for the tablets; the oral suspension has a separate composition that is not recorded here."
     },
     "physical": {
      "v": {
       "text": "500 mg: slightly yellowish, film-coated, capsule-shaped tablet, functionally scored, imprinted 'BAYER' on one side and 'CIP 500' on the other",
       "shape": "capsule-shaped",
       "colour": "slightly yellowish",
       "imprint": "BAYER / CIP 500",
       "score": "functionally scored",
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottles of 100 (500 mg, NDC 50419-754-01)",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life."
     },
     "storage": {
      "v": "Store at 20-25 C (68-77 F); excursions permitted to 15-30 C",
      "src": "dailymed"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to USP' (row updated 09/02/2010).",
       "usp": "Ciprofloxacin Tablets: Apparatus 2 at 50 rpm, 0.01 N HCl, 900 mL, 30 min, UV"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Salt basis resolved from the record's own source: the record states the claim on the base and the salt amount beside it, \"Ciprofloxacin HCl (582 mg delivers 500 mg ciprofloxacin base)\". So the 500 mg is ciprofloxacin base delivered by 582 mg of the hydrochloride monohydrate, exactly as the source states it. No conversion was applied and nothing was restated. Egyptian products are labelled both ways (Memphis and ED Pharma as ciprofloxacin 500 mg, Ciproriv as ciprofloxacin hydrochloride 500 mg), which is a labelling difference between Egyptian products, not a change to this record."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Ciprofloxacin HCl (582 mg delivers 500 mg ciprofloxacin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "amoxicillin": {
   "state": "none",
   "finding": "No originator amoxicillin product is registered in Egypt. A trade search for 'Amoxil' returned only two Amoxilanic products (D.B.K), which are amoxicillin/clavulanate suspensions, not amoxicillin. The generic search shows the 500 mg market is local: capsules from CID (Amoxicid), October Pharma, ADCO, SEDICO (Biomox) and EIPICO (E-Mox), and tablets at 250 to 1000 mg from Alexandria, EPCI, SEDICO, Stada and others. So there is no Egyptian reference product; the reference exists only in the US.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No originator amoxicillin product is registered in Egypt. A trade search for 'Amoxil' returned only two Amoxilanic products (D.B.K), which are amoxicillin/clavulanate suspensions, not amoxicillin. The generic search shows the 500 mg market is local: capsules from CID (Amoxicid), October Pharma, ADCO, SEDICO (Biomox) and EIPICO (E-Mox), and tablets at 250 to 1000 mg from Alexandria, EPCI, SEDICO, Stada and others. So there is no Egyptian reference product; the reference exists only in the US.",
     "queries": [
      "trade=Amoxil (2 rows, both Amoxilanic amox/clav)",
      "generic=AMOXICILLIN"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "AMOXIL",
     "applicant": "GLAXOSMITHKLINE",
     "ingredient": "AMOXICILLIN",
     "strength": "500MG",
     "dfRoute": "CAPSULE;ORAL",
     "applType": "N",
     "applNo": "050459",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Approved Prior to Jan 1, 1982",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "Two RLD rows at 500 mg: this capsule (N050459, DISCN) and AMOXIL 500MG TABLET (US ANTIBIOTICS, N050754, Jul 10 1998, DISCN). Both are discontinued but both remain RLDs."
    },
    "label": {
     "state": "found",
     "title": "AMOXIL (amoxicillin) tablet, film coated",
     "labeler": "DIRECT RX (repackager)",
     "setid": "375cdfd0-7996-5a42-e054-00144ff88e88",
     "published": "2023-01-12",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=375cdfd0-7996-5a42-e054-00144ff88e88",
     "src": "dailymed",
     "note": "Repackager's version of the Amoxil film-coated tablet label. It is an older label format with no numbered sections, so physical description, packaging and storage could not be read from it."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Capsule or film-coated tablet, oral (both forms are registered at 500 mg in the US and in Egypt)",
      "src": "ob"
     },
     "availableStrengths": {
      "v": [
       "Egypt: capsules 500 mg; tablets 250, 500, 750, 875 and 1000 mg; plus suspensions",
       "US: AMOXIL capsules 250 and 500 mg; tablets 500 and 875 mg; chewable 125, 200, 250 and 400 mg; suspensions"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "D&C Red No. 30 aluminium lake",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade"
       },
       {
        "n": "Sodium starch glycolate",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "This is the film-coated tablet's list. The capsule has a different composition and the Egyptian 500 mg capsules have their own; none of those are recorded here because no Egyptian leaflet exists for a reference product and the US capsule label is not in DailyMed."
     },
     "physical": {
      "v": null,
      "reason": "The repackager label has no physical-description section, and there is no Egyptian reference product to describe."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason: no packaging section in the label that could be read and no Egyptian reference product."
     },
     "shelfLife": {
      "v": null,
      "reason": "No source: the label states none and there is no Egyptian reference product."
     },
     "storage": {
      "v": null,
      "reason": "No source: the label states none and there is no Egyptian reference product."
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Amoxicillin Tablets: Apparatus 2 at 75 rpm, water, 900 mL, 30 min, HPLC"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The record is amoxicillin trihydrate 500 mg; the US RLD at 500 mg exists as both a capsule and a tablet, both discontinued. Nothing in Egypt is an originator product, so the Egyptian side of this record is empty by fact, not by failure."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Amoxicillin trihydrate (573 mg delivers 500 mg amoxicillin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "berberine": {
   "state": "none",
   "finding": "No berberine monotherapy is registered, in either the human-pharmaceutical or the herbal register. The herbal-medicine search for 'BERBERINE' returned one product: Adjuventa (Majestic Biopharma), a hard gelatin capsule containing licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg, which is a four-active combination and not a berberine product.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No berberine monotherapy is registered, in either the human-pharmaceutical or the herbal register. The herbal-medicine search for 'BERBERINE' returned one product: Adjuventa (Majestic Biopharma), a hard gelatin capsule containing licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg, which is a four-active combination and not a berberine product.",
     "queries": [
      "generic=BERBERINE, herbal medicine register (1 row, a combination)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "Berberine is not an FDA-approved drug and appears nowhere in the Orange Book products file (0 rows for BERBERINE). There is no RLD, no TE code and no approval to cite.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "DailyMed holds one berberine SPL: BERBERINE HYDROCHLORIDE GRANULAR [K. PATEL PHYTO EXTRACTIONS PRIVATE LIMITED] (setid 1b15680b-4e0c-f410-e063-6394a90a79d4, published 2026-01-12), a bulk granular ingredient, not a finished tablet. Nothing in it describes a 100 mg tablet.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No registered finished product to describe in either market."
     },
     "availableStrengths": {
      "v": [
       "Egypt: no berberine product; berberine appears only inside one herbal combination at 100 mg of stem dry extract",
       "US: no approved product"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No finished-product label exists: the Egyptian entry is a combination product and the US SPL is a bulk granule."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": null,
      "reason": "This tool's methods field holds no method for berberine in either database; with no approved product that is expected rather than a gap."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "base",
     "statement": "The label claim on this card is berberine hydrochloride, the salt: the 100 mg strength is 100 mg of the hydrochloride as the label writes it, and no base conversion is applied because the claim is written on the salt. A product that states its strength as berberine base would need a different factor, and this tool would say so on the row.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "berberine-500": {
   "state": "none",
   "finding": "No berberine product at 500 mg, or at any strength as a single ingredient. The only Egyptian entry containing berberine is the Adjuventa herbal combination (berberine stem dry extract 100 mg plus licorice, aloe and bismuth citrate).",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No berberine product at 500 mg, or at any strength as a single ingredient. The only Egyptian entry containing berberine is the Adjuventa herbal combination (berberine stem dry extract 100 mg plus licorice, aloe and bismuth citrate).",
     "queries": [
      "generic=BERBERINE, herbal medicine register (1 row, a combination)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "Berberine is not an FDA-approved drug: no Orange Book entry at all, so no RLD and no TE code.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No finished-product label: the only berberine SPL in DailyMed is a bulk granular ingredient (K. Patel Phyto Extractions).",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No registered finished product in either market."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none",
       "US: none approved"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No finished-product label exists. The record's own source document does not even state which berberine salt it is, so nothing could be matched to a label anyway."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database; with no approved product that is expected."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Salt form is unknown for this record: the source document states only 'berberine 500 mg'. Neither market has a product to resolve it against."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The document does not say whether its 500 mg is berberine or a berberine salt, so this record applies no salt conversion and states neither.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "berberine-100-marketed": {
   "state": "none",
   "finding": "No berberine product at any strength. The herbal register holds one product containing berberine, Adjuventa (Majestic Biopharma), a capsule with licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg; the human register holds none.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "api": "Berberine hydrochloride",
     "strength": "100 mg",
     "finding": "No berberine product at any strength. The herbal register holds one product containing berberine, Adjuventa (Majestic Biopharma), a capsule with licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg; the human register holds none.",
     "queries": [
      "generic=BERBERINE, herbal register (1 row)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry: berberine is not an FDA-approved drug.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "The only berberine SPL in DailyMed is a bulk granular ingredient (K. Patel Phyto Extractions), not a finished tablet.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No registered finished product in either market."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none as berberine monotherapy",
       "US: none approved"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No finished-product label exists. This record's tablet is a Chinese marketed product and no Egyptian or US label covers it."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database, which is expected for a product that is not an approved drug."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Berberine hydrochloride (the 100 mg is the salt, not the base) and the claim is 100; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "berberine-300": {
   "state": "none",
   "finding": "No berberine product at any strength in either register; the single Egyptian entry containing berberine is the Adjuventa herbal combination (100 mg berberine stem dry extract).",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "api": "Berberine hydrochloride",
     "strength": "300 mg",
     "finding": "No berberine product at any strength in either register; the single Egyptian entry containing berberine is the Adjuventa herbal combination (100 mg berberine stem dry extract).",
     "queries": [
      "generic=BERBERINE, herbal register (1 row)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry for berberine.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No finished-product label: only a bulk granular berberine SPL exists.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No registered finished product in either market."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none",
       "US: none approved"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No label exists for this film-coated tablet in either market."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Berberine hydrochloride and the claim is 300; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "berberine-combo": {
   "state": "none",
   "finding": "No product matching this combination is registered. The only Egyptian product containing berberine is Adjuventa, a different four-active capsule (licorice, aloe, berberine stem dry extract, bismuth citrate).",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "api": "Berberine (four-active combination)",
     "strength": "320 mg berberine chloride claim",
     "finding": "No product matching this combination is registered. The only Egyptian product containing berberine is Adjuventa, a different four-active capsule (licorice, aloe, berberine stem dry extract, bismuth citrate).",
     "queries": [
      "generic=BERBERINE, herbal register (1 row)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry: neither berberine nor this combination is an approved drug.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No label for this combination in DailyMed.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No registered product in either market."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none for this combination",
       "US: none approved"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No label exists. The composition in this record comes from patent EP 3117825, which is not a product label and is not a source for excipients."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Berberine chloride ; Red yeast rice ; Morus alba extract ; Policosanol and the claim is 320; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "metronidazole-200": {
   "state": "none",
   "finding": "No 200 mg metronidazole tablet is registered. The generic-name search for 'METRONIDAZOLE' (37 human-pharmaceutical products) contains no 200 mg tablet; 200 mg appears only as an oral suspension (Metronidazole-ATCO Pharma, 200 mg/5 mL) and as a strength inside combination products. Oral tablets are registered at 250 mg and 500 mg only.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No 200 mg metronidazole tablet is registered. The generic-name search for 'METRONIDAZOLE' (37 human-pharmaceutical products) contains no 200 mg tablet; 200 mg appears only as an oral suspension (Metronidazole-ATCO Pharma, 200 mg/5 mL) and as a strength inside combination products. Oral tablets are registered at 250 mg and 500 mg only.",
     "queries": [
      "generic=METRONIDAZOLE (37 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "No US 200 mg metronidazole tablet. The oral tablet RLD is FLAGYL 250MG and 500MG (PFIZER, N012623, DISCN); the capsule RLD is 375 mg. Nothing at 200 mg in either form.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No label for a 200 mg metronidazole tablet exists to read: DailyMed's only current Flagyl label is the 375 mg capsule (setid a2883ca1-5a9a-4259-9d80-46ab67274384).",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No product at this strength in either market, so no dosage form is recorded rather than borrowing the 250/500 mg tablet's."
     },
     "availableStrengths": {
      "v": [
       "Egypt: oral tablets 250 mg and 500 mg; oral suspension 200 mg/5 mL; I.V. infusion forms",
       "US: oral tablets 250 mg and 500 mg; oral capsule 375 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No source for a 200 mg tablet: no Egyptian product to have a leaflet and no US label in that form."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Metronidazole Tablets: Apparatus 1 at 100 rpm, 0.1 N HCl, 900 mL, 60 min, UV"
      },
      "src": "fda-diss",
      "note": "The USP row is strength-independent, so it applies to the tablet product, not to a 200 mg strength that is not registered."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "This record is a 200 mg reference-batch formula, a strength that neither Egypt nor the US registers as a tablet. The record therefore has a dissolution method and no product."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Metronidazole and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "metronidazole-50ec": {
   "state": "none",
   "finding": "No metronidazole enteric-coated pellet capsule is registered at any strength. The 37 metronidazole products in the human-pharmaceutical register include hard gelatin capsules only as combination products (bismuth/tetracycline quadruple therapy), never as a single-ingredient enteric-coated pellet capsule.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No metronidazole enteric-coated pellet capsule is registered at any strength. The 37 metronidazole products in the human-pharmaceutical register include hard gelatin capsules only as combination products (bismuth/tetracycline quadruple therapy), never as a single-ingredient enteric-coated pellet capsule.",
     "queries": [
      "generic=METRONIDAZOLE (37 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "No US product of this form. The oral capsule RLD is FLAGYL 375MG CAPSULE (PFIZER, N020334, May 3 1995), which is an immediate-release capsule, not enteric-coated pellets.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "The only current Flagyl label is the 375 mg immediate-release capsule; using it for an enteric-coated pellet capsule would be a different dosage form, so nothing was taken from it.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No registered product in this form in either market."
     },
     "availableStrengths": {
      "v": [
       "Egypt: no enteric-coated pellet capsule at any strength",
       "US: no enteric-coated pellet capsule at any strength"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No product and no label in this form."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": null,
      "reason": "This tool's methods field holds no method for this product and dosage form in either database, and this pass did not re-check."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as no named active and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "paracetamol": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Panadol 500 mg",
     "api": "Paracetamol",
     "strength": "500 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Alexandria Co. For Pharmaceuticals and Chemical Industries",
     "licensor": [
      "GLAXO SMITHKLINE CONSUMER HEALTH-IRELAND (IRELAND)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "27330",
     "mktStatus": [
      "Marketed",
      "Valid",
      "Applied for Re-Registration"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/178788224_231131653202388.pdf",
     "note": "Prices at retrieval: 1 strip of 6 tablets 1.75 EGP, 2 strips of 12 13.50 EGP. The leaflet PDF is a scan with an empty text layer, so nothing here comes from it."
    },
    "usRld": {
     "state": "none",
     "finding": "The Orange Book has no 500 mg immediate-release acetaminophen tablet. OTC monograph acetaminophen products are not listed as RLDs; the only oral-tablet RLD in the file is TYLENOL 650MG TABLET, EXTENDED RELEASE (KENVUE BRANDS, N019872, Jun 8, 1994), a different strength and release type. No RLD or TE code can be claimed for a 500 mg immediate-release tablet.",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "Tylenol Extra Strength (acetaminophen) 500 mg tablet, film coated",
     "labeler": "KENVUE BRANDS LLC",
     "setid": "103d109d-f520-409c-8da2-eb6b0fbec891",
     "published": "2026-07-24",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=103d109d-f520-409c-8da2-eb6b0fbec891",
     "src": "dailymed",
     "note": "An OTC Drug Facts label, not a prescription label: it has no section 3 or section 16, so packaging and storage cannot be read from it."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Panadol range): 500 mg film-coated tablets (plain, Advance, and Extra with 65 mg caffeine); Panadol Joint 665 mg extended-release; 120 mg/5 mL infant suspension",
       "US: 500 mg caplets (Extra Strength); 650 mg extended-release tablet"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Carnauba wax",
        "f": "Polishing / stiffening",
        "fs": "excref"
       },
       {
        "n": "Corn starch",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference under this name"
       },
       {
        "n": "FD&C Red No. 40 aluminium lake",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Modified starch",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Polyethylene glycol",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade"
       },
       {
        "n": "Powdered cellulose",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Pregelatinised starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Propylene glycol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Shellac",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Sodium starch glycolate",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "This is the US Tylenol Extra Strength list, not the Egyptian Panadol list: the Panadol leaflet is a scan and its section 6.1 could not be read. The label words it as 'carnauba wax contains one or more of these ingredients', so several of these may be alternatives rather than all present."
     },
     "physical": {
      "v": {
       "text": "White coat and core, biconvex capsule-shaped film-coated tablet with flat edges, PANADOL debossed on one side and a break line on the other",
       "shape": "capsule-shaped, biconvex, flat edges",
       "colour": "white",
       "imprint": "PANADOL",
       "score": "break line on one face",
       "coat": "film-coated"
      },
      "src": "eda-register",
      "note": "From the register's Physical Characters field for Panadol 500 mg, which is more specific than anything in the scan."
     },
     "packaging": {
      "v": "Carton box containing 2 Al/opaque PVC strips of 12 film-coated tablets, or one Al/opaque PVC strip of 6 tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register",
      "note": "The register's Shelf Life field. The leaflet could not be read (scan)."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "This tool's methods field holds no FDA row for acetaminophen tablets.",
       "usp": "Acetaminophen Tablets: Apparatus 2 at 50 rpm, phosphate buffer pH 5.8, 900 mL, 30 min, UV"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Market difference: the Egyptian product is white with PANADOL debossed; the US Tylenol Extra Strength 500 mg is a red/other-coloured caplet with FD&C Red No. 40 in its composition. Nothing is interchangeable between the two lists."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Paracetamol, crystalline and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "ibuprofen": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Brufen 200 mg",
     "api": "Ibuprofen",
     "strength": "200 mg",
     "dosageForm": "Sugar-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Kahira Pharmaceuticals and Chemical Industries; Gypto Pharma",
     "licensor": [
      "Abbott Laboratories (Pakistan) Limited (PAKISTAN)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "17140",
     "mktStatus": [
      "Marketed",
      "Valid",
      "Applied for Re-Registration"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/5449884_169124572026348.pdf",
     "note": "Prices at retrieval: 1 strip of 10 tablets 16.00 EGP, 1 strip of 15 23.00 EGP."
    },
    "usRld": {
     "state": "found",
     "trade": "ADVIL",
     "applicant": "HALEON US HOLDINGS",
     "ingredient": "IBUPROFEN",
     "strength": "200MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "018989",
     "teCode": "",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "May 18, 1984",
     "obStatus": "OTC",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "Advil (ibuprofen) 200 mg tablet, coated",
     "labeler": "HALEON US HOLDINGS LLC",
     "setid": "1a665e64-9f30-be37-4a83-38789f1f1e89",
     "published": "2026-11-06",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a665e64-9f30-be37-4a83-38789f1f1e89",
     "src": "dailymed",
     "note": "OTC Drug Facts label; no section 3 or 16."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Sugar-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Brufen range): 200 mg and 400 mg sugar-coated tablets, 600 mg film-coated tablets and effervescent granules, 800 mg modified-release tablets",
       "US: Advil 200 mg tablets and caplets; prescription ibuprofen 400, 600 and 800 mg tablets (all DISCN in the Orange Book)"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Maize starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Acacia",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Sucrose",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Calcium sulphate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Sodium carboxymethylcellulose",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Opalux pink",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Hard paraffin",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 6.1 for Brufen 200 mg, which prints the sugar-coat build-up step by step (sealing coat, build-up coat, simple syrup, colour coat, polishing). Names only, no quantities."
     },
     "physical": {
      "v": {
       "text": "Light magenta round biconvex sugar-coated tablet",
       "shape": "round, biconvex",
       "colour": "light magenta",
       "imprint": null,
       "score": null,
       "coat": "sugar-coated"
      },
      "src": "eda-leaflet",
      "note": "Leaflet and register agree word for word; no imprint is stated for this strength."
     },
     "packaging": {
      "v": "Carton box containing 3 strips (colourless transparent PVC/Al) of 10 tablets with the leaflet; a 100-strip tender pack also exists",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "3 years (36 months)",
      "src": "eda-leaflet",
      "note": "Leaflet section 6.3 says 3 years; the register's Shelf Life field says 36 months. They agree."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, away from light, in a dry place",
      "src": "eda-leaflet"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to USP' (row updated 07/25/2007).",
       "usp": "Ibuprofen Tablets: Apparatus 2 at 50 rpm, phosphate buffer pH 7.2, 900 mL, 60 min, UV"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Composition and appearance differ between markets: Brufen 200 mg is a light magenta sugar-coated tablet built on acacia/sucrose/calcium sulphate coats, while US Advil tablets carry acetylated monoglycerides, pharmaceutical glaze and ink, methylparaben, propylparaben, sodium benzoate and white wax. Both lists kept."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Ibuprofen and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "diclofenac": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Voltaren",
     "api": "Diclofenac sodium",
     "strength": "50 mg",
     "dosageForm": "Enteric-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Novartis Pharma (Egypt)",
     "licensor": [
      "Novartis Pharma Schweiz AG (SWITZERLAND)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "18722",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/24660750_101491392026735.pdf",
     "note": "Two attachments: the professional leaflet and the patient leaflet (24660750_2612257212025951.pdf). Price at retrieval: 1 strip of 10 tablets 24.00 EGP. The leaflet states 4.16 mg sodium per 50 mg enteric-coated tablet."
    },
    "usRld": {
     "state": "found",
     "trade": "VOLTAREN",
     "applicant": "NOVARTIS",
     "ingredient": "DICLOFENAC SODIUM",
     "strength": "50MG",
     "dfRoute": "TABLET, DELAYED RELEASE;ORAL",
     "applType": "N",
     "applNo": "019201",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Jul 28, 1988",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "The 25 mg and 75 mg delayed-release tablets are also RLD Yes and DISCN."
    },
    "label": {
     "state": "found",
     "title": "Diclofenac Sodium D/R (diclofenac sodium) tablet, delayed release",
     "labeler": "DIRECT_RX (repackager)",
     "setid": "32b988ec-61f9-603f-e054-00144ff88e88",
     "published": "2023-04-03",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=32b988ec-61f9-603f-e054-00144ff88e88",
     "src": "dailymed",
     "note": "Novartis's own SPL for the Voltaren delayed-release tablet is not in DailyMed; this is a repackager's version of that label, so the composition is the US product's, but the labeler is not the RLD holder."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Enteric-coated (delayed-release) tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Voltaren): 50 mg enteric-coated tablets; 100 mg sustained-release tablets; 75 mg/3 mL injection; 25 and 100 mg suppositories; topical emulgel",
       "US: Voltaren 25, 50 and 75 mg delayed-release tablets (all DISCN); Voltaren-XR 100 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Maize starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Sodium starch glycolate type A",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Colloidal anhydrous silica",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Povidone K30",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Iron oxide yellow",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Macrogolglycerol hydroxystearate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Iron oxide red",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Methacrylic acid - ethyl acrylate copolymer (1:1) dispersion 30%",
        "f": "Enteric coat polymer",
        "fs": "excref"
       },
       {
        "n": "Macrogol 8000",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Silicone antifoam emulsion SE 2",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 6.1 for the enteric-coated tablets. The leaflet also prints 25 mg lactose per 50 mg coated tablet. Names only."
     },
     "physical": {
      "v": {
       "text": "Light brown, round, biconvex tablet with bevelled edges, debossed CG on one side and GT on the other",
       "shape": "round, biconvex, bevelled edges",
       "colour": "light brown",
       "imprint": "CG / GT",
       "score": null,
       "coat": "enteric-coated"
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing 2 strips (Al/transparent PVC/PE/PVDC) of 10 tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, away from heat and humidity",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to USP' (row updated 06/10/2009).",
       "usp": "Diclofenac Na Delayed-Release Tablets: Apparatus 2 at 50 rpm, 0.1 N HCl for 2 h then phosphate buffer pH 6.8 for 45 min, 900 mL each, UV; paddles coated or made with polytef"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Composition differs between markets: the Egyptian tablet uses sodium starch glycolate and an enteric coat built on methacrylic acid copolymer with iron oxide colouring; the US delayed-release tablet uses croscarmellose sodium, povidone, polyethylene glycol and Opadry brown. The US tablet is marked P 50, the Egyptian one CG/GT. Both kept."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Diclofenac sodium (the 50 mg is the salt, not the acid) and the claim is 50; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "hctz": {
   "state": "none",
   "finding": "No single-ingredient hydrochlorothiazide product is registered in Egypt. The generic-name search returned 50 products and every one is a fixed combination (with valsartan, olmesartan, amlodipine, bisoprolol, losartan, telmisartan or candesartan) at 12.5 or 25 mg. A trade search for 'Esidrex', the originator brand, returned no rows. So there is no Egyptian monotherapy product to use as a reference.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No single-ingredient hydrochlorothiazide product is registered in Egypt. The generic-name search returned 50 products and every one is a fixed combination (with valsartan, olmesartan, amlodipine, bisoprolol, losartan, telmisartan or candesartan) at 12.5 or 25 mg. A trade search for 'Esidrex', the originator brand, returned no rows. So there is no Egyptian monotherapy product to use as a reference.",
     "queries": [
      "generic=HYDROCHLOROTHIAZIDE (50 rows, all combinations)",
      "trade=Esidrex (0 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "HYDROCHLOROTHIAZIDE",
     "applicant": "IVAX SUB TEVA PHARMS",
     "ingredient": "HYDROCHLOROTHIAZIDE",
     "strength": "25MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "A",
     "applNo": "083177",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Approved Prior to Jan 1, 1982",
     "obStatus": "RX",
     "src": "ob",
     "note": "Two RLD rows exist for the 25 mg tablet: this generic (A083177) and HYDRODIURIL 25MG (MERCK, N011835, DISCN). The brand is discontinued while the generic row is the active RLD, which is unusual and worth knowing before citing either as 'the' reference."
    },
    "label": {
     "state": "found",
     "title": "Hydrochlorothiazide Tablets, USP (Rx only)",
     "labeler": "TEVA PHARMACEUTICALS, INC.",
     "setid": "7e03988e-4bc3-4a68-a69c-dab2d568006a",
     "published": "2026-12-14",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7e03988e-4bc3-4a68-a69c-dab2d568006a",
     "src": "dailymed",
     "note": "Manufactured by Teva Czech Industries; this is the label of the RLD applicant's product."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: none as monotherapy; 12.5 and 25 mg only inside fixed combinations",
       "US: 12.5, 25 and 50 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Corn starch",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference under this name"
       },
       {
        "n": "Dibasic calcium phosphate dihydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Iron oxide red",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Iron oxide yellow",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "Label section 11. Names only."
     },
     "physical": {
      "v": {
       "text": "25 mg: round, light orange to mottled orange, flat face, bevelled edge tablet, bisected on one side, debossed TV above the bisect and 3445 on the other side",
       "shape": "round, flat face, bevelled edge",
       "colour": "light orange to mottled orange",
       "imprint": "TV / 3445",
       "score": "bisected",
       "coat": "uncoated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottles of 100 (NDC 0480-3445-01) and 1000 (NDC 0480-3445-10)",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life and no Egyptian product exists to have a leaflet."
     },
     "storage": {
      "v": "Store at 20-25 C (68-77 F)",
      "src": "dailymed"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Hydrochlorothiazide Tablets: Apparatus 1 at 100 rpm, 0.1 N HCl, 900 mL, 60 min, UV"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "No Egyptian counterpart at all: every Egyptian hydrochlorothiazide product is a combination, so a monotherapy reference for this record exists only in the US."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Hydrochlorothiazide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "azithromycin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Zithromax",
     "api": "Azithromycin dihydrate",
     "strength": "500 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY (see conflict: the register's route field says I.V. infusion for this record)",
     "manufacturer": "Haupt Pharma Latina S.r.l (ITALY)",
     "licensor": [
      "Pfizer Italia s.r.l (ITALY)"
     ],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "34464",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/35263181184_3141123162026329.pdf",
     "note": "Applicant is Pfizer Biopharmaceuticals Egypt LLC. Storage site is an Egyptian logistics company. Price at retrieval: 1 blister of 3 tablets 160.00 EGP. The leaflet is an EDA translation of the Italian SmPC."
    },
    "usRld": {
     "state": "found",
     "trade": "ZITHROMAX",
     "applicant": "PFIZER",
     "ingredient": "AZITHROMYCIN",
     "strength": "EQ 500MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "050784",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "May 24, 2002",
     "obStatus": "RX",
     "src": "ob",
     "note": "The 250 mg tablet is a separate application (N050711, RLD Yes, AB)."
    },
    "label": {
     "state": "found",
     "title": "ZITHROMAX (azithromycin) tablet, film coated",
     "labeler": "PFIZER LABORATORIES DIV PFIZER INC",
     "setid": "db52b91e-79f7-4cc1-9564-f2eee8e31c45",
     "published": "2026-07-29",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db52b91e-79f7-4cc1-9564-f2eee8e31c45",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Zithromax 500 mg film-coated tablets; 200 mg/5 mL powder for oral suspension; 500 mg powder for injection",
       "US: Zithromax 250 and 500 mg tablets; 600 mg tablet (DISCN); oral suspension 100 and 200 mg/5 mL; injection"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Pregelatinised starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Calcium phosphate dibasic anhydrous",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Carmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Sodium lauryl sulphate 90/10 blend",
        "f": null,
        "fr": "the tool's excipient reference records no entry for this blend",
        "what": "The Zithromax labelling names the blend's two components: magnesium stearate and sodium lauryl sulphate. It prints no ratio between them, so the 90/10 in the name is not attributed to either.",
        "wsrc": "zithromax-label"
       },
       {
        "n": "Purified water",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Lactose (in the coating)",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Triacetin",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 6.1. The leaflet flags lactose monohydrate as an excipient with known effect (524.1 mg azithromycin dihydrate per tablet, equivalent to 500 mg base)."
     },
     "physical": {
      "v": {
       "text": "White to off-white, scored, modified oval film-coated tablet, approximately 17.0 x 8.5 mm, engraved ZTM 500 on one side and Pfizer on the other; the score is only to ease swallowing, not to divide equal doses",
       "shape": "modified oval",
       "colour": "white to off-white",
       "imprint": "ZTM 500 / Pfizer",
       "score": "scored (swallowing aid only)",
       "coat": "film-coated"
      },
      "src": "eda-leaflet",
      "note": "Leaflet section 3 and the register's Physical Characters field agree."
     },
     "packaging": {
      "v": "Carton box containing one opaque PVC/aluminium foil blister of 3 film-coated tablets with the leaflet",
      "src": "eda-leaflet"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register",
      "note": "The register's Shelf Life field. The leaflet's section 6.3 gives no number, only the EXP-date wording."
     },
     "storage": {
      "v": "Store below 30 C",
      "src": "eda-leaflet"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to USP' (row updated 12/22/2016).",
       "usp": "Azithromycin Tablets: Apparatus 2 at 75 rpm, phosphate buffer pH 6, 900 mL, 30 min, HPLC"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Route: the EDA register's route field for this record says 'I.V \\\\ Infusion' while its own dosage form is film-coated tablets and the pack is 3 tablets. The leaflet states an oral film-coated tablet. Both are recorded; the register's route field is the odd one out and should not be trusted for tablets.",
     "Colour and composition differ between markets: the Egyptian tablet is white to off-white with no colourant in the leaflet's list, the US tablet is pink and its label includes D&C Red No. 30 aluminium lake. Both kept."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Azithromycin dihydrate (delivers the 500 mg azithromycin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "vitamind3": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Cholecalcital 1000 IU",
     "api": "Cholecalciferol (vitamin D3)",
     "strength": "1000 IU",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Multicare Egypt for Pharmaceutical Industries",
     "licensor": [
      "Multicare Egypt for Pharmaceutical Industries (licensor holder and manufacturer are the same company)"
     ],
     "country": "Egypt",
     "regType": "Local",
     "reg": "35769",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/235484-Cholecalcital%201000%20IU.pdf",
     "note": "This is a local product, not an originator brand: no vitamin D3 1000 IU originator is registered in Egypt. Price at retrieval: 1 strip of 10 tablets 11.00 EGP. The leaflet PDF is a scan with an empty text layer."
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry: the products file has no cholecalciferol ingredient rows at all, because vitamin D3 products are dietary supplements or OTC monograph products rather than approved NDAs/ANDAs.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No drug label to use. DailyMed returns 235 cholecalciferol hits, all multivitamin products or dietary-supplement labels; none is a cholecalciferol 1000 IU finished drug product.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-register"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 1000 IU film-coated tablets (Multicare); 50000 IU tablets; 4000 IU tablets (Borg); 5000 and 10000 IU soft capsules (Marcyrl); oral drops and 100000 to 300000 IU injections from several makers",
       "US: no approved 1000 IU drug product"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "The Egyptian leaflet is a scan and no US label exists for this product, so no source lists its excipients."
     },
     "physical": {
      "v": {
       "text": "Round plain biconvex white to off-white film-coated tablets",
       "shape": "round, biconvex",
       "colour": "white to off-white",
       "imprint": null,
       "score": null,
       "coat": "film-coated"
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 Al/Al strips of 10 film-coated tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place, protected from light",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "No FDA row for this product in this tool's methods field.",
       "usp": "Cholecalciferol Tablets: Apparatus 2 at 75 rpm, 0.1% octoxynol-9 in water, 500 mL, 30 min, HPLC, protect from light"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "This record has an Egyptian product and no US reference at all. The Egyptian product is a local brand, not an originator, so calling it a reference product means 'the registered product at this strength in Egypt', not 'the innovator'."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Cholecalciferol 100,000 IU/g blend powder (10 mg of it = 1000 IU) and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "amlodipine": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Norvasc",
     "api": "Amlodipine besylate",
     "strength": "5 mg",
     "dosageForm": "Tablet",
     "route": "ORALLY",
     "manufacturer": "Viatris Egypt",
     "licensor": [
      "UPJOHN UK LIMITED (UNITED KINGDOM)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "23114",
     "mktStatus": [
      "Marketed",
      "Valid",
      "Applied for Re-Registration"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/9401016_410101519202364.pdf",
     "note": "Prices at retrieval: 1 blister of 10 tablets 54.00 EGP. A second attachment is the patient leaflet."
    },
    "usRld": {
     "state": "found",
     "trade": "NORVASC",
     "applicant": "VIATRIS",
     "ingredient": "AMLODIPINE BESYLATE",
     "strength": "EQ 5MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "019787",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Jul 31, 1992",
     "obStatus": "RX",
     "src": "ob",
     "note": "2.5 and 10 mg are the same application; 10 mg is RS Yes."
    },
    "label": {
     "state": "found",
     "title": "NORVASC (amlodipine besylate) tablet",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "7367289c-b0b0-466a-83e2-558e2985c29f",
     "published": "2025-12-10",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7367289c-b0b0-466a-83e2-558e2985c29f",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "eda-register"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Norvasc 5 mg and 10 mg tablets; Norvasc Val 5/160 and 10/160 mg combinations (all Viatris Egypt)",
       "US: Norvasc 2.5, 5 and 10 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Dibasic calcium phosphate anhydrous",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Sodium starch glycolate",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "Four excipients only. The Egyptian leaflet prints the same four in the same order, so the two markets agree here."
     },
     "physical": {
      "v": {
       "text": "White flat emerald-shaped tablet with VLE engraved on one side and NVC 5 on the other",
       "shape": "flat emerald-shaped",
       "colour": "white",
       "imprint": "VLE / NVC 5",
       "score": null,
       "coat": "uncoated"
      },
      "src": "eda-register",
      "note": "The US 5 mg tablet is a white elongated octagon engraved NORVASC and 5; the Egyptian tablet carries the older VLE/NVC 5 marking. Both are recorded, the Egyptian one in the field."
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 blisters (Al/opaque PVC/PVDC) of 10 tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own; the FDA row was updated 10/06/2008 and defers to the published method.",
       "usp": "Amlodipine Besylate Tablets: Apparatus 2 at 75 rpm, 0.01 N HCl, 500 mL, 30 min, UV; paddles covered with Teflon or made of inert material"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Appearance differs between markets: Egyptian Norvasc 5 mg is a white flat emerald-shaped tablet marked VLE/NVC 5; the US tablet is a white elongated octagon marked NORVASC/5. Composition is the same four excipients in both."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Amlodipine besylate (6.94 mg delivers 5 mg amlodipine base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "cefixime": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "SUPRAX 200 mg",
     "api": "Cefixime",
     "strength": "200 mg",
     "dosageForm": "Hard gelatin capsule",
     "route": "ORALLY",
     "manufacturer": "HIKMA SPECIALIZED PHARMACEUTICALS",
     "licensor": [
      "Hikma pharmaceutical Jordan (the register prints the country as JAPAN, which is a data error)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "18264",
     "mktStatus": [
      "Marketed",
      "Valid",
      "Applied for Re-Registration"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/18508664_814254192026733.pdf",
     "note": "Price at retrieval: 1 blister of 8 capsules 138.00 EGP. Two storage sites: HIKMA PHARMA and Pharma Overseas Trading."
    },
    "usRld": {
     "state": "found",
     "trade": "SUPRAX",
     "applicant": "LEDERLE",
     "ingredient": "CEFIXIME",
     "strength": "200MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "050621",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Apr 28, 1989",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "The US 200 mg product is a TABLET, and it is discontinued. The current US Suprax 400 mg capsule (Lupin, N203195, RLD Yes, AB) is a different strength and form."
    },
    "label": {
     "state": "found",
     "title": "CEFIXIME capsules and powder for oral suspension (Lupin Pharmaceuticals)",
     "labeler": "LUPIN PHARMACEUTICALS, INC.",
     "setid": "6d68dbd9-7d75-4ff1-91db-79ff8ae879ec",
     "published": "2026-01-01",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6d68dbd9-7d75-4ff1-91db-79ff8ae879ec",
     "src": "dailymed",
     "note": "Lupin holds the current US Suprax NDA but this label is issued as generic cefixime; it covers 400 mg capsules only, not 200 mg."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Hard gelatin capsule, oral",
      "src": "eda-register"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Suprax 200 mg and 400 mg hard capsules; 100 mg/5 mL granules for oral suspension",
       "US: cefixime capsules 400 mg; oral suspension 100 and 200 mg/5 mL; the 200 and 400 mg tablets are discontinued"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Carmellose calcium (carboxymethylcellulose calcium)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference under this name"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Colloidal silicon dioxide (Aerosil 200)",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Azorubine (carmoisine)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Indigotine (FD&C Blue 2)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Gelatin",
        "f": "Shell / capsule material",
        "fs": "excref"
       },
       {
        "n": "Shellac, propylene glycol, sodium hydroxide, povidone (capsule ink)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference for the ink blend"
       }
      ],
      "src": "eda-leaflet",
      "statedFor": "400 mg capsule",
      "note": "The Egyptian leaflet prints the capsule fill and shell composition for the 400 mg capsule, not separately for the 200 mg capsule, and the US label covers 400 mg capsules as well. Recorded with that limitation rather than assumed to be identical."
     },
     "physical": {
      "v": {
       "text": "Hard gelatin capsule with a yellow cap and a white body, containing white to yellowish-white fine granular powder",
       "shape": "capsule",
       "colour": "yellow cap, white body",
       "imprint": null,
       "score": null,
       "coat": null
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing one blister (Al/transparent PVDC) of 8 hard gelatin capsules with the leaflet; a 50-blister pack also exists",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions for the capsule. The FDA database row for cefixime capsules was updated 08/15/2013 and publishes a recommended method without conditions in this tool's copy; the tablet row says 'Refer to FDA's Dissolution Guidance, 2018'.",
       "usp": "Cefixime Tablets: Apparatus 1 at 100 rpm, potassium phosphate buffer pH 7.2, 900 mL, 45 min, UV; no USP row for the capsule"
      },
      "src": "usp-diss",
      "note": "The USP row is for tablets. This record is a capsule, so the tablet method is context, not a method for it."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Form mismatch across markets: Egypt's 200 mg cefixime is a capsule, the US 200 mg was a tablet and is discontinued. The composition recorded is the one printed for the 400 mg capsule in both markets.",
     "Register data error: the licensor's country is printed as JAPAN for a Jordanian company."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Cefixime trihydrate (224 mg delivers 200 mg cefixime, anhydrous)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "cefuroxime": {
   "state": "none",
   "finding": "No cefuroxime axetil 250 mg tablet is registered in Egypt. The whole market returns 6 products: the only oral film-coated tablet is ZIMOCEFOX 500 mg (BIOMED), 250 mg exists only as a powder for oral suspension (ZIMOCEFOX 250 mg), and the rest are injections. A trade search for Zinnat, the originator brand, returns nothing, so no originator product is registered either.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No cefuroxime axetil 250 mg tablet is registered in Egypt. The whole market returns 6 products: the only oral film-coated tablet is ZIMOCEFOX 500 mg (BIOMED), 250 mg exists only as a powder for oral suspension (ZIMOCEFOX 250 mg), and the rest are injections. A trade search for Zinnat, the originator brand, returns nothing, so no originator product is registered either.",
     "queries": [
      "trade=Zinnat (0 rows)",
      "generic=CEFUROXIME (6 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "CEFTIN",
     "applicant": "GLAXOSMITHKLINE",
     "ingredient": "CEFUROXIME AXETIL",
     "strength": "EQ 250MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "050605",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Dec 28, 1987",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "125 and 500 mg are the same application; all three strengths are DISCN."
    },
    "label": {
     "state": "found_other_manufacturer",
     "title": "Cefuroxime Axetil Tablets USP",
     "labeler": "AUROBINDO PHARMA LIMITED",
     "setid": "faef39e9-d793-4191-a728-310f6fab759d",
     "published": "2024-05-01",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=faef39e9-d793-4191-a728-310f6fab759d",
     "src": "dailymed",
     "note": "The Ceftin label is no longer published in DailyMed. This is a current US manufacturer's label for the same product and strength, not the RLD's own label, and it is tagged as such."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 500 mg film-coated tablets only; 250 mg as powder for oral suspension",
       "US: cefuroxime axetil tablets 125, 250 and 500 mg (all DISCN); oral suspension"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hydrogenated vegetable oil",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade"
       },
       {
        "n": "Sodium lauryl sulfate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "From the US manufacturer's label; there is no Egyptian 250 mg product to compare against."
     },
     "physical": {
      "v": {
       "text": "250 mg: white to off-white, film-coated, capsule-shaped tablet with A33 debossed on one side and plain on the other",
       "shape": "capsule-shaped",
       "colour": "white to off-white",
       "imprint": "A33",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottles of 20 (NDC 65862-699-20) and 60",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "No Egyptian product at this strength and the US label states no shelf life."
     },
     "storage": {
      "v": null,
      "reason": "Not captured from the US label in this pass, and there is no Egyptian product."
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to USP' (row updated 07/25/2007).",
       "usp": "Cefuroxime Axetil Tablets: Apparatus 2 at 55 rpm, 0.07 N HCl, 900 mL, 15 and 45 min, UV"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The Egyptian market has no 250 mg cefuroxime axetil tablet at all, so this record's Egyptian side is empty by fact and its US side rests on a discontinued RLD plus a current manufacturer's label."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Cefuroxime axetil and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "levofloxacin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Tavanic",
     "api": "Levofloxacin hemihydrate",
     "strength": "500 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Sanofi-Egypt",
     "licensor": [
      "Sanofi-Aventis Deutschland GmbH (GERMANY)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "20363",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/49244754_1514913572026565.pdf",
     "note": "Price at retrieval: 1 blister of 5 tablets 192.00 EGP. Each tablet contains 512.46 mg levofloxacin hemihydrate, equivalent to 500 mg levofloxacin."
    },
    "usRld": {
     "state": "found",
     "trade": "LEVAQUIN",
     "applicant": "JANSSEN PHARMS",
     "ingredient": "LEVOFLOXACIN",
     "strength": "500MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020634",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Dec 20, 1996",
     "obStatus": "DISCN",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No Levaquin label in DailyMed: a search for 'levaquin' returns no SPL under Janssen. The RLD's own label is not published there, and no other manufacturer's label was substituted for it.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Tavanic 500 mg film-coated tablets and a 500 mg solution for infusion",
       "US: Levaquin 250, 500 and 750 mg tablets (all DISCN); oral solution; injection"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Sodium stearyl fumarate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Macrogol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Yellow ferric oxide (E 172)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Red ferric oxide (E 172)",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "Patient leaflet, 'What Tavanic tablets contain'. Names only."
     },
     "physical": {
      "v": {
       "text": "Beige-rose, oblong, biconvex, film-coated tablets with a score line on both sides (divisible into equal doses)",
       "shape": "oblong, biconvex",
       "colour": "beige-rose",
       "imprint": null,
       "score": "score line on both sides",
       "coat": "film-coated"
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing 1 transparent Al/PVC blister of 5 tablets, heat-seal lacquered, with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "No USP row for levofloxacin tablets in this tool's methods field"
      },
      "src": "fda-diss",
      "note": "So there is no published method and medium to record for this record, only the statement that FDA sets none."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "No US label was available, so every field here comes from one source, the Egyptian leaflet and register. There is nothing to cross-check against."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Levofloxacin, as the hemihydrate (512 mg delivers 500 mg levofloxacin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "clarithromycin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Klacid 500 mg",
     "api": "Clarithromycin",
     "strength": "500 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Kahira Pharmaceuticals and Chemical Industries; Global Advanced Pharmaceuticals (GAP)",
     "licensor": [],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "21844",
     "mktStatus": [
      "Marketed",
      "Valid",
      "Applied for Re-Registration"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/124351436_141259252025123.pdf",
     "note": "Abbott Scientific Office is the applicant, but the register has no Licensor Holder row for this product. Price at retrieval: 1 pack of 2 strips of 7 tablets 257.00 EGP."
    },
    "usRld": {
     "state": "found",
     "trade": "BIAXIN",
     "applicant": "ABBVIE",
     "ingredient": "CLARITHROMYCIN",
     "strength": "500MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "050662",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Oct 31, 1991",
     "obStatus": "DISCN",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No Biaxin label in DailyMed: a search for 'biaxin' returns no SPL under AbbVie. No other manufacturer's label was substituted.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Klacid range): 250 mg and 500 mg film-coated tablets; 500 mg modified-release tablets; 125 and 250 mg/5 mL granules; 500 mg lyophilised powder for infusion",
       "US: Biaxin 250 and 500 mg tablets (DISCN); Biaxin XL 500 mg (DISCN); granules"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Povidone K29-32",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Stearic acid",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Sorbitan monooleate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Propylene glycol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 6.1, KLACID 500 mg coated tablets: core and coating listed separately. The 250 mg tablet's list differs slightly (it also names quinoline yellow and sorbic acid), so only the 500 mg list is recorded here."
     },
     "physical": {
      "v": {
       "text": "Pale yellow ovaloid biconvex film-coated tablet with the Abbott logo on one side",
       "shape": "ovaloid, biconvex",
       "colour": "pale yellow",
       "imprint": "Abbott logo",
       "score": null,
       "coat": "film-coated"
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing 2 strips (Al/transparent PVC) of 7 film-coated tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C in a dry place, protected from light",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to USP' (row updated 07/25/2007).",
       "usp": "Clarithromycin Tablets: Apparatus 2 at 50 rpm, acetate buffer pH 5, 900 mL, 30 min, HPLC"
      },
      "src": "fda-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "No US label was available, so this record rests on the Egyptian leaflet and register alone."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Clarithromycin and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "doxycycline": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Vibramycin",
     "api": "Doxycycline hyclate",
     "strength": "100 mg",
     "dosageForm": "Hard gelatin capsule",
     "route": "ORALLY",
     "manufacturer": "Viatris Egypt",
     "licensor": [
      "Pfizer Limited (UNITED KINGDOM)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "18050",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/15820464_109654162024488.pdf",
     "note": "Applicant is Pfizer Biopharmaceuticals Egypt LLC; manufacturer and packager are Viatris Egypt. Price at retrieval: 1 pack of 2 blisters of 5 capsules 65.00 EGP."
    },
    "usRld": {
     "state": "found",
     "trade": "VIBRAMYCIN",
     "applicant": "PFIZER",
     "ingredient": "DOXYCYCLINE HYCLATE",
     "strength": "EQ 100MG BASE",
     "dfRoute": "CAPSULE;ORAL",
     "applType": "N",
     "applNo": "050007",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Approved Prior to Jan 1, 1982",
     "obStatus": "DISCN",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No Vibramycin label in DailyMed: a search for 'vibramycin' returns no SPL under Pfizer. No other manufacturer's label was substituted.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Hard gelatin capsule, oral",
      "src": "eda-leaflet",
      "note": "The record is a 100 mg capsule only after the split. The tool-built tablet formula is going away, so nothing in this block describes a tablet."
     },
     "availableStrengths": {
      "v": [
       "Egypt: Vibramycin 100 mg hard gelatin capsules",
       "US: Vibramycin 50 and 100 mg capsules (both DISCN)"
      ],
      "src": "eda-register",
      "note": "Capsule strengths only. The US also has doxycycline hyclate tablets and delayed-release products, which are a different product and are not recorded here."
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Gelatin",
        "f": "Shell / capsule material",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Quinoline yellow",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Ponceau red",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Brilliant blue",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Corn starch",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference under this name"
       },
       {
        "n": "Alginic acid",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Sodium lauryl sulfate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet 'Inert ingredients' for the capsule formulation. The leaflet also warns that the product contains lactose."
     },
     "physical": {
      "v": {
       "text": "Hard gelatin capsule with a dark green cap and body containing a yellow powder",
       "shape": "capsule",
       "colour": "dark green",
       "imprint": null,
       "score": null,
       "coat": null
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing 2 blisters (Al foil/clear transparent PVC) of 5 hard gelatin capsules with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions of its own. The FDA database row says 'Refer to FDA's Dissolution Guidance, 2018' (row updated 07/02/2020).",
       "usp": "Doxycycline Hyclate Capsules: Apparatus 2 at 75 rpm, water, 900 mL, 30 min, UV, 4.5 cm between blade and vessel bottom"
      },
      "src": "fda-diss",
      "note": "The tablet row in the same database runs 90 min; this record is a capsule, so the 30 min capsule row is the one recorded."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "No US label was available, so this record rests on the Egyptian leaflet and register alone."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Doxycycline hyclate (115 mg delivers 100 mg doxycycline base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "capsuleOnly": "This ref block describes the Egyptian Vibramycin 100 mg capsule product and the US capsule RLD. Nothing in it was attached to the tool-built tablet formula that is being removed: composition comes from the Egyptian capsule leaflet inert-ingredients list, physical description is the capsule, and the dissolution row is the capsule row."
   }
  },
  "bisoprolol": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Concor 5mg",
     "api": "Bisoprolol fumarate",
     "strength": "5 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Amoun Pharmaceutical Company",
     "licensor": [
      "Merck Healthcare Germany GmbH (GERMANY)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "23899",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/20870516_1014649202026939.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "ZEBETA",
     "applicant": "TEVA BRANDED PHARM",
     "ingredient": "BISOPROLOL FUMARATE",
     "strength": "5MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "019982",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Jul 31, 1992",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "Zebeta is the US RLD; the Merck originator brand Concor was never the US reference product."
    },
    "label": {
     "state": "found_other_manufacturer",
     "title": "Bisoprolol Fumarate Tablets, USP",
     "labeler": "SUN PHARMACEUTICAL INDUSTRIES, INC.",
     "setid": "7556f457-c4d3-49d6-b383-0ade6d489091",
     "published": "2026-10-19",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7556f457-c4d3-49d6-b383-0ade6d489091",
     "src": "dailymed",
     "note": "Zebeta's own label is no longer published in DailyMed. This is a current US manufacturer's label for the same product and strength, not the RLD's."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Concor 2.5, 5 and 10 mg film-coated tablets; Concor AMLO and Concor plus combinations",
       "US: Zebeta 5 and 10 mg tablets (DISCN); bisoprolol fumarate 5 and 10 mg generics"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal anhydrous silica",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Maize starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Calcium hydrogen phosphate anhydrous",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Iron oxide yellow",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Dimethicone 100",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Macrogol 400",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 6.1 for Concor 5 and 10 mg. The 10 mg tablet adds iron oxide red."
     },
     "physical": {
      "v": {
       "text": "Light yellow biconvex heart-shaped film-coated tablet, scored on both sides",
       "shape": "heart-shaped, biconvex",
       "colour": "light yellow",
       "imprint": null,
       "score": "scored on both sides",
       "coat": "film-coated"
      },
      "src": "eda-register",
      "note": "The US 5 mg tablet is pinkish purple to purple, round, debossed H14, so the two products do not look alike."
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 strips (Al/colourless transparent PVC) of 10 film-coated tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "48 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 25 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for bisoprolol in this pass.",
       "usp": "Bisoprolol Fumarate Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss",
      "note": "Marked as not re-read rather than restated from memory."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Appearance and composition differ: the Egyptian tablet is light yellow, heart-shaped and scored, built on maize starch and calcium hydrogen phosphate; the US 5 mg tablet is pinkish purple, round, debossed H14 and coloured with FD&C red 40 and blue 2."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Bisoprolol fumarate (the 5 mg claim is the salt, not the free base) and the claim is 5; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "carvedilol": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Dilatrend 25 mg",
     "api": "Carvedilol",
     "strength": "25 mg",
     "dosageForm": "Tablet",
     "route": "ORALLY",
     "manufacturer": "Delpharm Milano S.r.l (ITALY)",
     "licensor": [
      "Cheplapharm Arzneimittel GmbH (GERMANY)"
     ],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "18846",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "",
     "note": "The register's Physical Characters field contains only 'x' and its Storage Conditions field only ' C', so both are missing on the register page itself. No leaflet PDF is attached to this registration."
    },
    "usRld": {
     "state": "found",
     "trade": "COREG",
     "applicant": "WAYLIS THERAP",
     "ingredient": "CARVEDILOL",
     "strength": "25MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020297",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Sep 14, 1995",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "COREG (carvedilol) tablet, film coated",
     "labeler": "WAYLIS THERAPEUTICS LLC",
     "setid": "07c619c6-4a0c-445e-94fa-664a54f68a39",
     "published": "2026-12-23",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c619c6-4a0c-445e-94fa-664a54f68a39",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "eda-register"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Dilatrend 25 mg tablets (the only registration under this brand)",
       "US: Coreg 3.125, 6.25, 12.5 and 25 mg film-coated tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Lactose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade"
       },
       {
        "n": "Polysorbate 80",
        "f": null,
        "fr": "the tool's reference records it only as 'Preservative', a different product context"
       },
       {
        "n": "Povidone",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Sucrose",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "US Coreg label. The Egyptian registration has no leaflet, so its own composition is not recorded."
     },
     "physical": {
      "v": {
       "text": "25 mg: white, oval, film-coated tablet engraved 4142 and WP",
       "shape": "oval",
       "colour": "white",
       "imprint": "4142 / WP",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed",
      "note": "This is the US Coreg tablet. The Egyptian product's appearance is not recorded anywhere readable: the register field says only 'x'."
     },
     "packaging": {
      "v": "Egypt: carton box containing 3 strips of 10 tablets with the leaflet. US: bottles of 100 (NDC 80725-142-20)",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "48 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store below 30 C",
      "src": "dailymed",
      "note": "The Egyptian register's storage field is empty (' C'), so the US label's storage is recorded instead and labelled as such."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for carvedilol in this pass.",
       "usp": "Carvedilol Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The Egyptian register page for this product is partly blank: physical description 'x', storage ' C', and no leaflet. Those fields come from the US Coreg label instead, and the record says which is which."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Carvedilol and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "enalapril": {
   "state": "none",
   "finding": "No 10 mg enalapril product under the originator brand. Renitec is registered only at 20 mg (Global NAPI Pharmaceuticals). Single-ingredient enalapril maleate 10 mg is registered by GNP (PRES 10 mg), Apex (Ezapril 10 mg) and El Obour Modern (PRESSLIGHT 10 mg), so the strength exists but no originator product does.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No 10 mg enalapril product under the originator brand. Renitec is registered only at 20 mg (Global NAPI Pharmaceuticals). Single-ingredient enalapril maleate 10 mg is registered by GNP (PRES 10 mg), Apex (Ezapril 10 mg) and El Obour Modern (PRESSLIGHT 10 mg), so the strength exists but no originator product does.",
     "queries": [
      "trade=Renitec (1 row, 20 mg only)",
      "generic=ENALAPRIL (20 rows, 8 single-ingredient)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "VASOTEC",
     "applicant": "BAUSCH",
     "ingredient": "ENALAPRIL MALEATE",
     "strength": "10MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "018998",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Dec 24, 1985",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "VASOTEC (enalapril maleate) Tablets",
     "labeler": "BAUSCH HEALTH US LLC",
     "setid": "39631f1f-5d19-43c1-b504-bf56d991ed97",
     "published": "2026-01-28",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=39631f1f-5d19-43c1-b504-bf56d991ed97",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Renitec 20 mg; single-ingredient enalapril 10 mg and 20 mg from GNP, Apex, El Obour and others; several enalapril combinations",
       "US: Vasotec 2.5, 5, 10 and 20 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Lactose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Sodium bicarbonate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Iron oxides (10 mg and 20 mg tablets only)",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "The label states the iron oxides are present in the 10 and 20 mg tablets, so they apply to this record."
     },
     "physical": {
      "v": null,
      "reason": "The label's how-supplied table gives the 10 mg tablet description, but that row was not captured in this pass and the Egyptian 10 mg products are other manufacturers', so no description is claimed."
     },
     "packaging": {
      "v": "US: bottles of 30 and 90 with desiccant, per the how-supplied table",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The US label states none and there is no Egyptian originator product at this strength to have a register shelf life."
     },
     "storage": {
      "v": null,
      "reason": "Not captured from the label in this pass and no Egyptian product at this strength."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for enalapril in this pass.",
       "usp": "Enalapril Maleate Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The originator brand is registered in Egypt only at 20 mg, so a 10 mg record has a US reference and no Egyptian reference product."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Enalapril maleate (the 10 mg claim is the salt, not the free base) and the claim is 10; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "valsartan": {
   "state": "none",
   "finding": "No valsartan originator product. A trade search for Diovan returns nothing. Single-ingredient valsartan is registered only as local brands: Pressval 40, 80 and 320 mg (Next pharma) and Disartan 320 mg (GNP); the rest of the 50 products are combinations with hydrochlorothiazide and/or amlodipine.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No valsartan originator product. A trade search for Diovan returns nothing. Single-ingredient valsartan is registered only as local brands: Pressval 40, 80 and 320 mg (Next pharma) and Disartan 320 mg (GNP); the rest of the 50 products are combinations with hydrochlorothiazide and/or amlodipine.",
     "queries": [
      "trade=Diovan (0 rows)",
      "generic=VALSARTAN (50 rows, 5 single-ingredient)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "DIOVAN",
     "applicant": "NOVARTIS",
     "ingredient": "VALSARTAN",
     "strength": "80MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "021283",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Jul 18, 2001",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "DIOVAN (valsartan) tablet",
     "labeler": "NOVARTIS PHARMACEUTICALS CORPORATION",
     "setid": "5ddba454-f3e6-43c2-a7a6-58365d297213",
     "published": "2026-08-13",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5ddba454-f3e6-43c2-a7a6-58365d297213",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: single-ingredient valsartan 40, 80 and 320 mg (local brands only); many fixed combinations",
       "US: Diovan 40, 80, 160 and 320 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl methylcellulose (hypromellose)",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Iron oxides (yellow, black and/or red)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol 8000",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference for this grade"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "The label words the iron oxides as 'yellow, black and/or red', so which ones are in the 80 mg tablet is not stated beyond its pale red colour."
     },
     "physical": {
      "v": {
       "text": "80 mg: pale red, almond-shaped film-coated tablet",
       "shape": "almond-shaped",
       "colour": "pale red",
       "imprint": null,
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed",
      "note": "The label's dosage-forms section is the source; the debossed code for the 80 mg tablet was cut off in this pass and is not claimed."
     },
     "packaging": {
      "v": "US: bottles of 30 and 90",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The US label states none and Egypt registers no originator product at this strength."
     },
     "storage": {
      "v": null,
      "reason": "Not captured from the label in this pass."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for valsartan in this pass.",
       "usp": "Valsartan Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "No Egyptian originator product: valsartan monotherapy in Egypt is local-brand only, so the reference product for this record exists only in the US."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Valsartan and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "glimepiride": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Amaryl 2mg",
     "api": "Glimepiride",
     "strength": "2 mg",
     "dosageForm": "Tablet",
     "route": "ORALLY",
     "manufacturer": "Sanofi (Egypt)",
     "licensor": [
      "Sanofi-Aventis Deutschland GmbH (GERMANY)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "19397",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/34454756_2110102122024929.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "AMARYL",
     "applicant": "SANOFI AVENTIS US",
     "ingredient": "GLIMEPIRIDE",
     "strength": "2MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020496",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Nov 30, 1995",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "1, 2 and 4 mg are the same application and all three are DISCN."
    },
    "label": {
     "state": "found_other_manufacturer",
     "title": "Glimepiride Tablets, USP",
     "labeler": "ACCORD HEALTHCARE INC",
     "setid": "9b74fbac-9e04-4927-9981-1e3dace89c6d",
     "published": "2026-12-04",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b74fbac-9e04-4927-9981-1e3dace89c6d",
     "src": "dailymed",
     "note": "Amaryl's own US label is no longer published in DailyMed; this is a current manufacturer's label for the same product and strength."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "eda-register"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Amaryl 1, 2, 3 and 4 mg tablets; Amaryl M 2 mg/500 mg combination",
       "US: Amaryl 1, 2 and 4 mg tablets (DISCN); glimepiride generics"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Sodium starch glycolate grade A",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Povidone (polyvinylpyrrolidone 250000)",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose PH101",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Purified water",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Yellow ferric oxide (E 172)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Indigo carmine aluminium lake (E 132)",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet for Amaryl. The leaflet states that the 2 mg tablet carries yellow ferric oxide and indigo carmine, which is what makes it green. The US Accord label lists ferric oxide yellow and FD&C blue 2 lake for the same strength, so the two agree."
     },
     "physical": {
      "v": {
       "text": "Green oblong biplane tablet with a score line on both sides, engraved NMN on one side of the line and the Hoechst logo on the other",
       "shape": "oblong, biplane",
       "colour": "green",
       "imprint": "NMN / Hoechst logo",
       "score": "scored on both sides",
       "coat": "uncoated"
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 strips (Al/colourless transparent PVC) of 10 tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for glimepiride in this pass.",
       "usp": "Glimepiride Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Composition agrees between markets; appearance does not: the Egyptian 2 mg is a green oblong biplane tablet marked NMN with the Hoechst logo, the US generic is a green oval marked AHI 2."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Glimepiride and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "sitagliptin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Januvia 100 mg",
     "api": "Sitagliptin phosphate monohydrate",
     "strength": "100 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Organon Pharma (UK) Ltd",
     "licensor": [
      "Merck Sharp and Dohme B.V. (The Netherlands)"
     ],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "26006",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/177410000_31131010192024957.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "JANUVIA",
     "applicant": "MSD",
     "ingredient": "SITAGLIPTIN PHOSPHATE",
     "strength": "EQ 100MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "021995",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "Oct 16, 2006",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "JANUVIA (sitagliptin) tablet, film coated",
     "labeler": "MERCK SHARP & DOHME LLC",
     "setid": "f85a48d0-0407-4c50-b0fa-7673a160bf01",
     "published": "2026-12-09",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f85a48d0-0407-4c50-b0fa-7673a160bf01",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Januvia 50 mg and 100 mg film-coated tablets",
       "US: Januvia 25, 50 and 100 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Calcium hydrogen phosphate (dibasic calcium phosphate anhydrous)",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Sodium stearyl fumarate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Propyl gallate (US label only)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Polyvinyl alcohol, polyethylene glycol, talc, titanium dioxide, red iron oxide, yellow iron oxide (US film coat)",
        "f": null,
        "fr": "the US label names the coat ingredients without functions; the Egyptian leaflet does not list a coat composition at all"
       }
      ],
      "src": "eda-leaflet",
      "note": "The Egyptian leaflet prints the core excipients only. The US label adds propyl gallate and names the film-coat ingredients, so the two lists are kept side by side rather than merged."
     },
     "physical": {
      "v": {
       "text": "Beige, round, biconvex film-coated tablet engraved 277 on one side and plain on the other",
       "shape": "round, biconvex",
       "colour": "beige",
       "imprint": "277",
       "score": null,
       "coat": "film-coated"
      },
      "src": "eda-register",
      "note": "Register and US label describe the same beige round 277 tablet."
     },
     "packaging": {
      "v": "Carton box containing 2 blisters (Al/opaque PVC/PE/PVDC) of 14 tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at or below 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for sitagliptin in this pass.",
       "usp": "Sitagliptin Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Composition differs between sources: the US label adds propyl gallate to the core and names a polyvinyl alcohol film coat; the Egyptian leaflet lists the core only, without propyl gallate. Both kept."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Sitagliptin phosphate monohydrate (128.5 mg delivers 100 mg sitagliptin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "empagliflozin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Jardiance",
     "api": "Empagliflozin",
     "strength": "10 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Rottendorf Pharma GmbH (GERMANY)",
     "licensor": [
      "Boehringer Ingelheim International GmbH (GERMANY)"
     ],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "31479",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/15928858164_813819362023980.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "JARDIANCE",
     "applicant": "BOEHRINGER INGELHEIM",
     "ingredient": "EMPAGLIFLOZIN",
     "strength": "10MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "204629",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Aug 1, 2014",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "JARDIANCE (empagliflozin) tablet, film coated",
     "labeler": "BOEHRINGER INGELHEIM PHARMACEUTICALS, INC.",
     "setid": "faf3dd6a-9cd0-39c2-0d2e-232cb3f67565",
     "published": "2026-11-13",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=faf3dd6a-9cd0-39c2-0d2e-232cb3f67565",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Jardiance 10 mg and 25 mg film-coated tablets",
       "US: Jardiance 10 and 25 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Colloidal anhydrous silica",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide (E171)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Macrogol 400",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference for this grade"
       },
       {
        "n": "Iron oxide yellow (E172)",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "The Egyptian leaflet and the US label give the same core and coat lists, in the same order."
     },
     "physical": {
      "v": {
       "text": "Pale yellow, round, biconvex, bevel-edged film-coated tablet debossed S10 on one side and the Boehringer Ingelheim company symbol on the other",
       "shape": "round, biconvex, bevel-edged",
       "colour": "pale yellow",
       "imprint": "S10 / BI symbol",
       "score": null,
       "coat": "film-coated"
      },
      "src": "eda-register",
      "note": "Register and US label agree."
     },
     "packaging": {
      "v": "Carton box containing 3 colourless transparent blisters (Al/PVC) of 10 tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for empagliflozin in this pass.",
       "usp": "Empagliflozin Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Empagliflozin and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "ketoprofen": {
   "state": "none",
   "finding": "No ketoprofen 100 mg plain tablet and no originator product at that strength. Profenid is registered only as Bi-profenid 75 mg; ketoprofen 100 mg exists in Egypt only as GESIFAST SR, a sustained-release film-coated tablet (NAPCO). The rest of the 50 products are 25, 50 and 150 mg tablets, injections, syrups, gels and dexketoprofen products.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No ketoprofen 100 mg plain tablet and no originator product at that strength. Profenid is registered only as Bi-profenid 75 mg; ketoprofen 100 mg exists in Egypt only as GESIFAST SR, a sustained-release film-coated tablet (NAPCO). The rest of the 50 products are 25, 50 and 150 mg tablets, injections, syrups, gels and dexketoprofen products.",
     "queries": [
      "trade=Profenid (1 row, Bi-profenid 75 mg)",
      "generic=KETOPROFEN (50 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "No US ketoprofen 100 mg tablet. The US products are ORUDIS capsules 25, 50 and 75 mg (DISCN) and ORUVAIL extended-release capsules 100, 150 and 200 mg (DISCN). There is no 100 mg immediate-release tablet, so no RLD or TE code matches this record's form and strength.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "DailyMed has ketoprofen capsules only (Orudis and generics, 20 SPLs); none is a 100 mg tablet and none is the Oruvail 100 mg extended-release capsule.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No 100 mg immediate-release tablet exists in either market, so no form is claimed for this record."
     },
     "availableStrengths": {
      "v": [
       "Egypt: 25, 50, 100 (sustained release only), 150 and 200 mg oral products; injections; topical gel",
       "US: Orudis 25, 50 and 75 mg capsules; Oruvail 100, 150 and 200 mg extended-release capsules (all DISCN)"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No product of this form and strength in either market to have a label."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for ketoprofen in this pass.",
       "usp": "Ketoprofen Capsules: this tool's methods field holds a capsule row; no tablet row"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The 100 mg strength exists only as a sustained-release product in Egypt and only as an extended-release capsule in the US, so this record has no immediate-release reference anywhere."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Ketoprofen and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "celecoxib": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Celebrex 200 mg",
     "api": "Celecoxib",
     "strength": "200 mg",
     "dosageForm": "Hard gelatin capsule",
     "route": "ORALLY",
     "manufacturer": "Viatris Egypt",
     "licensor": [
      "Viatris Pharma GmbH (GERMANY)"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "20704",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/55300700_710556232025361.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "CELEBREX",
     "applicant": "UPJOHN",
     "ingredient": "CELECOXIB",
     "strength": "200MG",
     "dfRoute": "CAPSULE;ORAL",
     "applType": "N",
     "applNo": "020998",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Dec 31, 1998",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "CELEBREX (celecoxib) capsule",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "2d6675e4-5859-4be2-8037-a20ce9f707aa",
     "published": "2025-12-18",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2d6675e4-5859-4be2-8037-a20ce9f707aa",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Hard gelatin capsule, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Celebrex 100, 200 and 400 mg hard capsules",
       "US: Celebrex 50, 100, 200 and 400 mg capsules"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Edible inks",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Gelatin",
        "f": "Shell / capsule material",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Povidone",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Sodium lauryl sulfate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "dailymed",
      "note": "US label; the Egyptian leaflet carries the same list for the capsules."
     },
     "physical": {
      "v": {
       "text": "200 mg: white capsule with a gold ink band, marked 7767 on the cap and 200 on the body, containing white powder",
       "shape": "capsule",
       "colour": "white with gold ink band",
       "imprint": "7767 / 200",
       "score": null,
       "coat": null
      },
      "src": "eda-register",
      "note": "Register and US label agree on the 200 mg marking."
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 blisters (Al/colourless PVC) of 5 hard gelatin capsules with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for celecoxib in this pass.",
       "usp": "Celecoxib Capsules: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Celecoxib and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "esomeprazole": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "NEXIUM",
     "api": "Esomeprazole magnesium trihydrate",
     "strength": "20 mg",
     "dosageForm": "Gastro-resistant tablet",
     "route": "ORALLY",
     "manufacturer": "AstraZeneca Egypt for Pharmaceutical Industries",
     "licensor": [],
     "country": "Egypt",
     "regType": "Bulk",
     "reg": "24210",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "",
     "note": "The register's Physical Characters field says only 'gastro resistant tablets' and its Storage Conditions field only ' C'; no leaflet PDF is attached to this registration. The registration type is Bulk."
    },
    "usRld": {
     "state": "found",
     "trade": "NEXIUM",
     "applicant": "ASTRAZENECA",
     "ingredient": "ESOMEPRAZOLE MAGNESIUM",
     "strength": "EQ 20MG BASE",
     "dfRoute": "CAPSULE, DELAYED REL PELLETS;ORAL",
     "applType": "N",
     "applNo": "021153",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Feb 20, 2001",
     "obStatus": "RX",
     "src": "ob",
     "note": "The US RLD at 20 mg is a delayed-release CAPSULE of enteric-coated pellets, not a tablet."
    },
    "label": {
     "state": "found",
     "title": "NEXIUM (esomeprazole magnesium) delayed-release capsule",
     "labeler": "ASTRAZENECA PHARMACEUTICALS LP",
     "setid": "f4853677-1622-4037-688b-fdf533a11d96",
     "published": "2026-04-13",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f4853677-1622-4037-688b-fdf533a11d96",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Gastro-resistant tablet, oral (Egyptian product)",
      "src": "eda-register"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Nexium 20 mg and 40 mg gastro-resistant tablets",
       "US: Nexium 20 and 40 mg delayed-release capsules; 2.5 to 40 mg packets for delayed-release oral suspension; Nexium 24HR 20 mg OTC capsules and tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Glyceryl monostearate 40-55",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Methacrylic acid copolymer type C",
        "f": "Enteric coat polymer",
        "fs": "excref"
       },
       {
        "n": "Polysorbate 80",
        "f": null,
        "fr": "the tool's reference records it only as 'Preservative', a different product context"
       },
       {
        "n": "Sugar spheres",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Triethyl citrate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Gelatin and colourants (capsule shell)",
        "f": "Shell / capsule material",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "statedFor": "delayed-release capsule",
      "note": "This is the US capsule's composition. The Egyptian product is a gastro-resistant TABLET and its own composition is not recorded: the registration has no leaflet and the register states no composition. The two are not interchangeable."
     },
     "physical": {
      "v": {
       "text": "20 mg: opaque, hard gelatin, amethyst-coloured capsule with two radial bars in yellow on the cap and NEXIUM 20 mg in yellow on the body",
       "shape": "capsule",
       "colour": "amethyst",
       "imprint": "NEXIUM 20 mg",
       "score": null,
       "coat": null
      },
      "src": "dailymed",
      "statedFor": "delayed-release capsule",
      "note": "The Egyptian tablet's appearance is not recorded: the register says only 'gastro resistant tablets'."
     },
     "packaging": {
      "v": "US: unit-of-use bottles of 30 and bottles of 90 (NDC 0186-5020-31 and -54)",
      "src": "dailymed",
      "statedFor": "delayed-release capsule"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register",
      "note": "The register's Shelf Life field for the Egyptian tablet."
     },
     "storage": {
      "v": null,
      "reason": "The Egyptian register's storage field is empty (' C') and the US label's storage line was not captured in this pass, so nothing is claimed."
     },
     "dissolution": {
      "v": null,
      "reason": "This tool's methods field holds no method for esomeprazole in either database; not re-checked in this pass."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Dosage form differs across markets: Egypt registers a gastro-resistant tablet, the US RLD is a delayed-release capsule of enteric-coated pellets. The composition and physical fields here are the capsule's and are tagged 'statedFor: delayed-release capsule'. They must not be read as the Egyptian tablet's composition."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Esomeprazole magnesium trihydrate (22.4 mg delivers 20 mg esomeprazole base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "pantoprazole": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Controloc 40mg",
     "api": "Pantoprazole sodium sesquihydrate",
     "strength": "40 mg",
     "dosageForm": "Gastro-resistant tablet",
     "route": "ORALLY",
     "manufacturer": "Takeda GmbH, Oranienburg (GERMANY)",
     "licensor": [
      "Takeda GmbH, Konstanz (GERMANY)"
     ],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "19449",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/35263514_13965312024514.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "PROTONIX",
     "applicant": "WYETH PHARMS",
     "ingredient": "PANTOPRAZOLE SODIUM",
     "strength": "EQ 40MG BASE",
     "dfRoute": "TABLET, DELAYED RELEASE;ORAL",
     "applType": "N",
     "applNo": "020987",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Feb 2, 2000",
     "obStatus": "DISCN",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "PROTONIX delayed-release (pantoprazole sodium) tablet",
     "labeler": "WYETH PHARMACEUTICALS LLC",
     "setid": "08098cb2-c048-4640-f387-6beec4a38936",
     "published": "2026-05-20",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08098cb2-c048-4640-f387-6beec4a38936",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Gastro-resistant (delayed-release) tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Controloc 20 mg and 40 mg gastro-resistant tablets; 40 mg powder for I.V. infusion",
       "US: Protonix 20 and 40 mg delayed-release tablets; 40 mg for delayed-release oral suspension; I.V."
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Sodium carbonate anhydrous",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Mannitol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Povidone K90 (core) and K25 (coat)",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Calcium stearate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Hypromellose 2910",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide (E171)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Yellow iron oxide (E172)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Propylene glycol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Methacrylic acid-ethyl acrylate copolymer (1:1)",
        "f": "Enteric coat polymer",
        "fs": "excref"
       },
       {
        "n": "Polysorbate 80",
        "f": null,
        "fr": "the tool's reference records it only as 'Preservative', a different product context"
       },
       {
        "n": "Sodium laurilsulfate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Triethyl citrate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Shellac and red iron oxide (printing ink)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 6.1, core, coating and printing ink. The US label lists the same substances in one sentence, so the two agree."
     },
     "physical": {
      "v": {
       "text": "Yellow, oval, biconvex film-coated tablet with a white to almost white core, printed on one side with P 40",
       "shape": "oval, biconvex",
       "colour": "yellow",
       "imprint": "P 40",
       "score": null,
       "coat": "gastro-resistant film coat"
      },
      "src": "eda-register",
      "note": "The US tablet is printed PROTONIX in brown ink; the Egyptian one is printed P 40."
     },
     "packaging": {
      "v": "Carton box containing one Al/Al blister of 14 tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature below 30 C",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for pantoprazole in this pass.",
       "usp": "Pantoprazole Sodium Delayed-Release Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Imprint differs: P 40 in Egypt, PROTONIX in the US. Composition and strength agree."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Pantoprazole sodium sesquihydrate (45.2 mg delivers 40 mg pantoprazole base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "rosuvastatin": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Crestor 10 mg",
     "api": "Rosuvastatin calcium",
     "strength": "10 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "IPR Pharmaceuticals Inc. (PUERTO RICO)",
     "licensor": [
      "AstraZeneca UK Limited (UNITED KINGDOM)"
     ],
     "country": "Egypt",
     "regType": "Bulk",
     "reg": "167",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/141418716_69134322026758.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "CRESTOR",
     "applicant": "ASTRAZENECA",
     "ingredient": "ROSUVASTATIN CALCIUM",
     "strength": "EQ 10MG BASE",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "021366",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Aug 12, 2003",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "CRESTOR (rosuvastatin) tablet, film coated",
     "labeler": "ASTRAZENECA PHARMACEUTICALS LP",
     "setid": "325a5d0e-9a72-4015-9fcd-1655fb504cee",
     "published": "2026-09-30",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=325a5d0e-9a72-4015-9fcd-1655fb504cee",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Crestor 5, 10 and 20 mg film-coated tablets",
       "US: Crestor 5, 10, 20 and 40 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Calcium phosphate (tribasic)",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Glycerol triacetin (triacetin)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Titanium dioxide (E171)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Ferric oxide red (E172) - 10, 20 and 40 mg tablets",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Ferric oxide yellow (E172) - 5 mg tablet only",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet section 11 lists core and coat. The US label gives the same list; the colour oxide split by strength is what makes the 10 mg tablet pink."
     },
     "physical": {
      "v": {
       "text": "Round, pink, film-coated tablet intagliated with ZD4522 and 10 on one side and plain on the reverse",
       "shape": "round",
       "colour": "pink",
       "imprint": "ZD4522 / 10",
       "score": null,
       "coat": "film-coated"
      },
      "src": "eda-register",
      "note": "The US 10 mg tablet is described the same way, so the two agree."
     },
     "packaging": {
      "v": "Carton box containing 1, 2, 3 or 4 Al/Al blisters of 7 film-coated tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Do not store above 30 C. Store in the original package to protect from moisture",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for rosuvastatin in this pass.",
       "usp": "Rosuvastatin Calcium Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Rosuvastatin calcium (10.4 mg delivers 10 mg rosuvastatin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "simvastatin": {
   "state": "none",
   "finding": "No 20 mg simvastatin under the originator brand. Zocor is registered in Egypt only at 10 mg and 40 mg (Global NAPI Pharmaceuticals). Simvastatin 20 mg is registered as other brands, for example Corvast 20 mg (Egyphar), and inside ezetimibe combinations.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No 20 mg simvastatin under the originator brand. Zocor is registered in Egypt only at 10 mg and 40 mg (Global NAPI Pharmaceuticals). Simvastatin 20 mg is registered as other brands, for example Corvast 20 mg (Egyphar), and inside ezetimibe combinations.",
     "queries": [
      "trade=Zocor (2 rows: 10 and 40 mg)",
      "generic=SIMVASTATIN (50 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "ZOCOR",
     "applicant": "ORGANON",
     "ingredient": "SIMVASTATIN",
     "strength": "20MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "019766",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Dec 23, 1991",
     "obStatus": "RX",
     "src": "ob",
     "note": "5 to 40 mg are RLD Yes; the 80 mg is DISCN."
    },
    "label": {
     "state": "found",
     "title": "ZOCOR (simvastatin) tablet, film coated",
     "labeler": "ORGANON LLC",
     "setid": "8f55d5de-5a4f-4a39-8c84-c53976dd6af9",
     "published": "2025-04-03",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8f55d5de-5a4f-4a39-8c84-c53976dd6af9",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Zocor 10 and 40 mg; simvastatin 20 mg from other manufacturers; ezetimibe/simvastatin combinations",
       "US: Zocor 10, 20 and 40 mg (5 and 80 mg no longer marketed)"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Ascorbic acid",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Citric acid",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Iron oxides",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Lactose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Butylated hydroxyanisole (preservative)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference; the label itself calls it a preservative"
       }
      ],
      "src": "dailymed",
      "note": "US Zocor label. No Egyptian Zocor at this strength exists, so there is nothing to compare it with."
     },
     "physical": {
      "v": {
       "text": "20 mg: tan, oval tablet marked MSD 740 on one side and plain on the other",
       "shape": "oval",
       "colour": "tan",
       "imprint": "MSD 740",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: unit-of-use bottles of 30 (NDC 78206-181-01) and 90",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The US label states none and Egypt registers no Zocor at 20 mg."
     },
     "storage": {
      "v": null,
      "reason": "Not captured from the label in this pass."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for simvastatin in this pass.",
       "usp": "Simvastatin Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The originator brand is registered in Egypt only at 10 and 40 mg, so this 20 mg record has a US reference and no Egyptian reference product."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Simvastatin and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "cetirizine": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Zyrtec 10mg F.C.T",
     "api": "Cetirizine dihydrochloride",
     "strength": "10 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "GlaxoSmithKline (Egypt)",
     "licensor": [],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "18036",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/15635286_113141142025745.pdf",
     "note": "The register has no Licensor Holder row for this product; GlaxoSmithKline appears as manufacturer and storage site."
    },
    "usRld": {
     "state": "found",
     "trade": "ZYRTEC ALLERGY",
     "applicant": "KENVUE BRANDS",
     "ingredient": "CETIRIZINE HYDROCHLORIDE",
     "strength": "10MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "019835",
     "teCode": "",
     "rld": "Yes",
     "rs": "Yes",
     "approvalDate": "Nov 16, 2007",
     "obStatus": "OTC",
     "src": "ob",
     "note": "The 10 mg tablet is now an OTC monograph-style listing under the same application number; the Rx Zyrtec 10 mg tablet was N019835 as well."
    },
    "label": {
     "state": "found",
     "title": "Zyrtec Allergy (cetirizine hydrochloride) tablet, film coated",
     "labeler": "KENVUE BRANDS LLC",
     "setid": "2c1ecee3-c2c1-25a2-e063-6294a90aad54",
     "published": "2026-11-23",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c1ecee3-c2c1-25a2-e063-6294a90aad54",
     "src": "dailymed",
     "note": "OTC Drug Facts label; no numbered sections."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Zyrtec 10 mg film-coated tablets; 10 mg/mL oral drops; 5 mg/5 mL oral solution",
       "US: Zyrtec Allergy 10 mg tablets and 5 mg chewable tablets; 5 mg/5 mL solution"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Lactose monohydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Colloidal anhydrous silica",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Hypromellose (US label, film coat)",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol (US label, film coat)",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade"
       },
       {
        "n": "Titanium dioxide (US label, film coat)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium (US label)",
        "f": "Disintegrant",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "The Egyptian leaflet prints the tablet core list only (microcrystalline cellulose, lactose monohydrate, colloidal anhydrous silica, magnesium stearate). The US label adds a coat with hypromellose, polyethylene glycol and titanium dioxide, and croscarmellose sodium. Both kept."
     },
     "physical": {
      "v": {
       "text": "White, oblong, biconvex film-coated tablet with a break line and the Y-Y logo, plain on the second surface",
       "shape": "oblong, biconvex",
       "colour": "white",
       "imprint": "Y-Y logo",
       "score": "break line",
       "coat": "film-coated"
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing 2 strips (Al/transparent PVC) of 10 film-coated tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for cetirizine in this pass.",
       "usp": "Cetirizine Hydrochloride Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "Composition differs between sources: the Egyptian core list has four excipients and no coat; the US label adds croscarmellose sodium and a hypromellose/polyethylene glycol/titanium dioxide film. Both kept."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Cetirizine hydrochloride (the 10 mg claim is the salt, not the free base) and the claim is 10; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "desloratadine": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Aerius",
     "api": "Desloratadine",
     "strength": "5 mg",
     "dosageForm": "Film-coated tablet",
     "route": "ORALLY",
     "manufacturer": "Organon Heist B.V. (BELGIUM)",
     "licensor": [
      "N.V. Organon (The Netherlands)"
     ],
     "country": "Egypt",
     "regType": "Imported",
     "reg": "23712",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/115833486_2812810162025347.pdf"
    },
    "usRld": {
     "state": "found",
     "trade": "CLARINEX",
     "applicant": "ORGANON",
     "ingredient": "DESLORATADINE",
     "strength": "5MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "021165",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Dec 21, 2001",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "CLARINEX (desloratadine) tablet, film coated",
     "labeler": "ORGANON LLC",
     "setid": "c671342e-69a2-4ca5-abc2-8166ed4240d4",
     "published": "2026-11-30",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c671342e-69a2-4ca5-abc2-8166ed4240d4",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Aerius 5 mg film-coated tablets",
       "US: Clarinex 5 mg tablets; 2.5 and 5 mg orally disintegrating tablets; 0.5 mg/mL syrup"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Calcium hydrogen phosphate dihydrate",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Maize starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Carnauba wax",
        "f": "Polishing / stiffening",
        "fs": "excref"
       },
       {
        "n": "White wax",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Lactose monohydrate (coat)",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Hypromellose (coat)",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide (coat)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Macrogol 400 (coat)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Indigotin (E132) (Egyptian coat) / FD&C Blue No. 2 aluminium lake (US coat)",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "Egyptian leaflet 'What Aerius contains' and US label section 11. The same colourant appears in two forms: indigotin E132 in Egypt, FD&C Blue No. 2 aluminium lake in the US. The core lists agree."
     },
     "physical": {
      "v": {
       "text": "Light blue, round tablet embossed C5 on one side and plain on the other",
       "shape": "round",
       "colour": "light blue",
       "imprint": "C5",
       "score": null,
       "coat": "film-coated"
      },
      "src": "eda-register",
      "note": "Register and US label describe the same C5 tablet."
     },
     "packaging": {
      "v": "Carton box containing 1 or 2 blisters (Al/PVC/PCTFE) of 10 film-coated tablets with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C",
      "src": "eda-register"
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for desloratadine in this pass.",
       "usp": "Desloratadine Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The colourant is the same dye in two forms: indigotin E132 in the Egyptian coat, FD&C Blue No. 2 aluminium lake in the US coat. Recorded as both, not merged."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Desloratadine and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "telmisartan": {
   "state": "none",
   "finding": "No telmisartan 20 mg product is registered in Egypt at all, originator or otherwise. Micardis is registered at 40 and 80 mg only (Boehringer Ingelheim), and all 25 telmisartan products in the register are 40 or 80 mg, alone or in combination.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No telmisartan 20 mg product is registered in Egypt at all, originator or otherwise. Micardis is registered at 40 and 80 mg only (Boehringer Ingelheim), and all 25 telmisartan products in the register are 40 or 80 mg, alone or in combination.",
     "queries": [
      "trade=Micardis (5 rows: 40 and 80 mg, plus combinations)",
      "generic=TELMISARTAN (25 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "MICARDIS",
     "applicant": "BOEHRINGER INGELHEIM",
     "ingredient": "TELMISARTAN",
     "strength": "20MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020850",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Apr 4, 2000",
     "obStatus": "DISCN",
     "src": "ob"
    },
    "label": {
     "state": "found_other_manufacturer",
     "title": "MICARDIS (telmisartan) tablet",
     "labeler": "PHYSICIANS TOTAL CARE, INC. (repackager of the Boehringer Ingelheim label)",
     "setid": "3bb7bc69-7752-4c16-9c60-e61eb5355a4d",
     "published": "2012-02-28",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3bb7bc69-7752-4c16-9c60-e61eb5355a4d",
     "src": "dailymed",
     "note": "Boehringer Ingelheim's own SPL for plain Micardis is not in DailyMed; the only plain-Micardis label is this repackager's reproduction of it. Named in full because it is a repackager, not the manufacturer."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Micardis 40 and 80 mg tablets; Micardis Plus combinations; no 20 mg",
       "US: Micardis 20, 40 and 80 mg tablets"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Sodium hydroxide",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Meglumine",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Povidone",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Sorbitol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "Only five excipients, and the label notes the tablets are hygroscopic and need protection from moisture."
     },
     "physical": {
      "v": {
       "text": "20 mg: white or off-white, round, uncoated tablet imprinted with the BI logo on one side and 50 H on the other",
       "shape": "round",
       "colour": "white or off-white",
       "imprint": "BI logo / 50 H",
       "score": null,
       "coat": "uncoated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: individually blister-sealed cartons of 30 tablets as 3 x 10 cards",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The label states none and Egypt registers no 20 mg product."
     },
     "storage": {
      "v": null,
      "reason": "The label says only that the tablets are hygroscopic and must be protected from moisture, with no temperature. Not captured further."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for telmisartan in this pass.",
       "usp": "Telmisartan Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The 20 mg strength exists only in the US; Egypt has no telmisartan 20 mg product of any brand."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Telmisartan and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "lacosamide-gr": {
   "state": "none",
   "finding": "No Vimpat registration in Egypt: a trade search returns nothing. Lacosamide is registered by Egyptian manufacturers only, as 50, 100 and 200 mg film-coated tablets (Cosamidesun by Sun Pharma Egypt, Epilosamide by Zeta, Lacosamet by Inspire, Lacosadelta by Delta Pharma, Lacosanad by INAD) and as an I.V. infusion. No gastro-retentive product of any kind is registered.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No Vimpat registration in Egypt: a trade search returns nothing. Lacosamide is registered by Egyptian manufacturers only, as 50, 100 and 200 mg film-coated tablets (Cosamidesun by Sun Pharma Egypt, Epilosamide by Zeta, Lacosamet by Inspire, Lacosadelta by Delta Pharma, Lacosanad by INAD) and as an I.V. infusion. No gastro-retentive product of any kind is registered.",
     "queries": [
      "trade=Vimpat (0 rows)",
      "generic=LACOSAMIDE (25 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "VIMPAT",
     "applicant": "UCB INC",
     "ingredient": "LACOSAMIDE",
     "strength": "100MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "022253",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Oct 28, 2008",
     "obStatus": "RX",
     "src": "ob",
     "note": "Vimpat tablets are immediate-release. No gastro-retentive lacosamide product is approved in the US."
    },
    "label": {
     "state": "found",
     "title": "VIMPAT (lacosamide) tablet, film coated",
     "labeler": "UCB, INC.",
     "setid": "9e79b42c-38a3-4b2c-a196-a5a1948250e2",
     "published": "2026-11-26",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9e79b42c-38a3-4b2c-a196-a5a1948250e2",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral (the registered form in both markets; no gastro-retentive form is registered anywhere in this data)",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 50, 100 and 200 mg film-coated tablets from local manufacturers; I.V. infusion",
       "US: Vimpat 50, 100, 150 and 200 mg tablets; oral solution; injection"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl cellulose",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade"
       },
       {
        "n": "Polyvinyl alcohol",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Yellow iron oxide (100 mg tablet)",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "US Vimpat tablet composition; no Egyptian leaflet exists because no originator product is registered there."
     },
     "physical": {
      "v": {
       "text": "100 mg: dark yellow, oval, film-coated tablet debossed SP on one side and 100 on the other",
       "shape": "oval",
       "colour": "dark yellow",
       "imprint": "SP / 100",
       "score": null,
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottles of 60 and unit-dose cartons of 60 (NDC 0131-2478-35 and -60)",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "No Egyptian originator product and the US label states no shelf life."
     },
     "storage": {
      "v": null,
      "reason": "Not captured from the label in this pass."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for lacosamide in this pass.",
       "usp": "Lacosamide Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "This record describes a gastro-retentive lacosamide tablet. No gastro-retentive lacosamide product is registered in Egypt or approved in the US, so the reference data here is for the immediate-release tablet and must not be read as describing a gastro-retentive one."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Lacosamide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "lacosamide-sr": {
   "state": "none",
   "finding": "No sustained-release lacosamide product is registered in Egypt. The 25 lacosamide products are 50, 100 and 200 mg immediate-release film-coated tablets from local manufacturers plus an I.V. infusion; Vimpat itself is not registered.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No sustained-release lacosamide product is registered in Egypt. The 25 lacosamide products are 50, 100 and 200 mg immediate-release film-coated tablets from local manufacturers plus an I.V. infusion; Vimpat itself is not registered.",
     "queries": [
      "trade=Vimpat (0 rows)",
      "generic=LACOSAMIDE (25 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "none",
     "finding": "No sustained-release lacosamide product in the Orange Book. Vimpat 50 to 200 mg tablets (N022253) are immediate-release, so nothing matches this record's release type.",
     "src": "ob"
    },
    "label": {
     "state": "none",
     "finding": "No sustained-release lacosamide label exists in DailyMed; the only Vimpat label is for immediate-release tablets, oral solution and injection.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No sustained-release lacosamide product is registered or approved, so no form is claimed for this record."
     },
     "availableStrengths": {
      "v": [
       "Egypt: immediate-release 50, 100 and 200 mg tablets only",
       "US: immediate-release 50 to 200 mg tablets only"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No product of this release type in either market to have a label."
     },
     "physical": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "packaging": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "shelfLife": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "storage": {
      "v": null,
      "reason": "Same reason as the composition."
     },
     "dissolution": {
      "v": {
       "fda": "No FDA row for a sustained-release lacosamide product.",
       "usp": "Lacosamide Tablets: this tool's methods field holds an immediate-release row only"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "This record is a sustained-release design with no registered or approved counterpart in either market, so it has no reference product at all."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Lacosamide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "semaglutide": {
   "state": "none",
   "finding": "No semaglutide product of any kind is registered in Egypt. A generic-name search returns zero rows and Rybelsus returns zero rows, so neither the originator nor any generic is registered.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No semaglutide product of any kind is registered in Egypt. A generic-name search returns zero rows and Rybelsus returns zero rows, so neither the originator nor any generic is registered.",
     "queries": [
      "trade=Rybelsus (0 rows)",
      "generic=SEMAGLUTIDE (0 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "RYBELSUS",
     "applicant": "NOVO",
     "ingredient": "SEMAGLUTIDE",
     "strength": "3MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "213051",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Sep 20, 2019",
     "obStatus": "RX",
     "src": "ob",
     "note": "7 mg and 14 mg are the same application."
    },
    "label": {
     "state": "found",
     "title": "RYBELSUS (oral semaglutide) tablet",
     "labeler": "NOVO NORDISK PHARMACEUTICALS, INC.",
     "setid": "27f15fac-7d98-4114-a2ec-92494a91da98",
     "published": "2026-08-19",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27f15fac-7d98-4114-a2ec-92494a91da98",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: none registered",
       "US: Rybelsus 3, 7 and 14 mg tablets; Ozempic oral tablets 1.5, 4 and 9 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Povidone",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Salcaprozate sodium (SNAC)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference; it is the absorption enhancer in this product, but the label states no function so none is claimed"
       }
      ],
      "src": "dailymed",
      "note": "Four excipients only, which is unusual for a tablet and is the point of this formulation."
     },
     "physical": {
      "v": {
       "text": "3 mg: white to light yellow, oval tablet debossed 3 on one side and novo on the other",
       "shape": "oval",
       "colour": "white to light yellow",
       "imprint": "3 / novo",
       "score": null,
       "coat": "uncoated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottle of 30 tablets (NDC 0169-4303-30)",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The label states none and no Egyptian product exists."
     },
     "storage": {
      "v": null,
      "reason": "Not captured from the label in this pass."
     },
     "dissolution": {
      "v": null,
      "reason": "This tool's methods field holds no method for semaglutide tablets in either database."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The record's product is not registered in Egypt at all, so every Egyptian field is empty by fact."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as no named active and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "valsartan-hctz": {
   "state": "none",
   "finding": "No valsartan/hydrochlorothiazide originator product. Searches for Co-Diovan and Diovan return nothing; the 50 valsartan products include many local valsartan/HCT combinations (Pressothioval, Blokatens HCT, Alkapress Trio, and others) but no Boehringer or Novartis product.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "finding": "No valsartan/hydrochlorothiazide originator product. Searches for Co-Diovan and Diovan return nothing; the 50 valsartan products include many local valsartan/HCT combinations (Pressothioval, Blokatens HCT, Alkapress Trio, and others) but no Boehringer or Novartis product.",
     "queries": [
      "trade=Co-Diovan (0 rows)",
      "trade=Diovan (0 rows)",
      "generic=VALSARTAN (50 rows)"
     ],
     "src": "eda-register"
    },
    "usRld": {
     "state": "found",
     "trade": "DIOVAN HCT",
     "applicant": "NOVARTIS",
     "ingredient": "VALSARTAN AND HYDROCHLOROTHIAZIDE",
     "strength": "12.5MG;80MG",
     "dfRoute": "TABLET;ORAL",
     "applType": "N",
     "applNo": "020818",
     "teCode": "AB",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Mar 6, 1998",
     "obStatus": "RX",
     "src": "ob"
    },
    "label": {
     "state": "found",
     "title": "DIOVAN HCT (valsartan and hydrochlorothiazide) tablet, film coated",
     "labeler": "NOVARTIS PHARMACEUTICALS CORPORATION",
     "setid": "d76a0419-05ee-437e-884c-65807aea9569",
     "published": "2026-02-16",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d76a0419-05ee-437e-884c-65807aea9569",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed"
     },
     "availableStrengths": {
      "v": [
       "Egypt: local valsartan/HCT combinations at 80/12.5, 160/12.5, 160/25 and 320/25 mg, none from the originator",
       "US: Diovan HCT 80/12.5, 160/12.5, 160/25, 320/12.5 and 320/25 mg"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Crospovidone",
        "f": "Disintegrant",
        "fs": "excref"
       },
       {
        "n": "Hydroxypropyl methylcellulose (hypromellose)",
        "f": "Polymer / binder / film",
        "fs": "excref"
       },
       {
        "n": "Iron oxides",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Polyethylene glycol",
        "f": null,
        "fr": "no exact entry in the tool's excipient reference for this grade"
       },
       {
        "n": "Talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "dailymed",
      "note": "US label. No Egyptian originator product exists to compare with."
     },
     "physical": {
      "v": {
       "text": "80/12.5 mg: light orange, ovaloid tablet with slightly convex faces, debossed CG on one side and HGH on the other",
       "shape": "ovaloid",
       "colour": "light orange",
       "imprint": "CG / HGH",
       "score": "non-scored",
       "coat": "film-coated"
      },
      "src": "dailymed"
     },
     "packaging": {
      "v": "US: bottles of 90 (NDC 0078-0314-34)",
      "src": "dailymed"
     },
     "shelfLife": {
      "v": null,
      "reason": "The label states none and no Egyptian originator product exists."
     },
     "storage": {
      "v": null,
      "reason": "Not captured from the label in this pass."
     },
     "dissolution": {
      "v": {
       "fda": "Not captured for this combination in this pass.",
       "usp": "Valsartan and Hydrochlorothiazide Tablets: this tool's methods field holds the USP row; conditions were not re-read for this record"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflicts": [
     "The originator combination is not registered in Egypt, so this record has a US reference and only local Egyptian combinations to compare against."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Valsartan ; Hydrochlorothiazide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "azithromycin-250": {
   "state": "found",
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "found",
     "trade": "Azithromycin- Zeta Pharma 250 mg",
     "api": "Azithromycin dihydrate",
     "strength": "250 mg",
     "dosageForm": "Hard gelatin capsule",
     "route": "ORALLY",
     "manufacturer": "Zeta Pharma For Pharmaceutical Industries (EGYPT)",
     "licensor": [
      "Zeta Pharma For Pharmaceutical Industries (licensor holder and manufacturer are the same company)"
     ],
     "country": "Egypt",
     "regType": "Local",
     "reg": "38047",
     "mktStatus": [
      "Marketed",
      "Valid"
     ],
     "mktType": "Tender&Export",
     "leaflet": "https://196.46.22.218/dicomstorage/Attachments/70923101766_2911432262024715.pdf",
     "note": "Chosen as the Egyptian 250 mg capsule reference because it is a size 0 capsule, the same size the patent source fills, and its leaflet is readable. Egyptian 250 mg capsules are also made by Memphis (Azithroheal) and jedco (Xithromin)."
    },
    "usRld": {
     "state": "found",
     "trade": "ZITHROMAX",
     "applicant": "PFIZER",
     "ingredient": "AZITHROMYCIN",
     "strength": "EQ 250MG BASE",
     "dfRoute": "CAPSULE;ORAL",
     "applType": "N",
     "applNo": "050670",
     "teCode": "",
     "rld": "Yes",
     "rs": "No",
     "approvalDate": "Nov 1, 1991",
     "obStatus": "DISCN",
     "src": "ob",
     "note": "The US 250 mg capsule is discontinued but remains the RLD for that form."
    },
    "label": {
     "state": "none",
     "finding": "No 250 mg azithromycin capsule label in DailyMed: the current Zithromax SPL covers the film-coated tablets and the powder for oral suspension only, and a drug_name search for azithromycin returns no capsule label.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Hard gelatin capsule, oral",
      "src": "eda-leaflet"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 250 mg hard gelatin capsules (Zeta Pharma, Memphis as Azithroheal, jedco as Xithromin); 500 mg hard gelatin capsules and film-coated tablets; suspensions",
       "US: Zithromax 250 mg capsules (DISCN); 250 and 500 mg tablets; suspensions"
      ],
      "src": "eda-register"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Anhydrous lactose",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       },
       {
        "n": "Sodium lauryl sulfate",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Partially pregelatinised starch",
        "f": "Diluent / binder",
        "fs": "excref"
       },
       {
        "n": "Purified talc",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Colloidal silicon dioxide (Aerosil 200)",
        "f": "Glidant",
        "fs": "excref"
       },
       {
        "n": "Gelatin (shell)",
        "f": "Shell / capsule material",
        "fs": "excref"
       },
       {
        "n": "Methylparaben (shell)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Propylparaben (shell)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference"
       },
       {
        "n": "Titanium dioxide (shell)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Sunset yellow (shell)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Carmoisine red (shell)",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Brilliant blue (shell)",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet",
      "note": "Leaflet \"What Azithromycin 250 mg-Zeta Pharma contains\", contents and capsule ingredients. Names only. This is a different formulation from the patent's, which the record itself carries: the patent capsule is built on lactose, maize starch and a magnesium stearate/sodium lauryl sulfate blend."
     },
     "physical": {
      "v": {
       "text": "Hard gelatin capsule with an opaque reddish-brown body and cap (size 0) containing white particulate powder",
       "shape": "capsule, size 0",
       "colour": "opaque reddish brown",
       "imprint": null,
       "score": null,
       "coat": null
      },
      "src": "eda-register"
     },
     "packaging": {
      "v": "Carton box containing Al/transparent PVC strips of 3 hard gelatin capsules size zero, with the leaflet",
      "src": "eda-register"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register",
      "note": "The register states 24 months; the leaflet says only \"See outer pack\"."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register"
     },
     "dissolution": {
      "v": null,
      "reason": "This tool's methods field holds no USP row for azithromycin capsules and the FDA capsule row was not re-read in this pass, so no conditions are claimed."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "saltBasis": {
     "statedOn": "base",
     "statement": "The Egyptian leaflet states \"Each capsule contains azithromycin 250 mg (as azithromycin dihydrate 262.016 mg)\", so the claim is on the base with the salt amount beside it.",
     "basisOf": "the leaflet's composition section",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "conflicts": [
     "Two different capsule formulations are in play. The record's own capsule variant comes from EP 0 679 400 A1 and is built on lactose, maize starch and a magnesium stearate/sodium lauryl sulfate blend; the Egyptian marketed 250 mg capsule (Zeta Pharma) is built on anhydrous lactose, partially pregelatinised starch, talc and colloidal silicon dioxide with a coloured shell. Both are recorded, neither replaces the other.",
     "Marketing type: the Egyptian reference product is Tender&Export rather than a retail pack."
    ]
   }
  }
 }
};
