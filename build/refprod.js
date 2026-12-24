/* EDA reference products, generated from the 2026-12-24 EDA pull by tools/gen_refprod.py.
   One block per tool record, mapped by API AND strength: a 500 mg reference is never
   attached to a 400 mg card, and a different release is never attached to the IR card. */
var REFPROD={
 "meta": {
  "title": "EDA reference product (RLD) record per API",
  "generated": "2026-12-24",
  "market": "Egypt",
  "source": "Egyptian Drug Authority public register, https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
  "caveats": [
   "Cozaar 50 mg and Cozaar 100 mg leaflet PDFs are scans whose text layer is empty and whose Arabic pages render with broken glyphs, so their excipient lists were not captured in this run.",
   "Metronidazole 400 mg, the second page of the ciprofloxacin and amoxicillin result sets, and the herbal-medicine register for berberine remain open."
  ]
 },
 "byId": {
  "metformin": {
   "state": "found",
   "api": "Metformin",
   "strengthRequested": "500 mg (immediate release)",
   "trade": "Glucophage 500 mg",
   "strength": "500.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Minapharm company for pharmaceuticals and chemical industries",
   "licensor": [],
   "reg": "23436",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "Tablet core",
     "items": [
      "Povidone K30",
      "Magnesium stearate"
     ]
    },
    {
     "group": "Film-coating",
     "items": [
      "Hypromellose",
      "Purified water"
     ]
    }
   ],
   "excipNote": "Copied from section 6.1 of the EDA-approved leaflet (English only).",
   "leaflet": "https://196.46.22.218/dicomstorage/Attachments/110087196_15101229482025221.pdf",
   "retrieved": "2026-12-24",
   "caution": "Company table has no Licensor Holder row: Minapharm appears as Manufacturer and Storage Site only. Registration status is \"Applied for Re-Registration\". Generics table lists both METFORMIN HYDROCHLORIDE 500 mg and METFORMIN 390 mg."
  },
  "atorvastatin": {
   "state": "found",
   "api": "Atorvastatin",
   "strengthRequested": "20 mg",
   "trade": "LIPITOR",
   "strength": "20.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Viatris Egypt",
   "licensor": [
    "Pfizer PFE Switzerland GmbH"
   ],
   "reg": "21800",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "",
     "items": [
      "calcium carbonate",
      "croscarmellose sodium",
      "hydroxypropyl cellulose",
      "lactose monohydrate",
      "magnesium stearate",
      "microcrystalline cellulose",
      "Opadry White YS-1-7040 (hypromellose",
      "polyethylene glycol",
      "talc",
      "titanium dioxide)",
      "polysorbate 80",
      "simethicone emulsion"
     ]
    }
   ],
   "excipNote": "Both language versions are printed in this leaflet: the English PIL lists inactive ingredients and the Arabic PIL lists المواد غير الفعالة. Both copied verbatim.",
   "leaflet": "https://196.46.22.218/dicomstorage/Attachments/76427624_612147332025369.pdf",
   "retrieved": "2026-12-24",
   "caution": "Storage Conditions field renders on the EDA page as \" °C\" (the value is missing from the page itself, not from this record). Registration status \"Applied for Re-Registration\". Licensor Holder is Pfizer PFE Switzerland GmbH."
  },
  "atorvastatin-80": {
   "state": "found",
   "api": "Atorvastatin",
   "strengthRequested": "80 mg",
   "trade": "Lipitor * 80 mg",
   "strength": "80.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Viatris Egypt",
   "licensor": [
    "Viatris Pharma GmbH (Switzerland)"
   ],
   "reg": "25106",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "",
     "items": [
      "calcium carbonate",
      "croscarmellose sodium",
      "hydroxypropyl cellulose",
      "lactose monohydrate",
      "magnesium stearate",
      "microcrystalline cellulose",
      "Opadry White YS-1-7040 (hypromellose",
      "polyethylene glycol",
      "talc",
      "titanium dioxide)",
      "polysorbate 80",
      "simethicone emulsion"
     ]
    }
   ],
   "excipNote": "Both language versions are printed in this leaflet: the English PIL lists inactive ingredients and the Arabic PIL lists المواد غير الفعالة. Both copied verbatim.",
   "leaflet": "https://196.46.22.218/dicomstorage/Attachments/147830304_612149272025425.pdf",
   "retrieved": "2026-12-24",
   "caution": "Licensor Holder is Viatris Pharma GmbH (Switzerland); all four other company roles are Viatris Egypt. Registration status \"Applied for Re-Registration\". Pack is 1 or 2 blisters of 7 in Al/(OPA-film/PVC)."
  },
  "losartan": {
   "state": "found",
   "api": "Losartan",
   "strengthRequested": "50 mg",
   "trade": "COZAAR 50 mg",
   "strength": "50.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Organon pharmaceuticals Egypt LLC",
   "licensor": [],
   "reg": "19460",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [],
   "excipNote": "Not captured. The EDA leaflet PDF for this record is a scan whose Arabic pages render with broken glyphs and whose text layer is empty, so the excipient list could not be read mechanically in this run. The PDF URL is recorded so it can be read manually.",
   "leaflet": "https://196.46.22.218/dicomstorage/Attachments/2673-COZAAR%2050%20mg.pdf",
   "retrieved": "2026-12-24",
   "caution": "Two Egyptian Storage Sites: Sovico Pharm and El-Motaheda. Manufacturer Organon Pharma (UK) Ltd; Packager Merck Sharp and Dohme International Services B.V. (Netherlands)."
  },
  "losartan-100": {
   "state": "found",
   "api": "Losartan",
   "strengthRequested": "100 mg",
   "trade": "Cozaar",
   "strength": "100.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Global NAPI Pharmaceuticals - GNP",
   "licensor": [
    "Organon"
   ],
   "reg": "194",
   "regType": "Secondary Bulk",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [],
   "excipNote": "Not captured. Same scanned-leaflet problem as Cozaar 50 mg; the PDF URL is recorded for manual reading.",
   "leaflet": "https://196.46.22.218/dicomstorage/Attachments/8077120256_101552719202390.pdf",
   "retrieved": "2026-12-24",
   "caution": "CAUTION: this is not an Organon-applicant record. Applicant is Global NAPI Pharmaceuticals (GNP), Registration Type is \"Secondary Bulk\" (not Imported/Under License/Local/F-Toll), and GNP is the Storage Site. N.V. Organon is the Licensor Holder and Organon Pharma (UK) Ltd the Manufacturer, so the product is Organon's Cozaar 100 mg packed by GNP. Treat it as a reference candidate, not as the plain innovator record."
  },
  "letrozole": {
   "state": "found",
   "api": "Letrozole",
   "strengthRequested": "2.5 mg",
   "trade": "Femara",
   "strength": "2.5 mg",
   "form": "Film Coated Tablets",
   "applicant": "Novartis Pharma",
   "licensor": [
    "Novartis Pharma Schweiz AG (Switzerland)"
   ],
   "reg": "19964",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [],
   "excipients": [
    {
     "group": "Tablets content",
     "items": [
      "lactose monohydrate",
      "cellulose microcrystalline",
      "maize starch",
      "sodium starch glycolate",
      "magnesium stearate and silica colloidal anhydrous"
     ]
    },
    {
     "group": "Coating",
     "items": [
      "hypromellose",
      "talc",
      "macrogol 8000",
      "titanium dioxide (E 171) and iron oxide yellow (E 172)"
     ]
    }
   ],
   "excipNote": "Copied from section 6.1 of the EDA-approved leaflet. This leaflet prints the list in English only; it carries no Arabic list, so no Arabic text is recorded.",
   "leaflet": "https://196.46.22.218/dicomstorage/Attachments/3135-Femara%202.5mgtablet-10042021095652.pdf",
   "retrieved": "2026-12-24",
   "caution": ""
  },
  "aescin-deas-gel": {
   "state": "found",
   "api": "Aescin with diethylamine salicylate",
   "strengthRequested": "gel (aescin 1 g + diethylamine salicylate 5 g per 40 g tube)",
   "trade": "Reparil-Gel N",
   "strength": "0.000 comb",
   "form": "Topical Gel",
   "applicant": "Chemical Industries Development (CID)",
   "licensor": [
    "Meda Pharma GmbH & Co"
   ],
   "reg": "24521",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "",
     "items": [
      "Lavender oil",
      "Orange-flower oil (neroli oil)",
      "carbomer 980",
      "Macrogol-6-glycerol caprylocaprate",
      "Disodium edetate",
      "Trometamol",
      "Isopropyl alcohol",
      "Purified water"
     ]
    }
   ],
   "excipNote": "Copied from section 6.1 of the EDA-approved leaflet (English only on that page).",
   "leaflet": "https://196.46.22.218/dicomstorage/Attachments/135407316_114106522026498.pdf",
   "retrieved": "2026-12-24",
   "caution": "Two Licensor Holder rows: Meda Pharma GmbH & Co. KG (Sweden) and Cooper Consumer Health Deutschland GmbH (Germany). CID is Manufacturer, Packager, Batch Releaser and Storage Site. The record is Under License, Marketed; pack is a 40 g tube, price 58.00 EGP at retrieval."
  },
  "metronidazole": {
   "state": "none",
   "api": "Metronidazole",
   "strength": "400 mg",
   "finding": "Not located in this run. A trade-name search for \"Flagyl\" returned only the oral suspension and the 500 mg film-coated tablet; a generic search for metronidazole returned 50 rows on page 1 with no 400 mg tablet, and page 2 was not captured before the run ended.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "omeprazole": {
   "state": "none",
   "api": "Omeprazole",
   "strength": "20 mg",
   "finding": "No innovator registered, and no single-ingredient omeprazole 20 mg product registered either. The full generic search for \"omeprazole\" returned 43 rows, all of them either esomeprazole products, single-ingredient omeprazole 40 mg capsules or I.V. forms, or fixed combinations that happen to contain omeprazole 20 mg. Losec and Prilosec are not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "ciprofloxacin": {
   "state": "none",
   "api": "Ciprofloxacin",
   "strength": "500 mg",
   "finding": "No innovator registered: the page-1 result set of 50 rows (page 2 of 2 not captured) contains no Bayer or originator applicant, and every 500 mg tablet on it is from an Egyptian manufacturer. The trade name Cipro belongs to Memphis in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "amoxicillin": {
   "state": "none",
   "api": "Amoxicillin",
   "strength": "500 mg",
   "finding": "Amoxil (GSK, the originator brand) is not registered: a trade-name search for \"Amoxil\" returned only two D.B.K products named Amoxilanic. A generic search for \"amoxicillin\" returned 50 rows on page 1, made up of suspensions and amoxicillin/clavulanate combinations; no single-ingredient 500 mg capsule or tablet appeared on page 1 and page 2 was not captured.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "berberine": {
   "state": "none",
   "api": "Berberine",
   "strength": "500 mg tablet",
   "finding": "No EDA registration found. A trade-name search and a generic-name search both returned zero rows (\"No Data Found\") with a correctly answered captcha, run twice.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "berberine-500": {
   "state": "none",
   "api": "Berberine",
   "strength": "500 mg tablet",
   "finding": "No EDA registration found. A trade-name search and a generic-name search both returned zero rows (\"No Data Found\") with a correctly answered captcha, run twice.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "berberine-100-marketed": {
   "state": "none",
   "api": "Berberine",
   "strength": "500 mg tablet",
   "finding": "No EDA registration found. A trade-name search and a generic-name search both returned zero rows (\"No Data Found\") with a correctly answered captcha, run twice.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "berberine-300": {
   "state": "none",
   "api": "Berberine",
   "strength": "500 mg tablet",
   "finding": "No EDA registration found. A trade-name search and a generic-name search both returned zero rows (\"No Data Found\") with a correctly answered captcha, run twice.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "berberine-combo": {
   "state": "none",
   "api": "Berberine",
   "strength": "500 mg tablet",
   "finding": "No EDA registration found. A trade-name search and a generic-name search both returned zero rows (\"No Data Found\") with a correctly answered captcha, run twice.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "metronidazole-200": {
   "state": "none",
   "api": "Metronidazole",
   "strength": "200 mg",
   "finding": "The EDA search covered metronidazole 400 mg and 500 mg only, so no reference is recorded for the 200 mg strength.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  },
  "metronidazole-50ec": {
   "state": "none",
   "api": "Metronidazole",
   "strength": "50 mg",
   "finding": "The EDA search covered metronidazole 400 mg and 500 mg only, so no reference is recorded for this enteric-coated pellet capsule.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24"
  }
 }
};
