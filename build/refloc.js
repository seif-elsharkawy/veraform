/* ---------------------------------------------------------------------------
   REFERENCE LOCATORS — where in a document the record's figure sits.

   A record's reference list prints the document and a link. A reader who
   follows that link lands at the front of a 300-page book or a 10-page paper
   and cannot find the figure the record took from it. This file holds the
   page, table or section that the record's own figures were read from, so the
   list can print it beside the link.

   THE RULES THIS FILE IS HELD TO

   1. A locator here is a place that was seen in the document, opened at that
      place. Nothing is inferred from a citation style, copied from a similar
      document, or filled in because a page "must" be about there. Where the
      document could not be opened, or the figure could not be found in it, the
      entry is absent from this file and named in REFLOC_MISSING below with the
      reason. An absent entry prints nothing: it never prints a guess.

   2. A locator is a place, not a claim about the number. Nothing here changes
      a figure, a percentage, a mass or a range, and nothing here says a figure
      is right. It says where to look.

   3. A locator is written the way the document prints it: "p.409" for a
      printed page number, "Table A11.1" for a table, "section 2.9" for a
      section number, "claim 1" for a patent claim. A page number that is the
      PDF's own page index, and not a number printed on the page, is never
      recorded: a reader cannot find it in the document.

   4. A document shared by several records is keyed per record. Two records
      that read one book for two different monographs take two different pages,
      and one entry for the book would be wrong on one of them.

   SHAPE
     REFLOC["<record id>"]["<source id>"] = {
       loc:  the place as the document prints it
       what: the figure or passage found there, in a few words, so the entry
             can be re-checked without opening the record again
       read: the day the document was opened at that place
     }

   `read` is the per-source last verification date the record prints: the day
   this record's figure was read at a place in this document, as opposed to the
   day the file was downloaded (the source record's `accessed`, a different
   fact) or the day a person reviewed the record (srcrec's lastReviewed, a
   third). A source with no entry here has no verification date on record, and
   the record says so rather than borrowing one of the other two. Nothing in
   this file is written to fill that gap.

   REFLOC_MISSING holds the documents this pass looked at and could not place,
   with the reason. It prints nowhere; it is the record of the search, so a
   later pass does not repeat it and a reader of this file can see the
   difference between "not looked at" and "looked at, not found".
   --------------------------------------------------------------------------- */
var REFLOC={
 "paracetamol": {
  "s-spdjibuno7": {
   "loc": "section 2.9",
   "what": "2.9 Tablet formulations (Lab Scale), Paracetamol (= Acetaminophen) Tablets (500 mg), formulation No. 1: the composition rows, the 699 mg tablet weight, the dissolution figures",
   "read": "2026-12-29"
  },
  "s-zlk5zkzs4o": {
   "loc": "Table A11.1, p.409",
   "what": "the paracetamol row at a 1000 mg dose, BCS class I/III, biowaiver No",
   "read": "2026-12-29"
  },
  "s-2id6f2lov2": {
   "loc": "Drug Facts: Directions",
   "what": "two tablets every 6 hours, no more than 6 tablets in 24 hours",
   "read": "2026-12-29"
  }
 },
 "metformin": {
  "s-hudejup2ht": {
   "loc": "pp.131, 206, 404, 582, 686",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications; p.582 Table II, Uses of povidone; p.686 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.582": {
     "loc": "p.582",
     "what": "Table II, Uses of povidone: tablet binder, tablet diluent, or coating agent 0.5-5, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.686": {
     "loc": "p.686",
     "what": "section 7, Applications: starch paste as a binder at 3-20% w/w (usually 5-10%), and as a disintegrant at 3-25% w/w (typical 15%)",
     "read": "2027-01-01"
    }
   }
  },
  "s-ml3q7axxqm": {
   "loc": "Table 1, p.19",
   "what": "Table 1 - Composition (mg/tablet) of 500 mg metformin HCl, formulations F1-F4; croscarmellose sodium 12.5 mg and magnesium stearate 6.25 mg on the F1 column",
   "read": "2026-12-29"
  },
  "s-zc2vqibxeq": {
   "loc": "sections 4.2 and 5.2",
   "what": "4.2 Posology: the 500 mg starting dose and the titration to 1000-2000 mg a day; 5.2: absolute bioavailability of a 500 mg or 850 mg tablet approximately 50-60%",
   "read": "2026-12-29"
  },
  "s-desai2014x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the first caution"},
  "s-batra2021x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line, the first caution"},
  "s-kang2020xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"}
 },
 "ibuprofen": {
  "s-hudejup2ht": {
   "loc": "pp.131, 663, 667, 728",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.663 section 7, Applications; p.667 section 7, Applications; p.728 Table I, Uses of talc",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.663": {
     "loc": "p.663",
     "what": "section 7, Applications: the usual concentration is between 2% and 8%, with the optimum concentration about 4%",
     "read": "2027-01-01"
    },
    "p.667": {
     "loc": "p.667",
     "what": "section 7, Applications: used as a lubricant in capsule and tablet formulations at 0.5-2.0% w/w concentration",
     "read": "2027-01-01"
    },
    "p.728": {
     "loc": "p.728",
     "what": "Table I, Uses of talc: glidant and tablet lubricant 1.0-10.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  },
  "s-nph3a7xgna": {
   "loc": "p.1, Formulation table",
   "what": "the formulation table on page 1 of sheet 4282-013: 200.0 / 148.0 / 6.0 / 4.0 / 2.0 mg and 55.5 / 41.2 / 1.6 / 1.1 / 0.6 %, 360.0 mg total",
   "read": "2026-12-29"
  }
 },
 "vitamind3": {
  "s-hudejup2ht": {
   "loc": "p.131",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  },
  "s-ogvatiwatz": {
   "loc": "p.1, Formulation table",
   "what": "the formulation table on page 1 of sheet 4282-068 (PROSOLV EASYtab Nutra direct compression)",
   "read": "2026-12-29"
  },
  "s-grady1980x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-mahmoo2017": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-temova2016": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the third caution"}
 },
 "atorvastatin-80": {
  "s-birbp7b2ph": {
   "loc": "section 2 Dosage and Administration",
   "what": "the dosing table: 10-80 mg once daily, 80 mg the top strength",
   "read": "2026-12-29"
  }
 },
 "simvastatin": {
  "s-zy6dqkxmvh": {
   "loc": "sections 2 and 11",
   "what": "section 2 Dosage and Administration: 10-40 mg once daily in the evening, an 80 mg dose where indicated; section 11 Description: \"practically insoluble in water\"",
   "read": "2026-12-29"
  },
  "s-dktnkdmjux": {
   "loc": "section II.1, p.3",
   "what": "II.1 Quality aspects, p.3 of 11: the active substance is stable for 36 months with no special storage conditions; the same page prints \"practically insoluble in water\"",
   "read": "2026-12-29"
  },
  "s-32zlmy7dhr": {
   "loc": "Table 1, the simvastatin (Zocor) row",
   "what": "Table 1, the BCS classification of the 382 products: the simvastatin row",
   "read": "2026-12-29"
  },
  "s-clu52mykaq": {
   "loc": "Table 1 (formulations T-1 to T-6) and fig. 8",
   "what": "Table 1 lists the six tablet formulations, T-2 the one with 0.02% BHA; fig. 8 plots the simvastatin acid content rising faster in T-2 than in T-1",
   "read": "2026-12-29"
  }
 },
 "losartan": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 206, 404",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    }
   }
  },
  "s-32zlmy7dhr": {
   "loc": "Table 1, the losartan potassium (Cozaar) row",
   "what": "Table 1, the BCS classification of the 382 products: the losartan potassium row",
   "read": "2026-12-29"
  }
 },
 "metronidazole-200": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, the metronidazole (Flagyl) row",
   "what": "Table 1, the BCS classification of the 382 products: the metronidazole row",
   "read": "2026-12-29"
  },
  "s-wu2005xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the pH line"},
  "s-erah1997xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "telmisartan": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, the telmisartan (Micardis) row",
   "what": "Table 1, the BCS classification of the 382 products: the telmisartan row",
   "read": "2026-12-29"
  }
 },
 "lacosamide-sr": {
  "s-lqrd46eoue": {
   "loc": "Table 1 (Experimental)",
   "what": "Table 1, lacosamide sustained release tablet formulations 1 to 4, in the Experimental section",
   "read": "2026-12-29"
  }
 },
 "diclofenac": {
  "s-hudejup2ht": {
   "loc": "pp.131, 404, 663",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.404 section 7, Applications; p.663 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.663": {
     "loc": "p.663",
     "what": "section 7, Applications: the usual concentration is between 2% and 8%, with the optimum concentration about 4%",
     "read": "2027-01-01"
    }
   }
  },
  "s-dxs3zfop6g": {
   "loc": "p.1 and Tables 1 and 2",
   "what": "p.1: diclofenac potassium and sodium are each BCS class II; Tables 1 and 2: the products listed at 25 and 50 mg of diclofenac salt",
   "read": "2026-12-29"
  },
  "s-p5c3ky6rbd": {
   "loc": "p.7, the coating weight-gain results",
   "what": "p.7: the coating weight gains tested against the acid stage, the 15% coat among them",
   "read": "2026-12-29"
  },
  "s-kambay2013": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, the first caution"},
  "s-cwiert1999": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-llinas2007": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"}
 },
 "ciprofloxacin": {
  "s-6x5sdhtqae": {
   "loc": "section 2 Dosage and Administration",
   "what": "the adult dosage guidelines table: 500-750 mg every 12 hours by infection",
   "read": "2026-12-29"
  },
  "s-cipro12078": {
   "loc": "Table IX, the 500 mg column",
   "what": "Table IX, the 500 mg column: ciprofloxacin hydrochloride monohydrate 582.0 mg with the sodium carboxymethyl starch, maltodextrin and silicon dioxide rows",
   "read": "2026-12-29"
  }
 },
 "levofloxacin": {
  "s-dnqtlaj2hy": {
   "loc": "section 2 Dosage and Administration",
   "what": "the dosing table by infection: 750 mg and 500 mg once daily",
   "read": "2026-12-29"
  },
  "s-jtjbgl2mmm": {
   "loc": "Table 1",
   "what": "Table 1, the products on the market, printed as 250, 500 and 750 mg strengths",
   "read": "2026-12-29"
  }
 },
 "valsartan": {
  "s-cn7frchtzr": {
   "loc": "section 2 Dosage and Administration",
   "what": "the hypertension row: 80-160 mg starting dose, 80-320 mg once daily range",
   "read": "2026-12-29"
  }
 },
 "glimepiride": {
  "s-rolzka475e": {
   "loc": "section 2 Dosage and Administration",
   "what": "1 or 2 mg starting dose, 1-2 mg increments, maximum 8 mg once daily",
   "read": "2026-12-29"
  }
 },
 "pantoprazole": {
  "s-ezfwhawo4u": {
   "loc": "section 2 Dosage and Administration",
   "what": "the indication table: 40 mg once daily for adults, 20 mg for children 15 to under 40 kg",
   "read": "2026-12-29"
  }
 },
 "atorvastatin-80": {
  "s-tho5fnqiie": {
   "loc": "Example 1, formulation I",
   "what": "the Example 1 formulation table, column I: atorvastatin API 82.9 mg with the Eudragit E100 and croscarmellose rows",
   "read": "2026-12-29"
  }
 },
 "losartan-100": {
  "s-zyxkzjwid4": {
   "loc": "Table 1",
   "what": "Table 1, the preferred tablet formulation containing losartan potassium",
   "read": "2026-12-29"
  },
  "s-32zlmy7dhr": {
   "loc": "Table 1, the losartan potassium (Cozaar) row",
   "what": "Table 1, the BCS classification of the 382 products: the losartan potassium row",
   "read": "2026-12-29"
  },
  "s-souza2019x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the BCS class"},
  "s-seburg2006": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-lura2023xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line, the challenge line"}
 },
 "valsartan": {
  "s-valsartn03": {
   "loc": "Example 3",
   "what": "Example 3, the coated tablet with its composition printed in milligrams per tablet and its own percentages in brackets",
   "read": "2026-12-29"
  }
 },
 "azithromycin-250": {
  "s-2mrnmivs2i": {
   "loc": "Table II",
   "what": "Table II, the 250 mg capsule formula that the example prepares",
   "read": "2026-12-29"
  },
  "s-gandhi2002": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"},
  "s-sundar2014": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"},
  "s-fiese1990x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-aucamp2015": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the third caution"},
  "s-tung2018xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the second caution"}
 },
 "berberine": {
  "s-mbwdqc2ys2": {
   "loc": "Table 1",
   "what": "Table 1, the dispersible-tablet trials printed in grams per 100 g batch",
   "read": "2026-12-29"
  },
  "s-2va5kyk77u": {
   "loc": "p.1, the dosage section",
   "what": "the leaflet's dosage section: 25 mg per tablet, 4 to 12 tablets three times a day for adults",
   "read": "2026-12-29"
  }
 },
 "glimepiride": {
  "s-cn10143352": {
   "loc": "Example 2",
   "what": "Example 2, 1000 glimepiride tablets at the 2 mg specification, printed as grams per 1000 tablets with the patent's own percentages",
   "read": "2026-12-29"
  }
 },
 "letrozole": {
  "s-leylddf357": {
   "loc": "Example 1",
   "what": "Example 1, the letrozole tablet prescription printed as percentages by weight",
   "read": "2026-12-29"
  }
 },
 "berberine-500": {
  "s-3exoj7dlkj": {
   "loc": "Example 1, Table 1",
   "what": "Example 1, Table 1: the composition of the oral dosage form of berberine, printed in milligrams per tablet",
   "read": "2026-12-29"
  }
 },
 "berberine-combo": {
  "s-mlrj2zrqvk": {
   "loc": "Example 1",
   "what": "Example 1: Tablets for oral use, printed in milligrams per tablet",
   "read": "2026-12-29"
  },
  "s-battu2010x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"},
  "s-muraka2023": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-sen2017xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-gordon2010": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, the third caution"}
 },
 "amlodipine-10": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 404, 663",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.404 section 7, Applications; p.663 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.663": {
     "loc": "p.663",
     "what": "section 7, Applications: the usual concentration is between 2% and 8%, with the optimum concentration about 4%",
     "read": "2027-01-01"
    }
   }
  },
  "s-aml4583840": {
   "loc": "Example 1",
   "what": "Example 1, the batch of 100,000 tablets printed in kilograms, compressed to 280 mg tablets",
   "read": "2026-12-29"
  }
 },
 "aescin-deas-gel": {
  "s-hudejup2ht": {
   "loc": "p.110",
   "what": "the Handbook monographs behind this record's excipient rows: p.110 Table I, Uses of carbomers",
   "read": "2027-01-01",
   "locs": {
    "p.110": {
     "loc": "p.110",
     "what": "Table I, Uses of carbomers: gelling agent 0.5-2.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "amoxicillin": {
  "s-hudejup2ht": {
   "loc": "pp.131, 206, 404, 582, 728",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications; p.582 Table II, Uses of povidone; p.728 Table I, Uses of talc",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.582": {
     "loc": "p.582",
     "what": "Table II, Uses of povidone: tablet binder, tablet diluent, or coating agent 0.5-5, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.728": {
     "loc": "p.728",
     "what": "Table I, Uses of talc: glidant and tablet lubricant 1.0-10.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "atorvastatin": {
  "s-hudejup2ht": {
   "loc": "pp.131, 318, 404, 663",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.318 section 7, Applications; p.404 section 7, Applications; p.663 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.318": {
     "loc": "p.318",
     "what": "section 7, Applications: concentrations of 2-6% w/w may be used as a binder in wet-granulation or dry, direct-compression tableting",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.663": {
     "loc": "p.663",
     "what": "section 7, Applications: the usual concentration is between 2% and 8%, with the optimum concentration about 4%",
     "read": "2027-01-01"
    }
   }
  }
 },
 "azithromycin": {
  "s-hudejup2ht": {
   "loc": "pp.206, 692",
   "what": "the Handbook monographs behind this record's excipient rows: p.206 Table I, Uses of croscarmellose sodium; p.692 Table I, Uses of pregelatinized starch",
   "read": "2027-01-01",
   "locs": {
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.692": {
     "loc": "p.692",
     "what": "Table I, Uses of pregelatinized starch: tablet binder (direct compression) 5-20 and tablet binder (wet granulation) 5-10",
     "read": "2027-01-01"
    }
   }
  }
 },
 "bisoprolol": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 208, 404",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.208 section 7, Applications; p.404 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.208": {
     "loc": "p.208",
     "what": "section 7, Applications: a water-insoluble tablet disintegrant and dissolution agent used at 2-5% concentration",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    }
   }
  }
 },
 "carvedilol": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 208, 404, 582",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.208 section 7, Applications; p.404 section 7, Applications; p.582 Table II, Uses of povidone",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.208": {
     "loc": "p.208",
     "what": "section 7, Applications: a water-insoluble tablet disintegrant and dissolution agent used at 2-5% concentration",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.582": {
     "loc": "p.582",
     "what": "Table II, Uses of povidone: tablet binder, tablet diluent, or coating agent 0.5-5, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "cefixime": {
  "s-hudejup2ht": {
   "loc": "pp.131, 404",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.404 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    }
   }
  }
 },
 "cefuroxime": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 206, 404, 651",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications; p.651 Table I, Uses of sodium lauryl sulfate",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.651": {
     "loc": "p.651",
     "what": "Table I, Uses of sodium lauryl sulfate: tablet lubricant 1.0-2.0 and wetting agent in dentrifices 1.0-2.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "celecoxib-200-tablet": {
  "s-hudejup2ht": {
   "loc": "pp.206, 404, 582, 651",
   "what": "the Handbook monographs behind this record's excipient rows: p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications; p.582 Table II, Uses of povidone; p.651 Table I, Uses of sodium lauryl sulfate",
   "read": "2027-01-01",
   "locs": {
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.582": {
     "loc": "p.582",
     "what": "Table II, Uses of povidone: tablet binder, tablet diluent, or coating agent 0.5-5, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.651": {
     "loc": "p.651",
     "what": "Table I, Uses of sodium lauryl sulfate: tablet lubricant 1.0-2.0 and wetting agent in dentrifices 1.0-2.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "cetirizine": {
  "s-hudejup2ht": {
   "loc": "pp.131, 404, 582, 686",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.404 section 7, Applications; p.582 Table II, Uses of povidone; p.686 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.582": {
     "loc": "p.582",
     "what": "Table II, Uses of povidone: tablet binder, tablet diluent, or coating agent 0.5-5, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.686": {
     "loc": "p.686",
     "what": "section 7, Applications: starch paste as a binder at 3-20% w/w (usually 5-10%), and as a disintegrant at 3-25% w/w (typical 15%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "clarithromycin": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 206, 404, 582, 728",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications; p.582 Table II, Uses of povidone; p.728 Table I, Uses of talc",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.582": {
     "loc": "p.582",
     "what": "Table II, Uses of povidone: tablet binder, tablet diluent, or coating agent 0.5-5, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.728": {
     "loc": "p.728",
     "what": "Table I, Uses of talc: glidant and tablet lubricant 1.0-10.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "desloratadine": {
  "s-hudejup2ht": {
   "loc": "pp.131, 206, 728, 793",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.206 Table I, Uses of croscarmellose sodium; p.728 Table I, Uses of talc; p.793 Table I, Uses of zinc stearate",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.728": {
     "loc": "p.728",
     "what": "Table I, Uses of talc: glidant and tablet lubricant 1.0-10.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.793": {
     "loc": "p.793",
     "what": "Table I, Uses of zinc stearate: tablet lubricant 0.5-1.5, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "empagliflozin": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 206, 318, 404",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.206 Table I, Uses of croscarmellose sodium; p.318 section 7, Applications; p.404 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.318": {
     "loc": "p.318",
     "what": "section 7, Applications: concentrations of 2-6% w/w may be used as a binder in wet-granulation or dry, direct-compression tableting",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    }
   }
  }
 },
 "enalapril": {
  "s-hudejup2ht": {
   "loc": "pp.404, 630",
   "what": "the Handbook monographs behind this record's excipient rows: p.404 section 7, Applications; p.630 Table I, Uses of sodium bicarbonate",
   "read": "2027-01-01",
   "locs": {
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.630": {
     "loc": "p.630",
     "what": "Table I, Uses of sodium bicarbonate: buffer in tablets 10-40, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "esomeprazole": {
  "s-hudejup2ht": {
   "loc": "pp.326, 728",
   "what": "the Handbook monographs behind this record's excipient rows: p.326 section 7, Applications; p.728 Table I, Uses of talc",
   "read": "2027-01-01",
   "locs": {
    "p.326": {
     "loc": "p.326",
     "what": "section 7, Applications: concentrations between 2% and 5% w/w may be used as a binder in wet- or dry-granulation processes",
     "read": "2027-01-01"
    },
    "p.728": {
     "loc": "p.728",
     "what": "Table I, Uses of talc: glidant and tablet lubricant 1.0-10.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "hctz": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 206, 404",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    }
   }
  }
 },
 "ketoprofen": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 206, 404",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    }
   }
  }
 },
 "metronidazole": {
  "s-hudejup2ht": {
   "loc": "pp.131, 206, 404, 686",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.206 Table I, Uses of croscarmellose sodium; p.404 section 7, Applications; p.686 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    },
    "p.686": {
     "loc": "p.686",
     "what": "section 7, Applications: starch paste as a binder at 3-20% w/w (usually 5-10%), and as a disintegrant at 3-25% w/w (typical 15%)",
     "read": "2027-01-01"
    }
   }
  }
 },
 "rosuvastatin": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 208, 404",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.208 section 7, Applications; p.404 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.208": {
     "loc": "p.208",
     "what": "section 7, Applications: a water-insoluble tablet disintegrant and dissolution agent used at 2-5% concentration",
     "read": "2027-01-01"
    },
    "p.404": {
     "loc": "p.404",
     "what": "section 7, Applications: a lubricant in capsule and tablet manufacture at concentrations between 0.25% and 5.0% w/w",
     "read": "2027-01-01"
    }
   }
  }
 },
 "sitagliptin": {
  "s-hudejup2ht": {
   "loc": "pp.131, 186, 206, 323, 667",
   "what": "the Handbook monographs behind this record's excipient rows: p.131 Table I, Uses of microcrystalline cellulose; p.186 Table I, Uses of colloidal silicon dioxide; p.206 Table I, Uses of croscarmellose sodium; p.323 section 7, Applications; p.667 section 7, Applications",
   "read": "2027-01-01",
   "locs": {
    "p.131": {
     "loc": "p.131",
     "what": "Table I, Uses of microcrystalline cellulose: tablet binder/diluent 20-90, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.186": {
     "loc": "p.186",
     "what": "Table I, Uses of colloidal silicon dioxide: glidant 0.1-1.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.206": {
     "loc": "p.206",
     "what": "Table I, Uses of croscarmellose sodium: disintegrant in tablets 0.5-5.0, in the column headed Concentration (%)",
     "read": "2027-01-01"
    },
    "p.323": {
     "loc": "p.323",
     "what": "section 7, Applications: the typical content of low-substituted hydroxypropyl cellulose in a formulation is approximately 5-50%",
     "read": "2027-01-01"
    },
    "p.667": {
     "loc": "p.667",
     "what": "section 7, Applications: used as a lubricant in capsule and tablet formulations at 0.5-2.0% w/w concentration",
     "read": "2027-01-01"
    }
   }
  }
 }
};

/* THE STARTING-RANGE RECORDS, placed in the same pass. A label prints its own
   section headings, so the locator is the section as the label prints it: the
   numbered "2 DOSAGE AND ADMINISTRATION" where the label numbers its sections,
   the bare "Dosage and Administration" where it does not, and "Drug Facts:
   Directions" for an OTC label, which has no numbered sections at all. */
var REFLOC_MORE={
 "metronidazole": {
  "s-sld4omjxkb": {
   "loc": "the Dosage and Administration section",
   "what": "the trichomoniasis and anaerobic infection dosing, 375 mg twice daily among it",
   "read": "2026-12-29"
  }
 },
 "cefixime": {
  "s-xdn2yqsopq": {
   "loc": "section 2 Dosage and Administration",
   "what": "400 mg daily for adults",
   "read": "2026-12-29"
  }
 },
 "cefuroxime": {
  "s-qgcrauwz67": {
   "loc": "section 2 Dosage and Administration",
   "what": "the 250 mg and 500 mg twice daily dosing",
   "read": "2026-12-29"
  },
  "s-actapol16x": {"loc": "title and PubMed record only; no DOI and no abstract read", "what": "the paper this record cites for the pH line"}
 },
 "clarithromycin": {
  "s-oviapzrmw2": {
   "loc": "section 2 Dosage and Administration",
   "what": "clarithromycin 250 mg or 500 mg every 12 hours",
   "read": "2026-12-29"
  }
 },
 "doxycycline": {
  "s-yxc7piyvpc": {
   "loc": "the Dosage and Administration section",
   "what": "the usual adult dose of 100 mg every 12 hours on day one, then 100 mg daily",
   "read": "2026-12-29"
  },
  "s-kogawa2014": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for cautions[3]"},
  "s-skulas2003": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-injac2007x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "bisoprolol": {
  "s-vul6svlkqe": {
   "loc": "the Dosage and Administration section",
   "what": "the titration from 2.5 mg to 10 mg once daily",
   "read": "2026-12-29"
  }
 },
 "carvedilol": {
  "s-mqhufsmqau": {
   "loc": "section 2 Dosage and Administration",
   "what": "the heart failure and hypertension titration schedules",
   "read": "2026-12-29"
  }
 },
 "enalapril": {
  "s-ero2r7rrzs": {
   "loc": "the Dosage and Administration section",
   "what": "the hypertension and heart failure dosing, 5 to 40 mg a day in divided doses",
   "read": "2026-12-29"
  }
 },
 "sitagliptin": {
  "s-cq23znjdtn": {
   "loc": "section 2 Dosage and Administration",
   "what": "100 mg once daily",
   "read": "2026-12-29"
  }
 },
 "empagliflozin": {
  "s-qdbugoqrhk": {
   "loc": "section 2 Dosage and Administration",
   "what": "the 10 mg once daily starting dose and the 25 mg maximum",
   "read": "2026-12-29"
  }
 },
 "ketoprofen": {
  "s-ynj6jlxktm": {
   "loc": "the Dosage and Administration section",
   "what": "the 50 mg three times daily and 75 mg dosing",
   "read": "2026-12-29"
  }
 },
 "celecoxib": {
  "s-wojgvfbb2o": {
   "loc": "section 2 Dosage and Administration",
   "what": "the dosing by indication, lowest effective dose for the shortest duration",
   "read": "2026-12-29"
  }
 },
 "celecoxib-200-tablet": {
  "s-wojgvfbb2o": {
   "loc": "section 2 Dosage and Administration",
   "what": "the dosing by indication, lowest effective dose for the shortest duration",
   "read": "2026-12-29"
  }
 },
 "esomeprazole": {
  "s-i6yqebijdh": {
   "loc": "section 2 Dosage and Administration",
   "what": "the 20 mg and 40 mg once daily dosing by indication",
   "read": "2026-12-29"
  }
 },
 "rosuvastatin": {
  "s-54i5k46arn": {
   "loc": "section 2 Dosage and Administration",
   "what": "the 5 to 40 mg once daily dosing table",
   "read": "2026-12-29"
  }
 },
 "cetirizine": {
  "s-qkpupiggv5": {
   "loc": "Drug Facts: Directions",
   "what": "one 10 mg tablet once daily, no more than one in 24 hours",
   "read": "2026-12-29"
  }
 },
 "desloratadine": {
  "s-ns6t2arlmr": {
   "loc": "section 2 Dosage and Administration",
   "what": "the 5 mg once daily adult dose",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE){REFLOC[k]=REFLOC[k]||{};for(var s in REFLOC_MORE[k]){REFLOC[k][s]=REFLOC_MORE[k][s];}}})();

/* PLACED IN THE NEXT PASS: the excipient and product papers whose own table or
   section carries the figure, and one product sheet whose table has no page
   number to cite because the sheet prints none. */
var REFLOC_MORE2={
 "celecoxib": {
  "s-kydlwba4gs": {
   "loc": "Abstract",
   "what": "the abstract opens \"Celecoxib (CXB) is a Biopharmaceutical Classification System (BCS) Class II molecule with high permeability that is practically insoluble in water\"",
   "read": "2026-12-29"
  }
 },
 "celecoxib-200-tablet": {
  "s-kydlwba4gs": {
   "loc": "Abstract",
   "what": "the abstract opens \"Celecoxib (CXB) is a Biopharmaceutical Classification System (BCS) Class II molecule with high permeability that is practically insoluble in water\"",
   "read": "2026-12-29"
  }
 },
 "hctz": {
  "s-57tfcgqjs5": {
   "loc": "Table 2",
   "what": "Table 2, which identifies the laboratory, the pharmaceutical formulation and the type of drug for each product evaluated",
   "read": "2026-12-29"
  }
 },
 "azithromycin": {
  "s-qeco64mbe7": {
   "loc": "the coating parameters table",
   "what": "the sheet's coating parameters table, based on Colorcon data: tablet bed 42-45 C among the process parameters",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE2){REFLOC[k]=REFLOC[k]||{};for(var s2 in REFLOC_MORE2[k]){REFLOC[k][s2]=REFLOC_MORE2[k][s2];}}})();

/* THE RECORDS WITH NO SOURCE RECORD OF THEIR OWN: placed from the documents
   their reference lists name, where the document prints the figure. */
var REFLOC_MORE4={
 "metronidazole-50ec": {
  "s-4mp5patpjf": {
   "loc": "Tables 1 to 3",
   "what": "Table 1 the pellet formulation, Table 2 the Eudragit coating suspension, Table 3 the cumulative composition of the finished capsule",
   "read": "2026-12-29"
  }
 },
 "amlodipine": {
  "s-t3xmhxawku": {
   "loc": "section 2 Dosage and Administration",
   "what": "the adult starting dose of 5 mg once daily with a 10 mg maximum, and the 2.5 mg start for small, fragile or elderly patients",
   "read": "2026-12-29"
  }
 },
 "pregabalin": {
  "s-c6mvt3n4ep": {
   "loc": "Table 1",
   "what": "Table 1, Composition of CR Tablets of Pregabalin",
   "read": "2026-12-29"
  },
  "s-kim2018xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"},
  "s-lamich2019": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the challenge line"},
  "s-chew2014xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"}
 }
};
(function(){for(var k in REFLOC_MORE4){REFLOC[k]=REFLOC[k]||{};for(var s4 in REFLOC_MORE4[k]){REFLOC[k][s4]=REFLOC_MORE4[k][s4];}}})();

/* THE FOUR BIOWAIVER MONOGRAPHS THAT REFUSED A PLAIN FETCH: placed from the
   full text read in a browser session. The place is the printed section heading,
   because the HTML prints no page numbers for these articles. */
var REFLOC_MORE5={
 "paracetamol": {
  "s-4krrlmldwv": {
   "loc": "CONCLUSION",
   "what": "the sentence that acetaminophen is a BCS class III API although borderline to BCS class I, and the biowaiver conclusion drawn from it",
   "read": "2026-12-29"
  },
  "s-joiris1998": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"},
  "s-duncan1994": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"},
  "s-alataw2022": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "ibuprofen": {
  "s-5jugy2vjw3": {
   "loc": "section BCS Classification (Discussion)",
   "what": "the sentence that ibuprofen is a BCS class II drug with high permeability and pH-dependent solubility, and Table 1 with the solubility data at 20 and 37 C",
   "read": "2026-12-29"
  },
  "s-robert2003": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, cautions[3]"},
  "s-hooper2017": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"},
  "s-matji2019x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the third caution"}
 },
 "ciprofloxacin": {
  "s-3ekoz547kj": {
   "loc": "Abstract",
   "what": "the sentence that ciprofloxacin hydrochloride is a BCS Class IV drug, and the conclusion that a biowaiver cannot be recommended",
   "read": "2026-12-29"
  }
 },
 "amlodipine": {
  "s-stcuoybvo3": {
   "loc": "section Solubility (Physicochemical properties)",
   "what": "the water solubility of amlodipine besylate at 37 C, 2.93 mg/ml, and the table of solubility values by salt form that follows it",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE5){REFLOC[k]=REFLOC[k]||{};for(var s5 in REFLOC_MORE5[k]){REFLOC[k][s5]=REFLOC_MORE5[k][s5];}}})();

/* PLACED FROM A DOCUMENT THAT REFUSED THE PLAIN FETCH AND ANSWERED IN THE
   BROWSER: the Rwanda FDA SmPC of LOSA-50. */
var REFLOC_MORE6={
 "losartan": {
  "s-vt2fejh4ri": {
   "loc": "section 1.4.1.2.2 Quantitative declaration",
   "what": "the per-tablet composition table: losartan potassium USP-NF 50.00 mg, microcrystalline cellulose 58.00, lactose monohydrate 36.00, croscarmellose sodium 10.00, magnesium stearate 3.000, colloidal anhydrous silica 3.000, erythrosin pink 4.000, with isopropyl alcohol and dichloromethane as solvents",
   "read": "2026-12-29"
  },
  "s-souza2019x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the BCS class"},
  "s-seburg2006": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-lura2023xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"}
 }
};
(function(){for(var k in REFLOC_MORE6){REFLOC[k]=REFLOC[k]||{};for(var s6 in REFLOC_MORE6[k]){REFLOC[k][s6]=REFLOC_MORE6[k][s6];}}})();

/* PLACED FROM A DOCUMENT THAT REFUSED THE PLAIN FETCH: the WJPR telmisartan
   paper, read through the Zenodo viewer. Its printed page numbers are in the
   page footers, so the locator is a printed page and not the PDF index. */
var REFLOC_MORE7={
 "telmisartan": {
  "s-x5ag5mqzy5": {
   "loc": "Table 5, p.1272",
   "what": "Table 5, Composition of Formulation for Telmisartan Fast Dissolving Tablet, on printed page 1272: column T1 reads telmisartan 20 mg, microcrystalline cellulose 149, crospovidone 5, arginine 5, sodium lauryl sulphate 3, menthol 2, sodium saccharin 10, talc 2, magnesium stearate 4, tablet weight 200 mg; T2-T9 swap the superdisintegrant and its level",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE7){REFLOC[k]=REFLOC[k]||{};for(var s7 in REFLOC_MORE7[k]){REFLOC[k][s7]=REFLOC_MORE7[k][s7];}}})();

/* THE REPARIL GEL N RECORD: two summaries of product characteristics, each
   placed on the section the record reads it for. Both are printed section
   numbers, and both documents are paginated only by section. */
var REFLOC_MORE8={
 "aescin-deas-gel": {
  "s-3jo625uosm": {
   "loc": "section 4.2",
   "what": "4.2 Dawkowanie i sposob podawania: apply 1 to 3 times a day until symptoms resolve, 1 to 2 weeks, maximum 20 g of gel a day about 650 mg of salicylate, not recommended under 12 years",
   "read": "2026-12-29"
  },
  "s-reparilans": {
   "loc": "section 6.1",
   "what": "6.1 Liste des excipients: huile essentielle de lavande, huile essentielle de neroli, carbomeres, caprylocaprate de macrogol 6 glycerol, edetate disodique, trometamol, alcool isopropylique, eau purifiee",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE8){REFLOC[k]=REFLOC[k]||{};for(var s8 in REFLOC_MORE8[k]){REFLOC[k][s8]=REFLOC_MORE8[k][s8];}}})();

/* PLACED FROM A PAPER WHOSE LANDING PAGE CARRIES ONLY THE ABSTRACT: the IJPAR
   lacosamide paper, read as the PDF the page links to. The page header prints
   the range 211-220 and no single page number, so the locator is the table as
   the paper labels it. */
var REFLOC_MORE9={
 "lacosamide-gr": {
  "s-wy4k7jvmgg": {
   "loc": "Table No: 1",
   "what": "Table No: 1 Formulation table for Lacosamide Floating Tablet: columns LGT1-LGT9; LGT8 reads lacosamide 100 mg, microcrystalline cellulose 75, povidone K-30 15, hypromellose K15M 50, Kollidon SR 55, sodium bicarbonate 45, citric acid 5, magnesium stearate 5",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE9){REFLOC[k]=REFLOC[k]||{};for(var s9 in REFLOC_MORE9[k]){REFLOC[k][s9]=REFLOC_MORE9[k][s9];}}})();

/* THE JOPCR LEVOFLOXACIN PAPER: the composition is stated in the Raw Materials
   passage, not in a table, and the page footer prints the page number. */
var REFLOC_MORE10={
 "levofloxacin": {
  "s-levopr2019": {
   "loc": "Raw Materials, p.8",
   "what": "the Raw Materials passage that gives the tablet row by row: 530.5 mg levofloxacin hemihydrate, 8 mg colloidal silicon dioxide, 8 mg magnesium stearate, 5 mg povidone K-30, 8 mg talc, 20 mg sodium starch glycolate, 40 mg pregelatinised starch, 60.5 mg microcrystalline cellulose plus a second 120 mg addition, 800 mg per tablet, with the batch quantities for 350,000 tablets",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE10){REFLOC[k]=REFLOC[k]||{};for(var s10 in REFLOC_MORE10[k]){REFLOC[k][s10]=REFLOC_MORE10[k][s10];}}})();

/* THE OMEPRAZOLE PATENT: the EP publication's own PDF, taken from the patent
   office's image store, because the HTML page carried the front matter only.
   The printed page numbers are on the sheets themselves. */
var REFLOC_MORE11={
 "omeprazole": {
  "s-omep051914": {
   "loc": "pp.1-2",
   "what": "the inert core on p.1 (saccharose 65-85%, corn starch 15-25%, glucose 2-6%) and, on p.2, the per-capsule quantities in steps II to IV: omeprazole 20 mg, hydroxypropyl methyl cellulose 5.3 mg, lactose anhydrous 8 mg, L-hydroxypropyl cellulose 6 mg, sodium lauryl sulphate 0.5 mg, disodium hydrogen phosphate dihydrate 0.8 mg; protective layer HPMC 3.4 mg; enteric layer HPMC phthalate 24 mg with diethyl phthalate 0.13 mg; capsule contents 233 mg",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE11){REFLOC[k]=REFLOC[k]||{};for(var s11 in REFLOC_MORE11[k]){REFLOC[k][s11]=REFLOC_MORE11[k][s11];}}})();

/* THE PANTOPRAZOLE PATENT: the US publication's own PDF from the patent office
   image store. The formulation examples begin on printed page 3, which the
   sheet numbers itself. */
var REFLOC_MORE12={
 "pantoprazole": {
  "s-pantoex001": {
   "loc": "p.3",
   "what": "the formulation examples under 1. Tablets on printed page 3: tablet core 155.0 mg (pantoprazole-Na sesquihydrate 45.1 mg, sodium carbonate 10.0 mg, mannitol 42.7 mg, crospovidone 50.0 mg, PVP90 4.0 mg, calcium stearate 3.2 mg), intermediate layer 20.00 mg (HPMC 2910 15.83 mg, PVP 25 0.32 mg, titanium dioxide 0.28 mg, iron oxide yellow 0.025 mg, propylene glycol 3.54 mg), enteric coat 15.00 mg (Eudragit L 30 D 13.64 mg, triethyl citrate 1.36 mg), total 190.00 mg",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE12){REFLOC[k]=REFLOC[k]||{};for(var s12 in REFLOC_MORE12[k]){REFLOC[k][s12]=REFLOC_MORE12[k][s12];}}})();

/* THE VALSARTAN-HCTZ PATENT: the US publication's own PDF from the patent
   office image store. Example 1 is on printed page 7 and prints the 150.0 mg
   tablet the record carries. */
var REFLOC_MORE13={
 "valsartan-hctz": {
  "s-7orhao5hwv": {
   "loc": "p.7, Example 1",
   "what": "Example 1 on printed page 7, the 150.0 mg tablet: valsartan 80.0 mg (53.3%), hydrochlorothiazide 12.5 mg (8.3%), colloidal anhydrous silica 1.5 mg (1.0%), microcrystalline cellulose 31.5 mg (21.0%), crospovidone 20.0 mg (13.3%), magnesium stearate 4.5 mg (3.0%), with the 300.0 mg tablet of Example 2 beside it",
   "read": "2026-12-29"
  },
  "s-gupta2023x": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for process: valsartan powder has an angle of repose above 40 degrees and needs granulation before tabletting"},
  "s-zhao2005xx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for Crospovidone row: sodium starch glycolate and croscarmellose lose swelling in acid, crospovidone does not because it is nonionic"},
  "s-lusina2005": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for a moisture statement the card lacks: ARB/thiazide tablets were moisture-sensitive and needed OPA/Al/PVC//Al blisters"},
  "s-mollic1969": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the chemistry behind the blank ph field: hydrochlorothiazide hydrolyses"}
 }
};
(function(){for(var k in REFLOC_MORE13){REFLOC[k]=REFLOC[k]||{};for(var s13 in REFLOC_MORE13[k]){REFLOC[k][s13]=REFLOC_MORE13[k][s13];}}})();

/* THE BERBERINE PATENT IS A SCAN: CN 103301084 B carries no text layer, so this
   entry was read from the page images. Page 7 prints its own page number and
   holds Example 1 in paragraphs [0044] and [0045]. */
var REFLOC_MORE14={
 "berberine-300": {
  "s-rgsrmmkxx6": {
   "loc": "p.7, Example 1",
   "what": "Example 1 in paragraphs [0044] and [0045] on printed page 7, read from the page image because the patent is a scan: berberine hydrochloride 300 g, starch 20 g, microcrystalline cellulose 25 g, crospovidone 15 g, polysorbate 80 0.8 g, magnesium stearate 4 g, a 2% hypromellose solution in an amount the patent does not state, and the coating: Opadry 18 g, triethyl citrate 1.5 g, glyceryl monostearate 0.3 g, polysorbate 0.2 g, water as the solvent",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE14){REFLOC[k]=REFLOC[k]||{};for(var s14 in REFLOC_MORE14[k]){REFLOC[k][s14]=REFLOC_MORE14[k][s14];}}})();

/* TWO LABELS: the section the card reads each one for. */
var REFLOC_MORE15={
 "valsartan": {
  "s-cn7frchtzr": {
   "loc": "section 2 Dosage and Administration",
   "what": "the hypertension dosing table: adults 80 mg to 160 mg once daily to start, 80 mg to 320 mg once daily as the range",
   "read": "2026-12-29"
  }
 },
 "atorvastatin": {
  "s-birbp7b2ph": {
   "loc": "section 11 Description",
   "what": "the inactive ingredients paragraph, which names croscarmellose sodium among them, the ingredient this card's basis points at",
   "read": "2026-12-29"
  },
  /* THE SIX PAPERS ADDED 30 DECEMBER 2026. The locator says how much of each was
     read, because two were read in full and four only from the publisher's
     abstract - a reader is owed that difference, and it is the difference between
     a claim this record can rest on and one it cannot. No read date is recorded
     for them: the reading was done by the paper pass, and this card does not
     carry its date, so these entries stay "not yet verified" rather than claiming
     a day nobody wrote down. */
  "s-atvgovind1": {"loc": "full text read", "what": "surface acidity and solid-state compatibility: the powder study in which sodium starch glycolate formed lactone through acidic surface impurities, with no alkaliser present"},
  "s-atvsalaza2": {"loc": "full text read", "what": "wet granulation and tablet evaluation of the trihydrate Form I, the process this record proposes"},
  "s-atvsonje11": {"loc": "abstract read; the publisher's version is paywalled", "what": "counterions and the amorphous salt: the crystallisation behaviour of the calcium salt"},
  "s-atvpusap14": {"loc": "abstract read; the publisher's version is paywalled", "what": "calcium carbonate as the alkaliser in a directly compressed atorvastatin tablet"},
  "s-atvlyyt23x": {"loc": "abstract read; the publisher's version is paywalled", "what": "transfer of atorvastatin tablet manufacture from batch to small-scale continuous operation"},
  "s-atvkim2008": {"loc": "abstract read; the publisher's version is paywalled", "what": "spray-dried and SAS amorphous hemi-calcium: physicochemical properties and oral bioavailability"}
 }
};
(function(){for(var k in REFLOC_MORE15){REFLOC[k]=REFLOC[k]||{};for(var s15 in REFLOC_MORE15[k]){REFLOC[k][s15]=REFLOC_MORE15[k][s15];}}})();

/* THE NICHD/FDA ORAL FORMULATIONS PLATFORM REPORT, TABLE 1: the row each card
   reads for its BCS class, by the table's own row number. */
var REFLOC_MORE16={
 "atorvastatin": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 26",
   "what": "row 26 of Table 1, the table of 382 products: atorvastatin calcium, trade name Lipitor, BCS class 2",
   "read": "2026-12-29"
  }
 },
 "omeprazole": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 267",
   "what": "row 267 of Table 1, the table of 382 products: omeprazole, trade name Prilosec, BCS class 2",
   "read": "2026-12-29"
  },
  "s-pilbra1985": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the pH line"},
  "s-riedel2005": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"},
  "s-ekpe1999xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "hctz": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 164",
   "what": "row 164 of Table 1, the table of 382 products: hydrochlorothiazide, trade name Hydrochlorothiazide, BCS classes 3 and 4",
   "read": "2026-12-29"
  }
 },
 "esomeprazole": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 119",
   "what": "row 119 of Table 1, the table of 382 products: esomeprazole magnesium, trade name Nexium, BCS class 3",
   "read": "2026-12-29"
  }
 },
 "telmisartan": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 343",
   "what": "row 343 of Table 1, the table of 382 products: telmisartan, trade name Micardis, BCS class 2",
   "read": "2026-12-29"
  },
  "s-marasi2013": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, Arginine row: alkalizer screening is what fixed telmisartan solubility and dissolution"},
  "s-ruizpi2018": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for bcs II confirmed from measured solubility and permeability, dissolution-method caution: two generics failed BE and dissolution separated them"}
 }
};
(function(){for(var k in REFLOC_MORE16){REFLOC[k]=REFLOC[k]||{};for(var s16 in REFLOC_MORE16[k]){REFLOC[k][s16]=REFLOC_MORE16[k][s16];}}})();

/* THE SAME NICHD TABLE, ON THE CARDS WHOSE NOTE NAMES NO ROW: the row was
   looked up by the drug's own name and checked against the class the card
   prints. */
var REFLOC_MORE17={
 "metronidazole": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 233",
   "what": "row 233 of Table 1, the table of 382 products: metronidazole, trade name Flagyl, BCS classes 1 and 3",
   "read": "2026-12-29"
  }
 },
 "metronidazole-50ec": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 233",
   "what": "row 233 of Table 1, the table of 382 products: metronidazole, trade name Flagyl, BCS classes 1 and 3",
   "read": "2026-12-29"
  },
  "s-wu2005xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-erah1997xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "cefuroxime": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 60",
   "what": "row 60 of Table 1, the table of 382 products: cefuroxime axetil, trade name Ceftin, BCS class 4",
   "read": "2026-12-29"
  }
 },
 "valsartan": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 370",
   "what": "row 370 of Table 1, the table of 382 products: valsartan, trade name Diovan, BCS class 2",
   "read": "2026-12-29"
  }
 },
 "glimepiride": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 156",
   "what": "row 156 of Table 1, the table of 382 products: glimepiride, trade name Amaryl, BCS class 2",
   "read": "2026-12-29"
  }
 },
 "celecoxib": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 61",
   "what": "row 61 of Table 1, the table of 382 products: celecoxib, trade name Celebrex, BCS class 2",
   "read": "2026-12-29"
  }
 },
 "pantoprazole": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 275",
   "what": "row 275 of Table 1, the table of 382 products: pantoprazole, trade name Protonix, BCS class 3",
   "read": "2026-12-29"
  }
 },
 "simvastatin": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 323",
   "what": "row 323 of Table 1, the table of 382 products: simvastatin, trade name Zocor, BCS class 2",
   "read": "2026-12-29"
  }
 },
 "cetirizine": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 63",
   "what": "row 63 of Table 1, the table of 382 products: cetirizine HCl, trade name Zyrtec, BCS classes 1 and 3",
   "read": "2026-12-29"
  }
 },
 "desloratadine": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 89",
   "what": "row 89 of Table 1, the table of 382 products: desloratadine, trade name Clarinex, BCS class 1",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE17){REFLOC[k]=REFLOC[k]||{};for(var s17 in REFLOC_MORE17[k]){REFLOC[k][s17]=REFLOC_MORE17[k][s17];}}})();

/* THE WHO BIOWAIVER LIST: Table A11.1 starts on printed page 407 and carries
   the two rows these cards read. */
var REFLOC_MORE18={
 "amoxicillin": {
  "s-zlk5zkzs4o": {
   "loc": "Table A11.1, p.407",
   "what": "amoxicillin (trihydrate), highest therapeutic dose 3000 mg, WHO classification II/IV*",
   "read": "2026-12-29"
  }
 },
 "azithromycin": {
  "s-zlk5zkzs4o": {
   "loc": "Table A11.1, p.407",
   "what": "azithromycin (dihydrate), highest therapeutic dose 2000 mg, WHO classification II/IV",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE18){REFLOC[k]=REFLOC[k]||{};for(var s18 in REFLOC_MORE18[k]){REFLOC[k][s18]=REFLOC_MORE18[k][s18];}}})();

/* THE BERBERINE CLASSIFICATION PAPER: the landing page carries the structured
   abstract, and the class is stated in its conclusion. */
var REFLOC_MORE19={
 "berberine": {
  "s-arauks3xxe": {
   "loc": "Abstract, conclusion",
   "what": "the conclusion of the structured abstract: berberine hydrochloride is a low solubility and high permeability drug, BCS class II",
   "read": "2026-12-29"
  },
  "s-battu2010x": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the solubility line, the pH line"},
  "s-lu2019xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line, solid form"},
  "s-hu2013xxxx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for cautions[4]"},
  "s-muraka2023": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line, the solubility line"}
 },
 "berberine-500": {
  "s-arauks3xxe": {
   "loc": "Abstract, conclusion",
   "what": "the conclusion of the structured abstract: berberine hydrochloride is a low solubility and high permeability drug, BCS class II",
   "read": "2026-12-29"
  },
  "s-battu2010x": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the solubility line, the pH line"},
  "s-muraka2023": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line, the solubility line"},
  "s-cui2018xxx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the first caution"},
  "s-hu2013xxxx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the challenge line"},
  "s-sen2017xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "berberine-100-marketed": {
  "s-arauks3xxe": {
   "loc": "Abstract, conclusion",
   "what": "the conclusion of the structured abstract: berberine hydrochloride is a low solubility and high permeability drug, BCS class II",
   "read": "2026-12-29"
  },
  "s-battu2010x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"},
  "s-funk2018xx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for assay caution"},
  "s-lu2019xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for solid form"},
  "s-hu2013xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the second caution"}
 },
 "berberine-300": {
  "s-arauks3xxe": {
   "loc": "Abstract, conclusion",
   "what": "the conclusion of the structured abstract: berberine hydrochloride is a low solubility and high permeability drug, BCS class II",
   "read": "2026-12-29"
  },
  "s-battu2010x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, formula:Polysorbate 80"},
  "s-lu2019xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line"},
  "s-hu2013xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, coat"},
  "s-muraka2023": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 }
};
(function(){for(var k in REFLOC_MORE19){REFLOC[k]=REFLOC[k]||{};for(var s19 in REFLOC_MORE19[k]){REFLOC[k][s19]=REFLOC_MORE19[k][s19];}}})();

/* THE KETOPROFEN MONOGRAPH: the class is stated in the abstract, on a page that
   prints its own number. */
var REFLOC_MORE20={
 "ketoprofen": {
  "s-47zzgnri2o": {
   "loc": "Abstract, p.3593",
   "what": "the abstract on printed page 3593: ketoprofen is assigned to BCS Class II, with the biowaiver conclusion drawn from it",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE20){REFLOC[k]=REFLOC[k]||{};for(var s20 in REFLOC_MORE20[k]){REFLOC[k][s20]=REFLOC_MORE20[k][s20];}}})();

/* THE EGYPTIAN DRUG DATABASE: a site over a public data file, not a document.
   The place is the record set in that file, named by the brands the card carries. */
var REFLOC_MORE21={
 "glimepiride": {
  "s-3vxk4jownd": {
   "loc": "the glimepiride product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's glimepiride records, among them AMARYL, DIABENOR, DIABRIDE, CONIDA, DIABETLESS and DIABETO, the products the card's brand table names",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE21){REFLOC[k]=REFLOC[k]||{};for(var s21 in REFLOC_MORE21[k]){REFLOC[k][s21]=REFLOC_MORE21[k][s21];}}})();

/* FOUR BIOWAIVER MONOGRAPHS READ IN THE BROWSER: each states its class in a
   section headed BCS Classification. The HTML prints no page numbers, so the
   locator is the heading as printed. */
var REFLOC_MORE22={
 "bisoprolol": {
  "s-wa5pdpuo42": {
   "loc": "section BCS Classification",
   "what": "the section's first sentence: the data classify bisoprolol unequivocally in BCS class I",
   "read": "2026-12-29"
  }
 },
 "enalapril": {
  "s-cv2mtdbvbe": {
   "loc": "section BCS Classification",
   "what": "the section's conclusion: enalapril maleate should be classified as BCS class III, corresponding to its WHO classification",
   "read": "2026-12-29"
  }
 },
 "sitagliptin": {
  "s-lohodu332l": {
   "loc": "section BCS Classification",
   "what": "the section's first sentence: high solubility and high permeability, sitagliptin phosphate classified unequivocally as a BCS class I drug",
   "read": "2026-12-29"
  }
 },
 "metronidazole": {
  "s-7b53schmql": {
   "loc": "section BCS Classification",
   "what": "the section's first sentence: metronidazole is BCS Class I, highly soluble and highly permeable",
   "read": "2026-12-29"
  },
  "s-wu2005xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the pH line"},
  "s-erah1997xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 }
};
(function(){for(var k in REFLOC_MORE22){REFLOC[k]=REFLOC[k]||{};for(var s22 in REFLOC_MORE22[k]){REFLOC[k][s22]=REFLOC_MORE22[k][s22];}}})();

/* TWO ONE-OFF DOCUMENTS: the reference product's excipient list, and the polymer
   maker's usage table. */
var REFLOC_MORE23={
 "azithromycin": {
  "s-afdir3ihrc": {
   "loc": "the Inactive excipients list under Composition, p.1",
   "what": "the reference product's excipient list: pregelatinised starch, calcium phosphate dibasic anhydrous, croscarmellose sodium, magnesium stearate and sodium lauryl sulphate blend, and the white Opadry film coat with lactose, hydroxypropyl methylcellulose, triacetin and titanium dioxide",
   "read": "2026-12-29"
  },
  "s-gandhi2002": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"},
  "s-sundar2014": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution, the process line"},
  "s-fiese1990x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-aucamp2015": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the third caution"},
  "s-tung2018xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the second caution"},
  "s-mora2018xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the BCS class, the third caution"}
 },
 "aescin-deas-gel": {
  "s-ooupfuwerx": {
   "loc": "Table 1, p.2",
   "what": "Table 1, Typical Usage Levels for Carbopol Polymers: topical gels, lotions and creams at 0.5-3.0%, the band the card's carbomer level sits in",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE23){REFLOC[k]=REFLOC[k]||{};for(var s23 in REFLOC_MORE23[k]){REFLOC[k][s23]=REFLOC_MORE23[k][s23];}}})();

/* TWO SUMMARIES OF PRODUCT CHARACTERISTICS: the section each card reads. */
var REFLOC_MORE24={
 "cefixime": {
  "s-x7jsdjiyar": {
   "loc": "sections 2 and 3",
   "what": "section 2, qualitative and quantitative composition: each tablet contains 200 mg cefixime (anhydrous); section 3, pharmaceutical form: film-coated tablet",
   "read": "2026-12-29"
  }
 },
 "aescin-deas-gel": {
  "s-reparilfac": {
   "loc": "section 2",
   "what": "2. Qualitative und quantitative Zusammensetzung: 100 g Gel enthalten Aescin 1 g und Diethylaminsalicylat 5 g, which is the 10 mg/g and 50 mg/g the card prints",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE24){REFLOC[k]=REFLOC[k]||{};for(var s24 in REFLOC_MORE24[k]){REFLOC[k][s24]=REFLOC_MORE24[k][s24];}}})();

/* THE ZOCOR PATENT: the table the card's rows are printed from is paragraph
   [0047], which the patent numbers itself; the sheet prints no page number. */
var REFLOC_MORE25={
 "simvastatin": {
  "s-zocor20031": {
   "loc": "paragraph [0047]",
   "what": "the table introduced 'For comparison the composition of the commercially available ZOCOR tablets is set forth below', 20 mg column: simvastatin 20 mg, lactose anhydrate 141.50 mg, microcrystalline cellulose 10.0 mg, pregelatinised maize starch 20.0 mg, BHA 0.04 mg, magnesium stearate 1.00 mg, talc 2.00 mg, ascorbic acid 5.0 mg, citric acid 2.5 mg, and the coating hydroxypropyl cellulose 1.65 mg, methylhydroxypropyl cellulose 1.65 mg, talc 0.60 mg, titanium dioxide 1.50 mg, iron oxide yellow 0.092 mg, iron oxide red 0.023 mg",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE25){REFLOC[k]=REFLOC[k]||{};for(var s25 in REFLOC_MORE25[k]){REFLOC[k][s25]=REFLOC_MORE25[k][s25];}}})();

/* THE DAILYMED LABEL: the strengths and the reference product's inactive
   ingredients are stated in its Description section. */
var REFLOC_MORE26={
 "hctz": {
  "s-mlyjbnie7u": {
   "loc": "section DESCRIPTION",
   "what": "the paragraph that gives the 12.5, 25 and 50 mg tablets and then the inactive ingredients: dibasic calcium phosphate dihydrate, FD&C yellow, lactose monohydrate, magnesium stearate, pregelatinized starch (starch 1500) and sodium starch glycolate",
   "read": "2026-12-29"
  },
  "s-zhao2005xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the third caution"},
  "s-desai2006x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line"},
  "s-elgiza2015": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"}
 }
};
(function(){for(var k in REFLOC_MORE26){REFLOC[k]=REFLOC[k]||{};for(var s26 in REFLOC_MORE26[k]){REFLOC[k][s26]=REFLOC_MORE26[k][s26];}}})();

/* THE MDPI PBPK REVIEW: the class and the water solubility sit in section 2.1. */
var REFLOC_MORE27={
 "atorvastatin": {
  "s-ijyrbwja2t": {
   "loc": "section 2.1 Solubility",
   "what": "section 2.1, Solubility, under 2. Physicochemical Properties: the sentences that place atorvastatin in BCS class II and give its solubility in deionized water as 0.0206 mg/mL at 37 C",
   "read": "2026-12-29"
  }
 },
 "atorvastatin-80": {
  "s-ijyrbwja2t": {
   "loc": "section 2.1 Solubility",
   "what": "section 2.1, Solubility, under 2. Physicochemical Properties: the sentences that place atorvastatin in BCS class II and give its solubility in deionized water as 0.0206 mg/mL at 37 C",
   "read": "2026-12-29"
  },
  "s-atvgovind1": {"loc": "full text read", "what": "the paper this record cites for the pH line"},
  "s-atvkim2008": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"},
  "s-telang2023": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the solubility line, formula:Eudragit E100"},
  "s-sauer2021x": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the process line"}
 }
};
(function(){for(var k in REFLOC_MORE27){REFLOC[k]=REFLOC[k]||{};for(var s27 in REFLOC_MORE27[k]){REFLOC[k][s27]=REFLOC_MORE27[k][s27];}}})();

/* THE CARVEDILOL PAPER: the class and the pH-dependent solubility the card
   carries are stated in its abstract. */
var REFLOC_MORE28={
 "carvedilol": {
  "s-wz5pymeyja": {
   "loc": "Abstract",
   "what": "the abstract's opening: the study of pH-dependent solubility and dissolution of weakly basic BCS class II drugs, low solubility and high permeability, using carvedilol, a weak base with a pKa of 7.8, as the model drug",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE28){REFLOC[k]=REFLOC[k]||{};for(var s28 in REFLOC_MORE28[k]){REFLOC[k][s28]=REFLOC_MORE28[k][s28];}}})();

/* TWO MORE ROWS OF THE NICHD TABLE: the row each card reads. */
var REFLOC_MORE29={
 "ciprofloxacin": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 69",
   "what": "row 69 of Table 1, the table of 382 products: ciprofloxacin HCl, trade name Cipro, BCS class 3",
   "read": "2026-12-29"
  },
  "s-nix1989xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"},
  "s-polk1989xx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the first caution"},
  "s-breda2009x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the BCS class"},
  "s-hubick2013": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the second caution"}
 },
 "celecoxib-200-tablet": {
  "s-32zlmy7dhr": {
   "loc": "Table 1, row 61",
   "what": "row 61 of Table 1, the table of 382 products: celecoxib, trade name Celebrex, BCS class 2",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE29){REFLOC[k]=REFLOC[k]||{};for(var s29 in REFLOC_MORE29[k]){REFLOC[k][s29]=REFLOC_MORE29[k][s29];}}})();

/* THE GLIMEPIRIDE LABEL: the dosing the card prints is section 2 of it. */
var REFLOC_MORE30={
 "glimepiride": {
  "s-rolzka475e": {
   "loc": "section 2 Dosage and Administration",
   "what": "the recommended starting dose of 1 or 2 mg once daily, increases of 1 or 2 mg no more often than every 1 to 2 weeks, a maximum of 8 mg once daily, and administration with breakfast or the first meal of the day",
   "read": "2026-12-29"
  },
  "s-ning2011xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line, the second caution"},
  "s-bonfil2012": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for solid form"},
  "s-ammar2006x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"}
 }
};
(function(){for(var k in REFLOC_MORE30){REFLOC[k]=REFLOC[k]||{};for(var s30 in REFLOC_MORE30[k]){REFLOC[k][s30]=REFLOC_MORE30[k][s30];}}})();

/* THE EMA ASSESSMENT REPORT FOR GLYXAMBI: the class sentence is on a page the
   report numbers itself. */
var REFLOC_MORE31={
 "empagliflozin": {
  "s-tbvyyiafhz": {
   "loc": "p.16",
   "what": "the sentence on printed page 16: both empagliflozin and linagliptin are classified as BCS class III compounds, high solubility and low permeability",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE31){REFLOC[k]=REFLOC[k]||{};for(var s31 in REFLOC_MORE31[k]){REFLOC[k][s31]=REFLOC_MORE31[k][s31];}}})();

/* THE FDA CHEMISTRY REVIEW FOR VIMPAT: the class sentence is on a page the
   review numbers itself. */
var REFLOC_MORE32={
 "lacosamide-gr": {
  "s-6m7kblso4k": {
   "loc": "p.8",
   "what": "the sentence on printed page 8, in the executive summary: lacosamide is a BCS Class I drug substance, in the paragraph on its physicochemical properties",
   "read": "2026-12-29"
  },
  "s-krogel1999": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the second caution"},
  "s-pawar2011x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"},
  "s-eberle2014": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the third caution"}
 },
 "lacosamide-sr": {
  "s-6m7kblso4k": {
   "loc": "p.8",
   "what": "the sentence on printed page 8, in the executive summary: lacosamide is a BCS Class I drug substance, in the paragraph on its physicochemical properties",
   "read": "2026-12-29"
  },
  "s-agrawa2003": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the second caution"},
  "s-khan2007xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the second caution"},
  "s-desai2001x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line"}
 }
};
(function(){for(var k in REFLOC_MORE32){REFLOC[k]=REFLOC[k]||{};for(var s32 in REFLOC_MORE32[k]){REFLOC[k][s32]=REFLOC_MORE32[k][s32];}}})();

/* THE ROSUVASTATIN PAPER: the class sentence is in its introduction, and the
   article prints no page number. */
var REFLOC_MORE33={
 "rosuvastatin": {
  "s-d4kzkumrvx": {
   "loc": "Introduction",
   "what": "the sentence that rosuvastatin calcium is a BCS Class II drug, low solubility and high permeability",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE33){REFLOC[k]=REFLOC[k]||{};for(var s33 in REFLOC_MORE33[k]){REFLOC[k][s33]=REFLOC_MORE33[k][s33];}}})();

/* THE DESLORATADINE CLASSIFICATION PAPER: the conclusion that carries the card's
   class is in the abstract. */
var REFLOC_MORE34={
 "desloratadine": {
  "s-gydwwud56b": {
   "loc": "Abstract",
   "what": "the abstract's closing sentence: the study confirmed that desloratadine solubility is high and dissolution is very rapid for the immediate-release reference product",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE34){REFLOC[k]=REFLOC[k]||{};for(var s34 in REFLOC_MORE34[k]){REFLOC[k][s34]=REFLOC_MORE34[k][s34];}}})();

/* THE CLARITHROMYCIN NANOSUSPENSION PAPER: the class and the water solubility
   figure the card prints are both in its introduction. */
var REFLOC_MORE35={
 "clarithromycin": {
  "s-clr2014a01": {
   "loc": "Introduction",
   "what": "the paragraph stating that under the BCS clarithromycin is a class II molecule, low solubility and high permeability in vivo, and that its water solubility is about 0.342 ug/mL, rising in acidic media",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE35){REFLOC[k]=REFLOC[k]||{};for(var s35 in REFLOC_MORE35[k]){REFLOC[k][s35]=REFLOC_MORE35[k][s35];}}})();

/* THE EMPAGLIFLOZIN MONOGRAPH: the class conclusion is in its abstract. */
var REFLOC_MORE36={
 "empagliflozin": {
  "s-ysfgvpxugd": {
   "loc": "Abstract",
   "what": "the abstract's conclusion: empagliflozin is highly soluble but not highly permeable, and was therefore concluded to be a BCS class III drug",
   "read": "2026-12-29"
  }
 }
};
(function(){for(var k in REFLOC_MORE36){REFLOC[k]=REFLOC[k]||{};for(var s36 in REFLOC_MORE36[k]){REFLOC[k][s36]=REFLOC_MORE36[k][s36];}}})();

/* THE FEMARA SMPC: the strengths and the excipient list the card reads are in
   sections 2 and 6.1 of it. */
var REFLOC_MORE37={
 "letrozole": {
  "s-lntquxnpqb": {
   "loc": "sections 2 and 6.1",
   "what": "section 2, qualitative and quantitative composition: each film-coated tablet contains 2.5 mg letrozole, with 61.5 mg lactose monohydrate as the excipient of known effect; section 6.1, list of excipients: lactose monohydrate, microcrystalline cellulose, maize starch, sodium starch glycolate, magnesium stearate and colloidal anhydrous silica, with a coating of hypromellose, talc, macrogol 8000, titanium dioxide and iron oxide yellow",
   "read": "2026-12-29"
  },
  "s-annapu2012": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-kukoba2024": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"}
 }
};
(function(){for(var k in REFLOC_MORE37){REFLOC[k]=REFLOC[k]||{};for(var s37 in REFLOC_MORE37[k]){REFLOC[k][s37]=REFLOC_MORE37[k][s37];}}})();

/* THE SAME DATA FILE, for the nineteen cards that cite it: one entry each, the
   brands named as the file spells them and no count anywhere. */
var REFLOC_MORE38={
 "cefixime": {
  "s-3vxk4jownd": {
   "loc": "the cefixime product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's cefixime records, among them CEFABRUM, CEFALOTRIGENEX, SUPRAX, HEBIXIME, WIDEPREX and VIODRILNEX, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-namiki1987": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-mallic2008": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-obaida2019": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"},
  "s-remya2010x": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the process line"}
 },
 "cefuroxime": {
  "s-3vxk4jownd": {
   "loc": "the cefuroxime axetil product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's cefuroxime axetil records, among them ZINACEF, CEROXIM, ZIMOCEFOX, HEBIUROXIME and HIGHCEF, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-jelins2006": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-zajac2003x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-nguyen1991": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the third caution, the pH line"},
  "s-sommer1984": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for cautions[3]"}
 },
 "levofloxacin": {
  "s-3vxk4jownd": {
   "loc": "the levofloxacin product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's levofloxacin records, among them TAVANIC, ALFASPECT, BIOTICAFLOX, DEBACOLEV, EXACINOP and FLOXABACT, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-shinoz2019": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the second caution"},
  "s-wallac2003": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"},
  "s-pai2006xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"}
 },
 "clarithromycin": {
  "s-3vxk4jownd": {
   "loc": "the clarithromycin product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's clarithromycin records, among them KLACID, CLARIMYCIN, ALPHACLARIN, INFECTOCURE, CLARITHRO and KAPIFECTIN, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-pereir2013": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the pH line, the second caution"},
  "s-erah1997xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-yajima1999": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, the second caution"}
 },
 "bisoprolol": {
  "s-3vxk4jownd": {
   "loc": "the bisoprolol fumarate product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's bisoprolol fumarate records, among them CONCOR, BISTOL, BISOCARD, BISOLOCK, CAPROL and BISOBETA, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-li2012xxxx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the BCS class"},
  "s-alyami2017": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the first caution"},
  "s-hassan2020": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-ibrahi2026": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the process line"}
 },
 "carvedilol": {
  "s-3vxk4jownd": {
   "loc": "the carvedilol product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's carvedilol records, among them DILATREND, CARLOL-V, CARVIPRESS, CARDILOL, CARVEDILOL and CARVILOC, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-larsen2009": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-galano2008": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-prado2018x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-murthy2011": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for cautions[3], methods"}
 },
 "enalapril": {
  "s-3vxk4jownd": {
   "loc": "the enalapril maleate product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's enalapril maleate records, among them RENITEC, ENALAP, ACAPRIL, PRES, PRESSLIGHT and EZAPRIL, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-alomar2001": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-lin2002xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-wang2004xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "valsartan": {
  "s-3vxk4jownd": {
   "loc": "the valsartan product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's valsartan records, among them TAREG, ADWIVALSAR, IDISARTAN, PRESSVAL, LASAROMEP, DISARTAN, CARDOVALDON and SARANGIOT, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-park2010xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for sol: untreated valsartan dissolves poorly at low pH; only a 1:5 poloxamer dispersion gave release across pH 1.2-6.8"},
  "s-krishn2010": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for ph: significant degradation under acid and oxidative stress, seven impurities separated"},
  "s-boerse2015": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line, cautions[0]: ribbon and granule properties shift with API concentration at high drug load"}
 },
 "sitagliptin": {
  "s-3vxk4jownd": {
   "loc": "the sitagliptin product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's sitagliptin records, among them JANUVIA, JANAGLIP, DIBACURE, GLAPTIVIA, GLIPTADALO and PHARMABETIC, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-charoo2022": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the BCS class, the second caution"},
  "s-gumien2019": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line, new caution: lactose, mannitol, fumaric acid and magnesium stearate all react with sitagliptin"},
  "s-kelleh2020": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for process: a sitagliptin phosphate combination granulated by melt, no water"}
 },
 "empagliflozin": {
  "s-3vxk4jownd": {
   "loc": "the empagliflozin product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's empagliflozin records, among them JARDIANCE, ATCOGLIFLOZIN, DIACURIMAP, EMPABETES, EMPACOZA and GLIMPACARE, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-abdelg2018": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line, the third caution"},
  "s-vankal2021": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-li2020xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"}
 },
 "ketoprofen": {
  "s-3vxk4jownd": {
   "loc": "the ketoprofen product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's ketoprofen records, among them PROFENID, ALCOFAN, FLAMIBRU, GESIKET, BI-PROFENID, BI-ALCOFAN and BI-KETOGESIC, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-tita2011xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-bagher2000": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line, the first caution"},
  "s-vergot2001": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"}
 },
 "celecoxib": {
  "s-3vxk4jownd": {
   "loc": "the celecoxib 200 mg capsules product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's celecoxib 200 mg capsules records, among them CELEBREX, CELEBORG, CELECOX, ARYTHREX and EUROCOX, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-he2008xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, the first caution, the process line"},
  "s-dun2018xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"},
  "s-shono2009x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, methods"},
  "s-chawla2003": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the pH line"}
 },
 "celecoxib-200-tablet": {
  "s-3vxk4jownd": {
   "loc": "the celecoxib 200 mg tablets product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's celecoxib 200 mg tablets records; this card carries no brand table, so no brand is named here",
   "read": "2026-12-29"
  },
  "s-he2008xxxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line, the first caution, the process line"},
  "s-dun2018xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"},
  "s-shono2009x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the challenge line"},
  "s-chawla2003": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line, the pH line"}
 },
 "esomeprazole": {
  "s-3vxk4jownd": {
   "loc": "the esomeprazole 20 mg product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's esomeprazole 20 mg records, among them NEXIUM, ESMOPUMP, ESOMEPEX, ESOMEPRAZOLE-EVA and BIORAZO, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-vanngu2017": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line, formula:Magnesium carbonate"},
  "s-riedel2005": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the first caution"},
  "s-turkog2004": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line"}
 },
 "pantoprazole": {
  "s-3vxk4jownd": {
   "loc": "the pantoprazole sodium product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's pantoprazole sodium records, among them CONTROLOC, ANTOPRAL, ZURCAL, PANTOLOC, DELPANTO and PANTONAP, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-ekpe1999xx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-wilson2013": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the process line"},
  "s-riedel2005": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the second caution"}
 },
 "rosuvastatin": {
  "s-3vxk4jownd": {
   "loc": "the rosuvastatin calcium product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's rosuvastatin calcium records, among them CRESTOR, ADVOCHOL, BEMASTRIM, BIOROSUVIN, FROSITOR and JUSTECHOL, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-butt2019xx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the process line, the solubility line"},
  "s-inam2022xx": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the solubility line"},
  "s-macwan2012": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "simvastatin": {
  "s-3vxk4jownd": {
   "loc": "the simvastatin product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's simvastatin records, among them ZOCOR, ALKOR, AMRISTATIN, SIMVACOR, SIMVASTAT and MINALIP, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-alvare2005": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-zhang2009x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-kaufma1990": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"}
 },
 "cetirizine": {
  "s-3vxk4jownd": {
   "loc": "the cetirizine hydrochloride product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's cetirizine hydrochloride records, among them ZYRTEC, ALERID, CETRAK, ALLEAR and ALLEVO, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-dyakon2010": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-likar2005x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for methods"},
  "s-sharma2014": {"loc": "abstract read; the article is open access", "what": "the paper this record cites for the process line"}
 },
 "desloratadine": {
  "s-3vxk4jownd": {
   "loc": "the desloratadine product records in the public data file, data/egyptian-drugs.json",
   "what": "the file's desloratadine records, among them AERIUS, BREVY, DELAREX, D-CLAR and ALERGAWAY, the products the card's brand table names",
   "read": "2026-12-29"
  },
  "s-rao2010xxx": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the pH line"},
  "s-porat2022x": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the BCS class, the solubility line"},
  "s-kolasi2013": {"loc": "abstract read; the publisher's version is paywalled", "what": "the paper this record cites for the solubility line"}
 }
};
(function(){for(var k in REFLOC_MORE38){REFLOC[k]=REFLOC[k]||{};for(var s38 in REFLOC_MORE38[k]){REFLOC[k][s38]=REFLOC_MORE38[k][s38];}}})();

/* READ DATES TAKEN FROM THE DOCUMENTS THEMSELVES, 31 DECEMBER 2026.
   Seven sources were opened and the figure or statement the record cites was
   found at the place named here, so the entry carries the day it was read. The
   place is what was actually seen in the document, not a page invented to look
   finished: where the document has no page number, the section or the table is
   named instead. Nothing here changes a figure, a band or a claim; it records
   that the document was read and where.
   Each entry is merged over whatever the record already holds, so a locator
   that was there before is kept. */
var REFLOC_READ_20261231={
 "berberine":{"s-kges2yjj2n":{loc:"abstract: decreased solubility with the ionic surfactants sodium lauryl sulfate and cetyl trimethyl ammonium bromide",read:"2026-12-31"}},
 "cefixime":{"s-gwgiwhi3hb":{loc:"introduction: cefixime is BCS class IV, poor water solubility and less permeability",read:"2026-12-31"}},
 "aescin-deas-gel":{"s-nus5czwazd":{loc:"abstract: cmc 0.38 ± 0.09 mM at 10 °C and 0.32 ± 0.13 mM at 50 °C",read:"2026-12-31"}},
 "atorvastatin-80":{
   "s-32zlmy7dhr":{loc:"the BCS class table, row 26: atorvastatin calcium, Lipitor, class 2",read:"2026-12-31"},
   "s-birbp7b2ph":{loc:"How Supplied: 10, 20, 40 and 80 mg atorvastatin tablets",read:"2026-12-31"}},
 "atorvastatin":{"s-tho5fnqiie":{loc:"Example 1, formulation I: atorvastatin calcium 82.9 mg, total 392.9 mg",read:"2026-12-31"}},
 "metronidazole-200":{"s-le4q6j5fsf":{loc:"Example 1, prescription table: metronidazole 50 kg, white sugar 9 kg, dextrin 2.5 kg per 250,000 tablets",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var sid in REFLOC_READ_20261231[k]){
      var add=REFLOC_READ_20261231[k][sid], cur=REFLOC[k][sid]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][sid]=cur;
    }
  }
})();

/* THE FDA DISSOLUTION METHODS DATABASE, READ ROW BY ROW, 31 DECEMBER 2026.
   The whole table was read from the database's own full export
   (dsp_getallData.cfm, 1,717 rows), and each of these records was checked
   against the row its card quotes: the row's own statement, its conditions and
   its update date. Where the card's figure is an absence - a product the
   database carries no row for - the absence was checked in the same table.
   One entry was left undated because the row it quotes is another dosage
   form's: desloratadine. That one is reported, not dated. */
var REFLOC_READ_FDA_20261231={
 "metformin":{"s-vqy7wkxnkp":{loc:"Metformin HCl, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "ibuprofen":{"s-vqy7wkxnkp":{loc:"Ibuprofen, Tablet: the row says \"Refer to USP\", updated 07/25/2007",read:"2026-12-31"}},
 "diclofenac":{"s-vqy7wkxnkp":{loc:"Diclofenac, Tablet (Delayed Release) and Tablet (Extended Release): both say \"Refer to USP\", updated 06/10/2009",read:"2026-12-31"}},
 "metronidazole":{"s-vqy7wkxnkp":{loc:"Metronidazole, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "metronidazole-200":{"s-vqy7wkxnkp":{loc:"Metronidazole, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "losartan":{"s-vqy7wkxnkp":{loc:"Losartan Potassium, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "losartan-100":{"s-vqy7wkxnkp":{loc:"Losartan Potassium, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "hctz":{"s-vqy7wkxnkp":{loc:"Hydrochlorothiazide, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "ciprofloxacin":{"s-vqy7wkxnkp":{loc:"Ciprofloxacin, Tablet: the row says \"Refer to USP\", updated 09/02/2010",read:"2026-12-31"}},
 "amoxicillin":{"s-vqy7wkxnkp":{loc:"Amoxicillin, Capsule and Tablet: both rows say \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "azithromycin":{"s-vqy7wkxnkp":{loc:"Azithromycin, Tablet: the row says \"Refer to USP\", updated 12/22/2016",read:"2026-12-31"}},
 "cefuroxime":{"s-vqy7wkxnkp":{loc:"Cefuroxime Axetil, Tablet: the row says \"Refer to USP\", updated 07/25/2007",read:"2026-12-31"}},
 "levofloxacin":{"s-vqy7wkxnkp":{loc:"Levofloxacin, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "clarithromycin":{"s-vqy7wkxnkp":{loc:"Clarithromycin, Tablet: the row says \"Refer to USP\", updated 07/25/2007",read:"2026-12-31"}},
 "doxycycline":{"s-vqy7wkxnkp":{loc:"Doxycycline Hyclate, Capsule: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "empagliflozin":{"s-vqy7wkxnkp":{loc:"Empagliflozin, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "letrozole":{"s-vqy7wkxnkp":{loc:"Letrozole, Tablet: the row says \"Refer to FDA's Dissolution Guidance, 2018\", updated 07/02/2020",read:"2026-12-31"}},
 "atorvastatin":{"s-vqy7wkxnkp":{loc:"Atorvastatin Calcium, Tablet: II (Paddle) 75 rpm, 0.05 M phosphate buffer pH 6.8, 900 mL, 5, 10, 15 and 30 minutes, updated 01/15/2004",read:"2026-12-31"}},
 "atorvastatin-80":{"s-vqy7wkxnkp":{loc:"Atorvastatin Calcium, Tablet: II (Paddle) 75 rpm, 0.05 M phosphate buffer pH 6.8, 900 mL, 5, 10, 15 and 30 minutes, updated 01/15/2004",read:"2026-12-31"}},
 "ketoprofen":{"s-vqy7wkxnkp":{loc:"Ketoprofen, Tablet: II (Paddle) 50 rpm, SIF buffer without enzyme pH 7.4, 900 mL, 10, 20, 30, 45 and 60 minutes, updated 02/05/2004; and Capsule: II (Paddle with sinker) 50 rpm, 0.05 M potassium phosphate buffer pH 7.4, 1000 mL, 10, 20 and 30 minutes, updated 02/09/2023",read:"2026-12-31"}},
 "celecoxib":{"s-vqy7wkxnkp":{loc:"Celecoxib, Capsule: II (Paddle), 50, 100 and 200 mg at 50 rpm and 400 mg at 75 rpm, Tier 1 1000 mL 0.04 M tribasic sodium phosphate pH 12 with 1% SLS, sampling 10, 20, 30, 45 and 60 minutes, updated 07/01/2010",read:"2026-12-31"}},
 "celecoxib-200-tablet":{"s-vqy7wkxnkp":{loc:"no celecoxib tablet row exists in the database: the only celecoxib row is the Capsule row updated 07/01/2010, and the one tablet row is celecoxib with tramadol",read:"2026-12-31"}},
 "semaglutide":{"s-vqy7wkxnkp":{loc:"Semaglutide, Tablet: II (Paddle) 70 rpm, 500 mL 50 mM phosphate buffer with 0.05% Brij 35 pH 6.8, 10 to 75 minutes, updated 08/19/2021; and Semaglutide (1.5, 4, 9 and 25 mg), Tablet: I (Basket) 75 rpm, 500 mL, updated 03/25/2026",read:"2026-12-31"}},
 "berberine":{"s-vqy7wkxnkp":{loc:"the database carries no berberine row at all: every berberine record on this tool cites it for that absence",read:"2026-12-31"}},
 "berberine-300":{"s-vqy7wkxnkp":{loc:"the database carries no berberine row at all: every berberine record on this tool cites it for that absence",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_FDA_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var sid in REFLOC_READ_FDA_20261231[k]){
      var add=REFLOC_READ_FDA_20261231[k][sid], cur=REFLOC[k][sid]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][sid]=cur;
    }
  }
})();

/* THE BERRERINE PATENTS, READ AT THEIR OWN EXAMPLES, 31 DECEMBER 2026.
   Three patent documents carry most of the berberine citations, so each was
   read once and every record that cites it was checked against the same
   passage: WO 2019/024949 A1 Example 1 Table 1 (500 mg), CN 103301084 B (300 mg
   per tablet, stated in the summary and in claim 1) and EP 3117825 A1 Example 1
   (320 mg with three other actives). CN 1682720 A is not dated: its text states
   no strength and its example table is an image, so the 100 mg the card names
   is not something this reading established. */
var REFLOC_READ_PATENTS_20261231={
 "berberine":{
   "s-3exoj7dlkj":{loc:"WO 2019/024949 A1, Example 1, Table 1: berberine 500.00 mg, silicified microcrystalline cellulose 332.5 mg, colloidal anhydrous silica 27.00 mg, croscarmellose sodium 18.00 mg, magnesium stearate 22.50 mg, core 900.0 mg",read:"2026-12-31"},
   "s-mlrj2zrqvk":{loc:"EP 3117825 A1, Example 1 (tablets for oral use): berberine chloride 320 mg with red yeast rice 30 mg, Morus alba 300 mg and policosanol 5.5 mg, total 900 mg",read:"2026-12-31"},
   "s-rgsrmmkxx6":{loc:"CN 103301084 B: every tablet contains berberine hydrochloride 300 mg (summary and claim 1)",read:"2026-12-31"}},
 "berberine-100-marketed":{
   "s-3exoj7dlkj":{loc:"WO 2019/024949 A1, Example 1, Table 1: berberine 500.00 mg, silicified microcrystalline cellulose 332.5 mg, colloidal anhydrous silica 27.00 mg, croscarmellose sodium 18.00 mg, magnesium stearate 22.50 mg, core 900.0 mg",read:"2026-12-31"},
   "s-mlrj2zrqvk":{loc:"EP 3117825 A1, Example 1 (tablets for oral use): berberine chloride 320 mg with red yeast rice 30 mg, Morus alba 300 mg and policosanol 5.5 mg, total 900 mg",read:"2026-12-31"},
   "s-rgsrmmkxx6":{loc:"CN 103301084 B: every tablet contains berberine hydrochloride 300 mg (summary and claim 1)",read:"2026-12-31"}},
 "berberine-300":{
   "s-3exoj7dlkj":{loc:"WO 2019/024949 A1, Example 1, Table 1: berberine 500.00 mg, silicified microcrystalline cellulose 332.5 mg, colloidal anhydrous silica 27.00 mg, croscarmellose sodium 18.00 mg, magnesium stearate 22.50 mg, core 900.0 mg",read:"2026-12-31"},
   "s-mlrj2zrqvk":{loc:"EP 3117825 A1, Example 1 (tablets for oral use): berberine chloride 320 mg with red yeast rice 30 mg, Morus alba 300 mg and policosanol 5.5 mg, total 900 mg",read:"2026-12-31"},
   "s-rgsrmmkxx6":{loc:"CN 103301084 B: every tablet contains berberine hydrochloride 300 mg (summary and claim 1)",read:"2026-12-31"}},
 "berberine-500":{
   "s-mlrj2zrqvk":{loc:"EP 3117825 A1, Example 1 (tablets for oral use): berberine chloride 320 mg with red yeast rice 30 mg, Morus alba 300 mg and policosanol 5.5 mg, total 900 mg",read:"2026-12-31"},
   "s-rgsrmmkxx6":{loc:"CN 103301084 B: every tablet contains berberine hydrochloride 300 mg (summary and claim 1)",read:"2026-12-31"}},
 "berberine-combo":{
   "s-3exoj7dlkj":{loc:"WO 2019/024949 A1, Example 1, Table 1: berberine 500.00 mg, silicified microcrystalline cellulose 332.5 mg, colloidal anhydrous silica 27.00 mg, croscarmellose sodium 18.00 mg, magnesium stearate 22.50 mg, core 900.0 mg",read:"2026-12-31"},
   "s-rgsrmmkxx6":{loc:"CN 103301084 B: every tablet contains berberine hydrochloride 300 mg (summary and claim 1)",read:"2026-12-31"}}
};
/* DESLORATADINE, BOTH FDA ROWS READ, 31 DECEMBER 2026.
   The card now prints the database's two desloratadine rows, each named for the
   dosage form it belongs to: the plain tablet's, which defers to the 2018
   guidance, and the orally disintegrating tablet's, which states the 900 mL
   conditions. Both were read in the database's own export, so the entry is
   dated against them. */
var REFLOC_READ_DESLORATADINE_20261231={
 "desloratadine":{"s-vqy7wkxnkp":{loc:"Desloratadine, Tablet: the row says \u201cRefer to FDA's Dissolution Guidance, 2018\u201d, updated 07/02/2020; and Desloratadine, Tablet (Orally Disintegrating): 900 mL 0.1 N HCl at 50 rpm, 3, 6, 10 and 15 minutes, updated 06/18/2007",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_DESLORATADINE_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var sid in REFLOC_READ_DESLORATADINE_20261231[k]){
      var add=REFLOC_READ_DESLORATADINE_20261231[k][sid], cur=REFLOC[k][sid]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][sid]=cur;
    }
  }
})();
/* TWO DAILYMED LABELS NOW IN THE REGISTRY, READ 31 DECEMBER 2026.
   Each of these entries named a DailyMed label without a link, so a reader could
   not open it and nothing could be dated against it. The label is now in the
   source registry with its set id, and the entry is dated against what its own
   sentence claims: the dosage form and route the label carries, and the tablet
   description it prints. */
var REFLOC_READ_DAILYMED_20261231={
 "atorvastatin":{"s-jvm43m232k":{loc:"set id a60cc18b-0631-4cf0-b021-9f52224ece65: dosage form TABLET, FILM COATED, route ORAL, and the 20 mg tablet described as white, elliptical, debossed 20 and VLE 156",read:"2026-12-31"}},
 "letrozole":{"s-qgch5wgxno":{loc:"set id 82b77d74-085f-45ac-a7dd-1f5c038bf406: dosage form TABLET, FILM COATED, route ORAL, and the 2.5 mg tablet described as dark yellow, round, biconvex, imprinted FV",read:"2026-12-31"}},
 "atorvastatin-80":{"s-c5d3wkgs6j":{loc:"set id a60cc18b-0631-4cf0-b021-9f52224ece65: dosage form TABLET, FILM COATED, route ORAL, and the 80 mg tablet described as white, elliptical, debossed 80 and VLE 158",read:"2026-12-31"}},
 "simvastatin":{"s-hhnr7aru54":{loc:"set id 8f55d5de-5a4f-4a39-8c84-c53976dd6af9: dosage form TABLET, FILM COATED, route ORAL, the 20 mg tablet described as tan, oval, marked MSD 740 on one side and plain on the other, and the how-supplied row giving unit-of-use bottles of 30 (NDC 78206-181-01) and 90",read:"2026-12-31"}},
 "lacosamide-gr":{"s-ks6npp2zee":{loc:"set id 9e79b42c-38a3-4b2c-a196-a5a1948250e2: dosage form TABLET, FILM COATED, route ORAL, and the 100 mg tablet described as dark yellow, oval, film-coated, debossed SP on one side and 100 on the other, supplied in bottles of 60 (NDC 0131-2478-35) and unit-dose cartons of 60 (NDC 0131-2478-60)",read:"2026-12-31"}},
 "valsartan":{"s-e3mcsfdie5":{loc:"set id 5ddba454-f3e6-43c2-a7a6-58365d297213: dosage form TABLET, route ORAL, and the 80 mg tablet described as pale red almond shaped film-coated, in bottles of 30 and 90",read:"2026-12-31"}},
 "enalapril":{"s-th3sr3zu36":{loc:"set id 39631f1f-5d19-43c1-b504-bf56d991ed97: dosage form TABLET, route ORAL, and the how-supplied table giving bottles of 30 and 90 with desiccant for each strength",read:"2026-12-31"}}
};
var REFLOC_READ_USP_20261231={
 "aescin-deas-gel":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"}},
 "amlodipine":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "amlodipine-10":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "amoxicillin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "atorvastatin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "atorvastatin-80":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "azithromycin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "azithromycin-250":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "berberine":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "berberine-100-marketed":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "berberine-300":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "berberine-500":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "berberine-combo":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "bisoprolol":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "carvedilol":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "cefixime":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "cefuroxime":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "celecoxib":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "celecoxib-200-tablet":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "cetirizine":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "ciprofloxacin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "clarithromycin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "desloratadine":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "diclofenac":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "doxycycline":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "empagliflozin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "enalapril":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "esomeprazole":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "glimepiride":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "hctz":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "ibuprofen":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "ketoprofen":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "lacosamide-gr":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "lacosamide-sr":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "letrozole":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "levofloxacin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "losartan":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "losartan-100":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "metformin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "metronidazole":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "metronidazole-200":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "metronidazole-50ec":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "omeprazole":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "pantoprazole":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "paracetamol":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "pregabalin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "rosuvastatin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "semaglutide":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "simvastatin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "sitagliptin":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "telmisartan":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "valsartan":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "valsartan-hctz":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}},
 "vitamind3":{"s-nug37b57lk":{loc:"official 1 Dec 2025: Introduction and Method I to Method III - the requirement is given in the individual monograph under the heading Water, and unless the monograph specifies otherwise the water is determined by Method Ia, direct titration",read:"2026-12-31"},"s-joq5tcm5c7":{loc:"official 1 Aug 2023: Procedure - a weight loss from a single test or the mean of three tests of not more than 1.0% is considered acceptable for most products, with the drum of 283.0 to 291.0 mm internal diameter at 24 to 26 rpm for 100 rotations",read:"2026-12-31"},"s-semdcvbyf4":{loc:"official 1 May 2019: Introduction - an acceptable value for the strength of the compact must consider the intended use as well as the mechanism of release of the active ingredient, and breaking force is the preferred term over hardness",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_USP_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var sid in REFLOC_READ_USP_20261231[k]){
      var add=REFLOC_READ_USP_20261231[k][sid], cur=REFLOC[k][sid]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][sid]=cur;
    }
  }
})();
(function(){
  for(var k in REFLOC_READ_DAILYMED_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var sid in REFLOC_READ_DAILYMED_20261231[k]){
      var add=REFLOC_READ_DAILYMED_20261231[k][sid], cur=REFLOC[k][sid]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][sid]=cur;
    }
  }
})();
(function(){
  for(var k in REFLOC_READ_PATENTS_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var sid in REFLOC_READ_PATENTS_20261231[k]){
      var add=REFLOC_READ_PATENTS_20261231[k][sid], cur=REFLOC[k][sid]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][sid]=cur;
    }
  }
})();

var REFLOC_READ_PATENTS_20261231B={
 "losartan-100":{"s-zyxkzjwid4":{loc:"Table 1, per tablet in mg: losartan potassium 100.00, lactose monohydrate 51, pregelatinized starch 41.90, microcrystalline cellulose 105, magnesium stearate 2.10, TOTAL (CORE) 300.00; coating hydroxypropylmethylcellulose 3.60, hydroxypropylcellulose 3.60, deionized water 111.00, titanium dioxide 1.80, micronized carnauba wax 0.05, TOTAL (TABLET) 309.05",read:"2026-12-31"}},
 "atorvastatin":{"s-7ahvdnzfta":{loc:"the degradation passage: the lactone is formed by internal condensation (loss of water) of the alcohol and carboxylic acid, and is the major degradant of atorvastatin found upon wet granulation and tablet formation, especially in the absence of alkaline earth metal salts; the abstract states a wet granulated composition with less than about 5 weight % of an alkaline earth metal salt additive gives not more than about 3% atorvastatin lactone",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_PATENTS_20261231B){
    REFLOC[k]=REFLOC[k]||{};
    for(var sid in REFLOC_READ_PATENTS_20261231B[k]){
      var add=REFLOC_READ_PATENTS_20261231B[k][sid], cur=REFLOC[k][sid]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][sid]=cur;
    }
  }
})();
var REFLOC_READ_LABELS_20261231={
 "losartan":{"s-3e3dmpqpm7":{loc:"set id 9949448f-c3b9-44ee-94ed-c1aca8c90f39: dosage forms and strengths - 50 mg white oval film-coated with code 952 on one side and scored on the other, 100 mg white teardrop-shaped with code 960 on one side; how supplied - bottles of 30 and 90, NDC 78206-122-01 and -02 for 50 mg, 78206-123-01 and -02 for 100 mg; store at 25 C with excursions permitted to 15-30 C, keep the container tightly closed, protect from light; inactive ingredients - microcrystalline cellulose, lactose hydrous, pregelatinized starch, magnesium stearate, hydroxypropyl cellulose, hypromellose and titanium dioxide, and the tablets may also contain carnauba wax",read:"2026-12-31"}},
 "losartan-100":{"s-5o4rclmwoq":{loc:"set id 9949448f-c3b9-44ee-94ed-c1aca8c90f39: dosage forms and strengths - 50 mg white oval film-coated with code 952 on one side and scored on the other, 100 mg white teardrop-shaped with code 960 on one side; how supplied - bottles of 30 and 90, NDC 78206-122-01 and -02 for 50 mg, 78206-123-01 and -02 for 100 mg; store at 25 C with excursions permitted to 15-30 C, keep the container tightly closed, protect from light; inactive ingredients - microcrystalline cellulose, lactose hydrous, pregelatinized starch, magnesium stearate, hydroxypropyl cellulose, hypromellose and titanium dioxide, and the tablets may also contain carnauba wax",read:"2026-12-31"}},
 "amlodipine":{"s-lvuyyn2kie":{loc:"set id 7367289c-b0b0-466a-83e2-558e2985c29f: inactive ingredients - microcrystalline cellulose, dibasic calcium phosphate anhydrous, sodium starch glycolate and magnesium stearate",read:"2026-12-31"}},
 "celecoxib":{"s-ze2lgaydrj":{loc:"set id 2d6675e4-5859-4be2-8037-a20ce9f707aa: inactive ingredients - croscarmellose sodium, edible inks, gelatin, lactose monohydrate, magnesium stearate, povidone and sodium lauryl sulfate; the 200 mg capsule is white with reverse printed white on a gold band, marked 7767 on the cap and 200 on the body",read:"2026-12-31"}},
 "esomeprazole":{"s-cv7zmrch3d":{loc:"set id f4853677-1622-4037-688b-fdf533a11d96: how supplied - the 20 mg capsule is an opaque, hard gelatin, amethyst coloured capsule with two radial bars in yellow on the cap and NEXIUM 20 mg in yellow on the body, NDC 0186-5020-31 unit of use bottles of 30 and NDC 0186-5020-54 bottles of 90; inactive ingredients - glyceryl monostearate 40-55, hydroxypropyl cellulose, hypromellose, magnesium stearate, methacrylic acid copolymer type C, polysorbate 80, sugar spheres, talc and triethyl citrate, with the capsule shell's own ingredients stated separately",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_LABELS_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var s in REFLOC_READ_LABELS_20261231[k]){
      var add=REFLOC_READ_LABELS_20261231[k][s], cur=REFLOC[k][s]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][s]=cur;
    }
  }
})();
var REFLOC_READ_USP_20261231B={
 "metformin":{"s-7vsmllnkju":{loc:"official 1 Oct 2026: a basket-rack assembly in the immersion fluid at 37 +/- 2 degrees, raised and lowered 29 to 32 times a minute through 53 to 57 mm, in usually 700 mL of fluid, and the sentence that if 1 or 2 units fail the test is repeated on 12 more",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_USP_20261231B){
    REFLOC[k]=REFLOC[k]||{};
    for(var s in REFLOC_READ_USP_20261231B[k]){
      var add=REFLOC_READ_USP_20261231B[k][s], cur=REFLOC[k][s]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][s]=cur;
    }
  }
})();
var REFLOC_READ_PAPERS_20261231={
 "amoxicillin":{"s-g6lklncjn4":{loc:"Table 1, Formulation Table of Amoxicillin Immediate Release Tablets: amoxicillin trihydrate is 375 mg in all nine formulations, the total tablet weight is 500 mg in each, and talc is 5, 5, 4, 5, 2, 3, 3, 5 and 3 mg per tablet, which is 0.4% to 1.0% of the 500 mg tablet",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_PAPERS_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var s in REFLOC_READ_PAPERS_20261231[k]){
      var add=REFLOC_READ_PAPERS_20261231[k][s], cur=REFLOC[k][s]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][s]=cur;
    }
  }
})();
var REFLOC_READ_EDA_20261231={
 "losartan":{"s-ln2z2m6ows":{loc:"the register's own record for COZAAR 50 mg 50 mg, registration 19460: registration type Imported, applicant Organon pharmaceuticals Egypt LLC, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature or below 30°C; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "losartan-100":{"s-ln2z2m6ows":{loc:"the register's own record for Cozaar 100 mg, registration 194: registration type Secondary Bulk, applicant Global NAPI Pharmaceuticals - GNP, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30°C, store in original package to protect from light & moisture; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "letrozole":{"s-ln2z2m6ows":{loc:"the register's own record for Femara 2.500 mg, registration 19964: registration type Imported, applicant Novartis Pharma, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30°C, Protect from Moisture.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "metformin":{"s-ln2z2m6ows":{loc:"the register's own record for Glucophage 500 mg 500 mg, registration 23436: registration type Under License, applicant Minapharm company for pharmaceuticals and chemical industries, Film Coated Tablets / ORALLY, shelf life 48 Month(s), storage Store at temperature not exceeding 30?, in a dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "paracetamol":{"s-ln2z2m6ows":{loc:"the register's own record for Panadol 500 mg 500 mg, registration 27330: registration type Under License, applicant Alexandria Co. For Pharmaceuticals and Chemical Industries, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30 °c , in a dry place; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "ibuprofen":{"s-ln2z2m6ows":{loc:"the register's own record for Brufen ® 200 mg 200 mg, registration 17140: registration type Under License, applicant Abbott Scientific Office, Sugar Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30 ?C, away from light, keep in dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "diclofenac":{"s-ln2z2m6ows":{loc:"the register's own record for Voltaren 50 mg, registration 18722: registration type Under License, applicant Novartis Pharma, Enteric Coated Tablet / ORALLY, shelf life 24 Month(s), storage Store at temperature not exceeding 30°C away from heat and humidity.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "azithromycin":{"s-ln2z2m6ows":{loc:"the register's own record for Zithromax 500 mg, registration 34464: registration type Imported, applicant Pfizer Biopharmaceuticals Egypt LLC, Film Coated Tablets / I.V \\ Infusion, shelf life 36 Month(s), storage Store at temperature not exceeding 30 °C.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "vitamind3":{"s-ln2z2m6ows":{loc:"the register's own record for Cholecalcital 1000 IU 1000 I.U., registration 35769: registration type Local, applicant Multicare Egypt for Pharmaceutical Industries, Film Coated Tablets / ORALLY, shelf life 24 Month(s), storage Store at temperature not exceeding 30°C, in a dry place , protect from light.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "amlodipine":{"s-ln2z2m6ows":{loc:"the register's own record for Norvasc 5 mg, registration 23114: registration type Under License, applicant Viatris Egypt, Tablets / ORALLY, shelf life 36 Month(s), storage Store at Temperature not Exceeding 30°C in a dry Place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "cefixime":{"s-ln2z2m6ows":{loc:"the register's own record for SUPRAX 200 mg 200 mg, registration 18264: registration type Under License, applicant Hikma Pharmaceuticals industries, Hard Gelatin Capsules / ORALLY, shelf life 36 Month(s), storage store at temperature not exceeding 30 c, in dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "levofloxacin":{"s-ln2z2m6ows":{loc:"the register's own record for Tavanic® 500 mg, registration 20363: registration type Under License, applicant Sanofi Egypt, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at a temperature not exceeding 30 °C, in a dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "clarithromycin":{"s-ln2z2m6ows":{loc:"the register's own record for Klacid ® 500 mg 500 mg, registration 21844: registration type Under License, applicant Abbott Scientific Office, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at a temperature not exceeding 30 °C in a dry place, protected from light.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "doxycycline":{"s-ln2z2m6ows":{loc:"the register's own record for Vibramycin 100 mg, registration 18050: registration type Under License, applicant Pfizer Biopharmaceuticals Egypt LLC, Hard Gelatin Capsules / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30 °C, in dry place .; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "bisoprolol":{"s-ln2z2m6ows":{loc:"the register's own record for Concor® 5mg 5 mg, registration 23899: registration type Under License, applicant Amoun Pharmaceutical Company, Film Coated Tablets / ORALLY, shelf life 48 Month(s), storage Store at temperature not exceeding 25°C , in dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "carvedilol":{"s-ln2z2m6ows":{loc:"the register's own record for DILATREND 25mg tab. 25 mg, registration 18846: registration type Imported, applicant Science Forum for research studies and consultation ( SIPS ), Tablets / ORALLY, shelf life 48 Month(s), storage not stated (the EDA record's storage field prints only \"°C\", with no value, so storage is not stated); read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "glimepiride":{"s-ln2z2m6ows":{loc:"the register's own record for Amaryl 2mg 2 mg, registration 19397: registration type Under License, applicant Sanofi Egypt, Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30°C, in a dry place; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "sitagliptin":{"s-ln2z2m6ows":{loc:"the register's own record for Januvia® 100 mg 100 mg, registration 26006: registration type Imported, applicant MERCK SHARP and DOHME SCIENTIFIC OFFICE, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at or below 30°C. keep in a dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "empagliflozin":{"s-ln2z2m6ows":{loc:"the register's own record for Jardiance 10 mg, registration 31479: registration type Imported, applicant Boehringer Ingelheim, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30°C; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "celecoxib":{"s-ln2z2m6ows":{loc:"the register's own record for Celebrex* 200 mg 200 mg, registration 20704: registration type Under License, applicant Viatris Egypt, Hard Gelatin Capsules / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30°C in a dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "esomeprazole":{"s-ln2z2m6ows":{loc:"the register's own record for NEXIUM 20 mg, registration 24210: registration type Bulk, applicant AstraZeneca Egypt for Pharmaceutical Industries, Gastro resistant tablet / ORALLY, shelf life 36 Month(s), storage not stated (the EDA record's storage field prints only \"°C\", with no value, so storage is not stated); read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "pantoprazole":{"s-ln2z2m6ows":{loc:"the register's own record for Controloc 40mg 40 mg, registration 19449: registration type Imported, applicant Acino Egypt, Gastro resistant tablet / ORALLY, shelf life 36 Month(s), storage Store at temperature below 30°C.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "rosuvastatin":{"s-ln2z2m6ows":{loc:"the register's own record for Crestor 10 mg 10 mg, registration 167: registration type Bulk, applicant AstraZeneca Egypt for Pharmaceutical Industries, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Do not Store above 30°C. Store in the original package to protect from moisture.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "cetirizine":{"s-ln2z2m6ows":{loc:"the register's own record for Zyrtec 10mg F.C.T 10 mg, registration 18036: registration type Under License, applicant Glaxo smithkline, Film Coated Tablets / ORALLY, shelf life 36 Month(s), storage Store at temperature not exceeding 30 in a dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "desloratadine":{"s-ln2z2m6ows":{loc:"the register's own record for Aerius* 5 mg, registration 23712: registration type Imported, applicant Organon pharmaceuticals Egypt LLC, Film Coated Tablets / ORALLY, shelf life 24 Month(s), storage Store at temperature not exceeding 30°C; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "azithromycin-250":{"s-ln2z2m6ows":{loc:"the register's own record for Azithromycin- Zeta Pharma 250 mg 250 mg, registration 38047: registration type Local, applicant Zeta Pharma for Pharmaceutical Industries (Zeta Pharma), Hard Gelatin Capsules / not stated, shelf life 24 Month(s), storage Store at a temperature not exceeding 30°C, in a dry place.; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}},
 "aescin-deas-gel":{"s-ln2z2m6ows":{loc:"the register's own record for Reparil-Gel N 0 comb, registration 24521: registration type Under License, applicant Chemical Industries Development (CID), Topical Gel / TOPICAL, shelf life 36 Month(s), storage Store at temperature not exceeding 30 °C; read on the register on 28 December 2026 and confirmed against this card on 31 December 2026",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_EDA_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var s in REFLOC_READ_EDA_20261231[k]){
      var add=REFLOC_READ_EDA_20261231[k][s], cur=REFLOC[k][s]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][s]=cur;
    }
  }
})();
var REFLOC_READ_IIID_20261231={
 "ibuprofen":{"s-fm5xltfqer":{loc:"the IIID's own entries for this record's like-for-like comparisons: SODIUM STARCH GLYCOLATE TYPE A, route ORAL, dosage form TABLET, maximum potency per unit dose 876 mg; and TALC, route ORAL, dosage form TABLET, maximum potency per unit dose 1000 mg, both read on 31 December 2026",read:"2026-12-31"}},
 "desloratadine":{"s-fm5xltfqer":{loc:"the IIID's own entry ZINC STEARATE, route ORAL, dosage form TABLET, FILM COATED, maximum potency per unit dose 15.2 mg, read on 31 December 2026",read:"2026-12-31"}},
 "amlodipine-10":{"s-fm5xltfqer":{loc:"the IIID's own entry SODIUM STARCH GLYCOLATE TYPE A, the name the IIID carries for sodium carboxymethyl starch, route ORAL, dosage form TABLET, maximum potency per unit dose 876 mg, read on 31 December 2026",read:"2026-12-31"}},
 "aescin-deas-gel":{"s-fm5xltfqer":{loc:"the IIID's own entry CARBOMER HOMOPOLYMER, route TOPICAL, dosage form GEL, maximum potency per unit dose 0.7 %w/w, read on 31 December 2026. The Handbook gives a usual range of 0.5-2.0% w/w for a gelling agent and the FDA gives a maximum that has appeared in an approved product, so the upper end of this proposal is above anything registered",read:"2026-12-31"}}
};
(function(){
  for(var k in REFLOC_READ_IIID_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var s in REFLOC_READ_IIID_20261231[k]){
      var add=REFLOC_READ_IIID_20261231[k][s], cur=REFLOC[k][s]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      REFLOC[k][s]=cur;
    }
  }
})();
var REFLOC_READ_OPEN_SET_20261231={
 "ibuprofen": {
  "s-5rwx27exur": {
   "loc": "",
   "what": "openFDA set 00653b7c is Ibuprofen Dye Free, Drug Facts, ibuprofen USP 200 mg per tablet.",
   "read": "2026-12-31"
  },
  "s-918aedb8af": {
   "loc": "Table 1",
   "what": "Header 01-Dec-2016; assay 90.0%-110.0% and Table 1 (related compound J 0.2, related compound C 0.25, unspecified 0.2, total 1.5) match the card.",
   "read": "2026-12-31"
  }
 },
 "metronidazole": {
  "s-4mp5patpjf": {
   "loc": "",
   "what": "Patent number and subject are right; the patent's own title is \"Formulations of metronidazole for the treatment of pouchitis\".",
   "read": "2026-12-31"
  },
  "s-c97f554ff4": {
   "loc": "",
   "what": "HPRA Flagyl 400 mg Tablets SmPC prints the description, packaging, three-year shelf life, storage sentence and seven excipients as the card has them.",
   "read": "2026-12-31"
  },
  "s-77f2ca684c": {
   "loc": "Table 1",
   "what": "Same Metronidazole Tablets document as the metronidazole-200 card, header 01-Aug-2023; assay and Table 1 match.",
   "read": "2026-12-31"
  }
 },
 "metronidazole-200": {
  "s-zbs5tf2fgp": {
   "loc": "Table 1",
   "what": "Table 1 prints maize starch as single figures (30 g at 40%, 7.5 g at 10%, 3.75 g at 5% for batch I) with no ranges.",
   "read": "2026-12-31"
  },
  "s-4mp5patpjf": {
   "loc": "",
   "what": "Same document as entry 10: number right, card labels it by subject rather than by title.",
   "read": "2026-12-31"
  },
  "s-77f2ca684c": {
   "loc": "Table 1",
   "what": "Header 01-Aug-2023; assay 90.0%-110.0% and Table 1 names Tinidazole related compound A 0.5 with total 2.0, so the card's tinidazole wording is the monograph's own.",
   "read": "2026-12-31"
  }
 },
 "omeprazole": {
  "s-eb35edc289": {
   "loc": "",
   "what": "The profile is Losec 20 mg hard gastro-resistant capsules, PL 45043/0101, with the bottle, blister, three-year and 30 C sentences the card quotes.",
   "read": "2026-12-31"
  },
  "s-35aa598899": {
   "loc": "Table 3",
   "what": "Header reads Official Prior to 2013; assay 90.0%-110.0% and Table 3 (F and G 0.5, 5-methoxy-1H-benzimidazole-2-thiol 0.5, other individual 0.5, total 2.0) match.",
   "read": "2026-12-31"
  }
 },
 "atorvastatin-80": {
  "s-7ahvdnzfta": {
   "loc": "",
   "what": "Title and the 2010 publication date (2010-09-07) are as printed.",
   "read": "2026-12-31"
  },
  "s-d5387d9902": {
   "loc": "Table 4",
   "what": "Header 01-Sep-2023; assay 94.5%-105.0% and Table 4's eight limits, total 4.0, all match the card.",
   "read": "2026-12-31"
  }
 },
 "losartan": {
  "s-zyxkzjwid4": {
   "loc": "Example 1",
   "what": "Example 1 is \"Formulations of Losartan Potassium Tablets (100 mg)\" and Table 1 prints that tablet.",
   "read": "2026-12-31"
  },
  "s-491dab8811": {
   "loc": "Table 4",
   "what": "Header 01-Aug-2023; assay 95.0%-105.0% and Table 4 (1H-dimer 0.5, 2H-dimer 0.5, total 1.0) match the card.",
   "read": "2026-12-31"
  }
 },
 "amoxicillin": {
  "s-0625c1d726": {
   "loc": "",
   "what": "EMA Article 30 Annex III prints the 500 mg capsule packaging list, three-year shelf life, 25 C storage and the excipients the card carries.",
   "read": "2026-12-31"
  },
  "s-96f0a9c97f": {
   "loc": "",
   "what": "Header 01-Nov-2021; assay 90.0%-120.0% and the microbial limits 10^3 cfu/g and 10^2 cfu/g match the card.",
   "read": "2026-12-31"
  }
 },
 "vitamind3": {
  "s-nph3a7xgna": {
   "loc": "",
   "what": "JRS Pharma formulation handbook 4282-068 is Vitamin D3 direct compression and the PDF prints no date.",
   "read": "2026-12-31"
  },
  "s-a98adee4c2": {
   "loc": "",
   "what": "Header 01-Aug-2018; assay Acceptance criteria 90.0%-115.0%, the card's unusual upper limit.",
   "read": "2026-12-31"
  }
 },
 "amlodipine-10": {
  "s-22eb749932": {
   "loc": "Example 1",
   "what": "Example 1 batch gives the six percentages the card carries (4.96, 29.86, 0.54, 60.71, 2.86, 1.07).",
   "read": "2026-12-31"
  },
  "s-db48944890": {
   "loc": "Table 1",
   "what": "Header 01-May-2021; assay 90%-110% and Table 1 (A 1.0, lactose adduct 0.5, glucose/galactose adduct 0.5, unspecified 0.2, total 1.5, counterion excluded) match.",
   "read": "2026-12-31"
  }
 },
 "cefuroxime": {
  "s-6aaccc65a3": {
   "loc": "section 11",
   "what": "CEFTIN NDA 050605 label section 11 prints the eleven inactive ingredients and section 16 the 250 mg, 20-tablet bottle, NDC 0173-0387-00 and 15-30 C storage.",
   "read": "2026-12-31"
  },
  "s-e8d6fd18bc": {
   "loc": "Example 1",
   "what": "Example 1 A prints the 500 mg core composition the card says the record does not print.",
   "read": "2026-12-31"
  },
  "s-e5fec6d681": {
   "loc": "Table 4",
   "what": "Header 01-Aug-2017; assay 90.0%-110.0% and Table 4 (cefuroxime 0.70, lactone 0.30, delta-3 1.20, E-isomers 1.0, other individual 0.30, total 3.0) match.",
   "read": "2026-12-31"
  }
 },
 "clarithromycin": {
  "s-3885d7c3c6": {
   "loc": "Example 1",
   "what": "Example 1 is the clarithromycin matrix and the patent describes that matrix as controlling release over 24 hours.",
   "read": "2026-12-31"
  },
  "s-11e6c8e600": {
   "loc": "",
   "what": "Header 01-Aug-2016; assay 90.0%-110.0%, the organic impurities criteria and Loss on Drying NMT 6.0% all match the card.",
   "read": "2026-12-31"
  }
 },
 "sitagliptin": {
  "s-3aa57b7441": {
   "loc": "Example 9",
   "what": "Examples 5-7 are compositions 5-7 and Example 9 synthesises sitagliptin hydrochloride monohydrate; the composition tables themselves were not read.",
   "read": "2026-12-31"
  },
  "s-0085f2cae0": {
   "loc": "Table 2",
   "what": "Header 01-Apr-2024; assay 95.0%-105.0% and Table 2 confirm the four limits the card prints, though the table also names phenylcrotonyl analog 0.2% and styrylacetyl analog 0.2% which the card omits.",
   "read": "2026-12-31"
  }
 },
 "ketoprofen": {
  "s-6c05ef53cd": {
   "loc": "",
   "what": "ANM Romania RCP 6448 prints the \"100\"-marked film-coated tablet, the eight excipients, three years, no special storage conditions and 2 PVC/Al blisters of 15.",
   "read": "2026-12-31"
  }
 },
 "esomeprazole": {
  "s-6e373b62ec": {
   "loc": "",
   "what": "Examples 1 and 2 print esomeprazole 40 and 20 mg as the free acid.",
   "read": "2026-12-31"
  },
  "s-2dcbe110b0": {
   "loc": "",
   "what": "Header 01-Nov-2026; assay 90.0%-110.0% matches, and the card claims nothing else from this monograph.",
   "read": "2026-12-31"
  }
 },
 "pantoprazole": {
  "s-ced2d794a1": {
   "loc": "",
   "what": "Tablets I core prints 10.0, 42.7, 50.0, 4.0 and 3.2 mg as the card carries them.",
   "read": "2026-12-31"
  },
  "s-2d8117dcbe": {
   "loc": "Table 2",
   "what": "Header 01-Oct-2025; assay 90.0%-110.0% and Table 2 (D and F 0.5, A 0.5, B 0.3, other individual 0.2, total 1.0, threshold 0.1%) match.",
   "read": "2026-12-31"
  }
 },
 "rosuvastatin": {
  "s-4a1bbd2b7d": {
   "loc": "",
   "what": "Examples 9, 10 and 11 are each a w/w percentage composition table.",
   "read": "2026-12-31"
  },
  "s-b394ae89c7": {
   "loc": "Table 2",
   "what": "Header 01-Aug-2024; unspecified 0.2%, total 3.6% and threshold 0.1% are right, but related compound A carries no limit in Table 2 (footnote b: information only, not in the total).",
   "read": "2026-12-31"
  }
 },
 "simvastatin": {
  "s-j7rov4k52a": {
   "loc": "Table IV",
   "what": "The citation matches and the paper has the Stability study section and Table IV.",
   "read": "2026-12-31"
  },
  "s-0cfeb3e58d": {
   "loc": "Table 2",
   "what": "Header 01-Dec-2019; assay 90.0%-110.0% and Table 2 (tenivastatin 1.0, individual unspecified 0.5, total 2.0) match the card.",
   "read": "2026-12-31"
  }
 },
 "lacosamide-gr": {
  "s-d246ec4ddb": {
   "loc": "Table 1",
   "what": "Table 1 prints MCC 40-90 mg (LGT8 75), povidone K-30 15 mg in all nine, HPMC K15M 50-70, Kollidon SR 50-60, bicarbonate 35-55, citric acid 5 and stearate 5 in all nine.",
   "read": "2026-12-31"
  },
  "s-80df2caff8": {
   "loc": "",
   "what": "Header 01-Oct-2022; it is the plain Lacosamide Tablets monograph (assay 90.0%-105.0%, dissolution in 0.1 N HCl), so it does not describe a gastro-retentive tablet.",
   "read": "2026-12-31"
  }
 },
 "aescin-deas-gel": {
  "s-8856125170": {
   "loc": "",
   "what": "CosIng 39780 prints LAVANDULA ANGUSTIFOLIA HERB OIL with the function PERFUMING.",
   "read": "2026-12-31"
  },
  "s-ccea0e0322": {
   "loc": "",
   "what": "The Gattefossé page prints the card sentence word for word and is the macrogol-8 grade.",
   "read": "2026-12-31"
  },
  "s-9bdcb48a3c": {
   "loc": "section 5.1",
   "what": "EMA/CHMP/CVMP/QWP/496873/2018 section 5.1 prints \"Water is the most commonly used excipient in medicinal products\".",
   "read": "2026-12-31"
  },
  "s-aa1eaac48f": {
   "loc": "",
   "what": "The FDA draft guidance of that title is dated October 2022 and marked DRAFT GUIDANCE.",
   "read": "2026-12-31"
  },
  "s-2f7d544ab2": {
   "loc": "",
   "what": "PubChem CID 338 prints pKa 2.97 with no temperature and a second entry gives 2.98 at 20 C.",
   "read": "2026-12-31"
  },
  "s-05698ba77a": {
   "loc": "",
   "what": "PubChem CID 8021 prints 55.5 C from the Merck Index with no pressure and 131.9 F at 760 mmHg from the NTP 1992 record.",
   "read": "2026-12-31"
  }
 },
 "semaglutide": {
  "s-04f1862c2b": {
   "loc": "p.16",
   "what": "Page 16 prints the 2.5 to 40 mg range tested and the 3, 7 and 14 mg amounts selected.",
   "read": "2026-12-31"
  },
  "s-dbfc418381": {
   "loc": "section 6.1",
   "what": "Rybelsus SmPC section 6.1 lists salcaprozate sodium and magnesium stearate.",
   "read": "2026-12-31"
  }
 },
 "berberine-500": {
  "s-mbwdqc2ys2": {
   "loc": "",
   "what": "Title, 2005 publication and the dispersible-tablet subject are as printed.",
   "read": "2026-12-31"
  }
 },
 "berberine-100-marketed": {
  "s-mbwdqc2ys2": {
   "loc": "",
   "what": "Same document: title, 2005 publication and subject are as printed.",
   "read": "2026-12-31"
  }
 },
 "berberine-300": {
  "s-mbwdqc2ys2": {
   "loc": "",
   "what": "Same document: title, 2005 publication and subject are as printed.",
   "read": "2026-12-31"
  }
 },
 "berberine-combo": {
  "s-mbwdqc2ys2": {
   "loc": "",
   "what": "Same document: title, 2005 publication and subject are as printed.",
   "read": "2026-12-31"
  }
 },
 "paracetamol": {
  "s-dffa7794bc": {
   "loc": "Table 3",
   "what": "Header reads Official as of 01-Oct-2021; assay Acceptance criteria 90.0%-110.0% and Table 3 (4-aminophenol 0.15, any unspecified 0.15, total 0.60) match the card.",
   "read": "2026-12-31"
  }
 },
 "diclofenac": {
  "s-530beaa4bd": {
   "loc": "Table 2",
   "what": "Header 01-May-2016; assay 90.0%-110.0% and Dissolution Tolerances NLT 75% (Q), which is the 75% the card now prints.",
   "read": "2026-12-31"
  }
 },
 "ciprofloxacin": {
  "s-1004df54a7": {
   "loc": "Table 1",
   "what": "Header 01-Aug-2017; assay 90.0%-110.0% and Table 1 (ethylenediamine analog 0.5, 7-chloro-6-piperazinyl analog 0.3, chlorociprofloxacin 0.3, unspecified 0.2, total 1.0) match.",
   "read": "2026-12-31"
  }
 },
 "azithromycin-250": {
  "s-92461fa694": {
   "loc": "",
   "what": "Header reads Official Prior to 2013; assay 90.0%-110.0% and Water Determination Method I NMT 5.0% under Specific Tests match the card.",
   "read": "2026-12-31"
  }
 },
 "glimepiride": {
  "s-4d956acc48": {
   "loc": "Table 1",
   "what": "Header 01-May-2018; assay 90.0%-110.0% and Table 1 (B 2.5, C 0.5, other individual 0.5, total excluding B 1.0, including B 3.5, threshold 0.1%) match.",
   "read": "2026-12-31"
  }
 },
 "telmisartan": {
  "s-cf27600e83": {
   "loc": "",
   "what": "Header 01-Nov-2023; assay 90.0%-110.0% and the organic impurities criterion NMT 0.2% of any individual impurity match the card.",
   "read": "2026-12-31"
  }
 },
 "levofloxacin": {
  "s-3f278dc8ad": {
   "loc": "Table 2",
   "what": "Header 01-May-2021; assay 90.0%-110.0% and Table 2's six limits (0.3, 0.7, 0.3, 0.7, 0.2, total 1.0) match the card.",
   "read": "2026-12-31"
  }
 },
 "valsartan": {
  "s-b708e5e227": {
   "loc": "Table 1",
   "what": "Header 01-May-2023; assay 95.0%-105.0% and Table 1 (unspecified 0.2, total 0.4) match the card.",
   "read": "2026-12-31"
  }
 },
 "valsartan-hctz": {
  "s-53665ac999": {
   "loc": "",
   "what": "Header 01-Aug-2023; assay 90.0%-110.0% and the organic impurities sentence (1.0% benzothiadiazine related compound A, 0.2% any other, 1.3% total) match.",
   "read": "2026-12-31"
  }
 },
 "losartan-100": {
  "s-491dab8811": {
   "loc": "Table 4",
   "what": "Same Losartan Potassium Tablets document as the losartan card, header 01-Aug-2023; assay 95.0%-105.0% and Table 4 match.",
   "read": "2026-12-31"
  }
 },
 "lacosamide-sr": {
  "s-80df2caff8": {
   "loc": "",
   "what": "Same Lacosamide Tablets document, header 01-Oct-2022, with no sustained-release procedure, so it does not describe this record.",
   "read": "2026-12-31"
  }
 },
 "hctz": {
  "s-4ee1f466ba": {
   "loc": "",
   "what": "Header reads Official Prior to 2013; assay 90.0%-110.0% and the single organic impurities criterion NMT 1.0% against Benzothiadiazine Related Compound A match.",
   "read": "2026-12-31"
  }
 },
 "azithromycin": {
  "s-f20231d0f2": {
   "loc": "Table 2",
   "what": "Header 01-Apr-2025; assay 90.0%-110.0% and Table 2's nine limits with total 5.0 and threshold 0.1% match the card.",
   "read": "2026-12-31"
  },
  "s-92461fa694": {
   "loc": "",
   "what": "Azithromycin Capsules is official prior to 2013 and carries a Performance Tests Dissolution <711> section with a pH 6.0 phosphate buffer method, as this entry states.",
   "read": "2026-12-31"
  }
 },
 "bisoprolol": {
  "s-a9ba2d41ab": {
   "loc": "",
   "what": "Header 01-Apr-2026; assay 90.0%-105.0% matches the card.",
   "read": "2026-12-31"
  }
 },
 "doxycycline": {
  "s-57218cf131": {
   "loc": "Table 2",
   "what": "Header 01-Jul-2022; assay 90.0%-120.0% and Table 2 (4-epidoxycycline 1.0, unspecified 0.5, total 2.0) match the card.",
   "read": "2026-12-31"
  }
 },
 "cetirizine": {
  "s-d9d0bb7503": {
   "loc": "Table 1",
   "what": "Header 01-Oct-2024; assay 90.0%-110.0% and Table 1 (lactose ester 0.5, unspecified 0.2, total 1.0) match, though the table also lists cetirizine ethanol 0.4% which the card omits.",
   "read": "2026-12-31"
  }
 },
 "desloratadine": {
  "s-5b1280b267": {
   "loc": "Table 2",
   "what": "Header 01-May-2018; assay 93.0%-105.0% and Table 2 (related compound F 0.30, unspecified 0.2, total 0.50, disregard below 0.05%) match the card.",
   "read": "2026-12-31"
  }
 },
 "enalapril": {
  "s-59a0ab2044": {
   "loc": "",
   "what": "Header 01-Oct-2026; assay 90.0%-110.0% and the criterion NMT 5.0% for the sum of all impurities including enalaprilat and enalapril diketopiperazine match.",
   "read": "2026-12-31"
  }
 },
 "carvedilol": {
  "s-061484d228": {
   "loc": "",
   "what": "Header 01-Feb-2024; assay 90.0%-110.0% and the organic impurities criteria (individual 0.2%, total 1.0%) match the card.",
   "read": "2026-12-31"
  }
 },
 "atorvastatin": {
  "s-d5387d9902": {
   "loc": "",
   "what": "Same Atorvastatin Calcium Tablets document, header 01-Sep-2023, which is the date this entry states.",
   "read": "2026-12-31"
  }
 },
 "letrozole": {
  "s-d2c63a2163": {
   "loc": "Table 2",
   "what": "Header 01-May-2016; assay 95.0%-105.0% and Table 2 (unspecified 0.1, total unspecified 0.3, disregard below 0.05%) match the card.",
   "read": "2026-12-31"
  }
 },
 "amlodipine": {
  "s-db48944890": {
   "loc": "Table 1",
   "what": "Same Amlodipine Besylate Tablets document as the amlodipine-10 card, header 01-May-2021; assay and Table 1 match.",
   "read": "2026-12-31"
  }
 },
 "metformin": {
  "s-w3eujyjuwj": {
   "loc": "",
   "what": "Header 01-May-2020; assay 95.0%-105.0%, Any individual impurity NMT 0.1% and Total impurities NMT 0.6% all match the card.",
   "read": "2026-12-31"
  }
 }
};
(function(){
  for(var k in REFLOC_READ_OPEN_SET_20261231){
    REFLOC[k]=REFLOC[k]||{};
    for(var s in REFLOC_READ_OPEN_SET_20261231[k]){
      var add=REFLOC_READ_OPEN_SET_20261231[k][s], cur=REFLOC[k][s]||{};
      cur.read=add.read;
      if(!cur.loc) cur.loc=add.loc;
      if(!cur.what) cur.what=add.what;
      REFLOC[k][s]=cur;
    }
  }
})();
var REFLOC_MISSING=[
 {"record": "losartan", "id": "s-5bjtwe76lg",
  "why": "opened in the browser: it is a dissolution-method validation study for 50 mg losartan capsules, and no figure on the card is taken from it (the card's dissolution conditions come from the USP database), so no locator was recorded"},
 {"record": "berberine-100-marketed", "id": "s-fcgsqevebl",
  "why": "the manufacturer's site did not answer (no response); the label page was never opened"},
 {"record": "simvastatin", "id": "s-jku5ftxgtq",
  "why": "the CNKI abstract page did not answer (no response); the paper was never opened"},
 {"record": "ibuprofen", "id": "s-5rwx27exur",
  "why": "the openFDA query named \"Advil\" returns Advil Dual Action with Acetaminophen (ibuprofen 125 mg with acetaminophen 250 mg, two caplets every 8 hours); the 200-400 mg ibuprofen dosing the record cites is not in this label, so no section of it was recorded"},
 {"record": "atorvastatin-80", "id": "s-birbp7b2ph",
  "why": "the dose is placed (section 2), but the record's solubility sentence, \"practically insoluble in water\", is not in this label: section 11 says \"insoluble in aqueous solutions of pH 4 and below\" and \"very slightly soluble\". Recorded here, not corrected, because this pass does not change a figure"},
 {"record": "atorvastatin-80", "id": "s-32zlmy7dhr",
  "why": "Table 1 has no plain atorvastatin row; its only atorvastatin entry is the amlodipine/atorvastatin combination (Caduet), so no row was recorded for a plain 80 mg record"},
 {"record": "berberine-300", "id": "s-32zlmy7dhr",
  "why": "Table 1 lists 382 products and carries no berberine row"},
 {"record": "lacosamide-gr", "id": "s-32zlmy7dhr",
  "why": "Table 1 carries no lacosamide row"},
 {"record": "lacosamide-sr", "id": "s-32zlmy7dhr",
  "why": "Table 1 carries no lacosamide row"},
 {"record": "vitamind3", "id": "s-32zlmy7dhr",
  "why": "Table 1's only vitamin D row is 'vitamin d, ergocalciferol (Drisdol)', the D2 form; no colecalciferol row was seen, so no row was recorded"},
 {"record": "metronidazole-200", "id": "s-zbs5tf2fgp",
  "why": "opened in the browser: the article page and its abstract load and the abstract gives the starch levels (diluent 40%, disintegrant 10%, binder 5%), but the PDF galley renders blank in the browser and the download URL answers a plain fetch with a bot check, so Table 1, which the record's basis names, was never seen"},
 {"record": "simvastatin", "id": "s-j7rov4k52a",
  "why": "opened in the browser: it is a study of antioxidant excipients in simvastatin and ketoconazole tablets whose formulations S1 and S2 are built on the Zocor formula, and it prints no composition table and no antioxidant level that the card takes a figure from, so no locator was recorded"},
 {"record": "pantoprazole", "id": "s-aga6p3bhfo",
  "why": "the review was opened (1898 lines of text) but the figure the record cites was not located at a named table or section in this pass"},
 {"record": "valsartan", "id": "s-pr7sewujrt",
  "why": "the paper was opened (530 lines of text) but the compatibility result the record cites was not located at a named table or figure in this pass"}
,
{"record": "atorvastatin", "id": "s-7ahvdnzfta",
  "why": "the record cites this patent at record level and does not say which example or table it took; its own basis states that no document gives a 20 mg composition, so no place in the patent was established"},
{"record": "omeprazole", "id": "s-47rb5ddrg5",
  "why": "the record takes its composition from EP 0 519 144 B1 and nothing on the card says what it uses US 4,786,505 for; its Example 1 (Formulation No 4-IV) and Example 2 were seen, but neither is tied to a figure the record prints"},
 {"record": "metronidazole", "id": "s-zbs5tf2fgp",
  "why": "the same Ars Pharm paper as on the metronidazole-200 card: the article page and abstract open in the browser but the PDF galley renders blank and the download answers a plain fetch with a bot check, so Table 1 was never seen"},
 {"record": "omeprazole", "id": "s-dzxpxy4em5",
  "why": "the report's P1 Composition section, printed page 5, describes a different capsule (sugar spheres, sodium starch glycolate, methacrylic acid copolymer) rather than the composition this card carries from the EP patent, so no locator was recorded"},
 {"record": "clarithromycin", "id": "s-clr1992cpb",
  "why": "the J-STAGE PDF refused with a server error and the landing page carries navigation only, so no section of the article was seen"},
 {"record": "amoxicillin", "id": "s-x7jsdjiyar",
  "why": "the reference is a cefixime product's SmPC on an amoxicillin card; the card's own basis takes its composition from EP 3 046 548 B1, so no place in this document is recorded"},
 {"record": "amoxicillin", "id": "s-g6lklncjn4",
  "why": "the paper carries a formulation table for its own immediate-release amoxicillin tablets, but the card's rows come from EP 3 046 548 B1, so the table is not the figure the card prints"},
 {"record": "cefixime", "id": "s-gwgiwhi3hb",
  "why": "the paper's introduction assigns cefixime to class IV; the card prints the WHO position II/IV at 400 mg, so this sentence is not the figure the card carries"},
 {"record": "esomeprazole", "id": "s-aga6p3bhfo",
  "why": "the review was opened and read for the PPI formulation discussion, but the card's class comes from the NICHD table and its composition from its own source, so no section of the review is the place of a figure the card prints"},
 {"record": "cefixime", "id": "s-32zlmy7dhr",
  "why": "Table 1 row 57 gives cefixime class 4, the position the card used to print; the card now prints the WHO position II/IV at 400 mg and says so in its note, so the row is not the figure the card carries"},
 {"record": "azithromycin", "id": "s-dvobpbhrzu",
  "why": "opened in the browser: the abstract and body discuss conflicting BCS classification for azithromycin, citing the FDA review's class I or III, and model its absorption; neither prints the II/IV the card carries, so no locator was recorded"},
 {"record": "clarithromycin", "id": "s-lgw7npliae",
  "why": "the publisher returned no content to a fetch, so the paper was never opened"},
 {"record": "amlodipine", "id": "s-aml4583840",
  "why": "opened from the patent office's own PDF: Example 1, printed page 6, is the 10 mg tablet at a 280 mg tablet weight, and the card prints no mass for any tablet and says no document it read gives one, so the example is not a figure the card carries"}
];
