/* EDA reference products, merged from the 2026-12-25 pass (final).
   One block per tool record, keyed by the record id. The pull's provisional key
   azithromycin-250-capsule is the record now called azithromycin-250, mapped here.
   Only the pull's ref blocks are kept: its copies of formula, tw and name are stale
   and the build's own record data governs.

   state says where the reference comes from:
     found             an originator product registered in Egypt, leaflet read
     foreign_reference no Egyptian originator at this strength; ref.foreignRef names
                       the product as approved by a regulator outside Egypt
     none              no reference product in Egypt or outside it
   Berberine carries ref.supplementRef: a registered supplement, not an approved
   medicine, and its composition sits in ref.fields.supplementComposition. */
var REFPROD={
 "meta": {
  "title": "EDA reference product (RLD) record per API",
  "generated": "2026-12-25",
  "market": "Egypt",
  "source": "Egyptian Drug Authority public register, https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
  "caveats": [
   "Cozaar 50 mg and Cozaar 100 mg leaflet PDFs are scans whose text layer is empty and whose Arabic pages render with broken glyphs, so their excipient lists were not captured in this run.",
   "Berberine is the one record set where the reference product is an approved medicine outside Egypt rather than a supplement: China approves berberine hydrochloride tablets and publishes the excipients in the approved insert. The Australian ARTG supplement and the Egyptian herbal registration are kept alongside it, marked as supplements, because the Chinese product is 0.1 g only."
  ],
  "pass": "all records with no innovator in Egypt now carry a foreign reference or an explicit no-reference finding: the four sourced earlier (metronidazole 400, omeprazole 20, ciprofloxacin 500, amoxicillin 500), the five berberine records (China NMPA), and the thirteen that still said none",
  "shape": "additive: every existing key in byId is kept unchanged; each record gains a 'ref' block",
  "fieldRule": "each field object carries v (the value) and src (a key in meta.sources); a field with no source has v:null and a reason instead",
  "generatedEntries": {
   "note": "Each entry keyed '<source>--<record>' below carries the values that record's own field rows assert, written from the record's own field values, not from a fresh reading of the document. 'As this record records it' is literal and document-neutral: the card states what that document prints and the entry repeats the card.",
   "dateRule": "The only date a generated entry prints is the record's own date for that document, copied verbatim from ref.eda.retrieved, and only the EDA register entries print one, because the register is the only document the record stores a date for. Every other generated entry prints no date, and no entry falls back to the shared source entry's date.",
   "documentsNotRead": [
    "the amoxicillin label",
    "the NMPA berberine insert",
    "the vitamin D3 label",
    "the metronidazole-200 label"
   ],
   "documentsNotReadNote": "The four documents behind the eight Physical rows that used to cite a register for shape and colour were not read for this patch. Those rows are no longer thin because the generated entry carries the description the record already asserted, not because a label was opened: do not read 'no longer thin' as 'verified against a label'."
  },
  "sources": {
   "reparil-fachinfo": {
    "type": "summary of product characteristics (national register)",
    "name": "Reparil-Gel, summary of product characteristics, fachinfo.de document 002989, sections 2 and 6.1",
    "url": "https://www.fachinfo.de/fi/pdf/002989/reparil-gel",
    "retrieved": "2026-12-28"
   },
   "reparil-ansm": {
    "type": "summary of product characteristics (national register)",
    "name": "Reparil, resume des caracteristiques du produit, ANSM base de donnees publique R0438324, sections 2 and 6.1",
    "url": "https://agence-prd.ansm.sante.fr/php/ecodex/rcp/R0438324.htm",
    "retrieved": "2026-12-28"
   },
   "cosing-39780": {
    "type": "European Commission cosmetic ingredient database (CosIng), entry 39780",
    "name": "CosIng 39780",
    "url": "https://ec.europa.eu/growth/tools-databases/cosing/details/39780",
    "retrieved": "2026-12-27"
   },
   "cosing-82488": {
    "type": "European Commission cosmetic ingredient database (CosIng), entry 82488",
    "name": "CosIng 82488",
    "url": "https://ec.europa.eu/growth/tools-databases/cosing/details/82488",
    "retrieved": "2026-12-27"
   },
   "pubchem-cid-338": {
    "type": "PubChem compound record",
    "name": "PubChem CID 338",
    "url": "https://pubchem.ncbi.nlm.nih.gov/compound/Salicylic-acid",
    "retrieved": "2026-12-27"
   },
   "gattefosse-labrasol": {
    "type": "manufacturer product page",
    "name": "Gattefosse, Labrasol product page",
    "url": "https://www.gattefosse.com/pharmaceuticals/product-finder/labrasol",
    "retrieved": "2026-12-27"
   },
   "plspc": {
    "type": "summary of product characteristics (national register)",
    "name": "Reparil-Gel N, summary of product characteristics, Polish register of medicinal products (R/1166), sections 2, 4.4, 6.1, 6.3 and 6.4",
    "url": "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/24716/characteristic",
    "retrieved": "2026-12-26"
   },
   "eda-register": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "openfda": {
    "type": "regulatory database (public listing)",
    "name": "openFDA drug listing (NDC directory), searched on 26 December 2026 at api.fda.gov/drug/ndc.json for generic_name \"escin\", generic_name \"aescin\" and substance_name \"escin\"; no product was found for any of the three",
    "url": "",
    "note": "the database was searched and returned no product, so this row states the search rather than linking to a query that lands on \"no matches found\"; the search strings are printed so anyone can run them again",
    "retrieved": "2026-12-26"
   },
   "eda-leaflet": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "Linked from the captcha-gated EDA register; the PDF itself opens from a direct address whose certificate does not match it, so the browser warns first."
   },
   "eda-register-bio": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Biological)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-26"
   },
   "eda-leaflet-rybelsus": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "Rybelsus package leaflet, Egyptian Drug Authority-approved (last revised November 2025)",
    "url": "http://196.46.22.218/dicomstorage/Attachments/55612071486_91278232026983.pdf",
    "retrieved": "2026-12-26"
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
   "usp-1724": {
    "type": "pharmacopoeial general chapter",
    "name": "USP General Chapter <1724> Semisolid Drug Products — Performance Tests",
    "note": "the chapter that sets out the diffusion-cell equipment and the parameters of an in vitro release test on a semisolid; the chapter itself is behind a subscription and was not read in full here, so the conditions this record prints are the ones FDA's IVRT guidance restates from it",
    "retrieved": "2026-12-24",
    "gated": "Subscription: one reading, not independently re-checkable."
   },
   "fda-ivrt": {
    "type": "regulatory guidance (draft, non-binding)",
    "name": "FDA, In Vitro Release Test Studies for Topical Drug Products Submitted in ANDAs, draft guidance, October 2022 (FDA-2022-D-1859)",
    "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/in-vitro-release-test-studies-topical-drug-products-submitted-andas",
    "note": "read in full on 26 December 2026: membrane, receptor solution, sampling times, membrane surface temperature and linearity recommendations for a topical product applied to the skin",
    "retrieved": "2026-12-26"
   },
   "excref": {
    "type": "internal reference dataset",
    "name": "Veraform excipient reference, function field (excref.fn)",
    "note": "the function labels this tool already uses in its formula rows; not a page-level handbook citation"
   },
   "hpra": {
    "type": "regulatory product information (SmPC, PDF)",
    "name": "Health Products Regulatory Authority (Ireland), published product information",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": "2026-12-25"
   },
   "ema": {
    "type": "regulatory referral outcome (harmonised SmPC, PDF)",
    "name": "European Medicines Agency, Article 30 referral, Annex III harmonised product information",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": "2026-12-25"
   },
   "emc": {
    "type": "regulatory product information (SmPC)",
    "name": "emc (medicines.org.uk), MHRA-licensed UK product information",
    "url": "per record, see ref.foreignRef.product.sourceUrl or ref.sources_extra.emc.url",
    "retrieved": "2026-12-25"
   },
   "fda-drugsfda": {
    "type": "regulatory database",
    "name": "FDA Drugs@FDA application data (via the openFDA drugsfda endpoint)",
    "url": "https://api.fda.gov/drug/drugsfda.json",
    "retrieved": "2026-12-25"
   },
   "tga-artg": {
    "type": "supplement register (listed medicines)",
    "name": "Therapeutic Goods Administration, Australian Register of Therapeutic Goods (ARTG), public summary PDF",
    "url": "per record, see ref.supplementRef.product.sourceUrl",
    "retrieved": "2026-12-25"
   },
   "eda-herbal": {
    "type": "national herbal register",
    "name": "Egyptian Drug Authority register, Herbal Medicine search",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "nmpa": {
    "type": "national drug regulator (approval record and approved package insert)",
    "name": "National Medical Products Administration (NMPA), China: drug approval number and the manufacturer approved package insert",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": "2026-12-25"
   },
   "ipc": {
    "type": "pharmacopoeia reference-standard catalogue",
    "name": "Indian Pharmacopoeia Commission, list of IP Reference Substances",
    "url": "https://ipc.gov.in/shop/index.php?route=product/search&search=berberine",
    "retrieved": "2026-12-25"
   },
   "fda-label": {
    "type": "regulatory product label (FDA approved labeling, PDF)",
    "name": "US FDA approved labeling, published on accessdata.fda.gov",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": "2026-12-25"
   },
   "anm": {
    "type": "regulatory product information (SmPC, national agency)",
    "name": "Romanian National Agency for Medicines and Medical Devices (ANM), SmPC",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": "2026-12-25",
    "cite": "Romanian National Agency for Medicines and Medical Devices (ANM), Rezumatul caracteristicilor produsului, Profenid 100 mg comprimate filmate (authorisation 6448/2014/01), sections 3 FORMA FARMACEUTICĂ, 6.1 Lista excipienţilor (lactose monohydrate, maize starch, pregelatinised starch, croscarmellose sodium, magnesium stearate, colloidal silicon dioxide, hypromellose, macrogol 6000), 6.3 Perioada de valabilitate (3 ani), 6.4 Precauţii speciale pentru păstrare (no special storage conditions required) and 6.5 Natura şi conţinutul ambalajului (carton of 2 PVC/Al blisters of 15)"
   },
   "eda-leaflet--metformin": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Glucophage 500 mg. As this record records it: form and route Film-coated tablet, oral; physical description White, circular, convex film-coated tablets; packaging Carton box containing 5 blisters (Al/transparent PVC) of 10 film-coated tablets, with the leaflet; storage Store at a temperature not exceeding 30 C, in a dry place; composition Povidone K30, Magnesium stearate, Hypromellose, Purified water",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--metformin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 23436 for Glucophage 500 mg. As this record records it, read on 2026-12-24: strengths Egypt: 500 mg film-coated tablet (Minapharm); 1000 mg film-coated tablet (Minapharm); Glucophage XR 500 mg and XR 780 mg prolonged-release tablets (Merck Limited - Egypt); US (Orange Book, Glucophage tablets): 500, 625, 750, 850 mg and 1 g",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--metformin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Glucophage 500 mg, GLUCOPHAGE · 500MG. As this record records it, read on 2026-12-24: application N020357; RLD Yes; RS Yes; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--atorvastatin": {
    "type": "product label (SPL)",
    "name": "DailyMed, LIPITOR. As this record records it: form and route Film-coated tablet, oral; physical description 20 mg: white, elliptical, film-coated tablet debossed with '20' on one side and 'VLE 156' on the other; packaging US: bottles of 90 (NDC 58151-156-77). Egypt: carton of 1, 2, 3 or 4 opaque Al/PVC/Al-foil blisters of 7 film-coated tablets (10, 20 and 40 mg); the 80 mg pack is 1 or 2 Al/(OPA-film/PVC) blisters of 7; storage US label: store at controlled room temperature 20-25 C. Egyptian leaflet: store at a temperature not exceeding 30 C in a dry place; composition Calcium carbonate, Croscarmellose sodium, Hydroxypropyl cellulose, Lactose monohydrate, Magnesium stearate, Microcrystalline cellulose, Opadry White YS-1-7040 (hypromellose, polyethylene glycol, talc, titanium dioxide), Polysorbate 80, Simethicone emulsion, Candelilla wax",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--atorvastatin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 21800 for LIPITOR. As this record records it, read on 2026-12-24: strengths Egypt: 10, 20, 40 and 80 mg film-coated tablets (all Viatris Egypt); US: 10, 20, 40 and 80 mg",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--atorvastatin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt LIPITOR, LIPITOR · EQ 20MG BASE. As this record records it, read on 2026-12-24: application N020702; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--atorvastatin-80": {
    "type": "product label (SPL)",
    "name": "DailyMed, Lipitor * 80 mg. As this record records it: form and route Film-coated tablet, oral; physical description 80 mg: white, elliptical, film-coated tablet debossed with '80' on one side and 'VLE 158' on the other; packaging US: bottles of 90 (NDC 58151-158-77). Egypt: carton of 1 or 2 Al/(OPA-film/PVC) blisters of 7 film-coated tablets; storage US label: store at controlled room temperature 20-25 C. Egyptian leaflet: store at a temperature not exceeding 30 C in a dry place; composition Calcium carbonate, Croscarmellose sodium, Hydroxypropyl cellulose, Lactose monohydrate, Magnesium stearate, Microcrystalline cellulose, Opadry White YS-1-7040 (hypromellose, polyethylene glycol, talc, titanium dioxide), Polysorbate 80, Simethicone emulsion, Candelilla wax",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--atorvastatin-80": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 25106 for Lipitor * 80 mg. As this record records it, read on 2026-12-24: strengths Egypt: 10, 20, 40 and 80 mg film-coated tablets (all Viatris Egypt); US: 10, 20, 40 and 80 mg",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--atorvastatin-80": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Lipitor * 80 mg, LIPITOR · EQ 80MG BASE. As this record records it, read on 2026-12-24: application N020702; therapeutic equivalence code AB; RLD Yes; RS Yes; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--losartan": {
    "type": "product label (SPL)",
    "name": "DailyMed, COZAAR 50 mg. As this record records it: form and route Film-coated tablet, oral; physical description 50 mg: white, oval, film-coated tablet with code 952 on one side and scored on the other; packaging US: bottles of 30 and 90 (50 mg: NDC 78206-122-01 and 78206-122-02); storage Store at 25 C; excursions permitted to 15-30 C. Keep the container tightly closed. Protect from light; composition Microcrystalline cellulose, Lactose hydrous, Pregelatinised starch, Magnesium stearate, Hydroxypropyl cellulose, Hypromellose, Titanium dioxide, Carnauba wax",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--losartan": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 19460 for COZAAR 50 mg. As this record records it, read on 2026-12-24: strengths Egypt: 50 mg (Organon pharmaceuticals Egypt LLC) and 100 mg (Global NAPI Pharmaceuticals); US: 25, 50 and 100 mg",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--losartan": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt COZAAR 50 mg, COZAAR · 50MG. As this record records it, read on 2026-12-24: application N020386; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--losartan-100": {
    "type": "product label (SPL)",
    "name": "DailyMed, Cozaar. As this record records it: form and route Film-coated tablet, oral; physical description 100 mg: white, teardrop-shaped, film-coated tablet with code 960 on one side; packaging US: bottles of 30 and 90 (100 mg: NDC 78206-123-01 and 78206-123-02); storage Store at 25 C; excursions permitted to 15-30 C. Keep the container tightly closed. Protect from light; composition Microcrystalline cellulose, Lactose hydrous, Pregelatinised starch, Magnesium stearate, Hydroxypropyl cellulose, Hypromellose, Titanium dioxide, Carnauba wax",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--losartan-100": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 194 for Cozaar. As this record records it, read on 2026-12-24: strengths Egypt: 50 mg (Organon pharmaceuticals Egypt LLC) and 100 mg (Global NAPI Pharmaceuticals); US: 25, 50 and 100 mg",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--losartan-100": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Cozaar, COZAAR · 100MG. As this record records it, read on 2026-12-24: application N020386; therapeutic equivalence code AB; RLD Yes; RS Yes; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--letrozole": {
    "type": "product label (SPL)",
    "name": "DailyMed, Femara. As this record records it: form and route Film-coated tablet, oral; physical description 2.5 mg: dark yellow, film-coated, round, slightly biconvex tablet with beveled edges, imprinted 'FV' on one side and 'CG' on the other; packaging US: HDPE bottle with safety screw cap, bottles of 30 (NDC 0078-0249-15); storage Store at 20-25 C (68-77 F); excursions permitted between 15 and 30 C; composition Colloidal silicon dioxide, Ferric oxide, Hydroxypropyl methylcellulose (hypromellose), Lactose monohydrate, Magnesium stearate, Maize starch, Microcrystalline cellulose, Polyethylene glycol (macrogol), Sodium starch glycolate, Talc, Titanium dioxide",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--letrozole": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 19964 for Femara. As this record records it, read on 2026-12-24: strengths Egypt: 2.5 mg only; US: 2.5 mg only",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--letrozole": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Femara, FEMARA · 2.5MG. As this record records it, read on 2026-12-24: application N020726; therapeutic equivalence code AB; RLD Yes; RS Yes; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--aescin-deas-gel": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Reparil-Gel N. As this record records it: form and route Gel, topical; physical description Transparent, colourless to light yellow gel with an aromatic odour; packaging Carton box containing 1 aluminium sealed collapsible tube of 40 g gel with an HDPE cap, with the leaflet; composition Lavender oil, Orange-flower oil (neroli oil), Carbomer 980, Macrogol-6-glycerol caprylocaprate, Disodium edetate, Trometamol, Isopropyl alcohol, Purified water; shelf life 3 years, and 6 months after opening the container; storage Store at a temperature not exceeding 30 C",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-25",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--aescin-deas-gel": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 24521 for Reparil-Gel N. As this record records it, read on 2026-12-24: strengths Egypt: Reparil-Gel N, aescin 1 g + diethylamine salicylate 5 g per 100 g, 40 g tube (CID). The same applicant also registers Reparil 40 mg enteric-coated tablets (aescin only); US: none registered. The openFDA drug listing, queried 2026-12-26, returns no product containing escin or aescin, so no US listing exists to show here",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--aescin-deas-gel": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Reparil-Gel N. As this record records it, read on 2026-12-24: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "plspc--aescin-deas-gel": {
    "type": "summary of product characteristics (national register)",
    "name": "Reparil-Gel N, summary of product characteristics, Polish register of medicinal products (R/1166), sections 2, 4.4, 6.1, 6.3 and 6.4, Reparil-Gel N. As this record records it: shelf life Aluminium tube: 5 years, and 6 months after the first opening. Laminated tube: 3 years, and 12 months after the first opening (summary of product characteristics, section 6.3, Polish register); storage Store below 25 C (summary of product characteristics, section 6.4, Polish register)",
    "url": "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/24716/characteristic",
    "retrieved": ""
   },
   "eda-register--metronidazole": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: oral film-coated tablets 250 mg and 500 mg, oral suspension 2.5 g, I.V. infusion; no 400 mg of any kind; US: oral tablets 250 mg and 500 mg (Flagyl, NDA 012623, discontinued); oral capsule 375 mg; Ireland: Flagyl 400 mg film-coated tablets (PA0814/003/002)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "hpra--metronidazole": {
    "type": "regulatory product information (SmPC, PDF)",
    "name": "Health Products Regulatory Authority (Ireland), published product information. As this record records it: form and route Film-coated tablet, oral; physical description White to off-white biconvex, capsule-shaped film-coated tablet imprinted ‘Flagyl 400’, plain on the reverse; packaging PVDC-coated uPVC/aluminium foil blister packs (opaque white film) of 14 tablets; securitainers of 100 tablets; shelf life 3 years; storage Store below 30 °C in the original packaging in order to protect from light; composition Calcium hydrogen phosphate dihydrate, Maize starch, Povidone, Magnesium stearate, Hypromellose, Macrogol 400, Talc",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--metronidazole": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, FLAGYL · 250MG and 500MG. As this record records it, read on 2026-12-25: application N012623; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--omeprazole": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: omeprazole 20 mg single-ingredient capsules from seven Egyptian manufacturers (EIPICO, Amriya, October Pharma, European Egyptian, Borg, GNP, Acino Egypt); no originator product; US: Prilosec 10, 20 and 40 mg delayed-release capsules (NDA 019810, discontinued); Prilosec OTC 20 mg omeprazole magnesium tablets (a different product); UK: Losec 20 mg gastro-resistant capsules (PL 45043/0101)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "emc--omeprazole": {
    "type": "regulatory product information (SmPC)",
    "name": "emc (medicines.org.uk), MHRA-licensed UK product information. As this record records it: form and route Gastro-resistant capsule, hard; oral; physical description Gastro-resistant capsule, hard; packaging HDPE bottle with a tight-fitting polypropylene screw cap and a desiccant capsule, 7, 14, 28 and 30 capsules; PVC/aluminium/PA blister, 14x1 and 28x1 capsules in perforated unit-dose blisters (not all pack sizes marketed); shelf life 3 years; storage Do not store above 30 °C. Bottle: keep the container tightly closed in order to protect from moisture. Blister: store in the original package in order to protect from moisture; composition Disodium hydrogen phosphate dihydrate, Low-substituted hydroxypropylcellulose, Hypromellose, Lactose anhydrous, Magnesium stearate, Mannitol, Methacrylic acid-ethyl acrylate copolymer, Cellulose microcrystalline, Macrogol (polyethylene glycol 400), Sodium laurilsulfate, Iron oxide, yellow (E172), Titanium dioxide, Gelatine, Magnesium stearate and 10 more",
    "url": "per record, see ref.foreignRef.product.sourceUrl or ref.sources_extra.emc.url",
    "retrieved": ""
   },
   "ob--omeprazole": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, PRILOSEC · 20MG. As this record records it, read on 2026-12-25: application N019810; RLD Yes; RS No; DISCN; CAPSULE, DELAYED REL PELLETS;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "dailymed--ciprofloxacin": {
    "type": "product label (SPL)",
    "name": "DailyMed. As this record records it: form and route Film-coated tablet, oral; physical description 500 mg: slightly yellowish, film-coated, capsule-shaped tablet, functionally scored, imprinted 'BAYER' on one side and 'CIP 500' on the other; packaging US: bottles of 100 (500 mg, NDC 50419-754-01); storage Store at 20-25 C (68-77 F); excursions permitted to 15-30 C; composition Corn starch, Crospovidone, Hypromellose, Magnesium stearate, Microcrystalline cellulose, Polyethylene glycol, Silicon dioxide, Titanium dioxide",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--ciprofloxacin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: 250, 500, 750 mg and 1 g (1 g as extended-release) film-coated tablets, all from Egyptian manufacturers; no originator product; US: CIPRO tablets 250 mg and 500 mg; oral suspension 5% and 10%",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "ob--ciprofloxacin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, CIPRO · EQ 500MG BASE. As this record records it, read on 2026-12-25: application N019537; therapeutic equivalence code AB; RLD Yes; RS Yes; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--amoxicillin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: 500 mg capsules and 250-1000 mg tablets from Egyptian manufacturers; no originator product (the only plain 500 mg product is NEOMOXIBACT, RIVA PHARMA); EU: Amoxil 250 mg and 500 mg hard capsules, 750 mg and 1 g dispersible tablets, oral suspensions and parenteral forms (EMA Annex I); US: Amoxil capsules NDA 050459 (GSK, RLD, discontinued); Amoxil tablets NDA 050754 (discontinued)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "ema--amoxicillin": {
    "type": "regulatory referral outcome (harmonised SmPC, PDF)",
    "name": "European Medicines Agency, Article 30 referral, Annex III harmonised product information. As this record records it: form and route Capsule, hard; oral; packaging Aluminium PVC/PVC-PVdC blister strips packed into a cardboard carton, packs of 3, 6, 8, 10, 12, 16, 18, 20, 21, 24, 30, 32, 50, 100 and 500 capsules (not all pack sizes marketed). The Irish SmPC also lists polypropylene containers of 100 capsules and PVC/aluminium blisters of 21; shelf life 3 years; storage Do not store above 25 °C; store in the original package in order to protect from moisture; composition Magnesium stearate, Gelatin, Erythrosine (E127), Titanium dioxide, Indigotine (E132), Iron oxide, yellow (E172), Shellac (E904), Titanium dioxide",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "hpra--amoxicillin": {
    "type": "regulatory product information (SmPC, PDF)",
    "name": "Health Products Regulatory Authority (Ireland), published product information. As this record records it: physical description Maroon and gold capsules with ‘GS JVL’ printed in white on the cap and body, containing a white powder",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--amoxicillin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, AMOXIL · 500MG. As this record records it, read on 2026-12-25: application N050459; RLD Yes; RS No; DISCN; CAPSULE;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--berberine": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: no berberine product; berberine appears only inside one herbal combination at 100 mg of stem dry extract; US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "nmpa--berberine": {
    "type": "national drug regulator (approval record and approved package insert)",
    "name": "National Medical Products Administration (NMPA), China: drug approval number and the manufacturer approved package insert. As this record records it: form and route 片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片); physical description 黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed; packaging 铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets; shelf life 36 个月 (36 months); storage 遮光，密封保存 - protect from light, store sealed; composition 淀粉 (starch), 羟丙甲纤维素 (hypromellose), 微粉硅胶 (colloidal silicon dioxide), 硬脂酸镁 (magnesium stearate), 羧甲基淀粉钠 (sodium starch glycolate), 包衣粉 (coating powder)",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--berberine": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-25: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--berberine-500": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: none; US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "nmpa--berberine-500": {
    "type": "national drug regulator (approval record and approved package insert)",
    "name": "National Medical Products Administration (NMPA), China: drug approval number and the manufacturer approved package insert. As this record records it: form and route 片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片); physical description 黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed; packaging 铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets; shelf life 36 个月 (36 months); storage 遮光，密封保存 - protect from light, store sealed; composition 淀粉 (starch), 羟丙甲纤维素 (hypromellose), 微粉硅胶 (colloidal silicon dioxide), 硬脂酸镁 (magnesium stearate), 羧甲基淀粉钠 (sodium starch glycolate), 包衣粉 (coating powder)",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--berberine-500": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-25: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--berberine-100-marketed": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: none as berberine monotherapy; US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "nmpa--berberine-100-marketed": {
    "type": "national drug regulator (approval record and approved package insert)",
    "name": "National Medical Products Administration (NMPA), China: drug approval number and the manufacturer approved package insert. As this record records it: form and route 片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片); physical description 黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed; packaging 铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets; shelf life 36 个月 (36 months); storage 遮光，密封保存 - protect from light, store sealed; composition 淀粉 (starch), 羟丙甲纤维素 (hypromellose), 微粉硅胶 (colloidal silicon dioxide), 硬脂酸镁 (magnesium stearate), 羧甲基淀粉钠 (sodium starch glycolate), 包衣粉 (coating powder)",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--berberine-100-marketed": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-25: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--berberine-300": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: none; US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "nmpa--berberine-300": {
    "type": "national drug regulator (approval record and approved package insert)",
    "name": "National Medical Products Administration (NMPA), China: drug approval number and the manufacturer approved package insert. As this record records it: form and route 片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片); physical description 黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed; packaging 铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets; shelf life 36 个月 (36 months); storage 遮光，密封保存 - protect from light, store sealed; composition 淀粉 (starch), 羟丙甲纤维素 (hypromellose), 微粉硅胶 (colloidal silicon dioxide), 硬脂酸镁 (magnesium stearate), 羧甲基淀粉钠 (sodium starch glycolate), 包衣粉 (coating powder)",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--berberine-300": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-25: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--berberine-combo": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-25: strengths Egypt: none for this combination; US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-25"
   },
   "nmpa--berberine-combo": {
    "type": "national drug regulator (approval record and approved package insert)",
    "name": "National Medical Products Administration (NMPA), China: drug approval number and the manufacturer approved package insert. As this record records it: form and route 片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片); physical description 黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed; packaging 铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets; shelf life 36 个月 (36 months); storage 遮光，密封保存 - protect from light, store sealed; composition 淀粉 (starch), 羟丙甲纤维素 (hypromellose), 微粉硅胶 (colloidal silicon dioxide), 硬脂酸镁 (magnesium stearate), 羧甲基淀粉钠 (sodium starch glycolate), 包衣粉 (coating powder)",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--berberine-combo": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-25: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-25"
   },
   "eda-register--metronidazole-200": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: oral tablets 250 mg and 500 mg; oral suspension 200 mg/5 mL; I.V. infusion forms; US: oral tablets 250 mg and 500 mg; oral capsule 375 mg",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "hpra--metronidazole-200": {
    "type": "regulatory product information (SmPC, PDF)",
    "name": "Health Products Regulatory Authority (Ireland), published product information. As this record records it: physical description White to off-white circular biconvex, film-coated tablet impressed ‘Flagyl 200’ on one side, plain on the reverse; packaging White PVDC-coated UPVC/aluminium foil strip packs of 21 tablets; HDPE containers of 250 tablets; shelf life 3 years; storage Store below 30 °C in the original packaging (protect from light); composition Calcium hydrogen phosphate dihydrate, Maize starch, Povidone, Magnesium stearate, Hypromellose, Macrogol 400",
    "url": "per record, see ref.foreignRef.product.sourceUrl",
    "retrieved": ""
   },
   "ob--metronidazole-200": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-24: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-register--metronidazole-50ec": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: no enteric-coated pellet capsule at any strength; US: the openFDA drug listing, read in full on 27 December 2026, carries 205 metronidazole products and none of them is an enteric-coated pellet capsule at any strength",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--metronidazole-50ec": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-24: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--paracetamol": {
    "type": "product label (SPL)",
    "name": "DailyMed, Panadol 500 mg. As this record records it: composition Carnauba wax, Corn starch, FD&C Red No. 40 aluminium lake, Hypromellose, Magnesium stearate, Modified starch, Polyethylene glycol, Powdered cellulose, Pregelatinised starch, Propylene glycol, Shellac, Sodium starch glycolate, Titanium dioxide",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-leaflet--paracetamol": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Panadol 500 mg. As this record records it: form and route Film-coated tablet, oral",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--paracetamol": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 27330 for Panadol 500 mg. As this record records it, read on 2026-12-24: strengths Egypt (Panadol range): 500 mg film-coated tablets (plain, Advance, and Extra with 65 mg caffeine); Panadol Joint 665 mg extended-release; 120 mg/5 mL infant suspension; US: 500 mg caplets (Extra Strength); 650 mg extended-release tablet; physical description White coat and core, biconvex capsule-shaped film-coated tablet with flat edges, PANADOL debossed on one side and a break line on the other; packaging Carton box containing 2 Al/opaque PVC strips of 12 film-coated tablets, or one Al/opaque PVC strip of 6 tablets with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--paracetamol": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Panadol 500 mg. As this record records it, read on 2026-12-24: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--ibuprofen": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Brufen 200 mg. As this record records it: form and route Sugar-coated tablet, oral; physical description Light magenta round biconvex sugar-coated tablet; shelf life 3 years (36 months); storage Store at a temperature not exceeding 30 C, away from light, in a dry place; composition Maize starch, Magnesium stearate, Acacia, Sucrose, Calcium sulphate, Sodium carboxymethylcellulose, Opalux pink, Hard paraffin, Talc",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--ibuprofen": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 17140 for Brufen 200 mg. As this record records it, read on 2026-12-24: strengths Egypt (Brufen range): 200 mg and 400 mg sugar-coated tablets, 600 mg film-coated tablets and effervescent granules, 800 mg modified-release tablets; US: Advil 200 mg tablets and caplets; prescription ibuprofen 400, 600 and 800 mg tablets (all DISCN in the Orange Book); packaging Carton box containing 3 strips (colourless transparent PVC/Al) of 10 tablets with the leaflet; a 100-strip tender pack also exists",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--ibuprofen": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Brufen 200 mg, ADVIL · 200MG. As this record records it, read on 2026-12-24: application N018989; RLD Yes; RS Yes; OTC; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--diclofenac": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Voltaren. As this record records it: form and route Enteric-coated (delayed-release) tablet, oral; composition Maize starch, Lactose monohydrate, Sodium starch glycolate type A, Microcrystalline cellulose, Colloidal anhydrous silica, Povidone K30, Magnesium stearate, Hypromellose, Talc, Iron oxide yellow, Titanium dioxide, Macrogolglycerol hydroxystearate, Iron oxide red, Methacrylic acid - ethyl acrylate copolymer (1:1) dispersion 30% and 2 more",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--diclofenac": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 18722 for Voltaren. As this record records it, read on 2026-12-24: strengths Egypt (Voltaren): 50 mg enteric-coated tablets; 100 mg sustained-release tablets; 75 mg/3 mL injection; 25 and 100 mg suppositories; topical emulgel; US: Voltaren 25, 50 and 75 mg delayed-release tablets (all DISCN); Voltaren-XR 100 mg; physical description Light brown, round, biconvex tablet with bevelled edges, debossed CG on one side and GT on the other; packaging Carton box containing 2 strips (Al/transparent PVC/PE/PVDC) of 10 tablets with the leaflet; shelf life 24 months; storage Store at a temperature not exceeding 30 C, away from heat and humidity",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--diclofenac": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Voltaren, VOLTAREN · 50MG. As this record records it, read on 2026-12-24: application N019201; RLD Yes; RS No; DISCN; TABLET, DELAYED RELEASE;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--hctz": {
    "type": "product label (SPL)",
    "name": "DailyMed. As this record records it: form and route Tablet, oral; physical description 25 mg: round, light orange to mottled orange, flat face, bevelled edge tablet, bisected on one side, debossed TV above the bisect and 3445 on the other side; packaging US: bottles of 100 (NDC 0480-3445-01) and 1000 (NDC 0480-3445-10); storage Store at 20-25 C (68-77 F); composition Corn starch, Dibasic calcium phosphate dihydrate, Iron oxide red, Iron oxide yellow, Lactose monohydrate, Magnesium stearate, Silicon dioxide",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--hctz": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: none as monotherapy; 12.5 and 25 mg only inside fixed combinations; US: 12.5, 25 and 50 mg tablets",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--hctz": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, HYDROCHLOROTHIAZIDE · 25MG. As this record records it, read on 2026-12-24: application A083177; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--azithromycin": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Zithromax. As this record records it: form and route Film-coated tablet, oral; physical description White to off-white, scored, modified oval film-coated tablet, approximately 17.0 x 8.5 mm, engraved ZTM 500 on one side and Pfizer on the other; the score is only to ease swallowing, not to divide equal doses; packaging Carton box containing one opaque PVC/aluminium foil blister of 3 film-coated tablets with the leaflet; storage Store below 30 C; composition Pregelatinised starch, Calcium phosphate dibasic anhydrous, Carmellose sodium, Magnesium stearate, Sodium lauryl sulphate 90/10 blend, Purified water, Titanium dioxide, Lactose (in the coating), Hypromellose, Triacetin",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--azithromycin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 34464 for Zithromax. As this record records it, read on 2026-12-24: strengths Egypt: Zithromax 500 mg film-coated tablets; 200 mg/5 mL powder for oral suspension; 500 mg powder for injection; US: Zithromax 250 and 500 mg tablets; 600 mg tablet (DISCN); oral suspension 100 and 200 mg/5 mL; injection; shelf life 36 months",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--azithromycin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Zithromax, ZITHROMAX · EQ 500MG BASE. As this record records it, read on 2026-12-24: application N050784; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-register--vitamind3": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 35769 for Cholecalcital 1000 IU. As this record records it, read on 2026-12-24: form and route Film-coated tablet, oral; strengths Egypt: 1000 IU film-coated tablets (Multicare); 50000 IU tablets; 4000 IU tablets (Borg); 5000 and 10000 IU soft capsules (Marcyrl); oral drops and 100000 to 300000 IU injections from several makers; US: the openFDA drug listing, queried 27 December 2026, carries cholecalciferol products at 1000 IU and every one of them is marked unapproved drug other, so none is an approved application; physical description Round plain biconvex white to off-white film-coated tablets; packaging Carton box containing 1, 2 or 3 Al/Al strips of 10 film-coated tablets with the leaflet; shelf life 24 months; storage Store at a temperature not exceeding 30 C, in a dry place, protected from light",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--vitamind3": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Cholecalcital 1000 IU. As this record records it, read on 2026-12-24: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--amlodipine": {
    "type": "product label (SPL)",
    "name": "DailyMed, Norvasc. As this record records it: composition Microcrystalline cellulose, Dibasic calcium phosphate anhydrous, Sodium starch glycolate, Magnesium stearate",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--amlodipine": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 23114 for Norvasc. As this record records it, read on 2026-12-24: form and route Tablet, oral; strengths Egypt: Norvasc 5 mg and 10 mg tablets; Norvasc Val 5/160 and 10/160 mg combinations (all Viatris Egypt); US: Norvasc 2.5, 5 and 10 mg tablets; physical description White flat emerald-shaped tablet with VLE engraved on one side and NVC 5 on the other; packaging Carton box containing 1, 2 or 3 blisters (Al/opaque PVC/PVDC) of 10 tablets with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--amlodipine": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Norvasc, NORVASC · EQ 5MG BASE. As this record records it, read on 2026-12-24: application N019787; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--cefixime": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, SUPRAX 200 mg. As this record records it: composition Carmellose calcium (carboxymethylcellulose calcium), Magnesium stearate, Colloidal silicon dioxide (Aerosil 200), Azorubine (carmoisine), Indigotine (FD&C Blue 2), Titanium dioxide, Gelatin, Shellac, propylene glycol, sodium hydroxide, povidone (capsule ink)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--cefixime": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 18264 for SUPRAX 200 mg. As this record records it, read on 2026-12-24: form and route Hard gelatin capsule, oral; strengths Egypt: Suprax 200 mg and 400 mg hard capsules; 100 mg/5 mL granules for oral suspension; US: cefixime capsules 400 mg; oral suspension 100 and 200 mg/5 mL; the 200 and 400 mg tablets are discontinued; physical description Hard gelatin capsule with a yellow cap and a white body, containing white to yellowish-white fine granular powder; packaging Carton box containing one blister (Al/transparent PVDC) of 8 hard gelatin capsules with the leaflet; a 50-blister pack also exists; shelf life 36 months; storage Store at a temperature not exceeding 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--cefixime": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt SUPRAX 200 mg, SUPRAX · 200MG. As this record records it, read on 2026-12-24: application N050621; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--cefuroxime": {
    "type": "product label (SPL)",
    "name": "DailyMed. As this record records it: form and route Film-coated tablet, oral",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--cefuroxime": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: 500 mg film-coated tablets only; 250 mg as powder for oral suspension; US: cefuroxime axetil tablets 125, 250 and 500 mg (all DISCN); oral suspension",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--cefuroxime": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, CEFTIN · EQ 250MG BASE. As this record records it, read on 2026-12-24: application N050605; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--levofloxacin": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Tavanic. As this record records it: form and route Film-coated tablet, oral; composition Crospovidone, Hypromellose, Microcrystalline cellulose, Sodium stearyl fumarate, Titanium dioxide, Talc, Macrogol, Yellow ferric oxide (E 172), Red ferric oxide (E 172)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--levofloxacin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 20363 for Tavanic. As this record records it, read on 2026-12-24: strengths Egypt: Tavanic 500 mg film-coated tablets and a 500 mg solution for infusion; US: Levaquin 250, 500 and 750 mg tablets (all DISCN); oral solution; injection; physical description Beige-rose, oblong, biconvex, film-coated tablets with a score line on both sides (divisible into equal doses); packaging Carton box containing 1 transparent Al/PVC blister of 5 tablets, heat-seal lacquered, with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--levofloxacin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Tavanic, LEVAQUIN · 500MG. As this record records it, read on 2026-12-24: application N020634; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--clarithromycin": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Klacid 500 mg. As this record records it: form and route Film-coated tablet, oral; composition Croscarmellose sodium, Microcrystalline cellulose, Silicon dioxide, Povidone K29-32, Stearic acid, Magnesium stearate, Talc, Hypromellose, Sorbitan monooleate, Propylene glycol",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--clarithromycin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 21844 for Klacid 500 mg. As this record records it, read on 2026-12-24: strengths Egypt (Klacid range): 250 mg and 500 mg film-coated tablets; 500 mg modified-release tablets; 125 and 250 mg/5 mL granules; 500 mg lyophilised powder for infusion; US: Biaxin 250 and 500 mg tablets (DISCN); Biaxin XL 500 mg (DISCN); granules; physical description Pale yellow ovaloid biconvex film-coated tablet with the Abbott logo on one side; packaging Carton box containing 2 strips (Al/transparent PVC) of 7 film-coated tablets with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C in a dry place, protected from light",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--clarithromycin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Klacid 500 mg, BIAXIN · 500MG. As this record records it, read on 2026-12-24: application N050662; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--doxycycline": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Vibramycin. As this record records it: form and route Hard gelatin capsule, oral; composition Gelatin, Titanium dioxide, Quinoline yellow, Ponceau red, Brilliant blue, Lactose monohydrate, Corn starch, Alginic acid, Magnesium stearate, Sodium lauryl sulfate",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--doxycycline": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 18050 for Vibramycin. As this record records it, read on 2026-12-24: strengths Egypt: Vibramycin 100 mg hard gelatin capsules; US: Vibramycin 50 and 100 mg capsules (both DISCN); physical description Hard gelatin capsule with a dark green cap and body containing a yellow powder; packaging Carton box containing 2 blisters (Al foil/clear transparent PVC) of 5 hard gelatin capsules with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--doxycycline": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Vibramycin, VIBRAMYCIN · EQ 100MG BASE. As this record records it, read on 2026-12-24: application N050007; RLD Yes; RS No; DISCN; CAPSULE;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--bisoprolol": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Concor 5mg. As this record records it: form and route Film-coated tablet, oral; composition Colloidal anhydrous silica, Magnesium stearate, Crospovidone, Microcrystalline cellulose, Maize starch, Calcium hydrogen phosphate anhydrous, Iron oxide yellow, Dimethicone 100, Macrogol 400, Hypromellose, Titanium dioxide",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--bisoprolol": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 23899 for Concor 5mg. As this record records it, read on 2026-12-24: strengths Egypt: Concor 2.5, 5 and 10 mg film-coated tablets; Concor AMLO and Concor plus combinations; US: Zebeta 5 and 10 mg tablets (DISCN); bisoprolol fumarate 5 and 10 mg generics; physical description Light yellow biconvex heart-shaped film-coated tablet, scored on both sides; packaging Carton box containing 1, 2 or 3 strips (Al/colourless transparent PVC) of 10 film-coated tablets with the leaflet; shelf life 48 months; storage Store at a temperature not exceeding 25 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--bisoprolol": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Concor 5mg, ZEBETA · 5MG. As this record records it, read on 2026-12-24: application N019982; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--carvedilol": {
    "type": "product label (SPL)",
    "name": "DailyMed, Dilatrend 25 mg. As this record records it: physical description 25 mg: white, oval, film-coated tablet engraved 4142 and WP; storage Store below 30 C; composition Colloidal silicon dioxide, Crospovidone, Hypromellose, Lactose, Magnesium stearate, Polyethylene glycol, Polysorbate 80, Povidone, Sucrose, Titanium dioxide",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--carvedilol": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 18846 for Dilatrend 25 mg. As this record records it, read on 2026-12-24: form and route Tablet, oral; strengths Egypt: Dilatrend 25 mg tablets (the only registration under this brand); US: Coreg 3.125, 6.25, 12.5 and 25 mg film-coated tablets; packaging Egypt: carton box containing 3 strips of 10 tablets with the leaflet. US: bottles of 100 (NDC 80725-142-20); shelf life 48 months",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--carvedilol": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Dilatrend 25 mg, COREG · 25MG. As this record records it, read on 2026-12-24: application N020297; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--enalapril": {
    "type": "product label (SPL)",
    "name": "DailyMed, VASOTEC. As this record records it: form and route Tablet, oral; packaging US: bottles of 30 and 90 with desiccant, per the how-supplied table; composition Lactose, Magnesium stearate, Sodium bicarbonate, Starch, Iron oxides (10 mg and 20 mg tablets only)",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--enalapril": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: Renitec 20 mg; single-ingredient enalapril 10 mg and 20 mg from GNP, Apex, El Obour and others; several enalapril combinations; US: Vasotec 2.5, 5, 10 and 20 mg tablets",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--enalapril": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, VASOTEC · 10MG. As this record records it, read on 2026-12-24: application N018998; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--valsartan": {
    "type": "product label (SPL)",
    "name": "DailyMed, DIOVAN 80 mg. As this record records it: form and route Tablet, oral; physical description 80 mg: pale red, almond-shaped film-coated tablet; packaging US: bottles of 30 and 90; composition Colloidal silicon dioxide, Crospovidone, Hydroxypropyl methylcellulose (hypromellose), Iron oxides (yellow, black and/or red), Magnesium stearate, Microcrystalline cellulose, Polyethylene glycol 8000, Titanium dioxide",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--valsartan": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: single-ingredient valsartan 40, 80 and 320 mg (local brands only); many fixed combinations; US: Diovan 40, 80, 160 and 320 mg tablets",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--valsartan": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, DIOVAN · 80MG. As this record records it, read on 2026-12-24: application N021283; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--glimepiride": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Amaryl 2mg. As this record records it: composition Lactose monohydrate, Sodium starch glycolate grade A, Povidone (polyvinylpyrrolidone 250000), Microcrystalline cellulose PH101, Magnesium stearate, Purified water, Yellow ferric oxide (E 172), Indigo carmine aluminium lake (E 132)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--glimepiride": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 19397 for Amaryl 2mg. As this record records it, read on 2026-12-24: form and route Tablet, oral; strengths Egypt: Amaryl 1, 2, 3 and 4 mg tablets; Amaryl M 2 mg/500 mg combination; US: Amaryl 1, 2 and 4 mg tablets (DISCN); glimepiride generics; physical description Green oblong biplane tablet with a score line on both sides, engraved NMN on one side of the line and the Hoechst logo on the other; packaging Carton box containing 1, 2 or 3 strips (Al/colourless transparent PVC) of 10 tablets with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--glimepiride": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Amaryl 2mg, AMARYL · 2MG. As this record records it, read on 2026-12-24: application N020496; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--sitagliptin": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Januvia 100 mg. As this record records it: form and route Film-coated tablet, oral; composition Microcrystalline cellulose, Calcium hydrogen phosphate (dibasic calcium phosphate anhydrous), Croscarmellose sodium, Magnesium stearate, Sodium stearyl fumarate, Propyl gallate (US label only), Polyvinyl alcohol, polyethylene glycol, talc, titanium dioxide, red iron oxide, yellow iron oxide (US film coat)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--sitagliptin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 26006 for Januvia 100 mg. As this record records it, read on 2026-12-24: strengths Egypt: Januvia 50 mg and 100 mg film-coated tablets; US: Januvia 25, 50 and 100 mg tablets; physical description Beige, round, biconvex film-coated tablet engraved 277 on one side and plain on the other; packaging Carton box containing 2 blisters (Al/opaque PVC/PE/PVDC) of 14 tablets with the leaflet; shelf life 36 months; storage Store at or below 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--sitagliptin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Januvia 100 mg, JANUVIA · EQ 100MG BASE. As this record records it, read on 2026-12-24: application N021995; therapeutic equivalence code AB; RLD Yes; RS Yes; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--empagliflozin": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Jardiance. As this record records it: form and route Film-coated tablet, oral; composition Lactose monohydrate, Microcrystalline cellulose, Hydroxypropyl cellulose, Croscarmellose sodium, Colloidal anhydrous silica, Magnesium stearate, Hypromellose, Titanium dioxide (E171), Talc, Macrogol 400, Iron oxide yellow (E172)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--empagliflozin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 31479 for Jardiance. As this record records it, read on 2026-12-24: strengths Egypt: Jardiance 10 mg and 25 mg film-coated tablets; US: Jardiance 10 and 25 mg tablets; physical description Pale yellow, round, biconvex, bevel-edged film-coated tablet debossed S10 on one side and the Boehringer Ingelheim company symbol on the other; packaging Carton box containing 3 colourless transparent blisters (Al/PVC) of 10 tablets with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--empagliflozin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Jardiance, JARDIANCE · 10MG. As this record records it, read on 2026-12-24: application N204629; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-register--ketoprofen": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: 25, 50, 100 (sustained release only), 150 and 200 mg oral products; injections; topical gel; US: Orudis 25, 50 and 75 mg capsules; Oruvail 100, 150 and 200 mg extended-release capsules (all DISCN)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--ketoprofen": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-24: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--celecoxib": {
    "type": "product label (SPL)",
    "name": "DailyMed, Celebrex 200 mg. As this record records it: composition Croscarmellose sodium, Edible inks, Gelatin, Lactose monohydrate, Magnesium stearate, Povidone, Sodium lauryl sulfate",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-leaflet--celecoxib": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Celebrex 200 mg. As this record records it: form and route Hard gelatin capsule, oral",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--celecoxib": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 20704 for Celebrex 200 mg. As this record records it, read on 2026-12-24: strengths Egypt: Celebrex 100, 200 and 400 mg hard capsules; US: Celebrex 50, 100, 200 and 400 mg capsules; physical description 200 mg: white capsule with a gold ink band, marked 7767 on the cap and 200 on the body, containing white powder; packaging Carton box containing 1, 2 or 3 blisters (Al/colourless PVC) of 5 hard gelatin capsules with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--celecoxib": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Celebrex 200 mg, CELEBREX · 200MG. As this record records it, read on 2026-12-24: application N020998; therapeutic equivalence code AB; RLD Yes; RS No; RX; CAPSULE;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--esomeprazole": {
    "type": "product label (SPL)",
    "name": "DailyMed, NEXIUM. As this record records it: physical description 20 mg: opaque, hard gelatin, amethyst-coloured capsule with two radial bars in yellow on the cap and NEXIUM 20 mg in yellow on the body; packaging US: unit-of-use bottles of 30 and bottles of 90 (NDC 0186-5020-31 and -54); composition Glyceryl monostearate 40-55, Hydroxypropyl cellulose, Hypromellose, Magnesium stearate, Methacrylic acid copolymer type C, Polysorbate 80, Sugar spheres, Talc, Triethyl citrate, Gelatin and colourants (capsule shell)",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--esomeprazole": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 24210 for NEXIUM. As this record records it, read on 2026-12-24: form and route Gastro-resistant tablet, oral (Egyptian product); strengths Egypt: Nexium 20 mg and 40 mg gastro-resistant tablets; US: Nexium 20 and 40 mg delayed-release capsules; 2.5 to 40 mg packets for delayed-release oral suspension; Nexium 24HR 20 mg OTC capsules and tablets; shelf life 36 months",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--esomeprazole": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt NEXIUM, NEXIUM · EQ 20MG BASE. As this record records it, read on 2026-12-24: application N021153; therapeutic equivalence code AB; RLD Yes; RS No; RX; CAPSULE, DELAYED REL PELLETS;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--pantoprazole": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Controloc 40mg. As this record records it: form and route Gastro-resistant (delayed-release) tablet, oral; composition Sodium carbonate anhydrous, Mannitol, Crospovidone, Povidone K90 (core) and K25 (coat), Calcium stearate, Hypromellose 2910, Titanium dioxide (E171), Yellow iron oxide (E172), Propylene glycol, Methacrylic acid-ethyl acrylate copolymer (1:1), Polysorbate 80, Sodium laurilsulfate, Triethyl citrate, Shellac and red iron oxide (printing ink)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--pantoprazole": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 19449 for Controloc 40mg. As this record records it, read on 2026-12-24: strengths Egypt: Controloc 20 mg and 40 mg gastro-resistant tablets; 40 mg powder for I.V. infusion; US: Protonix 20 and 40 mg delayed-release tablets; 40 mg for delayed-release oral suspension; I.V.; physical description Yellow, oval, biconvex film-coated tablet with a white to almost white core, printed on one side with P 40; packaging Carton box containing one Al/Al blister of 14 tablets with the leaflet; shelf life 36 months; storage Store at a temperature below 30 C",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--pantoprazole": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Controloc 40mg, PROTONIX · EQ 40MG BASE. As this record records it, read on 2026-12-24: application N020987; RLD Yes; RS No; DISCN; TABLET, DELAYED RELEASE;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--rosuvastatin": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Crestor 10 mg. As this record records it: form and route Film-coated tablet, oral; composition Lactose monohydrate, Microcrystalline cellulose, Calcium phosphate (tribasic), Crospovidone, Magnesium stearate, Hypromellose, Glycerol triacetin (triacetin), Titanium dioxide (E171), Ferric oxide red (E172) - 10, 20 and 40 mg tablets, Ferric oxide yellow (E172) - 5 mg tablet only",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--rosuvastatin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 167 for Crestor 10 mg. As this record records it, read on 2026-12-24: strengths Egypt: Crestor 5, 10 and 20 mg film-coated tablets; US: Crestor 5, 10, 20 and 40 mg tablets; physical description Round, pink, film-coated tablet intagliated with ZD4522 and 10 on one side and plain on the reverse; packaging Carton box containing 1, 2, 3 or 4 Al/Al blisters of 7 film-coated tablets with the leaflet; shelf life 36 months; storage Do not store above 30 C. Store in the original package to protect from moisture",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--rosuvastatin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Crestor 10 mg, CRESTOR · EQ 10MG BASE. As this record records it, read on 2026-12-24: application N021366; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--simvastatin": {
    "type": "product label (SPL)",
    "name": "DailyMed, ZOCOR 20 mg. As this record records it: form and route Film-coated tablet, oral; physical description 20 mg: tan, oval tablet marked MSD 740 on one side and plain on the other; packaging US: unit-of-use bottles of 30 (NDC 78206-181-01) and 90; composition Ascorbic acid, Citric acid, Hydroxypropyl cellulose, Hypromellose, Iron oxides, Lactose, Magnesium stearate, Microcrystalline cellulose, Starch, Talc, Titanium dioxide, Butylated hydroxyanisole (preservative)",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--simvastatin": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: Zocor 10 and 40 mg; simvastatin 20 mg from other manufacturers; ezetimibe/simvastatin combinations; US: Zocor 10, 20 and 40 mg (5 and 80 mg no longer marketed)",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--simvastatin": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, ZOCOR · 20MG. As this record records it, read on 2026-12-24: application N019766; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--cetirizine": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Zyrtec 10mg F.C.T. As this record records it: form and route Film-coated tablet, oral; composition Microcrystalline cellulose, Lactose monohydrate, Colloidal anhydrous silica, Magnesium stearate, Hypromellose (US label, film coat), Polyethylene glycol (US label, film coat), Titanium dioxide (US label, film coat), Croscarmellose sodium (US label)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--cetirizine": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 18036 for Zyrtec 10mg F.C.T. As this record records it, read on 2026-12-24: strengths Egypt: Zyrtec 10 mg film-coated tablets; 10 mg/mL oral drops; 5 mg/5 mL oral solution; US: Zyrtec Allergy 10 mg tablets and 5 mg chewable tablets; 5 mg/5 mL solution; physical description White, oblong, biconvex film-coated tablet with a break line and the Y-Y logo, plain on the second surface; packaging Carton box containing 2 strips (Al/transparent PVC) of 10 film-coated tablets with the leaflet; shelf life 36 months; storage Store at a temperature not exceeding 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--cetirizine": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Zyrtec 10mg F.C.T, ZYRTEC ALLERGY · 10MG. As this record records it, read on 2026-12-24: application N019835; RLD Yes; RS Yes; OTC; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--desloratadine": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Aerius. As this record records it: form and route Film-coated tablet, oral; composition Calcium hydrogen phosphate dihydrate, Microcrystalline cellulose, Maize starch, Talc, Carnauba wax, White wax, Lactose monohydrate (coat), Hypromellose (coat), Titanium dioxide (coat), Macrogol 400 (coat), Indigotin (E132) (Egyptian coat) / FD&C Blue No. 2 aluminium lake (US coat)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--desloratadine": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 23712 for Aerius. As this record records it, read on 2026-12-24: strengths Egypt: Aerius 5 mg film-coated tablets; US: Clarinex 5 mg tablets; 2.5 and 5 mg orally disintegrating tablets; 0.5 mg/mL syrup; physical description Light blue, round tablet embossed C5 on one side and plain on the other; packaging Carton box containing 1 or 2 blisters (Al/PVC/PCTFE) of 10 film-coated tablets with the leaflet; shelf life 24 months; storage Store at a temperature not exceeding 30 C",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--desloratadine": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Aerius, CLARINEX · 5MG. As this record records it, read on 2026-12-24: application N021165; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--telmisartan": {
    "type": "product label (SPL)",
    "name": "DailyMed. As this record records it: form and route Tablet, oral",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--telmisartan": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: Micardis 40 and 80 mg tablets; Micardis Plus combinations; no 20 mg; US: Micardis 20, 40 and 80 mg tablets",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--telmisartan": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, MICARDIS · 20MG. As this record records it, read on 2026-12-24: application N020850; RLD Yes; RS No; DISCN; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "dailymed--lacosamide-gr": {
    "type": "product label (SPL)",
    "name": "DailyMed, VIMPAT 100 mg. As this record records it: form and route Film-coated tablet, oral (the registered form in both markets; no gastro-retentive form is registered anywhere in this data); physical description 100 mg: dark yellow, oval, film-coated tablet debossed SP on one side and 100 on the other; packaging US: bottles of 60 and unit-dose cartons of 60 (NDC 0131-2478-35 and -60); composition Colloidal silicon dioxide, Crospovidone, Hydroxypropyl cellulose, Magnesium stearate, Microcrystalline cellulose, Polyethylene glycol, Polyvinyl alcohol, Talc, Titanium dioxide, Yellow iron oxide (100 mg tablet)",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--lacosamide-gr": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: 50, 100 and 200 mg film-coated tablets from local manufacturers; I.V. infusion; US: Vimpat 50, 100, 150 and 200 mg tablets; oral solution; injection",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--lacosamide-gr": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, VIMPAT · 100MG. As this record records it, read on 2026-12-24: application N022253; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-register--lacosamide-sr": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: immediate-release 50, 100 and 200 mg tablets only; US: immediate-release 50 to 200 mg tablets only",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--lacosamide-sr": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt. As this record records it, read on 2026-12-24: ",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet-rybelsus--semaglutide": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "Rybelsus package leaflet, Egyptian Drug Authority-approved (last revised November 2025), Rybelsus 3mg Tablets. As this record records it: form and route Tablet, oral; physical description 3 mg: white to light yellow, oval tablet, 7.5 mm x 13.5 mm, debossed 3 on one side and novo on the other. The 7 mg and 14 mg tablets are the same tablet with 7 or 14 on one side.; composition Salcaprozate sodium (SNAC), Povidone K90, Cellulose microcrystalline, Magnesium stearate",
    "url": "http://196.46.22.218/dicomstorage/Attachments/55612071486_91278232026983.pdf",
    "retrieved": ""
   },
   "eda-register-bio--semaglutide": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Biological), registration EGY/BP/Apr.2022/0280/01 for Rybelsus 3mg Tablets. As this record records it, read on 2026-12-26: strengths Egypt: Rybelsus 3, 7 and 14 mg tablets (Novo Nordisk Scientific Office), registrations EGY/BP/Apr.2022/0280/01, /02 and /03; Ozempic 0.25, 0.5 and 1 mg pens; Wegovy 0.25, 0.5, 1, 1.7 and 2.4 mg pens; US: Rybelsus 3, 7 and 14 mg tablets; Ozempic oral tablets 1.5, 4 and 9 mg; packaging Egypt: Al/Al blister cards, carton of 1 or 3 cards of 10 tablets (10 or 30 tablets); 1,575.00 EGP for one strip of 10 and 4,725.00 EGP for three. The leaflet lists pack sizes of 10, 30, 60 and 90 and adds that not all are marketed.; shelf life 24 months (3 mg); 30 months (7 mg and 14 mg); storage Store below 30 C, in the original blister, protected from light and moisture",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-26"
   },
   "ob--semaglutide": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Rybelsus 3mg Tablets, RYBELSUS · 3MG. As this record records it, read on 2026-12-26: application N213051; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-26"
   },
   "dailymed--valsartan-hctz": {
    "type": "product label (SPL)",
    "name": "DailyMed. As this record records it: form and route Film-coated tablet, oral; physical description 80/12.5 mg: light orange, ovaloid tablet with slightly convex faces, debossed CG on one side and HGH on the other; packaging US: bottles of 90 (NDC 0078-0314-34); composition Colloidal silicon dioxide, Crospovidone, Hydroxypropyl methylcellulose (hypromellose), Iron oxides, Magnesium stearate, Microcrystalline cellulose, Polyethylene glycol, Talc, Titanium dioxide",
    "url": "per record, see label.url",
    "retrieved": ""
   },
   "eda-register--valsartan-hctz": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical). As this record records it, read on 2026-12-24: strengths Egypt: local valsartan/HCT combinations at 80/12.5, 160/12.5, 160/25 and 320/25 mg, none from the originator; US: Diovan HCT 80/12.5, 160/12.5, 160/25, 320/12.5 and 320/25 mg",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--valsartan-hctz": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt, DIOVAN HCT · 12.5MG;80MG. As this record records it, read on 2026-12-24: application N020818; therapeutic equivalence code AB; RLD Yes; RS No; RX; TABLET;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "eda-leaflet--azithromycin-250": {
    "type": "regulator-approved leaflet (PDF)",
    "name": "The product's package leaflet, as approved by the Egyptian Drug Authority and linked from its register entry, Azithromycin- Zeta Pharma 250 mg. As this record records it: form and route Hard gelatin capsule, oral; composition Anhydrous lactose, Magnesium stearate, Sodium lauryl sulfate, Partially pregelatinised starch, Purified talc, Colloidal silicon dioxide (Aerosil 200), Gelatin (shell), Methylparaben (shell), Propylparaben (shell), Titanium dioxide (shell), Sunset yellow (shell), Carmoisine red (shell), Brilliant blue (shell)",
    "url": "per record, see eda.leaflet",
    "retrieved": "2026-12-24",
    "gated": "The file opens from a direct address whose certificate does not match it, so the browser warns before the leaflet opens; continue past the warning."
   },
   "eda-register--azithromycin-250": {
    "type": "national medicines register",
    "name": "Egyptian Drug Authority public register (SearchRegDrugs, Human Pharmaceutical), registration 38047 for Azithromycin- Zeta Pharma 250 mg. As this record records it, read on 2026-12-24: strengths Egypt: 250 mg hard gelatin capsules (Zeta Pharma, Memphis as Azithroheal, jedco as Xithromin); 500 mg hard gelatin capsules and film-coated tablets; suspensions; US: Zithromax 250 mg capsules (DISCN); 250 and 500 mg tablets; suspensions; physical description Hard gelatin capsule with an opaque reddish-brown body and cap (size 0) containing white particulate powder; packaging Carton box containing Al/transparent PVC strips of 3 hard gelatin capsules size zero, with the leaflet; shelf life 24 months; storage Store at a temperature not exceeding 30 C, in a dry place",
    "url": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "retrieved": "2026-12-24"
   },
   "ob--azithromycin-250": {
    "type": "regulatory database (published data file)",
    "name": "FDA Orange Book products.txt Azithromycin- Zeta Pharma 250 mg, ZITHROMAX · EQ 250MG BASE. As this record records it, read on 2026-12-24: application N050670; RLD Yes; RS No; DISCN; CAPSULE;ORAL",
    "url": "https://www.fda.gov/media/76860/download?attachment",
    "retrieved": "2026-12-24"
   },
   "fda-label--cefuroxime": {
    "type": "regulatory product label (FDA approved labeling, PDF)",
    "name": "US FDA approved labeling",
    "cite": "US FDA approved labeling, CEFTIN (cefuroxime axetil) tablets, NDA 050605, section 11 DESCRIPTION (the tablet's inactive ingredients, printed there as colloidal silicon dioxide, croscarmellose sodium, hydrogenated vegetable oil, hypromellose, methylparaben, microcrystalline cellulose, propylene glycol, propylparaben, sodium benzoate, sodium lauryl sulfate and titanium dioxide) and section 16 HOW SUPPLIED/STORAGE AND HANDLING (250 mg, 20 tablets per bottle, NDC 0173-0387-00; store between 15 °C and 30 °C), accessdata.fda.gov",
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/050605s052,050672s038lbl.pdf",
    "retrieved": "2026-12-25"
   }
  },
  "notes": [
   "Lab measurements (weight, thickness, diameter, hardness, disintegration, dissolution profile) are Seif's own bench data and were not collected or estimated in this pass; every record states that in fields.labData.",
   "Excipient functions come from the tool's own excipient reference dataset. Where that dataset has no entry, or its only entry is a purpose from a different product context (polysorbate 80 is recorded there as 'Preservative'), the function is left null with a reason rather than filled from memory.",
   "Qualitative composition is names only. No leaflet or label in this set prints quantities, and none of the records invents one.",
   "tabs records which register tab each lookup used. The register splits products over seven tabs (Human Pharmaceutical, Biological, Herbal Medicine, Veterinary, Biocides, Cosmetics, Complementary) and the form opens on Human Pharmaceutical. Where tabs is absent the lookup did not record a tab and the card says so. Semaglutide was re-run on the Biological tab on 2026-12-26, where Rybelsus, Ozempic and Wegovy are registered; the earlier Human Pharmaceutical search had returned nothing and the record was marked foreign_reference on that basis."
  ],
  "stateValues": {
   "found": "an originator product is registered in Egypt and its own EDA-approved leaflet was read",
   "foreign_reference": "no originator product is registered in Egypt at this strength; the reference product comes from a regulator outside Egypt and is marked as such in ref.foreignRef",
   "none": "no reference product was found in Egypt or outside it (berberine only)"
  },
  "foreignReferenceRule": "Where the EDA register holds no originator product at the record’s strength, the record leads with that fact and then names the originator product as approved by a regulator outside Egypt: trade name, holder, strength and form, regulator, approval or application number, source URL and retrieval date, with the qualitative excipient list taken from that regulator’s own label or SmPC. ref.foreignRef.registeredInEgypt is false on every such record, so nothing implies an Egyptian registration.",
  "supplementRule": "Berberine has no approved reference product in any regulator checked, so its records carry a registered supplement instead: a product on a public supplement register (the Australian ARTG listed-medicine register, or Egypt’s EDA herbal register) whose composition the register itself publishes. Every such block says isRegisteredSupplement true and isApprovedMedicine false, and its content sits in ref.fields.supplementComposition, never in qualitativeComposition, so the tool cannot read it as a reference product."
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
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/110087196_15101229482025221.pdf",
   "retrieved": "2026-12-24",
   "caution": "Company table has no Licensor Holder row: Minapharm appears as Manufacturer and Storage Site only. Registration status is \"Applied for Re-Registration\". Generics table lists both METFORMIN HYDROCHLORIDE 500 mg and METFORMIN 390 mg.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/110087196_15101229482025221.pdf",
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
     "src": "ob--metformin",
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
      "src": "eda-leaflet--metformin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 500 mg film-coated tablet (Minapharm); 1000 mg film-coated tablet (Minapharm); Glucophage XR 500 mg and XR 780 mg prolonged-release tablets (Merck Limited - Egypt)",
       "US (Orange Book, Glucophage tablets): 500, 625, 750, 850 mg and 1 g"
      ],
      "src": "eda-register--metformin",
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
      "src": "eda-leaflet--metformin",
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
      "src": "eda-leaflet--metformin",
      "note": "Leaflet section 3. The leaflet prints no imprint or score, so both stay null: nothing says the tablet carries neither."
     },
     "packaging": {
      "v": "Carton box containing 5 blisters (Al/transparent PVC) of 10 film-coated tablets, with the leaflet",
      "src": "eda-leaflet--metformin"
     },
     "shelfLife": {
      "v": null,
      "reason": "Leaflet section 6.3 says 'See outer pack' and refers to the EXP date marked on the pack; no numeric shelf life is stated anywhere in it."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-leaflet--metformin"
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
    "conflictState": "disagree",
    "conflicts": [
     "Market status differs: the US product is a discontinued (DISCN) entry that remains the RLD; the Egyptian product is marketed and Under License, applied for re-registration. Both are recorded, neither replaces the other."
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
   "api": "Atorvastatin",
   "strengthRequested": "20 mg",
   "trade": "LIPITOR",
   "strength": "20.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Viatris Egypt",
   "licensor": [
    "Viatris Pharma GmbH, Lutticher strasse 5, 53842 Trostdorf"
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
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/76427624_612147332025369.pdf",
   "retrieved": "2026-12-24",
   "caution": "Storage Conditions field renders on the EDA page as \" °C\" (the value is missing from the page itself, not from this record). Registration status \"Applied for Re-Registration\". Licensor Holder is Viatris Pharma GmbH, Lutticher strasse 5, 53842 Trostdorf (Germany).",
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
      "Viatris Pharma GmbH, Lutticher strasse 5, 53842 Trostdorf"
     ],
     "country": "Egypt",
     "regType": "Under License",
     "reg": "21800",
     "mktStatus": [
      "Applied for Re-Registration",
      "Valid"
     ],
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/76427624_612147332025369.pdf",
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
     "src": "ob--atorvastatin"
    },
    "label": {
     "state": "found",
     "title": "LIPITOR (ATORVASTATIN CALCIUM) TABLET, FILM COATED",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "a60cc18b-0631-4cf0-b021-9f52224ece65",
     "published": "2026-07-15",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a60cc18b-0631-4cf0-b021-9f52224ece65",
     "src": "dailymed--atorvastatin"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--atorvastatin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 10, 20, 40 and 80 mg film-coated tablets (all Viatris Egypt)",
       "US: 10, 20, 40 and 80 mg"
      ],
      "src": "eda-register--atorvastatin"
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
      "src": "dailymed--atorvastatin",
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
      "src": "dailymed--atorvastatin",
      "note": "From DailyMed section 3. The Egyptian leaflet has a 'Physical description' line whose content is an image, not text, so it was not read."
     },
     "packaging": {
      "v": "US: bottles of 90 (NDC 58151-156-77). Egypt: carton of 1, 2, 3 or 4 opaque Al/PVC/Al-foil blisters of 7 film-coated tablets (10, 20 and 40 mg); the 80 mg pack is 1 or 2 Al/(OPA-film/PVC) blisters of 7",
      "src": "dailymed--atorvastatin",
      "note": "US pack from DailyMed section 16; Egyptian packs from the leaflet's pack line."
     },
     "shelfLife": {
      "v": null,
      "reason": "Neither the DailyMed label nor the Egyptian leaflet states a shelf life."
     },
     "storage": {
      "v": "US label: store at controlled room temperature 20-25 C. Egyptian leaflet: store at a temperature not exceeding 30 C in a dry place",
      "src": "dailymed--atorvastatin"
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
    "conflictState": "disagree",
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
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/147830304_612149272025425.pdf",
   "retrieved": "2026-12-24",
   "caution": "Licensor Holder is Viatris Pharma GmbH (Germany); all four other company roles are Viatris Egypt. Registration status \"Applied for Re-Registration\". Pack is 1 or 2 blisters of 7 in Al/(OPA-film/PVC).",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/147830304_612149272025425.pdf",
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
     "src": "ob--atorvastatin-80",
     "note": "Same application as the 20 mg tablet (N020702), different product number and a later approval date; this is the strength the Orange Book marks RS Yes."
    },
    "label": {
     "state": "found",
     "title": "LIPITOR (ATORVASTATIN CALCIUM) TABLET, FILM COATED",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "a60cc18b-0631-4cf0-b021-9f52224ece65",
     "published": "2026-07-15",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a60cc18b-0631-4cf0-b021-9f52224ece65",
     "src": "dailymed--atorvastatin-80",
     "note": "One label covers all four strengths."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--atorvastatin-80"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 10, 20, 40 and 80 mg film-coated tablets (all Viatris Egypt)",
       "US: 10, 20, 40 and 80 mg"
      ],
      "src": "eda-register--atorvastatin-80"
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
      "src": "dailymed--atorvastatin-80",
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
      "src": "dailymed--atorvastatin-80"
     },
     "packaging": {
      "v": "US: bottles of 90 (NDC 58151-158-77). Egypt: carton of 1 or 2 Al/(OPA-film/PVC) blisters of 7 film-coated tablets",
      "src": "dailymed--atorvastatin-80",
      "note": "US pack from DailyMed section 16; Egyptian pack from the leaflet's own pack line, which differs from the 10/20/40 mg packs."
     },
     "shelfLife": {
      "v": null,
      "reason": "Neither the DailyMed label nor the Egyptian leaflet states a shelf life."
     },
     "storage": {
      "v": "US label: store at controlled room temperature 20-25 C. Egyptian leaflet: store at a temperature not exceeding 30 C in a dry place",
      "src": "dailymed--atorvastatin-80"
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
    "conflictState": "disagree",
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
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/2673-COZAAR%2050%20mg.pdf",
   "retrieved": "2026-12-24",
   "caution": "Two Egyptian Storage Sites: Sovico Pharm and El-Motaheda. Manufacturer Organon Pharma (UK) Ltd; Packager Merck Sharp and Dohme International Services B.V. (Netherlands).",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/2673-COZAAR%2050%20mg.pdf",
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
     "src": "ob--losartan"
    },
    "label": {
     "state": "found",
     "title": "COZAAR (LOSARTAN POTASSIUM) TABLET, FILM COATED",
     "labeler": "ORGANON LLC",
     "setid": "9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "published": "2026-01-21",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "src": "dailymed--losartan"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--losartan"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 50 mg (Organon pharmaceuticals Egypt LLC) and 100 mg (Global NAPI Pharmaceuticals)",
       "US: 25, 50 and 100 mg"
      ],
      "src": "eda-register--losartan",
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
      "src": "dailymed--losartan",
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
      "src": "dailymed--losartan"
     },
     "packaging": {
      "v": "US: bottles of 30 and 90 (50 mg: NDC 78206-122-01 and 78206-122-02)",
      "src": "dailymed--losartan",
      "note": "Egyptian pack not recorded: the EDA leaflet is a scan and its packaging section was not read."
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life, and the Egyptian leaflet is a scan that could not be read."
     },
     "storage": {
      "v": "Store at 25 C; excursions permitted to 15-30 C. Keep the container tightly closed. Protect from light",
      "src": "dailymed--losartan"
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
    "conflictState": "agree",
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
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/8077120256_101552719202390.pdf",
   "retrieved": "2026-12-24",
   "caution": "CAUTION: this is not an Organon-applicant record. Applicant is Global NAPI Pharmaceuticals (GNP), Registration Type is \"Secondary Bulk\" (not Imported/Under License/Local/F-Toll), and GNP is the Storage Site. N.V. Organon is the Licensor Holder and Organon Pharma (UK) Ltd the Manufacturer, so the product is Organon's Cozaar 100 mg packed by GNP. Treat it as a reference candidate, not as the plain innovator record.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/8077120256_101552719202390.pdf",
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
     "src": "ob--losartan-100"
    },
    "label": {
     "state": "found",
     "title": "COZAAR (LOSARTAN POTASSIUM) TABLET, FILM COATED",
     "labeler": "ORGANON LLC",
     "setid": "9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "published": "2026-01-21",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9949448f-c3b9-44ee-94ed-c1aca8c90f39",
     "src": "dailymed--losartan-100"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--losartan-100"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 50 mg (Organon pharmaceuticals Egypt LLC) and 100 mg (Global NAPI Pharmaceuticals)",
       "US: 25, 50 and 100 mg"
      ],
      "src": "eda-register--losartan-100"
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
      "src": "dailymed--losartan-100",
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
      "src": "dailymed--losartan-100",
      "note": "The label states a score only for the 50 mg tablet, so score stays null for this strength."
     },
     "packaging": {
      "v": "US: bottles of 30 and 90 (100 mg: NDC 78206-123-01 and 78206-123-02)",
      "src": "dailymed--losartan-100"
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life, and the Egyptian leaflet is a scan that could not be read."
     },
     "storage": {
      "v": "Store at 25 C; excursions permitted to 15-30 C. Keep the container tightly closed. Protect from light",
      "src": "dailymed--losartan-100"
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
    "conflictState": "disagree",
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
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/3135-Femara%202.5mgtablet-10042021095652.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/3135-Femara%202.5mgtablet-10042021095652.pdf",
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
     "src": "ob--letrozole"
    },
    "label": {
     "state": "found",
     "title": "FEMARA (LETROZOLE) TABLET, FILM COATED",
     "labeler": "NOVARTIS PHARMACEUTICALS CORPORATION",
     "setid": "82b77d74-085f-45ac-a7dd-1f5c038bf406",
     "published": "2026-06-15",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=82b77d74-085f-45ac-a7dd-1f5c038bf406",
     "src": "dailymed--letrozole"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--letrozole"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 2.5 mg only",
       "US: 2.5 mg only"
      ],
      "src": "eda-register--letrozole"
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
      "src": "dailymed--letrozole",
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
      "src": "dailymed--letrozole"
     },
     "packaging": {
      "v": "US: HDPE bottle with safety screw cap, bottles of 30 (NDC 0078-0249-15)",
      "src": "dailymed--letrozole",
      "note": "Egyptian pack not recorded: the EDA leaflet is a scan and its packaging section was not read."
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life, and the Egyptian leaflet is a scan that could not be read."
     },
     "storage": {
      "v": "Store at 20-25 C (68-77 F); excursions permitted between 15 and 30 C",
      "src": "dailymed--letrozole"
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
    "conflictState": "agree",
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
   "leafletName": "Reparil-Gel N package leaflet, Egyptian Drug Authority-approved",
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
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/135407316_114106522026498.pdf",
   "retrieved": "2026-12-24",
   "caution": "Two Licensor Holder rows: Meda Pharma GmbH & Co. KG (Sweden) and Cooper Consumer Health Deutschland GmbH (Germany). CID is Manufacturer, Packager, Batch Releaser and Storage Site. The record is Under License, Marketed; pack is a 40 g tube, price 58.00 EGP at retrieval.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/135407316_114106522026498.pdf",
     "note": "Pack 40 g tube, 58.00 EGP at retrieval. The leaflet is an EDA translation of the German SmPC/PIL."
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry. A search of the whole products file for AESCIN and for ESCIN returned no product (the three 'ESCIN' hits are RESCINNAMINE products), and the only DIETHYLAMINE row is ceruletide diethylamine, an unrelated injection. This topical combination is not a US-marketed product, so there is no RLD and no TE code.",
     "src": "ob--aescin-deas-gel"
    },
    "label": {
     "state": "none",
     "finding": "DailyMed has no aescin product: a drug_name search for 'aescin' returned 0 of 0.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Gel, topical",
      "src": "eda-leaflet--aescin-deas-gel"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Reparil-Gel N, aescin 1 g + diethylamine salicylate 5 g per 100 g, 40 g tube (CID). The same applicant also registers Reparil 40 mg enteric-coated tablets (aescin only)",
       "US: none registered. The openFDA drug listing, queried 2026-12-26, returns no product containing escin or aescin, so no US listing exists to show here"
      ],
      "src": "eda-register--aescin-deas-gel",
      "src2": "openfda"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Lavender oil",
        "f": "Perfume oil",
        "fs": "excref",
        "fsrc": "CosIng 39780 (European Commission cosmetic ingredient database), LAVANDULA ANGUSTIFOLIA HERB OIL: function PERFUMING"
       },
       {
        "n": "Orange-flower oil (neroli oil)",
        "f": "Perfume oil",
        "fs": "excref",
        "fsrc": "CosIng 82488 (European Commission cosmetic ingredient database), CITRUS AURANTIUM AMARA FLOWER OIL: functions FRAGRANCE and SKIN CONDITIONING"
       },
       {
        "n": "Carbomer 980",
        "f": "Gel former",
        "fs": "excref"
       },
       {
        "n": "Macrogol-6-glycerol caprylocaprate",
        "f": "Co-solvent / solubiliser",
        "fs": "excref",
        "fsrc": "Gattefosse, Labrasol product page: a nonionic oil-in-water surfactant used as solubilizer and penetration enhancer in topical formulations (the page describes the macrogol-8 grade; the leaflet names the macrogol-6 grade)"
       },
       {
        "n": "Disodium edetate",
        "f": "Chelating agent / stabiliser",
        "fs": "excref"
       },
       {
        "n": "Trometamol",
        "f": "Neutraliser / buffer",
        "fs": "excref",
        "fsrc": "Lubrizol technical data sheet TDS-237, Neutralizing Carbopol and Pemulen in Aqueous and Hydroalcoholic Systems (edition 16 September 2009): tromethamine in the neutralization ratio chart, 3.3 parts to 1.0 of Carbopol polymer"
       },
       {
        "n": "Isopropyl alcohol",
        "f": "Solvent",
        "fs": "excref"
       },
       {
        "n": "Purified water",
        "f": "Vehicle (remainder)",
        "fs": "excref",
        "fsrc": "EMA/CHMP/CVMP/QWP/496873/2018, Guideline on the quality of water for pharmaceutical use, section 5.1: water is the most commonly used excipient in medicinal products"
       }
      ],
      "src": "eda-leaflet--aescin-deas-gel",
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
      "src": "eda-leaflet--aescin-deas-gel"
     },
     "packaging": {
      "v": "Carton box containing 1 aluminium sealed collapsible tube of 40 g gel with an HDPE cap, with the leaflet",
      "src": "eda-leaflet--aescin-deas-gel"
     },
     "shelfLife": {
      "v": [
       "Aluminium tube: 5 years, and 6 months after the first opening. Laminated tube: 3 years, and 12 months after the first opening (summary of product characteristics, section 6.3, Polish register)",
       "The EDA-approved leaflet states 3 years, and 6 months after opening the container"
      ],
      "src": "plspc--aescin-deas-gel",
      "src2": "eda-leaflet--aescin-deas-gel",
      "note": "The two documents do not give the same shelf life: the SPC separates the aluminium tube from the laminated one, and the leaflet states one figure for the product. Both are printed; neither is chosen over the other."
     },
     "storage": {
      "v": [
       "Store below 25 C (summary of product characteristics, section 6.4, Polish register)",
       "Store at a temperature not exceeding 30 C (the EDA-approved leaflet)"
      ],
      "src": "plspc--aescin-deas-gel",
      "src2": "eda-leaflet--aescin-deas-gel",
      "note": "The two documents disagree: 25 C against 30 C. Both are printed, and the stricter one is the one a batch should be held to until the question is settled with the holder."
     },
     "dissolution": {
      "v": "In-vitro release, not dissolution: a semisolid is measured by the rate at which the drug leaves the gel through a membrane, and that method is published. USP <1724> Semisolid Drug Products, Performance Tests gives the diffusion-cell equipment and its parameters, and FDA's draft guidance of October 2022 sets the working conditions for a product applied to the skin: a synthetic membrane of about 0.45 micrometres pore size, membrane surface held at 32 C within 1 C for 6 hours, receptor solution sampled at least hourly over 6 hours, the released amount plotted against the square root of time and the slope taken as the release rate (r-squared of at least 0.97), and the samples read by a validated HPLC or UPLC method.",
      "note": "This record carries no such method: no membrane, receptor solution, dose, cell or sampling schedule is recorded here, for Reparil-Gel N or for this formula. That is a gap in this tool's data, not a property of the product.",
      "src": "fda-ivrt",
      "src2": "usp-1724"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Storage: the Polish summary of product characteristics, section 6.4, says store below 25 C, and the EDA-approved leaflet says not exceeding 30 C. Both are printed; neither is chosen.",
     "Shelf life: the Polish summary of product characteristics, section 6.3, gives the aluminium tube 5 years and 6 months after first opening, and the laminated tube 3 years and 12 months after first opening; the EDA-approved leaflet states 3 years and 6 months after opening for the product. Both are printed.",
     "The two active levels do not conflict: the SPC, section 2, states 100 g of gel contains beta-escin 1 g and diethylamine salicylate 5 g, and the Egyptian registration row states the same two figures."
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
   "state": "foreign_reference",
   "api": "Metronidazole",
   "strength": "400 mg",
   "finding": "No metronidazole 400 mg product of any kind is registered in Egypt: the register’s 94 metronidazole rows hold no 400 mg strength, and Flagyl itself is registered there only at 500 mg. The reference product at this strength is Flagyl 400mg Tablets, authorised in Ireland by the HPRA (PA0814/003/002), and it is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://assets.hpra.ie/products/Human/18031/Licence_PA0814-003-002_19092025103931.pdf"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No metronidazole 400 mg product of any dosage form is registered in Egypt. The generic-name search returned 94 rows over two pages; every one is 125, 200, 250, 375, 500, 750 mg or 1 g, a suspension, a gel, a cream or an infusion, and no 400 mg strength appears. A trade-name search for “Flagyl” returns only Flagyl 500 mg film-coated tablets and Flagyl oral suspension, both Sanofi Egypt. The originator brand is registered in Egypt, but at 500 mg, not at this record’s 400 mg.",
     "queries": [
      "generic=METRONIDAZOLE (94 rows, pages 1-2)",
      "trade=Flagyl (2 rows: 500 mg tablets, oral suspension)"
     ],
     "src": "eda-register--metronidazole",
     "retrieved": "2026-12-25"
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
     "src": "ob--metronidazole",
     "note": "The US oral tablet RLD is 250 mg and 500 mg; 400 mg is not a US tablet strength. The 375 mg capsule (N020334, May 3, 1995) is a separate RLD in a different dosage form."
    },
    "label": {
     "state": "none",
     "finding": "No US tablet label to use. DailyMed carries only FLAGYL (metronidazole) CAPSULE [PFIZER], 375 mg (setid a2883ca1-5a9a-4259-9d80-46ab67274384, published 2026-05-25); the Flagyl tablet labels are discontinued and not published there. Using the capsule label for a 400 mg tablet record would be a different dosage form, so nothing was taken from it.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "hpra--metronidazole",
      "note": "Section 3 of the HPRA SmPC for Flagyl 400mg Tablets."
     },
     "availableStrengths": {
      "v": [
       "Egypt: oral film-coated tablets 250 mg and 500 mg, oral suspension 2.5 g, I.V. infusion; no 400 mg of any kind",
       "US: oral tablets 250 mg and 500 mg (Flagyl, NDA 012623, discontinued); oral capsule 375 mg",
       "Ireland: Flagyl 400 mg film-coated tablets (PA0814/003/002)"
      ],
      "src": "eda-register--metronidazole"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Calcium hydrogen phosphate dihydrate",
        "f": "Diluent",
        "fs": "excref",
        "fn": "Dibasic calcium phosphate dihydrate"
       },
       {
        "n": "Maize starch",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref"
       },
       {
        "n": "Povidone",
        "f": "Binder; Polymer / binder / film",
        "fs": "excref",
        "fn": "Povidone (PVP)"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "Macrogol 400",
        "f": "Solubiliser / base",
        "fs": "excref",
        "fn": "Polyethylene glycol 400"
       },
       {
        "n": "Talc",
        "f": "Anti-tacking; Anti-tacking / glidant; Excipient; Glidant; Glidant / anti-tacking; Glidant / antiadherent; Suspending agent",
        "fs": "excref"
       }
      ],
      "src": "hpra--metronidazole",
      "note": "Section 6.1 of the HPRA SmPC for Flagyl 400mg Tablets. Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept and joined. Each excipient's monograph in the Handbook of Pharmaceutical Excipients, 6th ed. (Pharmaceutical Press, London, Chicago, 2009) was read for this list, at these printed pages: 96 (calcium hydrogen phosphate dihydrate); 685 (maize starch); 581 (povidone); 404 (magnesium stearate); 326 (hypromellose); 517 (macrogol 400); 728 (talc). The function label beside each row is the tool's own excipient-reference entry, not a quotation of the monograph."
     },
     "physical": {
      "v": {
       "text": "White to off-white biconvex, capsule-shaped film-coated tablet imprinted ‘Flagyl 400’, plain on the reverse",
       "shape": "capsule-shaped",
       "colour": "white to off-white",
       "imprint": "Flagyl 400",
       "score": "none stated",
       "coat": "film-coated"
      },
      "src": "hpra--metronidazole",
      "note": "Section 3 of the HPRA SmPC."
     },
     "packaging": {
      "v": "PVDC-coated uPVC/aluminium foil blister packs (opaque white film) of 14 tablets; securitainers of 100 tablets",
      "src": "hpra--metronidazole",
      "note": "Section 6.5 of the HPRA SmPC."
     },
     "shelfLife": {
      "v": "3 years",
      "src": "hpra--metronidazole",
      "note": "Section 6.3 of the HPRA SmPC."
     },
     "storage": {
      "v": "Store below 30 °C in the original packaging in order to protect from light",
      "src": "hpra--metronidazole",
      "note": "Section 6.4 of the HPRA SmPC."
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
    "conflictState": "disagree",
    "conflicts": [
     "Strength mismatch across markets: Egypt registers 250 and 500 mg metronidazole tablets, the US 250 and 500 mg tablets plus a 375 mg capsule, and this record is 400 mg. The 400 mg fields now come from Flagyl 400mg Tablets under the Irish HPRA licence, a foreign reference named as such, and nothing was substituted.",
     "Coating, resolved: the tool’s coat line says a UK SmPC describes the marketed 400 mg tablet as film-coated. Flagyl 400 mg is described by the HPRA SmPC as a film-coated tablet, so that line is consistent with the reference product. The source used in the previous pass, emc product 12817 (Metronidazole Tablets BP 400 mg), is a different, uncoated generic 400 mg tablet; its four-excipient list (povidone, magnesium stearate, colloidal anhydrous silica, maize starch) is kept here for comparison and is no longer the source of this record’s fields.",
     "Excipient lists differ between the two 400 mg products and both are kept: Flagyl 400 mg (calcium hydrogen phosphate dihydrate, maize starch, povidone, magnesium stearate, hypromellose, macrogol 400, talc) and the uncoated UK generic (povidone, magnesium stearate, colloidal anhydrous silica, maize starch)."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Metronidazole and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "sources_extra": {
     "hpra": {
      "type": "regulatory product information (SmPC)",
      "name": "Flagyl 400mg Tablets, HPRA (Ireland)",
      "url": "https://assets.hpra.ie/products/Human/18031/Licence_PA0814-003-002_19092025103931.pdf",
      "retrieved": "2026-12-25"
     },
     "emc": {
      "type": "regulatory product information (SmPC)",
      "name": "Metronidazole Tablets BP 400 mg, emc (UK)",
      "url": "https://www.medicines.org.uk/emc/product/12817/smpc",
      "retrieved": "2026-12-24",
      "note": "Superseded as the source of this record’s fields by the Flagyl 400 mg HPRA SmPC; kept visible for comparison."
     }
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "Ireland",
     "regulator": "Health Products Regulatory Authority (HPRA), Ireland",
     "product": {
      "tradeName": "Flagyl 400mg Tablets",
      "holder": "Fidia Farmaceutici S.p.A., Abano Terme (Padova), Italy",
      "strength": "400 mg metronidazole per tablet",
      "form": "Film-coated tablet",
      "activeIngredient": "metronidazole (no salt)",
      "approvalNumber": "PA0814/003/002",
      "approvalType": "national marketing authorisation (Ireland)",
      "approvalDate": "first authorised 01 April 1977; last renewed 01 April 2007",
      "textRevised": "September 2025",
      "status": "authorised (listed on the HPRA authorised-medicines register)",
      "sourceUrl": "https://assets.hpra.ie/products/Human/18031/Licence_PA0814-003-002_19092025103931.pdf",
      "productPageUrl": "https://www.hpra.ie/find-a-medicine/for-human-use/authorised-medicines/details/18031",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "Flagyl is the originator metronidazole brand and this is its 400 mg film-coated tablet: the same strength and the same form as this record. Egypt registers no 400 mg metronidazole at all, and the US Flagyl tablets are 250 and 500 mg only.",
     "note": "Foreign reference, not an Egyptian registration. The Irish marketing authorisation is held by Fidia Farmaceutici S.p.A.; Flagyl’s originator is Sanofi, which holds the Egyptian 500 mg registration (Sanofi Egypt, Reg 18585)."
    }
   }
  },
  "omeprazole": {
   "state": "foreign_reference",
   "api": "Omeprazole",
   "strength": "20 mg",
   "finding": "No originator omeprazole is registered in Egypt: Losec and Prilosec are not in the register and no AstraZeneca applicant appears among its 162 omeprazole rows. Single-ingredient omeprazole 20 mg capsules do exist there, all Egyptian-manufactured (seven products; the closest licensed brand is GASEC, Acino Egypt). The reference product is Losec Capsules 20mg, the originator brand, authorised in the UK (PL 45043/0101), and it is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.medicines.org.uk/emc/product/1509/smpc"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No originator (AstraZeneca) omeprazole is registered in Egypt: a trade-name search for “Losec” returned “No Data Found” and no AstraZeneca applicant appears among the 162 omeprazole rows. Single-ingredient omeprazole 20 mg capsules are registered from seven Egyptian manufacturers: EPIRAZOLE 20 mg (EIPICO), Estohalt 20 mg (Amriya), FASTCURE (October Pharma), Gastrazole (European Egyptian), Healsec 20 mg (Borg), Napizole 20 mg (GNP) and GASEC 20 mg (Acino Egypt, Reg 18990, manufactured by MUP; the EDA page gives 36 months shelf life, “Gastro resistant capsules”, a plastic bottle of 7 or 14 capsules, and no leaflet attachment). None of them is an originator product.",
     "queries": [
      "generic=OMEPRAZOLE (162 rows, pages 1-4)",
      "trade=Losec (No Data Found)",
      "product detail page GASEC 20 mg (Reg 18990)"
     ],
     "src": "eda-register--omeprazole",
     "retrieved": "2026-12-25"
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
     "src": "ob--omeprazole",
     "note": "Prilosec 10, 20 and 40 mg delayed-release capsules are all RLD Yes, all DISCN. Prilosec OTC is a different product: omeprazole magnesium 20 mg delayed-release tablets (N021229, OTC)."
    },
    "label": {
     "state": "none",
     "finding": "No Prilosec (omeprazole) 20 mg delayed-release capsule label is published in DailyMed: a drug_name search returns only Prilosec OTC (omeprazole magnesium) tablets and granules from Procter & Gamble, Covis and repackagers. Re-checked 2026-12-25. The originator label used for this record is the UK SmPC of the same brand, see ref.foreignRef.",
     "src": "dailymed",
     "retrieved": "2026-12-25"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Gastro-resistant capsule, hard; oral",
      "src": "emc--omeprazole",
      "note": "Section 3 of the Losec Capsules 20mg SmPC."
     },
     "availableStrengths": {
      "v": [
       "Egypt: omeprazole 20 mg single-ingredient capsules from seven Egyptian manufacturers (EIPICO, Amriya, October Pharma, European Egyptian, Borg, GNP, Acino Egypt); no originator product",
       "US: Prilosec 10, 20 and 40 mg delayed-release capsules (NDA 019810, discontinued); Prilosec OTC 20 mg omeprazole magnesium tablets (a different product)",
       "UK: Losec 20 mg gastro-resistant capsules (PL 45043/0101)"
      ],
      "src": "eda-register--omeprazole"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Disodium hydrogen phosphate dihydrate",
        "g": "Capsule contents",
        "f": "Excipient",
        "fs": "excref",
        "fn": "Sodium phosphate dibasic"
       },
       {
        "n": "Low-substituted hydroxypropylcellulose",
        "g": "Capsule contents",
        "f": "Disintegrant",
        "fs": "excref",
        "fn": "Low-substituted hydroxypropyl cellulose"
       },
       {
        "n": "Hypromellose",
        "g": "Capsule contents",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "Lactose anhydrous",
        "g": "Capsule contents",
        "f": null,
        "fr": "the reference dataset has lactose monohydrate only; a different hydrate is not substituted"
       },
       {
        "n": "Magnesium stearate",
        "g": "Capsule contents",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref"
       },
       {
        "n": "Mannitol",
        "g": "Capsule contents",
        "f": "Diluent; Sweetener / tonicity",
        "fs": "excref"
       },
       {
        "n": "Methacrylic acid-ethyl acrylate copolymer",
        "g": "Capsule contents",
        "f": "Enteric polymer",
        "fs": "excref"
       },
       {
        "n": "Cellulose microcrystalline",
        "g": "Capsule contents",
        "f": "Diluent; Diluent / disintegrant; Diluent / dry binder; Diluent, binder, disintegrant, lubricant; Suspending / filler; Suspending / thickening agent",
        "fs": "excref",
        "fn": "Microcrystalline cellulose"
       },
       {
        "n": "Macrogol (polyethylene glycol 400)",
        "g": "Capsule contents",
        "f": "Solubiliser / base",
        "fs": "excref",
        "fn": "Polyethylene glycol 400"
       },
       {
        "n": "Sodium laurilsulfate",
        "g": "Capsule contents",
        "f": "Surfactant / wetting agent; Wetting agent",
        "fs": "excref",
        "fn": "Sodium lauryl sulfate"
       },
       {
        "n": "Iron oxide, yellow (E172)",
        "g": "Capsule shell",
        "f": null,
        "fr": "the tool’s excipient reference has no iron oxide entry"
       },
       {
        "n": "Titanium dioxide",
        "g": "Capsule shell",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Gelatine",
        "g": "Capsule shell",
        "f": "Shell / capsule material",
        "fs": "excref",
        "fn": "Gelatin"
       },
       {
        "n": "Magnesium stearate",
        "g": "Capsule shell",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref"
       },
       {
        "n": "Sodium laurilsulfate",
        "g": "Capsule shell",
        "f": "Surfactant / wetting agent; Wetting agent",
        "fs": "excref",
        "fn": "Sodium lauryl sulfate"
       },
       {
        "n": "Shellac (E904)",
        "g": "Printing ink",
        "f": null,
        "fr": "the tool’s excipient reference has no shellac entry"
       },
       {
        "n": "Ammonia",
        "g": "Printing ink",
        "f": null,
        "fr": "the tool’s excipient reference has an entry for Ammonia solution but records no function for it"
       },
       {
        "n": "Potassium hydroxide",
        "g": "Printing ink",
        "f": "pH adjuster",
        "fs": "excref"
       },
       {
        "n": "Iron oxide, black (E172)",
        "g": "Printing ink",
        "f": null,
        "fr": "the tool’s excipient reference has no iron oxide entry"
       },
       {
        "n": "Propylene glycol",
        "g": "Printing ink",
        "f": "Co-solvent / humectant",
        "fs": "excref"
       },
       {
        "n": "Silicon antifoam",
        "g": "Printing ink",
        "f": null,
        "fr": "the tool’s excipient reference has no entry for this printing-ink component"
       },
       {
        "n": "Lecithin soyabean",
        "g": "Printing ink",
        "f": "Emulsifier",
        "fs": "excref",
        "fn": "Lecithin"
       },
       {
        "n": "Silica colloidal anhydrous",
        "g": "Printing ink",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref",
        "fn": "Colloidal silicon dioxide"
       },
       {
        "n": "Paraffin liquid",
        "g": "Printing ink",
        "f": "Lipid base / vehicle",
        "fs": "excref",
        "fn": "Mineral oil"
       }
      ],
      "src": "emc--omeprazole",
      "note": "Section 6.1 of the Losec Capsules 20mg SmPC, kept in the three groups the SmPC prints (capsule contents, capsule shell, printing ink). Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept and joined. Each excipient's monograph in the Handbook of Pharmaceutical Excipients, 6th ed. (Pharmaceutical Press, London, Chicago, 2009) was read for this list, at these printed pages: 656 (disodium hydrogen phosphate dihydrate); 322 (low-substituted hydroxypropylcellulose); 326 (hypromellose); 404 (magnesium stearate); 424 (mannitol); 526 (methacrylic acid-ethyl acrylate copolymer (the Polymethacrylates monograph)); 129 (microcrystalline cellulose); 517 (macrogol (polyethylene glycol 400)); 651 (sodium laurilsulfate); 741 (titanium dioxide); 278 (gelatine); 576 (potassium hydroxide); 592 (propylene glycol); 385 (lecithin); 185 (colloidal silicon dioxide); 445 (liquid paraffin). The function label beside each row is the tool's own excipient-reference entry, not a quotation of the monograph."
     },
     "physical": {
      "v": {
       "text": "Gastro-resistant capsule, hard",
       "form": "gastro-resistant capsule, hard"
      },
      "src": "emc--omeprazole",
      "note": "Section 3 of the SmPC gives the pharmaceutical form only; it prints no colour, size or imprint description, so none is recorded."
     },
     "packaging": {
      "v": "HDPE bottle with a tight-fitting polypropylene screw cap and a desiccant capsule, 7, 14, 28 and 30 capsules; PVC/aluminium/PA blister, 14x1 and 28x1 capsules in perforated unit-dose blisters (not all pack sizes marketed)",
      "src": "emc--omeprazole",
      "note": "Section 6.5 of the SmPC."
     },
     "shelfLife": {
      "v": "3 years",
      "src": "emc--omeprazole",
      "note": "Section 6.3 of the SmPC."
     },
     "storage": {
      "v": "Do not store above 30 °C. Bottle: keep the container tightly closed in order to protect from moisture. Blister: store in the original package in order to protect from moisture",
      "src": "emc--omeprazole",
      "note": "Section 6.4 of the SmPC."
     },
     "dissolution": {
      "v": null,
      "reason": "Not looked up in this pass. This tool’s methods field records no method for omeprazole delayed-release capsules, and the USP and FDA databases were not queried for this record, so no conditions are claimed."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Strength and status across markets: Egypt registers only 20 mg single-ingredient omeprazole, all from Egyptian manufacturers, with no originator; the US RLD Prilosec 20 mg is discontinued; the UK Losec 20 mg capsule is authorised. Nothing was substituted.",
     "Correction to the previous pass: the earlier statement that no single-ingredient omeprazole 20 mg product is registered in Egypt was wrong. Seven are registered; they sit on pages 2-4 of the register search, not page 1 (corrected 2026-12-25)."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Omeprazole and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United Kingdom",
     "regulator": "MHRA (Medicines and Healthcare products Regulatory Agency), product information published on emc",
     "product": {
      "tradeName": "Losec Capsules 20mg",
      "holder": "Neon Healthcare Ltd, Hertford, United Kingdom",
      "strength": "20 mg omeprazole per capsule",
      "form": "Gastro-resistant capsule, hard",
      "activeIngredient": "omeprazole (no salt)",
      "approvalNumber": "PL 45043/0101",
      "approvalType": "national marketing authorisation (United Kingdom)",
      "approvalDate": "first authorised 28/02/2011 (UK)",
      "textRevised": "12/02/2026",
      "status": "authorised",
      "sourceUrl": "https://www.medicines.org.uk/emc/product/1509/smpc",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "Losec is the omeprazole brand originated by AstraZeneca, and this is its 20 mg gastro-resistant capsule: the same strength and form as this record. The US RLD, Prilosec 20 mg (applicant ASTRAZENECA, NDA 019810), is the same originator product but is discontinued and its label is not published in DailyMed, so the UK SmPC of the same brand is the source.",
     "brandOriginatorNote": "The SmPC names only Neon Healthcare Ltd and does not mention AstraZeneca. The AstraZeneca origin is taken from the Orange Book applicant for Prilosec (NDA 019810, see usRld) and from the AdisInsight drug record that lists omeprazole as AstraZeneca/Tanabe Pharma with Losec and Prilosec among its alternative names (https://adisinsight.springer.com/drugs/800009351).",
     "note": "Foreign reference, not an Egyptian registration. The UK marketing authorisation for Losec Capsules 20mg is held by Neon Healthcare Ltd, which now owns the brand; AstraZeneca is the originator."
    },
    "sources_extra": {
     "emc": {
      "type": "regulatory product information (SmPC)",
      "name": "Losec Capsules 20mg, emc (UK)",
      "url": "https://www.medicines.org.uk/emc/product/1509/smpc",
      "retrieved": "2026-12-25"
     }
    }
   }
  },
  "ciprofloxacin": {
   "state": "foreign_reference",
   "api": "Ciprofloxacin",
   "strength": "500 mg",
   "finding": "No Bayer ciprofloxacin is registered in Egypt: the trade name Cipro there belongs to Memphis (Reg 26654, local, marketed) and every 500 mg tablet in the register is from an Egyptian manufacturer or scientific office. The reference product is CIPRO 500 mg film-coated tablets (Bayer HealthCare Pharmaceuticals, FDA NDA 019537), and it is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No originator (Bayer) ciprofloxacin is registered in Egypt. All 180 rows of the generic search were read (4 pages): every 500 mg tablet is from an Egyptian manufacturer or an Egyptian scientific office and no Bayer applicant appears. The trade name Cipro belongs to Memphis (Reg 26654, Registration Type Local, Marketed, 53.00 EGP per 10 tablets). A trade-name search for “Ciprobay”, Bayer’s brand, returned “No Data Found”.",
     "queries": [
      "generic=CIPROFLOXACIN (180 rows, pages 1-4)",
      "trade=Ciprobay (No Data Found)",
      "product detail page CIPRO 500 mg, Memphis (Reg 26654)"
     ],
     "src": "eda-register--ciprofloxacin",
     "retrieved": "2026-12-25"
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
     "src": "ob--ciprofloxacin",
     "note": "250 mg is also RLD Yes (RS No). The strength is expressed as ciprofloxacin base: 500 mg base is 582 mg ciprofloxacin hydrochloride monohydrate."
    },
    "label": {
     "state": "found",
     "title": "CIPRO (CIPROFLOXACIN HYDROCHLORIDE) TABLET, FILM COATED",
     "labeler": "BAYER HEALTHCARE PHARMACEUTICALS INC.",
     "setid": "888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0",
     "published": "2026-03-04",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0",
     "src": "dailymed--ciprofloxacin"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--ciprofloxacin",
      "note": "Bayer’s own US label, section 16."
     },
     "availableStrengths": {
      "v": [
       "Egypt: 250, 500, 750 mg and 1 g (1 g as extended-release) film-coated tablets, all from Egyptian manufacturers; no originator product",
       "US: CIPRO tablets 250 mg and 500 mg; oral suspension 5% and 10%"
      ],
      "src": "eda-register--ciprofloxacin"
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
      "src": "dailymed--ciprofloxacin",
      "note": "DailyMed section 11, names only, from Bayer’s own label. Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept and joined. Each excipient's monograph in the Handbook of Pharmaceutical Excipients, 6th ed. (Pharmaceutical Press, London, Chicago, 2009) was read for this list, at these printed pages: 208 (crospovidone); 326 (hypromellose); 404 (magnesium stearate); 129 (microcrystalline cellulose); 185 (silicon dioxide (the Colloidal Silicon Dioxide monograph)); 741 (titanium dioxide). The function label beside each row is the tool's own excipient-reference entry, not a quotation of the monograph."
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
      "src": "dailymed--ciprofloxacin",
      "note": "Bayer’s own US label, section 16."
     },
     "packaging": {
      "v": "US: bottles of 100 (500 mg, NDC 50419-754-01)",
      "src": "dailymed--ciprofloxacin",
      "note": "Bayer’s own US label, section 16: bottles of 100."
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life."
     },
     "storage": {
      "v": "Store at 20-25 C (68-77 F); excursions permitted to 15-30 C",
      "src": "dailymed--ciprofloxacin",
      "note": "Bayer’s own US label, section 16."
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
    "conflictState": "one-source",
    "conflicts": [
     "Salt basis resolved from the record's own source: the record states the claim on the base and the salt amount beside it, \"Ciprofloxacin HCl (582 mg delivers 500 mg ciprofloxacin base)\". So the 500 mg is ciprofloxacin base delivered by 582 mg of the hydrochloride monohydrate, exactly as the source states it. No conversion was applied and nothing was restated. Egyptian products are labelled both ways (Memphis and ED Pharma as ciprofloxacin 500 mg, Ciproriv as ciprofloxacin hydrochloride 500 mg), which is a labelling difference between Egyptian products, not a change to this record."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Ciprofloxacin HCl (582 mg delivers 500 mg ciprofloxacin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "CIPRO (ciprofloxacin hydrochloride) Tablets",
      "holder": "Bayer HealthCare Pharmaceuticals Inc.",
      "strength": "500 mg, expressed as ciprofloxacin base (582 mg ciprofloxacin hydrochloride delivers 500 mg base)",
      "form": "Film-coated tablet",
      "activeIngredient": "ciprofloxacin hydrochloride",
      "approvalNumber": "NDA 019537",
      "approvalType": "new drug application (FDA)",
      "approvalDate": "22 October 1987",
      "status": "prescription, marketed (250 mg and 500 mg; the 750 mg tablet is discontinued)",
      "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0",
      "labelPublished": "2026-03-04",
      "retrieved": "2026-12-24, re-verified 2026-12-25"
     },
     "whyThisProduct": "Cipro is Bayer’s originator ciprofloxacin and its 500 mg film-coated tablet is the same strength and form as this record. Egypt registers no Bayer product at all; the local Cipro is a different company’s brand.",
     "note": "Foreign reference, not an Egyptian registration. The Orange Book row for this product is RLD Yes, RS Yes, TE code AB."
    }
   }
  },
  "amoxicillin": {
   "state": "foreign_reference",
   "api": "Amoxicillin trihydrate",
   "strength": "see ref",
   "finding": "No originator amoxicillin is registered in Egypt: a trade search for “Amoxil” returns only two D.B.K “Amoxilanic” clavulanate suspensions, GSK appears only with Augmentin, and the only plain 500 mg product is NEOMOXIBACT (RIVA PHARMA). The reference product is Amoxil 500 mg capsules, the originator brand, whose EU product information was harmonised by an EMA Article 30 referral (completed 25 June 2015) and which was authorised nationally in Ireland (PA1077/033/002); it is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.ema.europa.eu/en/documents/referral/amoxil-article-30-referral-annex-iii_en.pdf"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No originator amoxicillin product is registered in Egypt. A trade-name search for “Amoxil” returns only two Amoxilanic products (D.B.K), which are amoxicillin/clavulanate suspensions; GSK appears in the register only with Augmentin combinations. Among 181 amoxicillin rows the only single-ingredient 500 mg product is NEOMOXIBACT 500 mg capsules from RIVA PHARMA; everything else is a combination or a suspension.",
     "queries": [
      "trade=Amoxil (2 rows, both Amoxilanic amox/clav)",
      "generic=AMOXICILLIN (181 rows, pages 1-4)"
     ],
     "src": "eda-register--amoxicillin",
     "retrieved": "2026-12-25"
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
     "src": "ob--amoxicillin",
     "note": "Two RLD rows at 500 mg: this capsule (N050459, DISCN) and AMOXIL 500MG TABLET (US ANTIBIOTICS, N050754, Jul 10 1998, DISCN). Both are discontinued but both remain RLDs."
    },
    "label": {
     "state": "superseded",
     "usedForFields": false,
     "title": "AMOXIL (amoxicillin) tablet, film coated",
     "labeler": "DIRECT RX (repackager)",
     "setid": "375cdfd0-7996-5a42-e054-00144ff88e88",
     "published": "2023-01-12",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=375cdfd0-7996-5a42-e054-00144ff88e88",
     "src": "dailymed",
     "note": "A repackager’s copy of the Amoxil film-coated TABLET label, not the originator’s own publication and not the capsule. Kept visible; it is no longer the source of this record’s fields, which now come from the Amoxil 500 mg capsule product information in ref.foreignRef. Status set to superseded: a repackager is not the reference, and this record’s fields come from the Amoxil 500 mg capsule product information in ref.foreignRef."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Capsule, hard; oral",
      "src": "ema--amoxicillin",
      "note": "Section 3 of the harmonised SmPC (EMA Annex III)."
     },
     "availableStrengths": {
      "v": [
       "Egypt: 500 mg capsules and 250-1000 mg tablets from Egyptian manufacturers; no originator product (the only plain 500 mg product is NEOMOXIBACT, RIVA PHARMA)",
       "EU: Amoxil 250 mg and 500 mg hard capsules, 750 mg and 1 g dispersible tablets, oral suspensions and parenteral forms (EMA Annex I)",
       "US: Amoxil capsules NDA 050459 (GSK, RLD, discontinued); Amoxil tablets NDA 050754 (discontinued)"
      ],
      "src": "eda-register--amoxicillin"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Magnesium stearate",
        "g": "Capsule contents",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref"
       },
       {
        "n": "Gelatin",
        "g": "Capsule shell",
        "f": "Shell / capsule material",
        "fs": "excref"
       },
       {
        "n": "Erythrosine (E127)",
        "g": "Capsule shell",
        "f": null,
        "fr": "the tool’s excipient reference has no erythrosine entry"
       },
       {
        "n": "Titanium dioxide",
        "g": "Capsule shell",
        "f": "Colour",
        "fs": "excref"
       },
       {
        "n": "Indigotine (E132)",
        "g": "Capsule shell",
        "f": null,
        "fr": "the tool’s excipient reference has no indigotine (indigo carmine) entry"
       },
       {
        "n": "Iron oxide, yellow (E172)",
        "g": "Capsule shell",
        "f": null,
        "fr": "the tool’s excipient reference has no iron oxide entry"
       },
       {
        "n": "Shellac (E904)",
        "g": "Printing ink",
        "f": null,
        "fr": "the tool’s excipient reference has no shellac entry"
       },
       {
        "n": "Titanium dioxide",
        "g": "Printing ink",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "ema--amoxicillin",
      "note": "Section 6.1 of the harmonised SmPC (EMA Annex III), kept in the groups it prints. The Irish SmPC (HPRA) prints the same list. Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept and joined. Each excipient's monograph in the Handbook of Pharmaceutical Excipients, 6th ed. (Pharmaceutical Press, London, Chicago, 2009) was read for this list, at these printed pages: 404 (magnesium stearate); 278 (gelatin); 741 (titanium dioxide). The function label beside each row is the tool's own excipient-reference entry, not a quotation of the monograph."
     },
     "physical": {
      "v": {
       "text": "Maroon and gold capsules with ‘GS JVL’ printed in white on the cap and body, containing a white powder",
       "colour": "maroon and gold",
       "imprint": "GS JVL",
       "form": "hard capsule",
       "contents": "white powder"
      },
      "src": "hpra--amoxicillin",
      "note": "Section 3 of the Irish SmPC; the harmonised EMA text gives the form only."
     },
     "packaging": {
      "v": "Aluminium PVC/PVC-PVdC blister strips packed into a cardboard carton, packs of 3, 6, 8, 10, 12, 16, 18, 20, 21, 24, 30, 32, 50, 100 and 500 capsules (not all pack sizes marketed). The Irish SmPC also lists polypropylene containers of 100 capsules and PVC/aluminium blisters of 21",
      "src": "ema--amoxicillin",
      "note": "Section 6.5 of the harmonised SmPC and of the Irish SmPC."
     },
     "shelfLife": {
      "v": "3 years",
      "src": "ema--amoxicillin",
      "note": "Section 6.3 of the harmonised SmPC; the Irish SmPC states the same."
     },
     "storage": {
      "v": "Do not store above 25 °C; store in the original package in order to protect from moisture",
      "src": "ema--amoxicillin",
      "note": "Section 6.4 of the harmonised SmPC; the Irish SmPC states the same."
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
    "conflictState": "disagree",
    "conflicts": [
     "Form: this record’s capsule row is the qualitative one. The reference product is the originator’s 500 mg hard capsule, so the capsule fields now have a label behind them. The US Amoxil capsule (NDA 050459) and the US Amoxil tablet (NDA 050754) are both discontinued.",
     "The tool’s own brand table lists “Amoxil 500 mg — MUP > SMITHKLINE BEECHAM”, but the EDA register has no Amoxil registration today (the trade search returns only Amoxilanic). Both are recorded; the register is the authority on whether it is registered in Egypt now.",
     "Previous pass used DirectRx’s repackaged copy of the Amoxil film-coated tablet label for the composition. That is a different form from this record and not the originator’s own publication; it is kept visible under ref.label and is no longer the source of the fields."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Amoxicillin trihydrate (573 mg delivers 500 mg amoxicillin base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "European Union (harmonised product information) with the national authorisation in Ireland",
     "regulator": "European Medicines Agency (Article 30 referral, completed 25 June 2015) and the Health Products Regulatory Authority, Ireland",
     "product": {
      "tradeName": "Amoxil 500 mg Capsules",
      "holder": "GlaxoSmithKline (Ireland) Limited (originator GlaxoSmithKline)",
      "strength": "500 mg amoxicillin (as amoxicillin trihydrate) per capsule",
      "form": "Capsule, hard",
      "activeIngredient": "amoxicillin trihydrate",
      "approvalNumber": "PA1077/033/002 (Ireland); EMA referral completed 25 June 2015",
      "approvalType": "national marketing authorisation, harmonised through an EMA Article 30 referral",
      "approvalDate": "EMA review completed 25 June 2015",
      "status": "the Irish licence is listed by the HPRA under withdrawn medicines; the EMA referral and its harmonised product information remain published",
      "sourceUrl": "https://www.ema.europa.eu/en/documents/referral/amoxil-article-30-referral-annex-iii_en.pdf",
      "sourceUrl2": "https://assets.hpra.ie/products/Human/24480/LicenseSPC_PA1077-033-002_28012011112023.pdf",
      "referralPageUrl": "https://www.ema.europa.eu/en/medicines/human/referrals/amoxil",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "Amoxil is GSK’s originator amoxicillin and the 500 mg hard capsule is the same strength and form as this record. The EMA referral lists Amoxil 500 mg capsules among the products it harmonised, and the Irish SmPC is that product’s own label. Egypt registers no Amoxil at all.",
     "note": "Foreign reference, not an Egyptian registration. Both the EU harmonised text and the Irish SmPC give the same excipient list; the harmonised text is cited for the fields and the Irish SmPC for the capsule’s appearance."
    }
   }
  },
  "berberine": {
   "state": "foreign_reference",
   "api": "Berberine hydrochloride",
   "strength": "see ref",
   "finding": "No berberine monotherapy is registered, in either the human-pharmaceutical or the herbal register. The herbal-medicine search for 'BERBERINE' returned one product: Adjuventa (Majestic Biopharma), a hard gelatin capsule containing licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg, which is a four-active combination and not a berberine product. Outside Egypt, berberine hydrochloride IS an approved medicine in China: 盐酸小檗碱片 (Berberine Hydrochloride Tablets), 0.1 g, NMPA approval 国药准字 H37022447, held by Shandong Xinhua Pharmaceutical Co., Ltd, whose approved insert prints the excipient list. That is the reference product for this record. It is not registered in Egypt. This record is a 100 mg berberine hydrochloride tablet, the same strength as the reference product.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
    "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
    "https://www.tga.gov.au/resources/artg/534225"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical",
      "Herbal Medicine"
     ],
     "tabsNote": "both named in the logged queries",
     "finding": "No berberine monotherapy is registered, in either the human-pharmaceutical or the herbal register. The herbal-medicine search for 'BERBERINE' returned one product: Adjuventa (Majestic Biopharma), a hard gelatin capsule containing licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg, which is a four-active combination and not a berberine product.",
     "queries": [
      "generic=BERBERINE, herbal medicine register (1 row, a combination)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register--berberine"
    },
    "usRld": {
     "state": "none",
     "finding": "Berberine is not an FDA-approved drug and appears nowhere in the Orange Book products file (0 rows for BERBERINE). There is no RLD, no TE code and no approval to cite.",
     "src": "ob--berberine"
    },
    "label": {
     "state": "none",
     "finding": "DailyMed holds one berberine SPL: BERBERINE HYDROCHLORIDE GRANULAR [K. PATEL PHYTO EXTRACTIONS PRIVATE LIMITED] (setid 1b15680b-4e0c-f410-e063-6394a90a79d4, published 2026-01-12), a bulk granular ingredient, not a finished tablet. Nothing in it describes a 100 mg tablet.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片)",
      "src": "nmpa--berberine",
      "note": "Sections [性状] and [规格] of the approved insert."
     },
     "availableStrengths": {
      "v": [
       "Egypt: no berberine product; berberine appears only inside one herbal combination at 100 mg of stem dry extract",
       "US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule"
      ],
      "src": "eda-register--berberine"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "淀粉 (starch)",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref",
        "fn": "Maize starch",
        "note": "the insert says starch without naming the source grain; the reference dataset entry is maize starch"
       },
       {
        "n": "羟丙甲纤维素 (hypromellose)",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "微粉硅胶 (colloidal silicon dioxide)",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref",
        "fn": "Colloidal silicon dioxide"
       },
       {
        "n": "硬脂酸镁 (magnesium stearate)",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref",
        "fn": "Magnesium stearate"
       },
       {
        "n": "羧甲基淀粉钠 (sodium starch glycolate)",
        "f": "Disintegrant",
        "fs": "excref",
        "fn": "Sodium starch glycolate"
       },
       {
        "n": "包衣粉 (coating powder)",
        "f": null,
        "fr": "the insert names only the coating premix, without its composition, and the tool’s reference has no entry for it"
       }
      ],
      "src": "nmpa--berberine",
      "note": "Section [成份] of the approved insert: \"each tablet contains 0.1 g of berberine hydrochloride; the excipients are starch, hypromellose, colloidal silicon dioxide, magnesium stearate, sodium starch glycolate and coating powder\". Names only, no quantities. The Chinese name is kept beside the English one because the insert is Chinese. Functions are the tool’s own excipient-reference entries with all functions kept; no Handbook edition or monograph is claimed."
     },
     "physical": {
      "v": {
       "text": "黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed",
       "colour": "yellow (core and coat)",
       "coat": "sugar-coated or film-coated"
      },
      "src": "nmpa--berberine",
      "note": "Section [性状] of the approved insert."
     },
     "packaging": {
      "v": "铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets",
      "src": "nmpa--berberine",
      "note": "Section [包装] of the approved insert."
     },
     "shelfLife": {
      "v": "36 个月 (36 months)",
      "src": "nmpa--berberine",
      "note": "Section [有效期] of the approved insert."
     },
     "storage": {
      "v": "遮光，密封保存 - protect from light, store sealed",
      "src": "nmpa--berberine",
      "note": "Section [贮藏] of the approved insert."
     },
     "dissolution": {
      "v": null,
      "reason": "This tool's methods field holds no method for berberine in either database; with no approved product that is expected rather than a gap."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     },
     "supplementComposition": {
      "v": [
       {
        "n": "calcium hydrogen phosphate dihydrate"
       },
       {
        "n": "Carnauba Wax"
       },
       {
        "n": "colloidal anhydrous silica"
       },
       {
        "n": "croscarmellose sodium"
       },
       {
        "n": "crospovidone"
       },
       {
        "n": "glyceryl mono and dicaprylocaprate"
       },
       {
        "n": "iron oxide red"
       },
       {
        "n": "magnesium stearate"
       },
       {
        "n": "maltodextrin"
       },
       {
        "n": "microcrystalline cellulose"
       },
       {
        "n": "polyvinyl alcohol"
       },
       {
        "n": "povidone"
       },
       {
        "n": "purified talc"
       },
       {
        "n": "sodium lauryl sulfate"
       },
       {
        "n": "titanium dioxide"
       }
      ],
      "src": "tga-artg",
      "note": "Excipients of a registered SUPPLEMENT, verbatim from the ARTG public summary for 534225, in the order the register prints them. Not a reference-product composition and not an approved medicine. Names only, no quantities."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Berberine is a supplement ingredient, not an approved medicine in the US, the UK or the EU central register; the Egyptian register holds it only inside one herbal combination (Adjuventa, 100 mg stem dry extract).",
     "Salt: the reference product is the hydrochloride, which matches this record. The Australian ARTG products and the Egyptian herbal product are Berberis extracts and are kept only as registered supplements, not as composition matches.",
     "Strength: the Chinese approval found is 0.1 g. A 25 mg approval from the same manufacturer exists (H37022448). No approved berberine hydrochloride tablet at 300 mg or 500 mg was found in any register checked, so those records are matched by composition, not by strength."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "The label claim on this card is berberine hydrochloride, the salt: the 100 mg strength is 100 mg of the hydrochloride as the label writes it, and no base conversion is applied because the claim is written on the salt. A product that states its strength as berberine base would need a different factor, and this tool would say so on the row.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "China",
     "regulator": "National Medical Products Administration (NMPA), China",
     "product": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "holder": "山东新华制药股份有限公司 (Shandong Xinhua Pharmaceutical Co., Ltd), Zibo, Shandong",
      "strength": "0.1 g berberine hydrochloride per tablet",
      "form": "片剂 (糖衣片、薄膜衣片) - tablet, sugar-coated or film-coated; oral",
      "activeIngredient": "berberine hydrochloride (盐酸小檗碱)",
      "approvalNumber": "国药准字 H37022447",
      "approvalType": "NMPA drug approval (chemical drug); Class A OTC (甲类非处方药)",
      "approvalDate": "insert first approved 2007.04.06, revised 2010.10.01 and 2015.12.01; current registration record dated 2025-02-17 (one listing gives 2015-03-20 for the same number)",
      "standard": "Chinese Pharmacopoeia 2015 edition, Part II",
      "status": "approved and listed (approval valid)",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
      "sourceType": "the manufacturer’s approved package insert, published on the manufacturer’s own site",
      "recordUrl": "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
      "recordNote": "the approval-number record above reproduces the NMPA database entry (product category, dosage form, strength, MAH, national drug codes), retrieved 2026-12-25",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "China approves berberine hydrochloride as a medicine, and this is a plain single-ingredient berberine hydrochloride tablet whose approved insert prints the excipient list. It is the only reference found at the salt this record uses. Egypt approves no berberine medicine. The other markets are recorded in the 'checked elsewhere' block below, each line with the source it came from, and the Orange Book file behind the US line is listed with its read date among this record's sources. Where a register could not be queried, that block says so instead of claiming an absence.",
     "alsoApproved": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "strength": "25 mg per tablet",
      "approvalNumber": "国药准字 H37022448",
      "holder": "same manufacturer",
      "excipientsVerbatimZh": "淀粉、羟丙甲纤维素、微粉硅胶、硬脂酸镁、蔗糖、滑石粉、糊精，色素：柠檬黄",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/a59c1706-8d7d-482d-808c-87d894e68d9d.pdf",
      "retrieved": "2026-12-25"
     },
     "checkedElsewhere": {
      "unitedStates": "no FDA-approved berberine (Orange Book zero rows; Drugs@FDA zero applications)",
      "unitedKingdom": "no UK licensed product (emc search) and no traditional herbal registration (MHRA THR list, 29 October 2026)",
      "europeanUnion": "the EMA centrally authorised list could not be queried from here; no claim is made beyond the national registers checked",
      "egypt": "no berberine product in the human pharmaceutical register; one herbal combination (Adjuventa) only"
     },
     "note": "Foreign reference, not an Egyptian registration. This is an approved medicine in China, not a supplement: the approval number is an NMPA chemical-drug approval and the insert carries the Chinese Pharmacopoeia standard.",
     "india": {
      "result": "no usable reference",
      "pharmacopoeia": "the Indian Pharmacopoeia Commission catalogue lists a Berberine CHLORIDE reference standard (IPRS lot 18/17) and no berberine hydrochloride monograph entry was found, so the premise that the hydrochloride is in the IP is not confirmed",
      "products": "berberine hydrochloride 500 mg tablets are marketed in India (for example Berbeshine, Akumentis Healthcare; I-Berine 500 mg, Ilac Healthcare) but no approved package insert or licence record publishing the excipients was found, and a pharmacy listing is not an official record, so nothing was taken from them",
      "sourceUrl": "https://ipc.gov.in/shop/index.php?route=product/search&search=berberine",
      "retrieved": "2026-12-25"
     }
    },
    "supplementRef": {
     "isRegisteredSupplement": true,
     "isApprovedMedicine": false,
     "warning": "Registered supplement, not an approved medicine. Berberine is not an approved drug in the US, the UK or Egypt, so this is not a reference product in the regulatory sense used for the other records, and nothing here should be read as an approval.",
     "register": "Therapeutic Goods Administration (TGA), Australian Register of Therapeutic Goods (ARTG): listed medicine",
     "product": {
      "tradeName": "Swisse Ultispan High Strength Berberine",
      "sponsor": "Swisse Wellness Pty Ltd, Collingwood, Victoria, Australia",
      "artgId": "534225",
      "registrationNumber": "ARTG ID 534225 (licence category LI, listed medicine)",
      "artgStartDate": "3 December 2026",
      "status": "Active",
      "market": "Australia",
      "dosageForm": "Tablet, film coated",
      "route": "Oral",
      "activeIngredient": "Berberis vulgaris root extract dry concentrate 625 mg, equivalent to 6.88 g of Berberis vulgaris (dry)",
      "berberineForm": "Berberis vulgaris root dry extract (a botanical extract, not berberine hydrochloride); the register states no berberine content for it",
      "sourceUrl": "https://www.tga.gov.au/resources/artg/534225",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=534225&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25"
     },
     "excipientsVerbatim": [
      "calcium hydrogen phosphate dihydrate",
      "Carnauba Wax",
      "colloidal anhydrous silica",
      "croscarmellose sodium",
      "crospovidone",
      "glyceryl mono and dicaprylocaprate",
      "iron oxide red",
      "magnesium stearate",
      "maltodextrin",
      "microcrystalline cellulose",
      "polyvinyl alcohol",
      "povidone",
      "purified talc",
      "sodium lauryl sulfate",
      "titanium dioxide"
     ],
     "excipientsNote": "Copied verbatim from the “Other Ingredients (Excipients)” list of the ARTG public summary PDF for 534225, produced 25.12.2026. The register prints names only, no quantities, and does not say which excipient sits in the core and which in the film coat.",
     "alsoRegistered": {
      "tradeName": "Caruso's BERBERINE 500",
      "sponsor": "Caruso's Natural Health Pty Ltd",
      "artgId": "430001",
      "registrationNumber": "ARTG ID 430001 (licence category LI, listed medicine)",
      "artgStartDate": "6 December 2023",
      "dosageForm": "Tablet, film coated",
      "activeIngredient": "Berberis aristata root extract dry concentrate 1000 mg, equivalent to 90 g of Berberis aristata (dry)",
      "excipientsVerbatim": [
       "calcium hydrogen phosphate dihydrate",
       "Carnauba Wax",
       "colloidal anhydrous silica",
       "croscarmellose sodium",
       "crospovidone",
       "hypromellose",
       "macrogol 400",
       "macrogol 8000",
       "magnesium stearate",
       "microcrystalline cellulose",
       "povidone"
      ],
      "sourceUrl": "https://www.tga.gov.au/resources/artg/430001",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=430001&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25",
      "note": "Second registered option, kept because it is also a single-active film-coated tablet with a full excipient list published by the register."
     },
     "egyptHerbalRegister": {
      "tradeName": "Adjuventa",
      "registrationNumber": "505H/2026",
      "register": "Egyptian Drug Authority, Herbal Medicine register",
      "applicant": "Majestic Biopharma",
      "dosageForm": "Hard gelatin capsules, oral",
      "status": "Valid",
      "composition": "LICORICE 200 mg; ALOE 100 mg; berberine stem dry extract 100 mg; BISMUTH CITRATE 120 mg",
      "shelfLife": "24 months",
      "packs": "Carton box containing 1, 2 or 3 (Al/PVC) strips of 10 hard gelatin capsules",
      "physical": "H.G.C size 00, opaque blue cap and white body, containing off-white to light gray powder",
      "excipients": null,
      "excipientsNote": "The EDA record carries no leaflet attachment and the register prints no excipient list, so this registered Egyptian herbal product has no published composition beyond its four active ingredients.",
      "sourceUrl": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
      "retrieved": "2026-12-25",
      "note": "Registered Egyptian herbal product and the only Egyptian registration containing berberine, but it is a four-active combination, so it is recorded as the Egyptian registered option, not as a berberine reference."
     },
     "pharmacopoeia": {
      "source": "Chinese Pharmacopoeia, Part II, monograph “Berberine Hydrochloride” (盐酸小檗碱), item 1435 in the 2020 edition; also carried in the 2025 edition",
      "content": "Yellow crystalline powder; C20H18ClNO4 as the dihydrate, 5,6-dihydro-9,10-dimethoxybenzo[g]-1,3-benzodioxolo[5,6-a]quinolizinium chloride dihydrate; assay not less than 97.0% (extracted) or 98.0% (synthetic) calculated on the anhydrous basis",
      "status": "Specification source only. It is a monograph for the API, not a product composition, and it is not a marketing authorisation.",
      "readFrom": "a secondary reproduction of the monograph text (antpedia, https://www.antpedia.com/?action-pharmdetail-id-3705=), not from the official Pharmacopoeia",
      "retrieved": "2026-12-25"
     },
     "notUsed": {
      "unitedStates": "The United States has no supplement registration or approval: a US Supplement Facts label is not a regulatory reference, so none is used. For the record, a US single-ingredient berberine hydrochloride product with a full published label was found (Nutricost Berberine 1,200 mg, berberine hydrochloride 1,200 mg per 2 capsules, other ingredients hypromellose, silica, olive oil, magnesium stearate, microcrystalline cellulose; NIH Dietary Supplement Label Database entry 316999, retrieved 2026-12-25) and is deliberately not used here."
     },
     "status": "secondary: kept because the register publishes a full composition, but the primary reference for this record is the Chinese approved medicine in ref.foreignRef, which matches the berberine hydrochloride salt this record uses"
    }
   }
  },
  "berberine-500": {
   "state": "foreign_reference",
   "api": "Berberine 500 mg (salt form not stated by the document)",
   "strength": "see ref",
   "finding": "No berberine product at 500 mg, or at any strength as a single ingredient. The only Egyptian entry containing berberine is the Adjuventa herbal combination (berberine stem dry extract 100 mg plus licorice, aloe and bismuth citrate). Outside Egypt, berberine hydrochloride IS an approved medicine in China: 盐酸小檗碱片 (Berberine Hydrochloride Tablets), 0.1 g, NMPA approval 国药准字 H37022447, held by Shandong Xinhua Pharmaceutical Co., Ltd, whose approved insert prints the excipient list. That is the reference product for this record. It is not registered in Egypt. The reference product is 0.1 g (100 mg). No NMPA-approved berberine hydrochloride tablet at 500 mg was found, so this record strength is not matched by the reference; the composition is the same product at a lower strength.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
    "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
    "https://www.tga.gov.au/resources/artg/534225"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical",
      "Herbal Medicine"
     ],
     "tabsNote": "both named in the logged queries",
     "finding": "No berberine product at 500 mg, or at any strength as a single ingredient. The only Egyptian entry containing berberine is the Adjuventa herbal combination (berberine stem dry extract 100 mg plus licorice, aloe and bismuth citrate).",
     "queries": [
      "generic=BERBERINE, herbal medicine register (1 row, a combination)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register--berberine-500"
    },
    "usRld": {
     "state": "none",
     "finding": "Berberine is not an FDA-approved drug: no Orange Book entry at all, so no RLD and no TE code.",
     "src": "ob--berberine-500"
    },
    "label": {
     "state": "none",
     "finding": "No finished-product label: the only berberine SPL in DailyMed is a bulk granular ingredient (K. Patel Phyto Extractions).",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片)",
      "src": "nmpa--berberine-500",
      "note": "Sections [性状] and [规格] of the approved insert."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none",
       "US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule"
      ],
      "src": "eda-register--berberine-500"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "淀粉 (starch)",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref",
        "fn": "Maize starch",
        "note": "the insert says starch without naming the source grain; the reference dataset entry is maize starch"
       },
       {
        "n": "羟丙甲纤维素 (hypromellose)",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "微粉硅胶 (colloidal silicon dioxide)",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref",
        "fn": "Colloidal silicon dioxide"
       },
       {
        "n": "硬脂酸镁 (magnesium stearate)",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref",
        "fn": "Magnesium stearate"
       },
       {
        "n": "羧甲基淀粉钠 (sodium starch glycolate)",
        "f": "Disintegrant",
        "fs": "excref",
        "fn": "Sodium starch glycolate"
       },
       {
        "n": "包衣粉 (coating powder)",
        "f": null,
        "fr": "the insert names only the coating premix, without its composition, and the tool’s reference has no entry for it"
       }
      ],
      "src": "nmpa--berberine-500",
      "note": "Section [成份] of the approved insert: \"each tablet contains 0.1 g of berberine hydrochloride; the excipients are starch, hypromellose, colloidal silicon dioxide, magnesium stearate, sodium starch glycolate and coating powder\". Names only, no quantities. The Chinese name is kept beside the English one because the insert is Chinese. Functions are the tool’s own excipient-reference entries with all functions kept; no Handbook edition or monograph is claimed."
     },
     "physical": {
      "v": {
       "text": "黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed",
       "colour": "yellow (core and coat)",
       "coat": "sugar-coated or film-coated"
      },
      "src": "nmpa--berberine-500",
      "note": "Section [性状] of the approved insert."
     },
     "packaging": {
      "v": "铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets",
      "src": "nmpa--berberine-500",
      "note": "Section [包装] of the approved insert."
     },
     "shelfLife": {
      "v": "36 个月 (36 months)",
      "src": "nmpa--berberine-500",
      "note": "Section [有效期] of the approved insert."
     },
     "storage": {
      "v": "遮光，密封保存 - protect from light, store sealed",
      "src": "nmpa--berberine-500",
      "note": "Section [贮藏] of the approved insert."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database; with no approved product that is expected."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     },
     "supplementComposition": {
      "v": [
       {
        "n": "calcium hydrogen phosphate dihydrate"
       },
       {
        "n": "Carnauba Wax"
       },
       {
        "n": "colloidal anhydrous silica"
       },
       {
        "n": "croscarmellose sodium"
       },
       {
        "n": "crospovidone"
       },
       {
        "n": "glyceryl mono and dicaprylocaprate"
       },
       {
        "n": "iron oxide red"
       },
       {
        "n": "magnesium stearate"
       },
       {
        "n": "maltodextrin"
       },
       {
        "n": "microcrystalline cellulose"
       },
       {
        "n": "polyvinyl alcohol"
       },
       {
        "n": "povidone"
       },
       {
        "n": "purified talc"
       },
       {
        "n": "sodium lauryl sulfate"
       },
       {
        "n": "titanium dioxide"
       }
      ],
      "src": "tga-artg",
      "note": "Excipients of a registered SUPPLEMENT, verbatim from the ARTG public summary for 534225, in the order the register prints them. Not a reference-product composition and not an approved medicine. Names only, no quantities."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Salt form is unknown for this record: the source document states only 'berberine 500 mg'. Neither market has a product to resolve it against.",
     "Berberine is a supplement ingredient, not an approved medicine in the US, the UK or the EU central register; the Egyptian register holds it only inside one herbal combination (Adjuventa, 100 mg stem dry extract).",
     "Salt: the reference product is the hydrochloride, which matches this record. The Australian ARTG products and the Egyptian herbal product are Berberis extracts and are kept only as registered supplements, not as composition matches.",
     "Strength: the Chinese approval found is 0.1 g. A 25 mg approval from the same manufacturer exists (H37022448). No approved berberine hydrochloride tablet at 300 mg or 500 mg was found in any register checked, so those records are matched by composition, not by strength."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The document does not say whether its 500 mg is berberine or a berberine salt, so this record applies no salt conversion and states neither.",
     "basisOf": "the record's own saltBasis field",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "China",
     "regulator": "National Medical Products Administration (NMPA), China",
     "product": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "holder": "山东新华制药股份有限公司 (Shandong Xinhua Pharmaceutical Co., Ltd), Zibo, Shandong",
      "strength": "0.1 g berberine hydrochloride per tablet",
      "form": "片剂 (糖衣片、薄膜衣片) - tablet, sugar-coated or film-coated; oral",
      "activeIngredient": "berberine hydrochloride (盐酸小檗碱)",
      "approvalNumber": "国药准字 H37022447",
      "approvalType": "NMPA drug approval (chemical drug); Class A OTC (甲类非处方药)",
      "approvalDate": "insert first approved 2007.04.06, revised 2010.10.01 and 2015.12.01; current registration record dated 2025-02-17 (one listing gives 2015-03-20 for the same number)",
      "standard": "Chinese Pharmacopoeia 2015 edition, Part II",
      "status": "approved and listed (approval valid)",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
      "sourceType": "the manufacturer’s approved package insert, published on the manufacturer’s own site",
      "recordUrl": "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
      "recordNote": "the approval-number record above reproduces the NMPA database entry (product category, dosage form, strength, MAH, national drug codes), retrieved 2026-12-25",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "China approves berberine hydrochloride as a medicine, and this is a plain single-ingredient berberine hydrochloride tablet whose approved insert prints the excipient list. It is the only reference found at the salt this record uses. Egypt approves no berberine medicine. The other markets are recorded in the 'checked elsewhere' block below, each line with the source it came from, and the Orange Book file behind the US line is listed with its read date among this record's sources. Where a register could not be queried, that block says so instead of claiming an absence.",
     "alsoApproved": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "strength": "25 mg per tablet",
      "approvalNumber": "国药准字 H37022448",
      "holder": "same manufacturer",
      "excipientsVerbatimZh": "淀粉、羟丙甲纤维素、微粉硅胶、硬脂酸镁、蔗糖、滑石粉、糊精，色素：柠檬黄",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/a59c1706-8d7d-482d-808c-87d894e68d9d.pdf",
      "retrieved": "2026-12-25"
     },
     "checkedElsewhere": {
      "unitedStates": "no FDA-approved berberine (Orange Book zero rows; Drugs@FDA zero applications)",
      "unitedKingdom": "no UK licensed product (emc search) and no traditional herbal registration (MHRA THR list, 29 October 2026)",
      "europeanUnion": "the EMA centrally authorised list could not be queried from here; no claim is made beyond the national registers checked",
      "egypt": "no berberine product in the human pharmaceutical register; one herbal combination (Adjuventa) only"
     },
     "note": "Foreign reference, not an Egyptian registration. This is an approved medicine in China, not a supplement: the approval number is an NMPA chemical-drug approval and the insert carries the Chinese Pharmacopoeia standard.",
     "india": {
      "result": "no usable reference",
      "pharmacopoeia": "the Indian Pharmacopoeia Commission catalogue lists a Berberine CHLORIDE reference standard (IPRS lot 18/17) and no berberine hydrochloride monograph entry was found, so the premise that the hydrochloride is in the IP is not confirmed",
      "products": "berberine hydrochloride 500 mg tablets are marketed in India (for example Berbeshine, Akumentis Healthcare; I-Berine 500 mg, Ilac Healthcare) but no approved package insert or licence record publishing the excipients was found, and a pharmacy listing is not an official record, so nothing was taken from them",
      "sourceUrl": "https://ipc.gov.in/shop/index.php?route=product/search&search=berberine",
      "retrieved": "2026-12-25"
     }
    },
    "supplementRef": {
     "isRegisteredSupplement": true,
     "isApprovedMedicine": false,
     "warning": "Registered supplement, not an approved medicine. Berberine is not an approved drug in the US, the UK or Egypt, so this is not a reference product in the regulatory sense used for the other records, and nothing here should be read as an approval.",
     "register": "Therapeutic Goods Administration (TGA), Australian Register of Therapeutic Goods (ARTG): listed medicine",
     "product": {
      "tradeName": "Swisse Ultispan High Strength Berberine",
      "sponsor": "Swisse Wellness Pty Ltd, Collingwood, Victoria, Australia",
      "artgId": "534225",
      "registrationNumber": "ARTG ID 534225 (licence category LI, listed medicine)",
      "artgStartDate": "3 December 2026",
      "status": "Active",
      "market": "Australia",
      "dosageForm": "Tablet, film coated",
      "route": "Oral",
      "activeIngredient": "Berberis vulgaris root extract dry concentrate 625 mg, equivalent to 6.88 g of Berberis vulgaris (dry)",
      "berberineForm": "Berberis vulgaris root dry extract (a botanical extract, not berberine hydrochloride); the register states no berberine content for it",
      "sourceUrl": "https://www.tga.gov.au/resources/artg/534225",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=534225&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25"
     },
     "excipientsVerbatim": [
      "calcium hydrogen phosphate dihydrate",
      "Carnauba Wax",
      "colloidal anhydrous silica",
      "croscarmellose sodium",
      "crospovidone",
      "glyceryl mono and dicaprylocaprate",
      "iron oxide red",
      "magnesium stearate",
      "maltodextrin",
      "microcrystalline cellulose",
      "polyvinyl alcohol",
      "povidone",
      "purified talc",
      "sodium lauryl sulfate",
      "titanium dioxide"
     ],
     "excipientsNote": "Copied verbatim from the “Other Ingredients (Excipients)” list of the ARTG public summary PDF for 534225, produced 25.12.2026. The register prints names only, no quantities, and does not say which excipient sits in the core and which in the film coat.",
     "alsoRegistered": {
      "tradeName": "Caruso's BERBERINE 500",
      "sponsor": "Caruso's Natural Health Pty Ltd",
      "artgId": "430001",
      "registrationNumber": "ARTG ID 430001 (licence category LI, listed medicine)",
      "artgStartDate": "6 December 2023",
      "dosageForm": "Tablet, film coated",
      "activeIngredient": "Berberis aristata root extract dry concentrate 1000 mg, equivalent to 90 g of Berberis aristata (dry)",
      "excipientsVerbatim": [
       "calcium hydrogen phosphate dihydrate",
       "Carnauba Wax",
       "colloidal anhydrous silica",
       "croscarmellose sodium",
       "crospovidone",
       "hypromellose",
       "macrogol 400",
       "macrogol 8000",
       "magnesium stearate",
       "microcrystalline cellulose",
       "povidone"
      ],
      "sourceUrl": "https://www.tga.gov.au/resources/artg/430001",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=430001&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25",
      "note": "Second registered option, kept because it is also a single-active film-coated tablet with a full excipient list published by the register."
     },
     "egyptHerbalRegister": {
      "tradeName": "Adjuventa",
      "registrationNumber": "505H/2026",
      "register": "Egyptian Drug Authority, Herbal Medicine register",
      "applicant": "Majestic Biopharma",
      "dosageForm": "Hard gelatin capsules, oral",
      "status": "Valid",
      "composition": "LICORICE 200 mg; ALOE 100 mg; berberine stem dry extract 100 mg; BISMUTH CITRATE 120 mg",
      "shelfLife": "24 months",
      "packs": "Carton box containing 1, 2 or 3 (Al/PVC) strips of 10 hard gelatin capsules",
      "physical": "H.G.C size 00, opaque blue cap and white body, containing off-white to light gray powder",
      "excipients": null,
      "excipientsNote": "The EDA record carries no leaflet attachment and the register prints no excipient list, so this registered Egyptian herbal product has no published composition beyond its four active ingredients.",
      "sourceUrl": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
      "retrieved": "2026-12-25",
      "note": "Registered Egyptian herbal product and the only Egyptian registration containing berberine, but it is a four-active combination, so it is recorded as the Egyptian registered option, not as a berberine reference."
     },
     "pharmacopoeia": {
      "source": "Chinese Pharmacopoeia, Part II, monograph “Berberine Hydrochloride” (盐酸小檗碱), item 1435 in the 2020 edition; also carried in the 2025 edition",
      "content": "Yellow crystalline powder; C20H18ClNO4 as the dihydrate, 5,6-dihydro-9,10-dimethoxybenzo[g]-1,3-benzodioxolo[5,6-a]quinolizinium chloride dihydrate; assay not less than 97.0% (extracted) or 98.0% (synthetic) calculated on the anhydrous basis",
      "status": "Specification source only. It is a monograph for the API, not a product composition, and it is not a marketing authorisation.",
      "readFrom": "a secondary reproduction of the monograph text (antpedia, https://www.antpedia.com/?action-pharmdetail-id-3705=), not from the official Pharmacopoeia",
      "retrieved": "2026-12-25"
     },
     "notUsed": {
      "unitedStates": "The United States has no supplement registration or approval: a US Supplement Facts label is not a regulatory reference, so none is used. For the record, a US single-ingredient berberine hydrochloride product with a full published label was found (Nutricost Berberine 1,200 mg, berberine hydrochloride 1,200 mg per 2 capsules, other ingredients hypromellose, silica, olive oil, magnesium stearate, microcrystalline cellulose; NIH Dietary Supplement Label Database entry 316999, retrieved 2026-12-25) and is deliberately not used here."
     },
     "status": "secondary: kept because the register publishes a full composition, but the primary reference for this record is the Chinese approved medicine in ref.foreignRef, which matches the berberine hydrochloride salt this record uses"
    }
   }
  },
  "berberine-100-marketed": {
   "state": "foreign_reference",
   "api": "Berberine hydrochloride",
   "strength": "100 mg",
   "finding": "No berberine product at any strength. The herbal register holds one product containing berberine, Adjuventa (Majestic Biopharma), a capsule with licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg; the human register holds none. Outside Egypt, berberine hydrochloride IS an approved medicine in China: 盐酸小檗碱片 (Berberine Hydrochloride Tablets), 0.1 g, NMPA approval 国药准字 H37022447, held by Shandong Xinhua Pharmaceutical Co., Ltd, whose approved insert prints the excipient list. That is the reference product for this record. It is not registered in Egypt. This record is a 100 mg berberine hydrochloride tablet, the same strength as the reference product.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
    "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
    "https://www.tga.gov.au/resources/artg/534225"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical",
      "Herbal Medicine"
     ],
     "tabsNote": "both named in the logged queries",
     "api": "Berberine hydrochloride",
     "strength": "100 mg",
     "finding": "No berberine product at any strength. The herbal register holds one product containing berberine, Adjuventa (Majestic Biopharma), a capsule with licorice 200 mg, aloe 100 mg, berberine stem dry extract 100 mg and bismuth citrate 120 mg; the human register holds none.",
     "queries": [
      "generic=BERBERINE, herbal register (1 row)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register--berberine-100-marketed"
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry: berberine is not an FDA-approved drug.",
     "src": "ob--berberine-100-marketed"
    },
    "label": {
     "state": "none",
     "finding": "The only berberine SPL in DailyMed is a bulk granular ingredient (K. Patel Phyto Extractions), not a finished tablet.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片)",
      "src": "nmpa--berberine-100-marketed",
      "note": "Sections [性状] and [规格] of the approved insert."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none as berberine monotherapy",
       "US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule"
      ],
      "src": "eda-register--berberine-100-marketed"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "淀粉 (starch)",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref",
        "fn": "Maize starch",
        "note": "the insert says starch without naming the source grain; the reference dataset entry is maize starch"
       },
       {
        "n": "羟丙甲纤维素 (hypromellose)",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "微粉硅胶 (colloidal silicon dioxide)",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref",
        "fn": "Colloidal silicon dioxide"
       },
       {
        "n": "硬脂酸镁 (magnesium stearate)",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref",
        "fn": "Magnesium stearate"
       },
       {
        "n": "羧甲基淀粉钠 (sodium starch glycolate)",
        "f": "Disintegrant",
        "fs": "excref",
        "fn": "Sodium starch glycolate"
       },
       {
        "n": "包衣粉 (coating powder)",
        "f": null,
        "fr": "the insert names only the coating premix, without its composition, and the tool’s reference has no entry for it"
       }
      ],
      "src": "nmpa--berberine-100-marketed",
      "note": "Section [成份] of the approved insert: \"each tablet contains 0.1 g of berberine hydrochloride; the excipients are starch, hypromellose, colloidal silicon dioxide, magnesium stearate, sodium starch glycolate and coating powder\". Names only, no quantities. The Chinese name is kept beside the English one because the insert is Chinese. Functions are the tool’s own excipient-reference entries with all functions kept; no Handbook edition or monograph is claimed."
     },
     "physical": {
      "v": {
       "text": "黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed",
       "colour": "yellow (core and coat)",
       "coat": "sugar-coated or film-coated"
      },
      "src": "nmpa--berberine-100-marketed",
      "note": "Section [性状] of the approved insert."
     },
     "packaging": {
      "v": "铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets",
      "src": "nmpa--berberine-100-marketed",
      "note": "Section [包装] of the approved insert."
     },
     "shelfLife": {
      "v": "36 个月 (36 months)",
      "src": "nmpa--berberine-100-marketed",
      "note": "Section [有效期] of the approved insert."
     },
     "storage": {
      "v": "遮光，密封保存 - protect from light, store sealed",
      "src": "nmpa--berberine-100-marketed",
      "note": "Section [贮藏] of the approved insert."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database, which is expected for a product that is not an approved drug."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     },
     "supplementComposition": {
      "v": [
       {
        "n": "calcium hydrogen phosphate dihydrate"
       },
       {
        "n": "Carnauba Wax"
       },
       {
        "n": "colloidal anhydrous silica"
       },
       {
        "n": "croscarmellose sodium"
       },
       {
        "n": "crospovidone"
       },
       {
        "n": "glyceryl mono and dicaprylocaprate"
       },
       {
        "n": "iron oxide red"
       },
       {
        "n": "magnesium stearate"
       },
       {
        "n": "maltodextrin"
       },
       {
        "n": "microcrystalline cellulose"
       },
       {
        "n": "polyvinyl alcohol"
       },
       {
        "n": "povidone"
       },
       {
        "n": "purified talc"
       },
       {
        "n": "sodium lauryl sulfate"
       },
       {
        "n": "titanium dioxide"
       }
      ],
      "src": "tga-artg",
      "note": "Excipients of a registered SUPPLEMENT, verbatim from the ARTG public summary for 534225, in the order the register prints them. Not a reference-product composition and not an approved medicine. Names only, no quantities."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Berberine is a supplement ingredient, not an approved medicine in the US, the UK or the EU central register; the Egyptian register holds it only inside one herbal combination (Adjuventa, 100 mg stem dry extract).",
     "Salt: the reference product is the hydrochloride, which matches this record. The Australian ARTG products and the Egyptian herbal product are Berberis extracts and are kept only as registered supplements, not as composition matches.",
     "Strength: the Chinese approval found is 0.1 g. A 25 mg approval from the same manufacturer exists (H37022448). No approved berberine hydrochloride tablet at 300 mg or 500 mg was found in any register checked, so those records are matched by composition, not by strength."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Berberine hydrochloride (the 100 mg is the salt, not the base) and the claim is 100; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "China",
     "regulator": "National Medical Products Administration (NMPA), China",
     "product": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "holder": "山东新华制药股份有限公司 (Shandong Xinhua Pharmaceutical Co., Ltd), Zibo, Shandong",
      "strength": "0.1 g berberine hydrochloride per tablet",
      "form": "片剂 (糖衣片、薄膜衣片) - tablet, sugar-coated or film-coated; oral",
      "activeIngredient": "berberine hydrochloride (盐酸小檗碱)",
      "approvalNumber": "国药准字 H37022447",
      "approvalType": "NMPA drug approval (chemical drug); Class A OTC (甲类非处方药)",
      "approvalDate": "insert first approved 2007.04.06, revised 2010.10.01 and 2015.12.01; current registration record dated 2025-02-17 (one listing gives 2015-03-20 for the same number)",
      "standard": "Chinese Pharmacopoeia 2015 edition, Part II",
      "status": "approved and listed (approval valid)",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
      "sourceType": "the manufacturer’s approved package insert, published on the manufacturer’s own site",
      "recordUrl": "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
      "recordNote": "the approval-number record above reproduces the NMPA database entry (product category, dosage form, strength, MAH, national drug codes), retrieved 2026-12-25",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "China approves berberine hydrochloride as a medicine, and this is a plain single-ingredient berberine hydrochloride tablet whose approved insert prints the excipient list. It is the only reference found at the salt this record uses. Egypt approves no berberine medicine. The other markets are recorded in the 'checked elsewhere' block below, each line with the source it came from, and the Orange Book file behind the US line is listed with its read date among this record's sources. Where a register could not be queried, that block says so instead of claiming an absence.",
     "alsoApproved": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "strength": "25 mg per tablet",
      "approvalNumber": "国药准字 H37022448",
      "holder": "same manufacturer",
      "excipientsVerbatimZh": "淀粉、羟丙甲纤维素、微粉硅胶、硬脂酸镁、蔗糖、滑石粉、糊精，色素：柠檬黄",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/a59c1706-8d7d-482d-808c-87d894e68d9d.pdf",
      "retrieved": "2026-12-25"
     },
     "checkedElsewhere": {
      "unitedStates": "no FDA-approved berberine (Orange Book zero rows; Drugs@FDA zero applications)",
      "unitedKingdom": "no UK licensed product (emc search) and no traditional herbal registration (MHRA THR list, 29 October 2026)",
      "europeanUnion": "the EMA centrally authorised list could not be queried from here; no claim is made beyond the national registers checked",
      "egypt": "no berberine product in the human pharmaceutical register; one herbal combination (Adjuventa) only"
     },
     "note": "Foreign reference, not an Egyptian registration. This is an approved medicine in China, not a supplement: the approval number is an NMPA chemical-drug approval and the insert carries the Chinese Pharmacopoeia standard.",
     "india": {
      "result": "no usable reference",
      "pharmacopoeia": "the Indian Pharmacopoeia Commission catalogue lists a Berberine CHLORIDE reference standard (IPRS lot 18/17) and no berberine hydrochloride monograph entry was found, so the premise that the hydrochloride is in the IP is not confirmed",
      "products": "berberine hydrochloride 500 mg tablets are marketed in India (for example Berbeshine, Akumentis Healthcare; I-Berine 500 mg, Ilac Healthcare) but no approved package insert or licence record publishing the excipients was found, and a pharmacy listing is not an official record, so nothing was taken from them",
      "sourceUrl": "https://ipc.gov.in/shop/index.php?route=product/search&search=berberine",
      "retrieved": "2026-12-25"
     }
    },
    "supplementRef": {
     "isRegisteredSupplement": true,
     "isApprovedMedicine": false,
     "warning": "Registered supplement, not an approved medicine. Berberine is not an approved drug in the US, the UK or Egypt, so this is not a reference product in the regulatory sense used for the other records, and nothing here should be read as an approval.",
     "register": "Therapeutic Goods Administration (TGA), Australian Register of Therapeutic Goods (ARTG): listed medicine",
     "product": {
      "tradeName": "Swisse Ultispan High Strength Berberine",
      "sponsor": "Swisse Wellness Pty Ltd, Collingwood, Victoria, Australia",
      "artgId": "534225",
      "registrationNumber": "ARTG ID 534225 (licence category LI, listed medicine)",
      "artgStartDate": "3 December 2026",
      "status": "Active",
      "market": "Australia",
      "dosageForm": "Tablet, film coated",
      "route": "Oral",
      "activeIngredient": "Berberis vulgaris root extract dry concentrate 625 mg, equivalent to 6.88 g of Berberis vulgaris (dry)",
      "berberineForm": "Berberis vulgaris root dry extract (a botanical extract, not berberine hydrochloride); the register states no berberine content for it",
      "sourceUrl": "https://www.tga.gov.au/resources/artg/534225",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=534225&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25"
     },
     "excipientsVerbatim": [
      "calcium hydrogen phosphate dihydrate",
      "Carnauba Wax",
      "colloidal anhydrous silica",
      "croscarmellose sodium",
      "crospovidone",
      "glyceryl mono and dicaprylocaprate",
      "iron oxide red",
      "magnesium stearate",
      "maltodextrin",
      "microcrystalline cellulose",
      "polyvinyl alcohol",
      "povidone",
      "purified talc",
      "sodium lauryl sulfate",
      "titanium dioxide"
     ],
     "excipientsNote": "Copied verbatim from the “Other Ingredients (Excipients)” list of the ARTG public summary PDF for 534225, produced 25.12.2026. The register prints names only, no quantities, and does not say which excipient sits in the core and which in the film coat.",
     "alsoRegistered": {
      "tradeName": "Caruso's BERBERINE 500",
      "sponsor": "Caruso's Natural Health Pty Ltd",
      "artgId": "430001",
      "registrationNumber": "ARTG ID 430001 (licence category LI, listed medicine)",
      "artgStartDate": "6 December 2023",
      "dosageForm": "Tablet, film coated",
      "activeIngredient": "Berberis aristata root extract dry concentrate 1000 mg, equivalent to 90 g of Berberis aristata (dry)",
      "excipientsVerbatim": [
       "calcium hydrogen phosphate dihydrate",
       "Carnauba Wax",
       "colloidal anhydrous silica",
       "croscarmellose sodium",
       "crospovidone",
       "hypromellose",
       "macrogol 400",
       "macrogol 8000",
       "magnesium stearate",
       "microcrystalline cellulose",
       "povidone"
      ],
      "sourceUrl": "https://www.tga.gov.au/resources/artg/430001",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=430001&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25",
      "note": "Second registered option, kept because it is also a single-active film-coated tablet with a full excipient list published by the register."
     },
     "egyptHerbalRegister": {
      "tradeName": "Adjuventa",
      "registrationNumber": "505H/2026",
      "register": "Egyptian Drug Authority, Herbal Medicine register",
      "applicant": "Majestic Biopharma",
      "dosageForm": "Hard gelatin capsules, oral",
      "status": "Valid",
      "composition": "LICORICE 200 mg; ALOE 100 mg; berberine stem dry extract 100 mg; BISMUTH CITRATE 120 mg",
      "shelfLife": "24 months",
      "packs": "Carton box containing 1, 2 or 3 (Al/PVC) strips of 10 hard gelatin capsules",
      "physical": "H.G.C size 00, opaque blue cap and white body, containing off-white to light gray powder",
      "excipients": null,
      "excipientsNote": "The EDA record carries no leaflet attachment and the register prints no excipient list, so this registered Egyptian herbal product has no published composition beyond its four active ingredients.",
      "sourceUrl": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
      "retrieved": "2026-12-25",
      "note": "Registered Egyptian herbal product and the only Egyptian registration containing berberine, but it is a four-active combination, so it is recorded as the Egyptian registered option, not as a berberine reference."
     },
     "pharmacopoeia": {
      "source": "Chinese Pharmacopoeia, Part II, monograph “Berberine Hydrochloride” (盐酸小檗碱), item 1435 in the 2020 edition; also carried in the 2025 edition",
      "content": "Yellow crystalline powder; C20H18ClNO4 as the dihydrate, 5,6-dihydro-9,10-dimethoxybenzo[g]-1,3-benzodioxolo[5,6-a]quinolizinium chloride dihydrate; assay not less than 97.0% (extracted) or 98.0% (synthetic) calculated on the anhydrous basis",
      "status": "Specification source only. It is a monograph for the API, not a product composition, and it is not a marketing authorisation.",
      "readFrom": "a secondary reproduction of the monograph text (antpedia, https://www.antpedia.com/?action-pharmdetail-id-3705=), not from the official Pharmacopoeia",
      "retrieved": "2026-12-25"
     },
     "notUsed": {
      "unitedStates": "The United States has no supplement registration or approval: a US Supplement Facts label is not a regulatory reference, so none is used. For the record, a US single-ingredient berberine hydrochloride product with a full published label was found (Nutricost Berberine 1,200 mg, berberine hydrochloride 1,200 mg per 2 capsules, other ingredients hypromellose, silica, olive oil, magnesium stearate, microcrystalline cellulose; NIH Dietary Supplement Label Database entry 316999, retrieved 2026-12-25) and is deliberately not used here."
     },
     "status": "secondary: kept because the register publishes a full composition, but the primary reference for this record is the Chinese approved medicine in ref.foreignRef, which matches the berberine hydrochloride salt this record uses"
    }
   }
  },
  "berberine-300": {
   "state": "foreign_reference",
   "api": "Berberine hydrochloride",
   "strength": "300 mg",
   "finding": "No berberine product at any strength in either register; the single Egyptian entry containing berberine is the Adjuventa herbal combination (100 mg berberine stem dry extract). Outside Egypt, berberine hydrochloride IS an approved medicine in China: 盐酸小檗碱片 (Berberine Hydrochloride Tablets), 0.1 g, NMPA approval 国药准字 H37022447, held by Shandong Xinhua Pharmaceutical Co., Ltd, whose approved insert prints the excipient list. That is the reference product for this record. It is not registered in Egypt. The reference product is 0.1 g (100 mg). No NMPA-approved berberine hydrochloride tablet at 300 mg was found, so this record strength is not matched by the reference; the composition is the same product at a lower strength.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
    "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
    "https://www.tga.gov.au/resources/artg/534225"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical",
      "Herbal Medicine"
     ],
     "tabsNote": "both named in the logged queries",
     "api": "Berberine hydrochloride",
     "strength": "300 mg",
     "finding": "No berberine product at any strength in either register; the single Egyptian entry containing berberine is the Adjuventa herbal combination (100 mg berberine stem dry extract).",
     "queries": [
      "generic=BERBERINE, herbal register (1 row)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register--berberine-300"
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry for berberine.",
     "src": "ob--berberine-300"
    },
    "label": {
     "state": "none",
     "finding": "No finished-product label: only a bulk granular berberine SPL exists.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片)",
      "src": "nmpa--berberine-300",
      "note": "Sections [性状] and [规格] of the approved insert."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none",
       "US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule"
      ],
      "src": "eda-register--berberine-300"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "淀粉 (starch)",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref",
        "fn": "Maize starch",
        "note": "the insert says starch without naming the source grain; the reference dataset entry is maize starch"
       },
       {
        "n": "羟丙甲纤维素 (hypromellose)",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "微粉硅胶 (colloidal silicon dioxide)",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref",
        "fn": "Colloidal silicon dioxide"
       },
       {
        "n": "硬脂酸镁 (magnesium stearate)",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref",
        "fn": "Magnesium stearate"
       },
       {
        "n": "羧甲基淀粉钠 (sodium starch glycolate)",
        "f": "Disintegrant",
        "fs": "excref",
        "fn": "Sodium starch glycolate"
       },
       {
        "n": "包衣粉 (coating powder)",
        "f": null,
        "fr": "the insert names only the coating premix, without its composition, and the tool’s reference has no entry for it"
       }
      ],
      "src": "nmpa--berberine-300",
      "note": "Section [成份] of the approved insert: \"each tablet contains 0.1 g of berberine hydrochloride; the excipients are starch, hypromellose, colloidal silicon dioxide, magnesium stearate, sodium starch glycolate and coating powder\". Names only, no quantities. The Chinese name is kept beside the English one because the insert is Chinese. Functions are the tool’s own excipient-reference entries with all functions kept; no Handbook edition or monograph is claimed."
     },
     "physical": {
      "v": {
       "text": "黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed",
       "colour": "yellow (core and coat)",
       "coat": "sugar-coated or film-coated"
      },
      "src": "nmpa--berberine-300",
      "note": "Section [性状] of the approved insert."
     },
     "packaging": {
      "v": "铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets",
      "src": "nmpa--berberine-300",
      "note": "Section [包装] of the approved insert."
     },
     "shelfLife": {
      "v": "36 个月 (36 months)",
      "src": "nmpa--berberine-300",
      "note": "Section [有效期] of the approved insert."
     },
     "storage": {
      "v": "遮光，密封保存 - protect from light, store sealed",
      "src": "nmpa--berberine-300",
      "note": "Section [贮藏] of the approved insert."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     },
     "supplementComposition": {
      "v": [
       {
        "n": "calcium hydrogen phosphate dihydrate"
       },
       {
        "n": "Carnauba Wax"
       },
       {
        "n": "colloidal anhydrous silica"
       },
       {
        "n": "croscarmellose sodium"
       },
       {
        "n": "crospovidone"
       },
       {
        "n": "glyceryl mono and dicaprylocaprate"
       },
       {
        "n": "iron oxide red"
       },
       {
        "n": "magnesium stearate"
       },
       {
        "n": "maltodextrin"
       },
       {
        "n": "microcrystalline cellulose"
       },
       {
        "n": "polyvinyl alcohol"
       },
       {
        "n": "povidone"
       },
       {
        "n": "purified talc"
       },
       {
        "n": "sodium lauryl sulfate"
       },
       {
        "n": "titanium dioxide"
       }
      ],
      "src": "tga-artg",
      "note": "Excipients of a registered SUPPLEMENT, verbatim from the ARTG public summary for 534225, in the order the register prints them. Not a reference-product composition and not an approved medicine. Names only, no quantities."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Berberine is a supplement ingredient, not an approved medicine in the US, the UK or the EU central register; the Egyptian register holds it only inside one herbal combination (Adjuventa, 100 mg stem dry extract).",
     "Salt: the reference product is the hydrochloride, which matches this record. The Australian ARTG products and the Egyptian herbal product are Berberis extracts and are kept only as registered supplements, not as composition matches.",
     "Strength: the Chinese approval found is 0.1 g. A 25 mg approval from the same manufacturer exists (H37022448). No approved berberine hydrochloride tablet at 300 mg or 500 mg was found in any register checked, so those records are matched by composition, not by strength."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Berberine hydrochloride and the claim is 300; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "China",
     "regulator": "National Medical Products Administration (NMPA), China",
     "product": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "holder": "山东新华制药股份有限公司 (Shandong Xinhua Pharmaceutical Co., Ltd), Zibo, Shandong",
      "strength": "0.1 g berberine hydrochloride per tablet",
      "form": "片剂 (糖衣片、薄膜衣片) - tablet, sugar-coated or film-coated; oral",
      "activeIngredient": "berberine hydrochloride (盐酸小檗碱)",
      "approvalNumber": "国药准字 H37022447",
      "approvalType": "NMPA drug approval (chemical drug); Class A OTC (甲类非处方药)",
      "approvalDate": "insert first approved 2007.04.06, revised 2010.10.01 and 2015.12.01; current registration record dated 2025-02-17 (one listing gives 2015-03-20 for the same number)",
      "standard": "Chinese Pharmacopoeia 2015 edition, Part II",
      "status": "approved and listed (approval valid)",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
      "sourceType": "the manufacturer’s approved package insert, published on the manufacturer’s own site",
      "recordUrl": "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
      "recordNote": "the approval-number record above reproduces the NMPA database entry (product category, dosage form, strength, MAH, national drug codes), retrieved 2026-12-25",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "China approves berberine hydrochloride as a medicine, and this is a plain single-ingredient berberine hydrochloride tablet whose approved insert prints the excipient list. It is the only reference found at the salt this record uses. Egypt approves no berberine medicine. The other markets are recorded in the 'checked elsewhere' block below, each line with the source it came from, and the Orange Book file behind the US line is listed with its read date among this record's sources. Where a register could not be queried, that block says so instead of claiming an absence.",
     "alsoApproved": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "strength": "25 mg per tablet",
      "approvalNumber": "国药准字 H37022448",
      "holder": "same manufacturer",
      "excipientsVerbatimZh": "淀粉、羟丙甲纤维素、微粉硅胶、硬脂酸镁、蔗糖、滑石粉、糊精，色素：柠檬黄",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/a59c1706-8d7d-482d-808c-87d894e68d9d.pdf",
      "retrieved": "2026-12-25"
     },
     "checkedElsewhere": {
      "unitedStates": "no FDA-approved berberine (Orange Book zero rows; Drugs@FDA zero applications)",
      "unitedKingdom": "no UK licensed product (emc search) and no traditional herbal registration (MHRA THR list, 29 October 2026)",
      "europeanUnion": "the EMA centrally authorised list could not be queried from here; no claim is made beyond the national registers checked",
      "egypt": "no berberine product in the human pharmaceutical register; one herbal combination (Adjuventa) only"
     },
     "note": "Foreign reference, not an Egyptian registration. This is an approved medicine in China, not a supplement: the approval number is an NMPA chemical-drug approval and the insert carries the Chinese Pharmacopoeia standard.",
     "india": {
      "result": "no usable reference",
      "pharmacopoeia": "the Indian Pharmacopoeia Commission catalogue lists a Berberine CHLORIDE reference standard (IPRS lot 18/17) and no berberine hydrochloride monograph entry was found, so the premise that the hydrochloride is in the IP is not confirmed",
      "products": "berberine hydrochloride 500 mg tablets are marketed in India (for example Berbeshine, Akumentis Healthcare; I-Berine 500 mg, Ilac Healthcare) but no approved package insert or licence record publishing the excipients was found, and a pharmacy listing is not an official record, so nothing was taken from them",
      "sourceUrl": "https://ipc.gov.in/shop/index.php?route=product/search&search=berberine",
      "retrieved": "2026-12-25"
     }
    },
    "supplementRef": {
     "isRegisteredSupplement": true,
     "isApprovedMedicine": false,
     "warning": "Registered supplement, not an approved medicine. Berberine is not an approved drug in the US, the UK or Egypt, so this is not a reference product in the regulatory sense used for the other records, and nothing here should be read as an approval.",
     "register": "Therapeutic Goods Administration (TGA), Australian Register of Therapeutic Goods (ARTG): listed medicine",
     "product": {
      "tradeName": "Swisse Ultispan High Strength Berberine",
      "sponsor": "Swisse Wellness Pty Ltd, Collingwood, Victoria, Australia",
      "artgId": "534225",
      "registrationNumber": "ARTG ID 534225 (licence category LI, listed medicine)",
      "artgStartDate": "3 December 2026",
      "status": "Active",
      "market": "Australia",
      "dosageForm": "Tablet, film coated",
      "route": "Oral",
      "activeIngredient": "Berberis vulgaris root extract dry concentrate 625 mg, equivalent to 6.88 g of Berberis vulgaris (dry)",
      "berberineForm": "Berberis vulgaris root dry extract (a botanical extract, not berberine hydrochloride); the register states no berberine content for it",
      "sourceUrl": "https://www.tga.gov.au/resources/artg/534225",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=534225&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25"
     },
     "excipientsVerbatim": [
      "calcium hydrogen phosphate dihydrate",
      "Carnauba Wax",
      "colloidal anhydrous silica",
      "croscarmellose sodium",
      "crospovidone",
      "glyceryl mono and dicaprylocaprate",
      "iron oxide red",
      "magnesium stearate",
      "maltodextrin",
      "microcrystalline cellulose",
      "polyvinyl alcohol",
      "povidone",
      "purified talc",
      "sodium lauryl sulfate",
      "titanium dioxide"
     ],
     "excipientsNote": "Copied verbatim from the “Other Ingredients (Excipients)” list of the ARTG public summary PDF for 534225, produced 25.12.2026. The register prints names only, no quantities, and does not say which excipient sits in the core and which in the film coat.",
     "alsoRegistered": {
      "tradeName": "Caruso's BERBERINE 500",
      "sponsor": "Caruso's Natural Health Pty Ltd",
      "artgId": "430001",
      "registrationNumber": "ARTG ID 430001 (licence category LI, listed medicine)",
      "artgStartDate": "6 December 2023",
      "dosageForm": "Tablet, film coated",
      "activeIngredient": "Berberis aristata root extract dry concentrate 1000 mg, equivalent to 90 g of Berberis aristata (dry)",
      "excipientsVerbatim": [
       "calcium hydrogen phosphate dihydrate",
       "Carnauba Wax",
       "colloidal anhydrous silica",
       "croscarmellose sodium",
       "crospovidone",
       "hypromellose",
       "macrogol 400",
       "macrogol 8000",
       "magnesium stearate",
       "microcrystalline cellulose",
       "povidone"
      ],
      "sourceUrl": "https://www.tga.gov.au/resources/artg/430001",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=430001&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25",
      "note": "Second registered option, kept because it is also a single-active film-coated tablet with a full excipient list published by the register."
     },
     "egyptHerbalRegister": {
      "tradeName": "Adjuventa",
      "registrationNumber": "505H/2026",
      "register": "Egyptian Drug Authority, Herbal Medicine register",
      "applicant": "Majestic Biopharma",
      "dosageForm": "Hard gelatin capsules, oral",
      "status": "Valid",
      "composition": "LICORICE 200 mg; ALOE 100 mg; berberine stem dry extract 100 mg; BISMUTH CITRATE 120 mg",
      "shelfLife": "24 months",
      "packs": "Carton box containing 1, 2 or 3 (Al/PVC) strips of 10 hard gelatin capsules",
      "physical": "H.G.C size 00, opaque blue cap and white body, containing off-white to light gray powder",
      "excipients": null,
      "excipientsNote": "The EDA record carries no leaflet attachment and the register prints no excipient list, so this registered Egyptian herbal product has no published composition beyond its four active ingredients.",
      "sourceUrl": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
      "retrieved": "2026-12-25",
      "note": "Registered Egyptian herbal product and the only Egyptian registration containing berberine, but it is a four-active combination, so it is recorded as the Egyptian registered option, not as a berberine reference."
     },
     "pharmacopoeia": {
      "source": "Chinese Pharmacopoeia, Part II, monograph “Berberine Hydrochloride” (盐酸小檗碱), item 1435 in the 2020 edition; also carried in the 2025 edition",
      "content": "Yellow crystalline powder; C20H18ClNO4 as the dihydrate, 5,6-dihydro-9,10-dimethoxybenzo[g]-1,3-benzodioxolo[5,6-a]quinolizinium chloride dihydrate; assay not less than 97.0% (extracted) or 98.0% (synthetic) calculated on the anhydrous basis",
      "status": "Specification source only. It is a monograph for the API, not a product composition, and it is not a marketing authorisation.",
      "readFrom": "a secondary reproduction of the monograph text (antpedia, https://www.antpedia.com/?action-pharmdetail-id-3705=), not from the official Pharmacopoeia",
      "retrieved": "2026-12-25"
     },
     "notUsed": {
      "unitedStates": "The United States has no supplement registration or approval: a US Supplement Facts label is not a regulatory reference, so none is used. For the record, a US single-ingredient berberine hydrochloride product with a full published label was found (Nutricost Berberine 1,200 mg, berberine hydrochloride 1,200 mg per 2 capsules, other ingredients hypromellose, silica, olive oil, magnesium stearate, microcrystalline cellulose; NIH Dietary Supplement Label Database entry 316999, retrieved 2026-12-25) and is deliberately not used here."
     },
     "status": "secondary: kept because the register publishes a full composition, but the primary reference for this record is the Chinese approved medicine in ref.foreignRef, which matches the berberine hydrochloride salt this record uses"
    }
   }
  },
  "berberine-combo": {
   "state": "foreign_reference",
   "api": "Berberine (four-active combination)",
   "strength": "320 mg berberine chloride claim",
   "finding": "No product matching this combination is registered. The only Egyptian product containing berberine is Adjuventa, a different four-active capsule (licorice, aloe, berberine stem dry extract, bismuth citrate). Outside Egypt, berberine hydrochloride IS an approved medicine in China: 盐酸小檗碱片 (Berberine Hydrochloride Tablets), 0.1 g, NMPA approval 国药准字 H37022447, held by Shandong Xinhua Pharmaceutical Co., Ltd, whose approved insert prints the excipient list. That is the reference product for this record. It is not registered in Egypt. This record is a four-active combination. The reference product is a single-ingredient berberine hydrochloride tablet, so it is not a match for the combination; it is the reference for the berberine hydrochloride in it.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
    "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
    "https://www.tga.gov.au/resources/artg/534225"
   ],
   "retrieved": "2026-12-25",
   "ref": {
    "retrieved": "2026-12-25",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical",
      "Herbal Medicine"
     ],
     "tabsNote": "both named in the logged queries",
     "api": "Berberine (four-active combination)",
     "strength": "320 mg berberine chloride claim",
     "finding": "No product matching this combination is registered. The only Egyptian product containing berberine is Adjuventa, a different four-active capsule (licorice, aloe, berberine stem dry extract, bismuth citrate).",
     "queries": [
      "generic=BERBERINE, herbal register (1 row)",
      "generic=BERBERINE, human register (0 rows)"
     ],
     "src": "eda-register--berberine-combo"
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry: neither berberine nor this combination is an approved drug.",
     "src": "ob--berberine-combo"
    },
    "label": {
     "state": "none",
     "finding": "No label for this combination in DailyMed.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "片剂 (tablet), oral; the approved insert states the tablets are sugar-coated or film-coated (糖衣片或薄膜衣片)",
      "src": "nmpa--berberine-combo",
      "note": "Sections [性状] and [规格] of the approved insert."
     },
     "availableStrengths": {
      "v": [
       "Egypt: none for this combination",
       "US: the openFDA drug listing, queried 27 December 2026, holds one berberine entry and it is a bulk granule at 25 kg/25 kg marked export only, with no finished tablet or capsule"
      ],
      "src": "eda-register--berberine-combo"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "淀粉 (starch)",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref",
        "fn": "Maize starch",
        "note": "the insert says starch without naming the source grain; the reference dataset entry is maize starch"
       },
       {
        "n": "羟丙甲纤维素 (hypromellose)",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "微粉硅胶 (colloidal silicon dioxide)",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref",
        "fn": "Colloidal silicon dioxide"
       },
       {
        "n": "硬脂酸镁 (magnesium stearate)",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref",
        "fn": "Magnesium stearate"
       },
       {
        "n": "羧甲基淀粉钠 (sodium starch glycolate)",
        "f": "Disintegrant",
        "fs": "excref",
        "fn": "Sodium starch glycolate"
       },
       {
        "n": "包衣粉 (coating powder)",
        "f": null,
        "fr": "the insert names only the coating premix, without its composition, and the tool’s reference has no entry for it"
       }
      ],
      "src": "nmpa--berberine-combo",
      "note": "Section [成份] of the approved insert: \"each tablet contains 0.1 g of berberine hydrochloride; the excipients are starch, hypromellose, colloidal silicon dioxide, magnesium stearate, sodium starch glycolate and coating powder\". Names only, no quantities. The Chinese name is kept beside the English one because the insert is Chinese. Functions are the tool’s own excipient-reference entries with all functions kept; no Handbook edition or monograph is claimed."
     },
     "physical": {
      "v": {
       "text": "黄色片、糖衣片或薄膜衣片，除去包衣后显黄色 - yellow tablets, sugar-coated or film-coated, yellow once the coat is removed",
       "colour": "yellow (core and coat)",
       "coat": "sugar-coated or film-coated"
      },
      "src": "nmpa--berberine-combo",
      "note": "Section [性状] of the approved insert."
     },
     "packaging": {
      "v": "铝塑包装或塑料瓶包装，15 片/板/盒或 100 片/瓶 - aluminium-plastic blister packs, 15 tablets per blister in a carton, or plastic bottles of 100 tablets",
      "src": "nmpa--berberine-combo",
      "note": "Section [包装] of the approved insert."
     },
     "shelfLife": {
      "v": "36 个月 (36 months)",
      "src": "nmpa--berberine-combo",
      "note": "Section [有效期] of the approved insert."
     },
     "storage": {
      "v": "遮光，密封保存 - protect from light, store sealed",
      "src": "nmpa--berberine-combo",
      "note": "Section [贮藏] of the approved insert."
     },
     "dissolution": {
      "v": null,
      "reason": "No method in either database."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     },
     "supplementComposition": {
      "v": [
       {
        "n": "calcium hydrogen phosphate dihydrate"
       },
       {
        "n": "Carnauba Wax"
       },
       {
        "n": "colloidal anhydrous silica"
       },
       {
        "n": "croscarmellose sodium"
       },
       {
        "n": "crospovidone"
       },
       {
        "n": "glyceryl mono and dicaprylocaprate"
       },
       {
        "n": "iron oxide red"
       },
       {
        "n": "magnesium stearate"
       },
       {
        "n": "maltodextrin"
       },
       {
        "n": "microcrystalline cellulose"
       },
       {
        "n": "polyvinyl alcohol"
       },
       {
        "n": "povidone"
       },
       {
        "n": "purified talc"
       },
       {
        "n": "sodium lauryl sulfate"
       },
       {
        "n": "titanium dioxide"
       }
      ],
      "src": "tga-artg",
      "note": "Excipients of a registered SUPPLEMENT, verbatim from the ARTG public summary for 534225, in the order the register prints them. Not a reference-product composition and not an approved medicine. Names only, no quantities."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Berberine is a supplement ingredient, not an approved medicine in the US, the UK or the EU central register; the Egyptian register holds it only inside one herbal combination (Adjuventa, 100 mg stem dry extract).",
     "Salt: the reference product is the hydrochloride, which matches this record. The Australian ARTG products and the Egyptian herbal product are Berberis extracts and are kept only as registered supplements, not as composition matches.",
     "Strength: the Chinese approval found is 0.1 g. A 25 mg approval from the same manufacturer exists (H37022448). No approved berberine hydrochloride tablet at 300 mg or 500 mg was found in any register checked, so those records are matched by composition, not by strength."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Berberine chloride ; Red yeast rice ; Morus alba extract ; Policosanol and the claim is 320; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "China",
     "regulator": "National Medical Products Administration (NMPA), China",
     "product": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "holder": "山东新华制药股份有限公司 (Shandong Xinhua Pharmaceutical Co., Ltd), Zibo, Shandong",
      "strength": "0.1 g berberine hydrochloride per tablet",
      "form": "片剂 (糖衣片、薄膜衣片) - tablet, sugar-coated or film-coated; oral",
      "activeIngredient": "berberine hydrochloride (盐酸小檗碱)",
      "approvalNumber": "国药准字 H37022447",
      "approvalType": "NMPA drug approval (chemical drug); Class A OTC (甲类非处方药)",
      "approvalDate": "insert first approved 2007.04.06, revised 2010.10.01 and 2015.12.01; current registration record dated 2025-02-17 (one listing gives 2015-03-20 for the same number)",
      "standard": "Chinese Pharmacopoeia 2015 edition, Part II",
      "status": "approved and listed (approval valid)",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/665f8a9f-68cc-49ef-88ee-b4173d93c0a4.pdf",
      "sourceType": "the manufacturer’s approved package insert, published on the manufacturer’s own site",
      "recordUrl": "https://yaopiwen.com/drug/%E5%B1%B1%E4%B8%9C%E6%96%B0%E5%8D%8E%E5%88%B6%E8%8D%AF%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8-%E7%9B%90%E9%85%B8%E5%B0%8F%E6%AA%97%E7%A2%B1%E7%89%87-%E5%9B%BD%E8%8D%AF%E5%87%86%E5%AD%97H37022447.html",
      "recordNote": "the approval-number record above reproduces the NMPA database entry (product category, dosage form, strength, MAH, national drug codes), retrieved 2026-12-25",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "China approves berberine hydrochloride as a medicine, and this is a plain single-ingredient berberine hydrochloride tablet whose approved insert prints the excipient list. It is the only reference found at the salt this record uses. Egypt approves no berberine medicine. The other markets are recorded in the 'checked elsewhere' block below, each line with the source it came from, and the Orange Book file behind the US line is listed with its read date among this record's sources. Where a register could not be queried, that block says so instead of claiming an absence.",
     "alsoApproved": {
      "tradeName": "盐酸小檗碱片 / Berberine Hydrochloride Tablets",
      "strength": "25 mg per tablet",
      "approvalNumber": "国药准字 H37022448",
      "holder": "same manufacturer",
      "excipientsVerbatimZh": "淀粉、羟丙甲纤维素、微粉硅胶、硬脂酸镁、蔗糖、滑石粉、糊精，色素：柠檬黄",
      "sourceUrl": "https://www.xhzy.com/YPSMS/2025-04-17/a59c1706-8d7d-482d-808c-87d894e68d9d.pdf",
      "retrieved": "2026-12-25"
     },
     "checkedElsewhere": {
      "unitedStates": "no FDA-approved berberine (Orange Book zero rows; Drugs@FDA zero applications)",
      "unitedKingdom": "no UK licensed product (emc search) and no traditional herbal registration (MHRA THR list, 29 October 2026)",
      "europeanUnion": "the EMA centrally authorised list could not be queried from here; no claim is made beyond the national registers checked",
      "egypt": "no berberine product in the human pharmaceutical register; one herbal combination (Adjuventa) only"
     },
     "note": "Foreign reference, not an Egyptian registration. This is an approved medicine in China, not a supplement: the approval number is an NMPA chemical-drug approval and the insert carries the Chinese Pharmacopoeia standard.",
     "india": {
      "result": "no usable reference",
      "pharmacopoeia": "the Indian Pharmacopoeia Commission catalogue lists a Berberine CHLORIDE reference standard (IPRS lot 18/17) and no berberine hydrochloride monograph entry was found, so the premise that the hydrochloride is in the IP is not confirmed",
      "products": "berberine hydrochloride 500 mg tablets are marketed in India (for example Berbeshine, Akumentis Healthcare; I-Berine 500 mg, Ilac Healthcare) but no approved package insert or licence record publishing the excipients was found, and a pharmacy listing is not an official record, so nothing was taken from them",
      "sourceUrl": "https://ipc.gov.in/shop/index.php?route=product/search&search=berberine",
      "retrieved": "2026-12-25"
     }
    },
    "supplementRef": {
     "isRegisteredSupplement": true,
     "isApprovedMedicine": false,
     "warning": "Registered supplement, not an approved medicine. Berberine is not an approved drug in the US, the UK or Egypt, so this is not a reference product in the regulatory sense used for the other records, and nothing here should be read as an approval.",
     "register": "Therapeutic Goods Administration (TGA), Australian Register of Therapeutic Goods (ARTG): listed medicine",
     "product": {
      "tradeName": "Swisse Ultispan High Strength Berberine",
      "sponsor": "Swisse Wellness Pty Ltd, Collingwood, Victoria, Australia",
      "artgId": "534225",
      "registrationNumber": "ARTG ID 534225 (licence category LI, listed medicine)",
      "artgStartDate": "3 December 2026",
      "status": "Active",
      "market": "Australia",
      "dosageForm": "Tablet, film coated",
      "route": "Oral",
      "activeIngredient": "Berberis vulgaris root extract dry concentrate 625 mg, equivalent to 6.88 g of Berberis vulgaris (dry)",
      "berberineForm": "Berberis vulgaris root dry extract (a botanical extract, not berberine hydrochloride); the register states no berberine content for it",
      "sourceUrl": "https://www.tga.gov.au/resources/artg/534225",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=534225&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25"
     },
     "excipientsVerbatim": [
      "calcium hydrogen phosphate dihydrate",
      "Carnauba Wax",
      "colloidal anhydrous silica",
      "croscarmellose sodium",
      "crospovidone",
      "glyceryl mono and dicaprylocaprate",
      "iron oxide red",
      "magnesium stearate",
      "maltodextrin",
      "microcrystalline cellulose",
      "polyvinyl alcohol",
      "povidone",
      "purified talc",
      "sodium lauryl sulfate",
      "titanium dioxide"
     ],
     "excipientsNote": "Copied verbatim from the “Other Ingredients (Excipients)” list of the ARTG public summary PDF for 534225, produced 25.12.2026. The register prints names only, no quantities, and does not say which excipient sits in the core and which in the film coat.",
     "alsoRegistered": {
      "tradeName": "Caruso's BERBERINE 500",
      "sponsor": "Caruso's Natural Health Pty Ltd",
      "artgId": "430001",
      "registrationNumber": "ARTG ID 430001 (licence category LI, listed medicine)",
      "artgStartDate": "6 December 2023",
      "dosageForm": "Tablet, film coated",
      "activeIngredient": "Berberis aristata root extract dry concentrate 1000 mg, equivalent to 90 g of Berberis aristata (dry)",
      "excipientsVerbatim": [
       "calcium hydrogen phosphate dihydrate",
       "Carnauba Wax",
       "colloidal anhydrous silica",
       "croscarmellose sodium",
       "crospovidone",
       "hypromellose",
       "macrogol 400",
       "macrogol 8000",
       "magnesium stearate",
       "microcrystalline cellulose",
       "povidone"
      ],
      "sourceUrl": "https://www.tga.gov.au/resources/artg/430001",
      "summaryPdfUrl": "https://www.ebs.tga.gov.au/servlet/xmlmillr6?dbid=ebs/PublicHTML/pdfStore.nsf&docid=430001&agid=(PrintDetailsPublic)&actionid=1",
      "retrieved": "2026-12-25",
      "note": "Second registered option, kept because it is also a single-active film-coated tablet with a full excipient list published by the register."
     },
     "egyptHerbalRegister": {
      "tradeName": "Adjuventa",
      "registrationNumber": "505H/2026",
      "register": "Egyptian Drug Authority, Herbal Medicine register",
      "applicant": "Majestic Biopharma",
      "dosageForm": "Hard gelatin capsules, oral",
      "status": "Valid",
      "composition": "LICORICE 200 mg; ALOE 100 mg; berberine stem dry extract 100 mg; BISMUTH CITRATE 120 mg",
      "shelfLife": "24 months",
      "packs": "Carton box containing 1, 2 or 3 (Al/PVC) strips of 10 hard gelatin capsules",
      "physical": "H.G.C size 00, opaque blue cap and white body, containing off-white to light gray powder",
      "excipients": null,
      "excipientsNote": "The EDA record carries no leaflet attachment and the register prints no excipient list, so this registered Egyptian herbal product has no published composition beyond its four active ingredients.",
      "sourceUrl": "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
      "retrieved": "2026-12-25",
      "note": "Registered Egyptian herbal product and the only Egyptian registration containing berberine, but it is a four-active combination, so it is recorded as the Egyptian registered option, not as a berberine reference."
     },
     "pharmacopoeia": {
      "source": "Chinese Pharmacopoeia, Part II, monograph “Berberine Hydrochloride” (盐酸小檗碱), item 1435 in the 2020 edition; also carried in the 2025 edition",
      "content": "Yellow crystalline powder; C20H18ClNO4 as the dihydrate, 5,6-dihydro-9,10-dimethoxybenzo[g]-1,3-benzodioxolo[5,6-a]quinolizinium chloride dihydrate; assay not less than 97.0% (extracted) or 98.0% (synthetic) calculated on the anhydrous basis",
      "status": "Specification source only. It is a monograph for the API, not a product composition, and it is not a marketing authorisation.",
      "readFrom": "a secondary reproduction of the monograph text (antpedia, https://www.antpedia.com/?action-pharmdetail-id-3705=), not from the official Pharmacopoeia",
      "retrieved": "2026-12-25"
     },
     "notUsed": {
      "unitedStates": "The United States has no supplement registration or approval: a US Supplement Facts label is not a regulatory reference, so none is used. For the record, a US single-ingredient berberine hydrochloride product with a full published label was found (Nutricost Berberine 1,200 mg, berberine hydrochloride 1,200 mg per 2 capsules, other ingredients hypromellose, silica, olive oil, magnesium stearate, microcrystalline cellulose; NIH Dietary Supplement Label Database entry 316999, retrieved 2026-12-25) and is deliberately not used here."
     },
     "status": "secondary: kept because the register publishes a full composition, but the primary reference for this record is the Chinese approved medicine in ref.foreignRef, which matches the berberine hydrochloride salt this record uses"
    }
   }
  },
  "metronidazole-200": {
   "state": "foreign_reference",
   "api": "Metronidazole 200 mg (reference batch formula)",
   "strength": "see ref",
   "finding": "No metronidazole 200 mg tablet is registered in Egypt: the register's metronidazole products are 250 and 500 mg tablets, suspensions, infusions, gels and creams. Outside Egypt the reference product at this strength is Flagyl 200mg Tablets, the originator brand, authorised in Ireland (PA0540/100/007) and now listed by the HPRA among withdrawn medicines. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://assets.hpra.ie/products/Human/18030/Licence_PA0540-100-007_18042023123241.pdf"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No 200 mg metronidazole tablet is registered. The generic-name search for 'METRONIDAZOLE' (37 human-pharmaceutical products) contains no 200 mg tablet; 200 mg appears only as an oral suspension (Metronidazole-ATCO Pharma, 200 mg/5 mL) and as a strength inside combination products. Oral tablets are registered at 250 mg and 500 mg only.",
     "queries": [
      "generic=METRONIDAZOLE (37 rows)"
     ],
     "src": "eda-register--metronidazole-200"
    },
    "usRld": {
     "state": "none",
     "finding": "No US 200 mg metronidazole tablet. The oral tablet RLD is FLAGYL 250MG and 500MG (PFIZER, N012623, DISCN); the capsule RLD is 375 mg. Nothing at 200 mg in either form.",
     "src": "ob--metronidazole-200"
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
      "src": "eda-register--metronidazole-200"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Calcium hydrogen phosphate dihydrate",
        "f": "Diluent",
        "fs": "excref",
        "fn": "Dibasic calcium phosphate dihydrate"
       },
       {
        "n": "Maize starch",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref"
       },
       {
        "n": "Povidone",
        "f": "Binder; Polymer / binder / film",
        "fs": "excref",
        "fn": "Povidone (PVP)"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "Macrogol 400",
        "f": "Solubiliser / base",
        "fs": "excref",
        "fn": "Polyethylene glycol 400"
       }
      ],
      "src": "hpra--metronidazole-200",
      "note": "Section 6.1 of the HPRA SmPC for Flagyl 200mg Tablets. Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept; no Handbook edition or monograph is claimed."
     },
     "physical": {
      "v": {
       "text": "White to off-white circular biconvex, film-coated tablet impressed ‘Flagyl 200’ on one side, plain on the reverse",
       "shape": "circular, biconvex",
       "colour": "white to off-white",
       "imprint": "Flagyl 200",
       "coat": "film-coated"
      },
      "src": "hpra--metronidazole-200",
      "note": "Section 3 of the HPRA SmPC. Note the tool’s own coat line calls this record an uncoated tablet; the reference product is film-coated, and the difference is recorded rather than copied."
     },
     "packaging": {
      "v": "White PVDC-coated UPVC/aluminium foil strip packs of 21 tablets; HDPE containers of 250 tablets",
      "src": "hpra--metronidazole-200"
     },
     "shelfLife": {
      "v": "3 years",
      "src": "hpra--metronidazole-200",
      "note": "Section 6.3 of the HPRA SmPC."
     },
     "storage": {
      "v": "Store below 30 °C in the original packaging (protect from light)",
      "src": "hpra--metronidazole-200"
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
    "conflictState": "disagree",
    "conflicts": [
     "This record is a 200 mg reference-batch formula, a strength that neither Egypt nor the US registers as a tablet. The record therefore has a dissolution method and no product.",
     "Form: the record’s coat line says no coat, an uncoated tablet; the reference product Flagyl 200 mg is film-coated. Both are recorded; the reference is not edited to match the record."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Metronidazole and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "Ireland",
     "regulator": "Health Products Regulatory Authority (HPRA), Ireland",
     "product": {
      "tradeName": "Flagyl 200mg Tablets",
      "holder": "Sanofi-Aventis Ireland Limited T/A SANOFI",
      "strength": "200 mg metronidazole per tablet",
      "form": "Film-coated tablet",
      "activeIngredient": "metronidazole (no salt)",
      "approvalNumber": "PA0540/100/007",
      "approvalType": "national marketing authorisation (Ireland)",
      "status": "listed by the HPRA under withdrawn medicines; the SmPC remains published",
      "sourceUrl": "https://assets.hpra.ie/products/Human/18030/Licence_PA0540-100-007_18042023123241.pdf",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "Flagyl is the originator metronidazole brand and this is its 200 mg tablet, the same strength as this record. No Egyptian or US product exists at 200 mg.",
     "note": "Foreign reference, not an Egyptian registration. The product is withdrawn in Ireland, which is recorded rather than hidden."
    }
   }
  },
  "metronidazole-50ec": {
   "state": "none",
   "api": "Metronidazole 50 mg (enteric-coated pellet capsule)",
   "strength": "see ref",
   "finding": "No metronidazole enteric-coated pellet capsule is registered at any strength. The 37 metronidazole products in the human-pharmaceutical register include hard gelatin capsules only as combination products (bismuth/tetracycline quadruple therapy), never as a single-ingredient enteric-coated pellet capsule.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No metronidazole enteric-coated pellet capsule is registered at any strength. The 37 metronidazole products in the human-pharmaceutical register include hard gelatin capsules only as combination products (bismuth/tetracycline quadruple therapy), never as a single-ingredient enteric-coated pellet capsule.",
     "queries": [
      "generic=METRONIDAZOLE (37 rows)"
     ],
     "src": "eda-register--metronidazole-50ec"
    },
    "usRld": {
     "state": "none",
     "finding": "No US product of this form. The oral capsule RLD is FLAGYL 375MG CAPSULE (PFIZER, N020334, May 3 1995), which is an immediate-release capsule, not enteric-coated pellets.",
     "src": "ob--metronidazole-50ec"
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
       "US: the openFDA drug listing, read in full on 27 December 2026, carries 205 metronidazole products and none of them is an enteric-coated pellet capsule at any strength"
      ],
      "src": "eda-register--metronidazole-50ec"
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
    },
    "foreignRef": {
     "found": false,
     "whatWasLookedFor": "a metronidazole 50 mg enteric-coated pellet capsule, as approved by any regulator",
     "checked": [
      {
       "source": "EDA register (Egypt)",
       "result": "no metronidazole enteric-coated pellet capsule at any strength; the 37 metronidazole products are tablets, suspensions, infusions, gels and creams"
      },
      {
       "source": "FDA Orange Book and Drugs@FDA",
       "result": "the only metronidazole capsule is Flagyl 375 mg (NDA 020334), a different strength and not enteric-coated pellets; no 50 mg capsule"
      },
      {
       "source": "emc (UK licensed products)",
       "result": "metronidazole products are tablets, suspensions, gels, cream and infusion; no enteric-coated pellet capsule"
      }
     ],
     "conclusion": "No reference product exists at 50 mg in enteric-coated pellet form in any register checked. The record keeps its empty fields with their reasons rather than borrowing a tablet reference, which would describe a different dosage form.",
     "registeredInEgypt": false
    }
   }
  },
  "paracetamol": {
   "state": "found",
   "api": "Paracetamol",
   "strengthRequested": "500 mg",
   "trade": "Panadol 500 mg",
   "strength": "500.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Alexandria Co. For Pharmaceuticals and Chemical Industries",
   "licensor": [
    "GLAXO SMITHKLINE CONSUMER HEALTH-IRELAND (IRELAND)"
   ],
   "reg": "27330",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "US Tylenol Extra Strength label, section Inactive ingredients (the Egyptian Panadol leaflet is a scan)",
     "items": [
      "Carnauba wax",
      "Corn starch",
      "FD&C Red No. 40 aluminium lake",
      "Hypromellose",
      "Magnesium stearate",
      "Modified starch",
      "Polyethylene glycol",
      "Powdered cellulose",
      "Pregelatinised starch",
      "Propylene glycol",
      "Shellac",
      "Sodium starch glycolate",
      "Titanium dioxide"
     ]
    }
   ],
   "excipNote": "Not from the Egyptian leaflet: that PDF is a scan with an empty text layer. This list is the US Tylenol Extra Strength 500 mg label, recorded in ref.fields.qualitativeComposition with its source.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/178788224_231131653202388.pdf",
   "retrieved": "2026-12-24",
   "caution": "Prices at retrieval: 1 strip of 6 tablets 1.75 EGP, 2 strips of 12 13.50 EGP. The leaflet PDF is a scan with an empty text layer, so nothing here comes from it.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/178788224_231131653202388.pdf",
     "note": "Prices at retrieval: 1 strip of 6 tablets 1.75 EGP, 2 strips of 12 13.50 EGP. The leaflet PDF is a scan with an empty text layer, so nothing here comes from it."
    },
    "usRld": {
     "state": "none",
     "finding": "The Orange Book has no 500 mg immediate-release acetaminophen tablet. OTC monograph acetaminophen products are not listed as RLDs; the only oral-tablet entry in the file is a 650 mg extended-release product, a different strength and release type, so it is not this record\u2019s reference and is not named here. No RLD or TE code can be claimed for a 500 mg immediate-release tablet.",
     "src": "ob--paracetamol"
    },
    "label": {
     "state": "found",
     "title": "Tylenol Extra Strength (acetaminophen) 500 mg tablet, film coated",
     "labeler": "KENVUE BRANDS LLC",
     "setid": "103d109d-f520-409c-8da2-eb6b0fbec891",
     "published": "2026-07-24",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=103d109d-f520-409c-8da2-eb6b0fbec891",
     "src": "dailymed--paracetamol",
     "note": "An OTC Drug Facts label, not a prescription label: it has no section 3 or section 16, so packaging and storage cannot be read from it."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet--paracetamol"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Panadol range): 500 mg film-coated tablets (plain, Advance, and Extra with 65 mg caffeine); Panadol Joint 665 mg extended-release; 120 mg/5 mL infant suspension",
       "US: 500 mg caplets (Extra Strength); 650 mg extended-release tablet"
      ],
      "src": "eda-register--paracetamol"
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
      "src": "dailymed--paracetamol",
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
      "src": "eda-register--paracetamol",
      "note": "From the register's Physical Characters field for Panadol 500 mg, which is more specific than anything in the scan."
     },
     "packaging": {
      "v": "Carton box containing 2 Al/opaque PVC strips of 12 film-coated tablets, or one Al/opaque PVC strip of 6 tablets with the leaflet",
      "src": "eda-register--paracetamol"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--paracetamol",
      "note": "The register's Shelf Life field. The leaflet could not be read (scan)."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register--paracetamol"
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
    "conflictState": "disagree",
    "conflicts": [
     "Appearance differs between markets: the Egyptian product is white with PANADOL debossed; the US Tylenol Extra Strength 500 mg is a red/other-coloured caplet with FD&C Red No. 40 in its composition. Nothing is interchangeable between the two lists."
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
   "api": "Ibuprofen",
   "strengthRequested": "200 mg",
   "trade": "Brufen 200 mg",
   "strength": "200.000 mg",
   "form": "Sugar Coated Tablets",
   "applicant": "Kahira Pharmaceuticals and Chemical Industries; Gypto Pharma",
   "licensor": [
    "Abbott Laboratories (Pakistan) Limited, Landhi, Opposite Radio Pakistan, Transmission Centre, Hyderabad Road Landhi, Karachi West (PAKISTAN)"
   ],
   "reg": "17140",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet, section 6.1",
     "items": [
      "Maize starch",
      "Magnesium stearate",
      "Acacia",
      "Sucrose",
      "Calcium sulphate",
      "Sodium carboxymethylcellulose",
      "Opalux pink",
      "Hard paraffin",
      "Talc"
     ]
    }
   ],
   "excipNote": "Copied from section 6.1 of the EDA-approved leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/5449884_169124572026348.pdf",
   "retrieved": "2026-12-24",
   "caution": "Prices at retrieval: 1 strip of 10 tablets 16.00 EGP, 1 strip of 15 23.00 EGP.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/5449884_169124572026348.pdf",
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
     "src": "ob--ibuprofen"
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
      "src": "eda-leaflet--ibuprofen"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Brufen range): 200 mg and 400 mg sugar-coated tablets, 600 mg film-coated tablets and effervescent granules, 800 mg modified-release tablets",
       "US: Advil 200 mg tablets and caplets; prescription ibuprofen 400, 600 and 800 mg tablets (all DISCN in the Orange Book)"
      ],
      "src": "eda-register--ibuprofen"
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
      "src": "eda-leaflet--ibuprofen",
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
      "src": "eda-leaflet--ibuprofen",
      "note": "Leaflet and register agree word for word; no imprint is stated for this strength."
     },
     "packaging": {
      "v": "Carton box containing 3 strips (colourless transparent PVC/Al) of 10 tablets with the leaflet; a 100-strip tender pack also exists",
      "src": "eda-register--ibuprofen"
     },
     "shelfLife": {
      "v": "3 years (36 months)",
      "src": "eda-leaflet--ibuprofen",
      "note": "Leaflet section 6.3 says 3 years; the register's Shelf Life field says 36 months. They agree."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, away from light, in a dry place",
      "src": "eda-leaflet--ibuprofen"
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
    "conflictState": "disagree",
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
   "api": "Diclofenac sodium",
   "strengthRequested": "50 mg",
   "trade": "Voltaren",
   "strength": "50.000 mg",
   "form": "Enteric Coated Tablet",
   "applicant": "Novartis Pharma (Egypt)",
   "licensor": [
    "Novartis Pharma Schweiz AG , 6343 Risch, Switzerland Subsidiary of Novartis Pharma AG Lichtstrasse 35-4056 Basel (SWITZERLAND)"
   ],
   "reg": "18722",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet, section 6.1",
     "items": [
      "Maize starch",
      "Lactose monohydrate",
      "Sodium starch glycolate type A",
      "Microcrystalline cellulose",
      "Colloidal anhydrous silica",
      "Povidone K30",
      "Magnesium stearate",
      "Hypromellose",
      "Talc",
      "Iron oxide yellow",
      "Titanium dioxide",
      "Macrogolglycerol hydroxystearate",
      "Iron oxide red",
      "Methacrylic acid - ethyl acrylate copolymer (1:1) dispersion 30%",
      "Macrogol 8000",
      "Silicone antifoam emulsion SE 2"
     ]
    }
   ],
   "excipNote": "Copied from section 6.1 of the EDA-approved leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/24660750_101491392026735.pdf",
   "retrieved": "2026-12-24",
   "caution": "Two attachments: the professional leaflet and the patient leaflet (24660750_2612257212025951.pdf). Price at retrieval: 1 strip of 10 tablets 24.00 EGP. The leaflet states 4.16 mg sodium per 50 mg enteric-coated tablet.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/24660750_101491392026735.pdf",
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
     "src": "ob--diclofenac",
     "note": "The 25 mg and 75 mg delayed-release tablets are also RLD Yes and DISCN."
    },
    "label": {
     "state": "not_used",
     "title": "Diclofenac Sodium D/R (diclofenac sodium) tablet, delayed release",
     "labeler": "DIRECT_RX (repackager)",
     "setid": "32b988ec-61f9-603f-e054-00144ff88e88",
     "published": "2023-04-03",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=32b988ec-61f9-603f-e054-00144ff88e88",
     "src": "dailymed",
     "note": "A repackager’s copy of a diclofenac sodium delayed-release tablet label. It was never the source of this record’s fields, which come from the Egyptian originator’s EDA leaflet and register page, and it is marked so it cannot be mistaken for the reference.",
     "usedForFields": false
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Enteric-coated (delayed-release) tablet, oral",
      "src": "eda-leaflet--diclofenac"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Voltaren): 50 mg enteric-coated tablets; 100 mg sustained-release tablets; 75 mg/3 mL injection; 25 and 100 mg suppositories; topical emulgel",
       "US: Voltaren 25, 50 and 75 mg delayed-release tablets (all DISCN); Voltaren-XR 100 mg"
      ],
      "src": "eda-register--diclofenac"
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
      "src": "eda-leaflet--diclofenac",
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
      "src": "eda-register--diclofenac"
     },
     "packaging": {
      "v": "Carton box containing 2 strips (Al/transparent PVC/PE/PVDC) of 10 tablets with the leaflet",
      "src": "eda-register--diclofenac"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register--diclofenac"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, away from heat and humidity",
      "src": "eda-register--diclofenac"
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
    "conflictState": "disagree",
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
   "state": "foreign_reference",
   "api": "Hydrochlorothiazide",
   "strength": "see ref",
   "finding": "No single-ingredient hydrochlorothiazide product is registered in Egypt, so the reference is a US one. The Orange Book names HYDROCHLOROTHIAZIDE (IVAX SUB TEVA PHARMS) 25 mg tablets, ANDA 083177, as the reference listed drug, and the label in this record is that application holder’s own. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No single-ingredient hydrochlorothiazide product is registered in Egypt. The generic-name search returned 50 products and every one is a fixed combination (with valsartan, olmesartan, amlodipine, bisoprolol, losartan, telmisartan or candesartan) at 12.5 or 25 mg. A trade search for 'Esidrex', the originator brand, returned no rows. So there is no Egyptian monotherapy product to use as a reference.",
     "queries": [
      "generic=HYDROCHLOROTHIAZIDE (50 rows, all combinations)",
      "trade=Esidrex (0 rows)"
     ],
     "src": "eda-register--hctz"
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
     "src": "ob--hctz",
     "note": "Two RLD rows exist for the 25 mg tablet: this generic (A083177) and HYDRODIURIL 25MG (MERCK, N011835, DISCN). The brand is discontinued while the generic row is the active RLD, which is unusual and worth knowing before citing either as 'the' reference."
    },
    "label": {
     "state": "found",
     "title": "Hydrochlorothiazide Tablets, USP (Rx only)",
     "labeler": "TEVA PHARMACEUTICALS, INC.",
     "setid": "7e03988e-4bc3-4a68-a69c-dab2d568006a",
     "published": "2026-12-14",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7e03988e-4bc3-4a68-a69c-dab2d568006a",
     "src": "dailymed--hctz",
     "note": "Manufactured by Teva Czech Industries; this is the label of the RLD applicant's product."
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed--hctz"
     },
     "availableStrengths": {
      "v": [
       "Egypt: none as monotherapy; 12.5 and 25 mg only inside fixed combinations",
       "US: 12.5, 25 and 50 mg tablets"
      ],
      "src": "eda-register--hctz"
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
      "src": "dailymed--hctz",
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
      "src": "dailymed--hctz"
     },
     "packaging": {
      "v": "US: bottles of 100 (NDC 0480-3445-01) and 1000 (NDC 0480-3445-10)",
      "src": "dailymed--hctz"
     },
     "shelfLife": {
      "v": null,
      "reason": "The DailyMed label states no shelf life and no Egyptian product exists to have a leaflet."
     },
     "storage": {
      "v": "Store at 20-25 C (68-77 F)",
      "src": "dailymed--hctz"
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
    "conflictState": "one-source",
    "conflicts": [
     "No Egyptian counterpart at all: every Egyptian hydrochlorothiazide product is a combination, so a monotherapy reference for this record exists only in the US."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Hydrochlorothiazide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "Hydrochlorothiazide Tablets, USP",
      "holder": "Teva Pharmaceuticals, Inc. (application held by IVAX SUB TEVA PHARMS)",
      "strength": "25 mg",
      "form": "Tablet, oral",
      "activeIngredient": "hydrochlorothiazide",
      "approvalNumber": "ANDA 083177",
      "approvalType": "abbreviated new drug application (FDA), reference listed drug",
      "status": "prescription, marketed; the Orange Book marks this product RLD Yes, TE code AA",
      "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7e03988e-4bc3-4a68-a69c-dab2d568006a",
      "retrieved": "2026-12-24"
     },
     "whyThisProduct": "For hydrochlorothiazide 25 mg tablets the reference listed drug is this ANDA product: no originator brand remains on the US market, so the RLD holder’s own label is the regulator record.",
     "note": "Foreign reference, not an Egyptian registration. This is a reference listed drug, not an originator brand; the distinction is stated rather than smoothed over."
    }
   }
  },
  "azithromycin": {
   "state": "found",
   "api": "Azithromycin dihydrate",
   "strengthRequested": "500 mg",
   "trade": "Zithromax",
   "strength": "500.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Haupt Pharma Latina S.r.l (ITALY)",
   "licensor": [
    "Pfizer Italia s.r.l, Via Isonzo, 71-04100 Latina (ITALY)"
   ],
   "reg": "34464",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet, section 6.1",
     "items": [
      "Pregelatinised starch",
      "Calcium phosphate dibasic anhydrous",
      "Carmellose sodium",
      "Magnesium stearate",
      "Sodium lauryl sulphate 90/10 blend",
      "Purified water",
      "Titanium dioxide",
      "Lactose (in the coating)",
      "Hypromellose",
      "Triacetin"
     ]
    }
   ],
   "excipNote": "Copied from section 6.1 of the EDA-approved leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/35263181184_3141123162026329.pdf",
   "retrieved": "2026-12-24",
   "caution": "Applicant is Pfizer Biopharmaceuticals Egypt LLC. Storage site is an Egyptian logistics company. Price at retrieval: 1 blister of 3 tablets 160.00 EGP. The leaflet is an EDA translation of the Italian SmPC. EDA route field says I.V. infusion for a tablet record.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/35263181184_3141123162026329.pdf",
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
     "src": "ob--azithromycin",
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
      "src": "eda-leaflet--azithromycin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Zithromax 500 mg film-coated tablets; 200 mg/5 mL powder for oral suspension; 500 mg powder for injection",
       "US: Zithromax 250 and 500 mg tablets; 600 mg tablet (DISCN); oral suspension 100 and 200 mg/5 mL; injection"
      ],
      "src": "eda-register--azithromycin"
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
        "fr": "the tool's excipient reference records no entry for this blend"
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
      "src": "eda-leaflet--azithromycin",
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
      "src": "eda-leaflet--azithromycin",
      "note": "Leaflet section 3 and the register's Physical Characters field agree."
     },
     "packaging": {
      "v": "Carton box containing one opaque PVC/aluminium foil blister of 3 film-coated tablets with the leaflet",
      "src": "eda-leaflet--azithromycin"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--azithromycin",
      "note": "The register's Shelf Life field. The leaflet's section 6.3 gives no number, only the EXP-date wording."
     },
     "storage": {
      "v": "Store below 30 C",
      "src": "eda-leaflet--azithromycin"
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
    "conflictState": "disagree",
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
   "api": "Cholecalciferol (vitamin D3)",
   "strengthRequested": "1000 IU",
   "trade": "Cholecalcital 1000 IU",
   "strength": "1000.000 I.U.",
   "form": "Film Coated Tablets",
   "applicant": "Multicare Egypt for Pharmaceutical Industries",
   "licensor": [
    "Multicare Egypt for Pharmaceutical Industries (EGYPT)"
   ],
   "reg": "35769",
   "regType": "Local",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/235484-Cholecalcital%201000%20IU.pdf",
   "retrieved": "2026-12-24",
   "caution": "This is a local product, not an originator brand: no vitamin D3 1000 IU originator is registered in Egypt. Price at retrieval: 1 strip of 10 tablets 11.00 EGP. The leaflet PDF is a scan with an empty text layer.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/235484-Cholecalcital%201000%20IU.pdf",
     "note": "This is a local product, not an originator brand: no vitamin D3 1000 IU originator is registered in Egypt. Price at retrieval: 1 strip of 10 tablets 11.00 EGP. The leaflet PDF is a scan with an empty text layer."
    },
    "usRld": {
     "state": "none",
     "finding": "No Orange Book entry: the products file has no cholecalciferol ingredient rows at all, because vitamin D3 products are dietary supplements or OTC monograph products rather than approved NDAs/ANDAs.",
     "src": "ob--vitamind3"
    },
    "label": {
     "state": "none",
     "finding": "No drug label to use. DailyMed returns 235 cholecalciferol hits, all multivitamin products or dietary-supplement labels; none is a cholecalciferol 1000 IU finished drug product.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-register--vitamind3"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 1000 IU film-coated tablets (Multicare); 50000 IU tablets; 4000 IU tablets (Borg); 5000 and 10000 IU soft capsules (Marcyrl); oral drops and 100000 to 300000 IU injections from several makers",
       "US: the openFDA drug listing, queried 27 December 2026, carries cholecalciferol products at 1000 IU and every one of them is marked unapproved drug other, so none is an approved application"
      ],
      "src": "eda-register--vitamind3"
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
      "src": "eda-register--vitamind3"
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 Al/Al strips of 10 film-coated tablets with the leaflet",
      "src": "eda-register--vitamind3"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register--vitamind3"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place, protected from light",
      "src": "eda-register--vitamind3"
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
    "conflictState": "one-source",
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
   "api": "Amlodipine besylate",
   "strengthRequested": "5 mg",
   "trade": "Norvasc",
   "strength": "5.000 mg",
   "form": "Tablets",
   "applicant": "Viatris Egypt",
   "licensor": [
    "UPJOHN UK LIMITED,Ramsgate Road,Sandwich,Kent,CT 13 9NJ (UNITED KINGDOM)"
   ],
   "reg": "23114",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Microcrystalline cellulose",
      "Dibasic calcium phosphate anhydrous",
      "Sodium starch glycolate",
      "Magnesium stearate"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/9401016_410101519202364.pdf",
   "retrieved": "2026-12-24",
   "caution": "Prices at retrieval: 1 blister of 10 tablets 54.00 EGP. A second attachment is the patient leaflet.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/9401016_410101519202364.pdf",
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
     "src": "ob--amlodipine",
     "note": "2.5 and 10 mg are the same application; 10 mg is RS Yes."
    },
    "label": {
     "state": "found",
     "title": "NORVASC (amlodipine besylate) tablet",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "7367289c-b0b0-466a-83e2-558e2985c29f",
     "published": "2025-12-10",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7367289c-b0b0-466a-83e2-558e2985c29f",
     "src": "dailymed--amlodipine"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "eda-register--amlodipine"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Norvasc 5 mg and 10 mg tablets; Norvasc Val 5/160 and 10/160 mg combinations (all Viatris Egypt)",
       "US: Norvasc 2.5, 5 and 10 mg tablets"
      ],
      "src": "eda-register--amlodipine"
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
      "src": "dailymed--amlodipine",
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
      "src": "eda-register--amlodipine",
      "note": "The US 5 mg tablet is a white elongated octagon engraved NORVASC and 5; the Egyptian tablet carries the older VLE/NVC 5 marking. Both are recorded, the Egyptian one in the field."
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 blisters (Al/opaque PVC/PVDC) of 10 tablets with the leaflet",
      "src": "eda-register--amlodipine"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--amlodipine"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C in a dry place",
      "src": "eda-register--amlodipine"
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
    "conflictState": "disagree",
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
   "api": "Cefixime",
   "strengthRequested": "200 mg",
   "trade": "SUPRAX 200 mg",
   "productNote": "The register holds this product at 200 mg as a hard gelatin capsule. The composition on this card is a different product, the UK Suprax 200 mg film-coated tablet (SmPC PL 12762/0684), so the capsule printed here is what Egypt registers at this strength and not the tablet this card carries.",
   "strength": "200.000 mg",
   "form": "Hard Gelatin Capsules",
   "applicant": "HIKMA SPECIALIZED PHARMACEUTICALS",
   "licensor": [
    "Hikma pharmaceutical Jordan (JAPAN)"
   ],
   "reg": "18264",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Carmellose calcium (carboxymethylcellulose calcium)",
      "Magnesium stearate",
      "Colloidal silicon dioxide (Aerosil 200)",
      "Azorubine (carmoisine)",
      "Indigotine (FD&C Blue 2)",
      "Titanium dioxide",
      "Gelatin",
      "Shellac, propylene glycol, sodium hydroxide, povidone (capsule ink)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/18508664_814254192026733.pdf",
   "retrieved": "2026-12-24",
   "caution": "Price at retrieval: 1 blister of 8 capsules 138.00 EGP. Two storage sites: HIKMA PHARMA and Pharma Overseas Trading.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/18508664_814254192026733.pdf",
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
     "src": "ob--cefixime",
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
      "src": "eda-register--cefixime"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Suprax 200 mg and 400 mg hard capsules; 100 mg/5 mL granules for oral suspension",
       "US: cefixime capsules 400 mg; oral suspension 100 and 200 mg/5 mL; the 200 and 400 mg tablets are discontinued"
      ],
      "src": "eda-register--cefixime"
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
      "src": "eda-leaflet--cefixime",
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
      "src": "eda-register--cefixime"
     },
     "packaging": {
      "v": "Carton box containing one blister (Al/transparent PVDC) of 8 hard gelatin capsules with the leaflet; a 50-blister pack also exists",
      "src": "eda-register--cefixime"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--cefixime"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register--cefixime"
     },
     "dissolution": {
      "v": {
       "fda": "No conditions for the capsule. The FDA database row for cefixime capsules was updated 08/15/2013 and publishes a recommended method without conditions in this tool's copy; the tablet row says 'Refer to FDA's Dissolution Guidance, 2018'.",
       "usp": "Cefixime Tablets: Apparatus 1 at 100 rpm, potassium phosphate buffer pH 7.2, 900 mL, 45 min, UV; no USP row for the capsule"
      },
      "src": "usp-diss",
      "note": "The USP row is for Cefixime Tablets, which is this record's form. The FDA database row is for the capsule the EDA registers, which is the product in this reference block, not this card."
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflictState": "disagree",
    "conflicts": [
     "Form mismatch across markets: Egypt's 200 mg cefixime is a hard capsule, the US 200 mg was a tablet and is discontinued. The composition on this card is the UK Suprax 200 mg film-coated tablet's (SmPC PL 12762/0684, section 6.1), a different product from the Egyptian capsule this block names.",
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
   "state": "foreign_reference",
   "api": "Cefuroxime axetil",
   "strength": "see ref",
   "finding": "No cefuroxime axetil 250 mg tablet is registered in Egypt. Outside Egypt the reference product is CEFTIN (cefuroxime axetil) 250 mg film-coated tablets, GlaxoSmithKline, FDA NDA 050605, whose own approved labeling supplies the fields. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/050605s052,050672s038lbl.pdf"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No cefuroxime axetil 250 mg tablet is registered in Egypt. The whole market returns 6 products: the only oral film-coated tablet is ZIMOCEFOX 500 mg (BIOMED), 250 mg exists only as a powder for oral suspension (ZIMOCEFOX 250 mg), and the rest are injections. A trade search for Zinnat, the originator brand, returns nothing, so no originator product is registered either.",
     "queries": [
      "trade=Zinnat (0 rows)",
      "generic=CEFUROXIME (6 rows)"
     ],
     "src": "eda-register--cefuroxime"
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
     "src": "ob--cefuroxime",
     "note": "125 and 500 mg are the same application; all three strengths are DISCN."
    },
    "label": {
     "state": "superseded",
     "title": "Cefuroxime Axetil Tablets USP",
     "labeler": "AUROBINDO PHARMA LIMITED",
     "setid": "faef39e9-d793-4191-a728-310f6fab759d",
     "published": "2024-05-01",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=faef39e9-d793-4191-a728-310f6fab759d",
     "src": "dailymed--cefuroxime",
     "note": "Aurobindo Pharma’s generic label, used in the earlier pass. Replaced as the source of this record’s fields by the originator Ceftin label from the FDA, because a generic is not the reference. Kept visible.",
     "usedForFields": false
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--cefuroxime"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 500 mg film-coated tablets only; 250 mg as powder for oral suspension",
       "US: cefuroxime axetil tablets 125, 250 and 500 mg (all DISCN); oral suspension"
      ],
      "src": "eda-register--cefuroxime"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant; Disintegrant / filler",
        "fs": "excref"
       },
       {
        "n": "Hydrogenated vegetable oil",
        "f": "Lipid base / vehicle",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "Methylparaben",
        "f": "Preservative",
        "fs": "excref"
       },
       {
        "n": "Microcrystalline cellulose",
        "f": "Diluent; Diluent / disintegrant; Diluent / dry binder; Diluent, binder, disintegrant, lubricant; Suspending / filler; Suspending / thickening agent",
        "fs": "excref"
       },
       {
        "n": "Propylene glycol",
        "f": "Co-solvent / humectant",
        "fs": "excref"
       },
       {
        "n": "Propylparaben",
        "f": "Preservative",
        "fs": "excref"
       },
       {
        "n": "Sodium benzoate",
        "f": "Preservative",
        "fs": "excref"
       },
       {
        "n": "Sodium lauryl sulfate",
        "f": "Surfactant / wetting agent; Wetting agent",
        "fs": "excref"
       },
       {
        "n": "Titanium dioxide",
        "f": "Colour",
        "fs": "excref"
       }
      ],
      "src": "fda-label--cefuroxime",
      "note": "Section 11 of the CEFTIN approved labeling, names only. Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept; no Handbook edition or monograph is claimed.",
      "sec": "section 11 DESCRIPTION, published on accessdata.fda.gov"
     },
     "physical": {
      "v": {
       "text": "250 mg: white, capsule-shaped, film-coated tablet engraved with “GX ES7” on one side and blank on the other",
       "shape": "capsule-shaped",
       "colour": "white",
       "imprint": "GX ES7",
       "coat": "film-coated"
      },
      "src": "fda-label--cefuroxime",
      "sec": "section 16 HOW SUPPLIED/STORAGE AND HANDLING, published on accessdata.fda.gov"
     },
     "packaging": {
      "v": "Bottles of 20 tablets (NDC 0173-0387-00)",
      "src": "fda-label--cefuroxime",
      "sec": "section 16 HOW SUPPLIED/STORAGE AND HANDLING, published on accessdata.fda.gov"
     },
     "shelfLife": {
      "v": null,
      "reason": "No Egyptian product at this strength and the US label states no shelf life."
     },
     "storage": {
      "v": "Store the tablets between 15 °C and 30 °C (59 °F and 86 °F); replace the cap securely after each opening",
      "src": "fda-label"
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
    "conflictState": "one-source",
    "conflicts": [
     "The Egyptian market has no 250 mg cefuroxime axetil tablet at all, so this record's Egyptian side is empty by fact and its US side rests on a discontinued RLD plus a current manufacturer's label."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Cefuroxime axetil and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "CEFTIN (cefuroxime axetil) Tablets",
      "holder": "GlaxoSmithKline",
      "strength": "250 mg cefuroxime (as cefuroxime axetil)",
      "form": "Film-coated tablet, oral",
      "activeIngredient": "cefuroxime axetil",
      "approvalNumber": "NDA 050605",
      "approvalType": "new drug application (FDA)",
      "approvalDate": "labeling revision 2021 (initial US approval of the application is earlier)",
      "status": "prescription, marketed (the 2021 labeling is the current one on Drugs@FDA)",
      "sourceUrl": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/050605s052,050672s038lbl.pdf",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "Ceftin is GSK’s originator cefuroxime axetil and the 250 mg film-coated tablet is the same strength and form as this record.",
     "note": "Foreign reference, not an Egyptian registration. The earlier pass used Aurobindo’s generic label for this record; a generic is not the reference, so the fields are re-sourced to the originator’s own approved labeling."
    }
   }
  },
  "levofloxacin": {
   "state": "found",
   "api": "Levofloxacin hemihydrate",
   "strengthRequested": "500 mg",
   "trade": "Tavanic",
   "strength": "500.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Sanofi-Egypt",
   "licensor": [
    "Sanofi-Aventis Deutschland GmbH Brüningstrasse 50 D-65926 Frankfurt am Main (GERMANY)"
   ],
   "reg": "20363",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Crospovidone",
      "Hypromellose",
      "Microcrystalline cellulose",
      "Sodium stearyl fumarate",
      "Titanium dioxide",
      "Talc",
      "Macrogol",
      "Yellow ferric oxide (E 172)",
      "Red ferric oxide (E 172)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/49244754_1514913572026565.pdf",
   "retrieved": "2026-12-24",
   "caution": "Price at retrieval: 1 blister of 5 tablets 192.00 EGP. Each tablet contains 512.46 mg levofloxacin hemihydrate, equivalent to 500 mg levofloxacin.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/49244754_1514913572026565.pdf",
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
     "src": "ob--levofloxacin"
    },
    "label": {
     "state": "none",
     "finding": "No Levaquin label in DailyMed: a search for 'levaquin' returns no SPL under Janssen. The RLD's own label is not published there, and no other manufacturer's label was substituted for it.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet--levofloxacin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Tavanic 500 mg film-coated tablets and a 500 mg solution for infusion",
       "US: Levaquin 250, 500 and 750 mg tablets (all DISCN); oral solution; injection"
      ],
      "src": "eda-register--levofloxacin"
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
      "src": "eda-leaflet--levofloxacin",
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
      "src": "eda-register--levofloxacin"
     },
     "packaging": {
      "v": "Carton box containing 1 transparent Al/PVC blister of 5 tablets, heat-seal lacquered, with the leaflet",
      "src": "eda-register--levofloxacin"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--levofloxacin"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register--levofloxacin"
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
    "conflictState": "one-source",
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
   "api": "Clarithromycin",
   "strengthRequested": "500 mg",
   "trade": "Klacid 500 mg",
   "strength": "500.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Kahira Pharmaceuticals and Chemical Industries; Global Advanced Pharmaceuticals (GAP)",
   "licensor": [],
   "reg": "21844",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Croscarmellose sodium",
      "Microcrystalline cellulose",
      "Silicon dioxide",
      "Povidone K29-32",
      "Stearic acid",
      "Magnesium stearate",
      "Talc",
      "Hypromellose",
      "Sorbitan monooleate",
      "Propylene glycol"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/124351436_141259252025123.pdf",
   "retrieved": "2026-12-24",
   "caution": "Abbott Scientific Office is the applicant, but the register has no Licensor Holder row for this product. Price at retrieval: 1 pack of 2 strips of 7 tablets 257.00 EGP.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/124351436_141259252025123.pdf",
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
     "src": "ob--clarithromycin"
    },
    "label": {
     "state": "none",
     "finding": "No Biaxin label in DailyMed: a search for 'biaxin' returns no SPL under AbbVie. No other manufacturer's label was substituted.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "eda-leaflet--clarithromycin"
     },
     "availableStrengths": {
      "v": [
       "Egypt (Klacid range): 250 mg and 500 mg film-coated tablets; 500 mg modified-release tablets; 125 and 250 mg/5 mL granules; 500 mg lyophilised powder for infusion",
       "US: Biaxin 250 and 500 mg tablets (DISCN); Biaxin XL 500 mg (DISCN); granules"
      ],
      "src": "eda-register--clarithromycin"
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
      "src": "eda-leaflet--clarithromycin",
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
      "src": "eda-register--clarithromycin"
     },
     "packaging": {
      "v": "Carton box containing 2 strips (Al/transparent PVC) of 7 film-coated tablets with the leaflet",
      "src": "eda-register--clarithromycin"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--clarithromycin"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C in a dry place, protected from light",
      "src": "eda-register--clarithromycin"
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
    "conflictState": "one-source",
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
   "api": "Doxycycline hyclate",
   "strengthRequested": "100 mg",
   "trade": "Vibramycin",
   "strength": "100.000 mg",
   "form": "Hard Gelatin Capsules",
   "applicant": "Viatris Egypt",
   "licensor": [
    "Pfizer Limited (UNITED KINGDOM)"
   ],
   "reg": "18050",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Gelatin",
      "Titanium dioxide",
      "Quinoline yellow",
      "Ponceau red",
      "Brilliant blue",
      "Lactose monohydrate",
      "Corn starch",
      "Alginic acid",
      "Magnesium stearate",
      "Sodium lauryl sulfate"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/15820464_109654162024488.pdf",
   "retrieved": "2026-12-24",
   "caution": "Applicant is Pfizer Biopharmaceuticals Egypt LLC; manufacturer and packager are Viatris Egypt. Price at retrieval: 1 pack of 2 blisters of 5 capsules 65.00 EGP.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/15820464_109654162024488.pdf",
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
     "src": "ob--doxycycline"
    },
    "label": {
     "state": "none",
     "finding": "No Vibramycin label in DailyMed: a search for 'vibramycin' returns no SPL under Pfizer. No other manufacturer's label was substituted.",
     "src": "dailymed"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Hard gelatin capsule, oral",
      "src": "eda-leaflet--doxycycline",
      "note": "The record is a 100 mg capsule only after the split. The tool-built tablet formula is going away, so nothing in this block describes a tablet."
     },
     "availableStrengths": {
      "v": [
       "Egypt: Vibramycin 100 mg hard gelatin capsules",
       "US: Vibramycin 50 and 100 mg capsules (both DISCN)"
      ],
      "src": "eda-register--doxycycline",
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
      "src": "eda-leaflet--doxycycline",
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
      "src": "eda-register--doxycycline"
     },
     "packaging": {
      "v": "Carton box containing 2 blisters (Al foil/clear transparent PVC) of 5 hard gelatin capsules with the leaflet",
      "src": "eda-register--doxycycline"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--doxycycline"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register--doxycycline"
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
    "conflictState": "one-source",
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
   "api": "Bisoprolol fumarate",
   "strengthRequested": "5 mg",
   "trade": "Concor 5mg",
   "strength": "5.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Amoun Pharmaceutical Company",
   "licensor": [
    "Merck Healthcare Germany GmbH Waldstrasse 3 64331 Weiterstadt (GERMANY)"
   ],
   "reg": "23899",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Colloidal anhydrous silica",
      "Magnesium stearate",
      "Crospovidone",
      "Microcrystalline cellulose",
      "Maize starch",
      "Calcium hydrogen phosphate anhydrous",
      "Iron oxide yellow",
      "Dimethicone 100",
      "Macrogol 400",
      "Hypromellose",
      "Titanium dioxide"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet; the leaflet carries an approval date of 21/5/2026.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/20870516_1014649202026939.pdf",
   "leafletApproved": "2026-05-21",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/20870516_1014649202026939.pdf"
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
     "src": "ob--bisoprolol",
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
      "src": "eda-leaflet--bisoprolol"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Concor 2.5, 5 and 10 mg film-coated tablets; Concor AMLO and Concor plus combinations",
       "US: Zebeta 5 and 10 mg tablets (DISCN); bisoprolol fumarate 5 and 10 mg generics"
      ],
      "src": "eda-register--bisoprolol"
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
      "src": "eda-leaflet--bisoprolol",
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
      "src": "eda-register--bisoprolol",
      "note": "The US 5 mg tablet is pinkish purple to purple, round, debossed H14, so the two products do not look alike."
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 strips (Al/colourless transparent PVC) of 10 film-coated tablets with the leaflet",
      "src": "eda-register--bisoprolol"
     },
     "shelfLife": {
      "v": "48 months",
      "src": "eda-register--bisoprolol"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 25 C, in a dry place",
      "src": "eda-register--bisoprolol"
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
    "conflictState": "disagree",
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
   "api": "Carvedilol",
   "strengthRequested": "25 mg",
   "trade": "Dilatrend 25 mg",
   "strength": "25.000 mg",
   "form": "Tablets",
   "applicant": "Delpharm Milano S.r.l (ITALY)",
   "licensor": [
    "Cheplapharm Arzneimittel GmbH - Ziegelhof 24 17489 Greifswald (GERMANY)"
   ],
   "reg": "18846",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Colloidal silicon dioxide",
      "Crospovidone",
      "Hypromellose",
      "Lactose",
      "Magnesium stearate",
      "Polyethylene glycol",
      "Polysorbate 80",
      "Povidone",
      "Sucrose",
      "Titanium dioxide"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "",
   "retrieved": "2026-12-24",
   "caution": "The register's Physical Characters field contains only 'x' and its Storage Conditions field only ' C', so both are missing on the register page itself. No leaflet PDF is attached to this registration.",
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
     "src": "ob--carvedilol"
    },
    "label": {
     "state": "found",
     "title": "COREG (carvedilol) tablet, film coated",
     "labeler": "WAYLIS THERAPEUTICS LLC",
     "setid": "07c619c6-4a0c-445e-94fa-664a54f68a39",
     "published": "2026-12-23",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c619c6-4a0c-445e-94fa-664a54f68a39",
     "src": "dailymed--carvedilol"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "eda-register--carvedilol"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Dilatrend 25 mg tablets (the only registration under this brand)",
       "US: Coreg 3.125, 6.25, 12.5 and 25 mg film-coated tablets"
      ],
      "src": "eda-register--carvedilol"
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
      "src": "dailymed--carvedilol",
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
      "src": "dailymed--carvedilol",
      "note": "This is the US Coreg tablet. The Egyptian product's appearance is not recorded anywhere readable: the register field says only 'x'."
     },
     "packaging": {
      "v": "Egypt: carton box containing 3 strips of 10 tablets with the leaflet. US: bottles of 100 (NDC 80725-142-20)",
      "src": "eda-register--carvedilol"
     },
     "shelfLife": {
      "v": "48 months",
      "src": "eda-register--carvedilol"
     },
     "storage": {
      "v": "Store below 30 C",
      "src": "dailymed--carvedilol",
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
    "conflictState": "one-source",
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
   "state": "foreign_reference",
   "api": "Enalapril maleate",
   "strength": "see ref",
   "finding": "No 10 mg enalapril product under the originator brand is registered in Egypt: Renitec is registered only at 20 mg. Outside Egypt the reference product is VASOTEC (enalapril maleate) 10 mg tablets, NDA 018998, whose holder’s own label supplies the fields. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No 10 mg enalapril product under the originator brand. Renitec is registered only at 20 mg (Global NAPI Pharmaceuticals). Single-ingredient enalapril maleate 10 mg is registered by GNP (PRES 10 mg), Apex (Ezapril 10 mg) and El Obour Modern (PRESSLIGHT 10 mg), so the strength exists but no originator product does.",
     "queries": [
      "trade=Renitec (1 row, 20 mg only)",
      "generic=ENALAPRIL (20 rows, 8 single-ingredient)"
     ],
     "src": "eda-register--enalapril"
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
     "src": "ob--enalapril"
    },
    "label": {
     "state": "found",
     "title": "VASOTEC (enalapril maleate) Tablets",
     "labeler": "BAUSCH HEALTH US LLC",
     "setid": "39631f1f-5d19-43c1-b504-bf56d991ed97",
     "published": "2026-01-28",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=39631f1f-5d19-43c1-b504-bf56d991ed97",
     "src": "dailymed--enalapril"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed--enalapril"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Renitec 20 mg; single-ingredient enalapril 10 mg and 20 mg from GNP, Apex, El Obour and others; several enalapril combinations",
       "US: Vasotec 2.5, 5, 10 and 20 mg tablets"
      ],
      "src": "eda-register--enalapril"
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
      "src": "dailymed--enalapril",
      "note": "The label states the iron oxides are present in the 10 and 20 mg tablets, so they apply to this record."
     },
     "physical": {
      "v": null,
      "reason": "The label's how-supplied table gives the 10 mg tablet description, but that row was not captured in this pass and the Egyptian 10 mg products are other manufacturers', so no description is claimed."
     },
     "packaging": {
      "v": "US: bottles of 30 and 90 with desiccant, per the how-supplied table",
      "src": "dailymed--enalapril"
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
    "conflictState": "one-source",
    "conflicts": [
     "The originator brand is registered in Egypt only at 20 mg, so a 10 mg record has a US reference and no Egyptian reference product."
    ],
    "saltBasis": {
     "statedOn": "salt",
     "statement": "The active is named as Enalapril maleate (the 10 mg claim is the salt, not the free base) and the claim is 10; the record states no base equivalent.",
     "basisOf": "the record's own active row, which names the salt and gives no base equivalent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "VASOTEC (enalapril maleate) Tablets",
      "holder": "Bausch Health US LLC (the current NDA holder; Merck developed the product)",
      "strength": "10 mg",
      "form": "Tablet, oral",
      "activeIngredient": "enalapril maleate",
      "approvalNumber": "NDA 018998",
      "approvalType": "new drug application (FDA)",
      "status": "prescription, marketed",
      "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=39631f1f-5d19-43c1-b504-bf56d991ed97",
      "retrieved": "2026-12-24"
     },
     "whyThisProduct": "Vasotec is the originator enalapril brand and the 10 mg tablet is the same strength as this record. Egypt registers the brand only at 20 mg.",
     "note": "Foreign reference, not an Egyptian registration. The label is the current NDA holder’s own."
    }
   }
  },
  "valsartan": {
   "state": "foreign_reference",
   "api": "Valsartan",
   "strength": "see ref",
   "finding": "No valsartan originator product is registered in Egypt: a trade search for Diovan returns nothing. Outside Egypt the reference product is DIOVAN (valsartan) 80 mg tablets, NDA 021283, whose holder’s own label supplies the fields. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No valsartan originator product. A trade search for Diovan returns nothing. Single-ingredient valsartan is registered only as local brands: Pressval 40, 80 and 320 mg (Next pharma) and Disartan 320 mg (GNP); the rest of the 50 products are combinations with hydrochlorothiazide and/or amlodipine.",
     "queries": [
      "trade=Diovan (0 rows)",
      "generic=VALSARTAN (50 rows, 5 single-ingredient)"
     ],
     "src": "eda-register--valsartan"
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
     "src": "ob--valsartan"
    },
    "label": {
     "state": "found",
     "title": "DIOVAN (valsartan) tablet",
     "labeler": "NOVARTIS PHARMACEUTICALS CORPORATION",
     "setid": "5ddba454-f3e6-43c2-a7a6-58365d297213",
     "published": "2026-08-13",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5ddba454-f3e6-43c2-a7a6-58365d297213",
     "src": "dailymed--valsartan"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed--valsartan"
     },
     "availableStrengths": {
      "v": [
       "Egypt: single-ingredient valsartan 40, 80 and 320 mg (local brands only); many fixed combinations",
       "US: Diovan 40, 80, 160 and 320 mg tablets"
      ],
      "src": "eda-register--valsartan"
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
      "src": "dailymed--valsartan",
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
      "src": "dailymed--valsartan",
      "note": "The label's dosage-forms section is the source; the debossed code for the 80 mg tablet was cut off in this pass and is not claimed."
     },
     "packaging": {
      "v": "US: bottles of 30 and 90",
      "src": "dailymed--valsartan"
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
    "conflictState": "one-source",
    "conflicts": [
     "No Egyptian originator product: valsartan monotherapy in Egypt is local-brand only, so the reference product for this record exists only in the US."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Valsartan and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "DIOVAN (valsartan) tablets",
      "holder": "Novartis Pharmaceuticals Corporation",
      "strength": "80 mg",
      "form": "Tablet, oral",
      "activeIngredient": "valsartan",
      "approvalNumber": "NDA 021283",
      "approvalType": "new drug application (FDA)",
      "status": "prescription, marketed",
      "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5ddba454-f3e6-43c2-a7a6-58365d297213",
      "retrieved": "2026-12-24"
     },
     "whyThisProduct": "Diovan is the originator valsartan brand and the 80 mg tablet is the same strength as this record.",
     "note": "Foreign reference, not an Egyptian registration."
    }
   }
  },
  "glimepiride": {
   "state": "found",
   "api": "Glimepiride",
   "strengthRequested": "2 mg",
   "trade": "Amaryl 2mg",
   "strength": "2.000 mg",
   "form": "Tablets",
   "applicant": "Sanofi (Egypt)",
   "licensor": [
    "Sanofi Aventis-Deutschland GmbH Bruningstrasse 50 -D-65926 Frankfurt am Main (GERMANY)"
   ],
   "reg": "19397",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Lactose monohydrate",
      "Sodium starch glycolate grade A",
      "Povidone (polyvinylpyrrolidone 250000)",
      "Microcrystalline cellulose PH101",
      "Magnesium stearate",
      "Purified water",
      "Yellow ferric oxide (E 172)",
      "Indigo carmine aluminium lake (E 132)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/34454756_2110102122024929.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/34454756_2110102122024929.pdf"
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
     "src": "ob--glimepiride",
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
      "src": "eda-register--glimepiride"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Amaryl 1, 2, 3 and 4 mg tablets; Amaryl M 2 mg/500 mg combination",
       "US: Amaryl 1, 2 and 4 mg tablets (DISCN); glimepiride generics"
      ],
      "src": "eda-register--glimepiride"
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
      "src": "eda-leaflet--glimepiride",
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
      "src": "eda-register--glimepiride"
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 strips (Al/colourless transparent PVC) of 10 tablets with the leaflet",
      "src": "eda-register--glimepiride"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--glimepiride"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register--glimepiride"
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
    "conflictState": "disagree",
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
   "api": "Sitagliptin phosphate monohydrate",
   "strengthRequested": "100 mg",
   "trade": "Januvia 100 mg",
   "strength": "100.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Organon Pharma (UK) Ltd",
   "licensor": [
    "Merck Sharp and Dohme B.V. Waarderweg 39 2031 BN Haarlem (The Netherlands)"
   ],
   "reg": "26006",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Microcrystalline cellulose",
      "Calcium hydrogen phosphate (dibasic calcium phosphate anhydrous)",
      "Croscarmellose sodium",
      "Magnesium stearate",
      "Sodium stearyl fumarate",
      "Propyl gallate (US label only)",
      "Polyvinyl alcohol, polyethylene glycol, talc, titanium dioxide, red iron oxide, yellow iron oxide (US film coat)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/177410000_31131010192024957.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/177410000_31131010192024957.pdf"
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
     "src": "ob--sitagliptin"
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
      "src": "eda-leaflet--sitagliptin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Januvia 50 mg and 100 mg film-coated tablets",
       "US: Januvia 25, 50 and 100 mg tablets"
      ],
      "src": "eda-register--sitagliptin"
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
      "src": "eda-leaflet--sitagliptin",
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
      "src": "eda-register--sitagliptin",
      "note": "Register and US label describe the same beige round 277 tablet."
     },
     "packaging": {
      "v": "Carton box containing 2 blisters (Al/opaque PVC/PE/PVDC) of 14 tablets with the leaflet",
      "src": "eda-register--sitagliptin"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--sitagliptin"
     },
     "storage": {
      "v": "Store at or below 30 C, in a dry place",
      "src": "eda-register--sitagliptin"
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
    "conflictState": "disagree",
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
   "api": "Empagliflozin",
   "strengthRequested": "10 mg",
   "trade": "Jardiance",
   "strength": "10.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Rottendorf Pharma GmbH (GERMANY)",
   "licensor": [
    "Boehringer Ingelheim International GmbH, Binger strasse 173, 55216 Ingelheim am Rhein (GERMANY)"
   ],
   "reg": "31479",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Lactose monohydrate",
      "Microcrystalline cellulose",
      "Hydroxypropyl cellulose",
      "Croscarmellose sodium",
      "Colloidal anhydrous silica",
      "Magnesium stearate",
      "Hypromellose",
      "Titanium dioxide (E171)",
      "Talc",
      "Macrogol 400",
      "Iron oxide yellow (E172)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/15928858164_813819362023980.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/15928858164_813819362023980.pdf"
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
     "src": "ob--empagliflozin"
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
      "src": "eda-leaflet--empagliflozin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Jardiance 10 mg and 25 mg film-coated tablets",
       "US: Jardiance 10 and 25 mg tablets"
      ],
      "src": "eda-register--empagliflozin"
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
      "src": "eda-leaflet--empagliflozin",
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
      "src": "eda-register--empagliflozin",
      "note": "Register and US label agree."
     },
     "packaging": {
      "v": "Carton box containing 3 colourless transparent blisters (Al/PVC) of 10 tablets with the leaflet",
      "src": "eda-register--empagliflozin"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--empagliflozin"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C",
      "src": "eda-register--empagliflozin"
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
   "state": "foreign_reference",
   "api": "Ketoprofen",
   "strength": "see ref",
   "finding": "No ketoprofen 100 mg plain tablet and no originator product at that strength is registered in Egypt: Profenid is registered only as a gel. Outside Egypt the reference product is Profenid 100 mg film-coated tablets, Sanofi, authorised in Romania (6448/2014/01), whose SmPC supplies the fields. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.anm.ro/_/_RCP/RCP_6448_15.05.14.pdf"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No ketoprofen 100 mg plain tablet and no originator product at that strength. Profenid is registered only as Bi-profenid 75 mg; ketoprofen 100 mg exists in Egypt only as GESIFAST SR, a sustained-release film-coated tablet (NAPCO). The rest of the 50 products are 25, 50 and 150 mg tablets, injections, syrups, gels and dexketoprofen products.",
     "queries": [
      "trade=Profenid (1 row, Bi-profenid 75 mg)",
      "generic=KETOPROFEN (50 rows)"
     ],
     "src": "eda-register--ketoprofen"
    },
    "usRld": {
     "state": "none",
     "finding": "No US ketoprofen 100 mg tablet. The US products are ORUDIS capsules 25, 50 and 75 mg (DISCN) and ORUVAIL extended-release capsules 100, 150 and 200 mg (DISCN). There is no 100 mg immediate-release tablet, so no RLD or TE code matches this record's form and strength.",
     "src": "ob--ketoprofen"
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
      "src": "eda-register--ketoprofen"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Lactose monohydrate",
        "f": "Diluent; Filler / tonicity",
        "fs": "excref"
       },
       {
        "n": "Maize starch",
        "f": "Binder; Diluent / binder; Diluent / disintegrant; Diluent / dry binder",
        "fs": "excref"
       },
       {
        "n": "Pregelatinised starch",
        "f": "Diluent / binder; Disintegrant / filler",
        "fs": "excref"
       },
       {
        "n": "Croscarmellose sodium",
        "f": "Disintegrant; Disintegrant / filler",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref"
       },
       {
        "n": "Colloidal silicon dioxide",
        "f": "Glidant; Glidant / suspending aid",
        "fs": "excref"
       },
       {
        "n": "Hypromellose",
        "f": "Binder (drug layering); Polymer / binder / film; Separating layer",
        "fs": "excref",
        "fn": "Hypromellose (HPMC)"
       },
       {
        "n": "Macrogol 6000",
        "f": null,
        "fr": "no entry in the tool’s excipient reference under this name"
       }
      ],
      "src": "anm",
      "note": "Section 6.1 of the Romanian SmPC: lactoză monohidrat, amidon de porumb, amidon pregelatinizat, croscarmeloză sodică, stearat de magneziu, dioxid de siliciu coloidal, hipromeloză, macrogol 6000. Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept; no Handbook edition or monograph is claimed.",
      "sec": "section 6.1 Lista excipienţilor"
     },
     "physical": {
      "v": {
       "text": "Comprimate filmate rotunde, biconvexe, de culoare alb-crem, inscripţionate cu „100” pe una din feţe - round, biconvex, off-white to cream film-coated tablets engraved “100” on one face",
       "shape": "round, biconvex",
       "colour": "off-white to cream",
       "imprint": "100",
       "coat": "film-coated"
      },
      "src": "anm",
      "sec": "section 3 FORMA FARMACEUTICĂ"
     },
     "packaging": {
      "v": "Carton with 2 PVC/Al blisters of 15 film-coated tablets",
      "src": "anm",
      "sec": "section 6.5 Natura şi conţinutul ambalajului"
     },
     "shelfLife": {
      "v": "3 ani (3 years)",
      "src": "anm",
      "sec": "section 6.3 Perioada de valabilitate"
     },
     "storage": {
      "v": "No special storage conditions required (the SmPC states none)",
      "src": "anm",
      "sec": "section 6.4 Precauţii speciale pentru păstrare"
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
    "conflictState": "one-source",
    "conflicts": [
     "The 100 mg strength exists only as a sustained-release product in Egypt and only as an extended-release capsule in the US, so this record has no immediate-release reference anywhere."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Ketoprofen and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "Romania (European Union)",
     "regulator": "Romanian National Agency for Medicines and Medical Devices (ANM)",
     "product": {
      "tradeName": "Profenid 100 mg comprimate filmate",
      "holder": "SANOFI ROMÂNIA S.R.L., Bucharest",
      "strength": "100 mg ketoprofen per tablet",
      "form": "Film-coated tablet, oral",
      "activeIngredient": "ketoprofen",
      "approvalNumber": "6448/2014/01",
      "approvalType": "national marketing authorisation (Romania)",
      "status": "authorised; last renewed May 2014, text revised June 2023",
      "sourceUrl": "https://www.anm.ro/_/_RCP/RCP_6448_15.05.14.pdf",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "Profenid is Sanofi’s originator ketoprofen and the 100 mg film-coated tablet is the same strength and form as this record. The US has no ketoprofen tablet and the UK has only gels, so a European national authorisation is the record used.",
     "note": "Foreign reference, not an Egyptian registration. The SmPC is in Romanian; the excipient names are translated one for one and kept with the original list in the note."
    }
   }
  },
  "celecoxib": {
   "state": "found",
   "api": "Celecoxib",
   "strengthRequested": "200 mg",
   "trade": "Celebrex 200 mg",
   "strength": "200.000 mg",
   "form": "Hard Gelatin Capsules",
   "applicant": "Viatris Egypt",
   "licensor": [
    "Viatris Pharma GmbH,Lutticher strasse 5 53842 troisdrof (GERMANY)"
   ],
   "reg": "20704",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Croscarmellose sodium",
      "Edible inks",
      "Gelatin",
      "Lactose monohydrate",
      "Magnesium stearate",
      "Povidone",
      "Sodium lauryl sulfate"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/55300700_710556232025361.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/55300700_710556232025361.pdf"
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
     "src": "ob--celecoxib"
    },
    "label": {
     "state": "found",
     "title": "CELEBREX (celecoxib) capsule",
     "labeler": "VIATRIS SPECIALTY LLC",
     "setid": "2d6675e4-5859-4be2-8037-a20ce9f707aa",
     "published": "2025-12-18",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2d6675e4-5859-4be2-8037-a20ce9f707aa",
     "src": "dailymed--celecoxib"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Hard gelatin capsule, oral",
      "src": "eda-leaflet--celecoxib"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Celebrex 100, 200 and 400 mg hard capsules",
       "US: Celebrex 50, 100, 200 and 400 mg capsules"
      ],
      "src": "eda-register--celecoxib"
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
      "src": "dailymed--celecoxib",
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
      "src": "eda-register--celecoxib",
      "note": "Register and US label agree on the 200 mg marking."
     },
     "packaging": {
      "v": "Carton box containing 1, 2 or 3 blisters (Al/colourless PVC) of 5 hard gelatin capsules with the leaflet",
      "src": "eda-register--celecoxib"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--celecoxib"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C in a dry place",
      "src": "eda-register--celecoxib"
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
   "api": "Esomeprazole magnesium trihydrate",
   "strengthRequested": "20 mg",
   "trade": "NEXIUM",
   "strength": "20.000 mg",
   "form": "Gastro resistant tablet",
   "applicant": "AstraZeneca Egypt for Pharmaceutical Industries",
   "licensor": [],
   "reg": "24210",
   "regType": "Bulk",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Glyceryl monostearate 40-55",
      "Hydroxypropyl cellulose",
      "Hypromellose",
      "Magnesium stearate",
      "Methacrylic acid copolymer type C",
      "Polysorbate 80",
      "Sugar spheres",
      "Talc",
      "Triethyl citrate",
      "Gelatin and colourants (capsule shell)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/129228504_2515918582025824.pdf",
   "retrieved": "2026-12-24",
   "caution": "The register's Physical Characters field says only 'gastro resistant tablets' and its Storage Conditions field only ' C'; no leaflet PDF is attached to this registration. The registration type is Bulk.",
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
     "src": "ob--esomeprazole",
     "note": "The US RLD at 20 mg is a delayed-release CAPSULE of enteric-coated pellets, not a tablet."
    },
    "label": {
     "state": "found",
     "title": "NEXIUM (esomeprazole magnesium) delayed-release capsule",
     "labeler": "ASTRAZENECA PHARMACEUTICALS LP",
     "setid": "f4853677-1622-4037-688b-fdf533a11d96",
     "published": "2026-04-13",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f4853677-1622-4037-688b-fdf533a11d96",
     "src": "dailymed--esomeprazole"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Gastro-resistant tablet, oral (Egyptian product)",
      "src": "eda-register--esomeprazole"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Nexium 20 mg and 40 mg gastro-resistant tablets",
       "US: Nexium 20 and 40 mg delayed-release capsules; 2.5 to 40 mg packets for delayed-release oral suspension; Nexium 24HR 20 mg OTC capsules and tablets"
      ],
      "src": "eda-register--esomeprazole"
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
      "src": "dailymed--esomeprazole",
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
      "src": "dailymed--esomeprazole",
      "statedFor": "delayed-release capsule",
      "note": "The Egyptian tablet's appearance is not recorded: the register says only 'gastro resistant tablets'."
     },
     "packaging": {
      "v": "US: unit-of-use bottles of 30 and bottles of 90 (NDC 0186-5020-31 and -54)",
      "src": "dailymed--esomeprazole",
      "statedFor": "delayed-release capsule"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--esomeprazole",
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
    "conflictState": "disagree",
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
   "api": "Pantoprazole sodium sesquihydrate",
   "strengthRequested": "40 mg",
   "trade": "Controloc 40mg",
   "strength": "40.000 mg",
   "form": "Gastro resistant tablet",
   "applicant": "Takeda GmbH, Oranienburg (GERMANY)",
   "licensor": [
    "Takeda GmbH, Byk-Gulden-Strasse 2,78467 Konstanz (GERMANY)"
   ],
   "reg": "19449",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Sodium carbonate anhydrous",
      "Mannitol",
      "Crospovidone",
      "Povidone K90 (core) and K25 (coat)",
      "Calcium stearate",
      "Hypromellose 2910",
      "Titanium dioxide (E171)",
      "Yellow iron oxide (E172)",
      "Propylene glycol",
      "Methacrylic acid-ethyl acrylate copolymer (1:1)",
      "Polysorbate 80",
      "Sodium laurilsulfate",
      "Triethyl citrate",
      "Shellac and red iron oxide (printing ink)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/35263514_13965312024514.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/35263514_13965312024514.pdf"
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
     "src": "ob--pantoprazole"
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
      "src": "eda-leaflet--pantoprazole"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Controloc 20 mg and 40 mg gastro-resistant tablets; 40 mg powder for I.V. infusion",
       "US: Protonix 20 and 40 mg delayed-release tablets; 40 mg for delayed-release oral suspension; I.V."
      ],
      "src": "eda-register--pantoprazole"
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
      "src": "eda-leaflet--pantoprazole",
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
      "src": "eda-register--pantoprazole",
      "note": "The US tablet is printed PROTONIX in brown ink; the Egyptian one is printed P 40."
     },
     "packaging": {
      "v": "Carton box containing one Al/Al blister of 14 tablets with the leaflet",
      "src": "eda-register--pantoprazole"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--pantoprazole"
     },
     "storage": {
      "v": "Store at a temperature below 30 C",
      "src": "eda-register--pantoprazole"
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
    "conflictState": "disagree",
    "conflicts": [
     "Imprint differs: P 40 in Egypt, PROTONIX in the US. Composition and strength agree."
    ],
    "saltBasis": {
     "statedOn": "base",
     "statement": "Pantoprazole sodium sesquihydrate (45.11 mg delivers 40 mg pantoprazole base)",
     "basisOf": "the record's own active row, which gives the salt amount and the base it delivers",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    }
   }
  },
  "rosuvastatin": {
   "state": "found",
   "api": "Rosuvastatin calcium",
   "strengthRequested": "10 mg",
   "trade": "Crestor 10 mg",
   "strength": "10.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "IPR Pharmaceuticals Inc. (PUERTO RICO)",
   "licensor": [
    "AstraZeneca UK Limited- 1 Francis crick avenue, Cambridge biomedical campus, Cambridge, CB2 0AA (UNITED KINGDOM)"
   ],
   "reg": "167",
   "regType": "Bulk",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Lactose monohydrate",
      "Microcrystalline cellulose",
      "Calcium phosphate (tribasic)",
      "Crospovidone",
      "Magnesium stearate",
      "Hypromellose",
      "Glycerol triacetin (triacetin)",
      "Titanium dioxide (E171)",
      "Ferric oxide red (E172) - 10, 20 and 40 mg tablets",
      "Ferric oxide yellow (E172) - 5 mg tablet only"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/141418716_69134322026758.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/141418716_69134322026758.pdf"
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
     "src": "ob--rosuvastatin"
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
      "src": "eda-leaflet--rosuvastatin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Crestor 5, 10 and 20 mg film-coated tablets",
       "US: Crestor 5, 10, 20 and 40 mg tablets"
      ],
      "src": "eda-register--rosuvastatin"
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
      "src": "eda-leaflet--rosuvastatin",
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
      "src": "eda-register--rosuvastatin",
      "note": "The US 10 mg tablet is described the same way, so the two agree."
     },
     "packaging": {
      "v": "Carton box containing 1, 2, 3 or 4 Al/Al blisters of 7 film-coated tablets with the leaflet",
      "src": "eda-register--rosuvastatin"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--rosuvastatin"
     },
     "storage": {
      "v": "Do not store above 30 C. Store in the original package to protect from moisture",
      "src": "eda-register--rosuvastatin"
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
   "state": "foreign_reference",
   "api": "Simvastatin",
   "strength": "see ref",
   "finding": "No 20 mg simvastatin under the originator brand is registered in Egypt: Zocor is registered there only at 10 mg and 40 mg. Outside Egypt the reference product is ZOCOR (simvastatin) 20 mg film-coated tablets, NDA 019766, whose holder’s own label supplies the fields. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No 20 mg simvastatin under the originator brand. Zocor is registered in Egypt only at 10 mg and 40 mg (Global NAPI Pharmaceuticals). Simvastatin 20 mg is registered as other brands, for example Corvast 20 mg (Egyphar), and inside ezetimibe combinations.",
     "queries": [
      "trade=Zocor (2 rows: 10 and 40 mg)",
      "generic=SIMVASTATIN (50 rows)"
     ],
     "src": "eda-register--simvastatin"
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
     "src": "ob--simvastatin",
     "note": "5 to 40 mg are RLD Yes; the 80 mg is DISCN."
    },
    "label": {
     "state": "found",
     "title": "ZOCOR (simvastatin) tablet, film coated",
     "labeler": "ORGANON LLC",
     "setid": "8f55d5de-5a4f-4a39-8c84-c53976dd6af9",
     "published": "2025-04-03",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8f55d5de-5a4f-4a39-8c84-c53976dd6af9",
     "src": "dailymed--simvastatin"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--simvastatin"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Zocor 10 and 40 mg; simvastatin 20 mg from other manufacturers; ezetimibe/simvastatin combinations",
       "US: Zocor 10, 20 and 40 mg (5 and 80 mg no longer marketed)"
      ],
      "src": "eda-register--simvastatin"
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
      "src": "dailymed--simvastatin",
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
      "src": "dailymed--simvastatin"
     },
     "packaging": {
      "v": "US: unit-of-use bottles of 30 (NDC 78206-181-01) and 90",
      "src": "dailymed--simvastatin"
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
    "conflictState": "one-source",
    "conflicts": [
     "The originator brand is registered in Egypt only at 10 and 40 mg, so this 20 mg record has a US reference and no Egyptian reference product."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Simvastatin and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "ZOCOR (simvastatin) tablet, film coated",
      "holder": "Organon LLC (the current NDA holder; Merck developed the product)",
      "strength": "20 mg",
      "form": "Film-coated tablet, oral",
      "activeIngredient": "simvastatin",
      "approvalNumber": "NDA 019766",
      "approvalType": "new drug application (FDA)",
      "status": "prescription, marketed",
      "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8f55d5de-5a4f-4a39-8c84-c53976dd6af9",
      "retrieved": "2026-12-24"
     },
     "whyThisProduct": "Zocor is the originator simvastatin brand and the 20 mg film-coated tablet is the same strength and form as this record.",
     "note": "Foreign reference, not an Egyptian registration."
    }
   }
  },
  "cetirizine": {
   "state": "found",
   "api": "Cetirizine dihydrochloride",
   "strengthRequested": "10 mg",
   "trade": "Zyrtec 10mg F.C.T",
   "strength": "10.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "GlaxoSmithKline (Egypt)",
   "licensor": [],
   "reg": "18036",
   "regType": "Under License",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Microcrystalline cellulose",
      "Lactose monohydrate",
      "Colloidal anhydrous silica",
      "Magnesium stearate",
      "Hypromellose (US label, film coat)",
      "Polyethylene glycol (US label, film coat)",
      "Titanium dioxide (US label, film coat)",
      "Croscarmellose sodium (US label)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/15635286_113141142025745.pdf",
   "retrieved": "2026-12-24",
   "caution": "The register has no Licensor Holder row for this product; GlaxoSmithKline appears as manufacturer and storage site.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/15635286_113141142025745.pdf",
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
     "src": "ob--cetirizine",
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
      "src": "eda-leaflet--cetirizine"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Zyrtec 10 mg film-coated tablets; 10 mg/mL oral drops; 5 mg/5 mL oral solution",
       "US: Zyrtec Allergy 10 mg tablets and 5 mg chewable tablets; 5 mg/5 mL solution"
      ],
      "src": "eda-register--cetirizine"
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
      "src": "eda-leaflet--cetirizine",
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
      "src": "eda-register--cetirizine"
     },
     "packaging": {
      "v": "Carton box containing 2 strips (Al/transparent PVC) of 10 film-coated tablets with the leaflet",
      "src": "eda-register--cetirizine"
     },
     "shelfLife": {
      "v": "36 months",
      "src": "eda-register--cetirizine"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register--cetirizine"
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
    "conflictState": "disagree",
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
   "api": "Desloratadine",
   "strengthRequested": "5 mg",
   "trade": "Aerius",
   "strength": "5.000 mg",
   "form": "Film Coated Tablets",
   "applicant": "Organon Heist B.V. (BELGIUM)",
   "licensor": [
    "N.V.organon,Kloosterstraat 6,5349 AB Oss (The Netherlands)"
   ],
   "reg": "23712",
   "regType": "Imported",
   "mktType": "Local",
   "mkt": "Marketed",
   "status": [
    "Applied for Re-Registration",
    "Valid"
   ],
   "excipients": [
    {
     "group": "From the EDA-approved leaflet",
     "items": [
      "Calcium hydrogen phosphate dihydrate",
      "Microcrystalline cellulose",
      "Maize starch",
      "Talc",
      "Carnauba wax",
      "White wax",
      "Lactose monohydrate (coat)",
      "Hypromellose (coat)",
      "Titanium dioxide (coat)",
      "Macrogol 400 (coat)",
      "Indigotin (E132) (Egyptian coat) / FD&C Blue No. 2 aluminium lake (US coat)"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/115833486_2812810162025347.pdf",
   "retrieved": "2026-12-24",
   "caution": "",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/115833486_2812810162025347.pdf"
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
     "src": "ob--desloratadine"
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
      "src": "eda-leaflet--desloratadine"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Aerius 5 mg film-coated tablets",
       "US: Clarinex 5 mg tablets; 2.5 and 5 mg orally disintegrating tablets; 0.5 mg/mL syrup"
      ],
      "src": "eda-register--desloratadine"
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
      "src": "eda-leaflet--desloratadine",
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
      "src": "eda-register--desloratadine",
      "note": "Register and US label describe the same C5 tablet."
     },
     "packaging": {
      "v": "Carton box containing 1 or 2 blisters (Al/PVC/PCTFE) of 10 film-coated tablets with the leaflet",
      "src": "eda-register--desloratadine"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register--desloratadine"
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C",
      "src": "eda-register--desloratadine"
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
    "conflictState": "disagree",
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
   "state": "foreign_reference",
   "api": "Telmisartan",
   "strength": "see ref",
   "finding": "No telmisartan 20 mg product is registered in Egypt at all, originator or otherwise: Micardis is registered there only at higher strengths. Outside Egypt the reference product is MICARDIS (telmisartan) 20 mg tablets, Boehringer Ingelheim, NDA 020850, whose own approved labeling supplies the fields. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/020850s045lbl.pdf"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No telmisartan 20 mg product is registered in Egypt at all, originator or otherwise. Micardis is registered at 40 and 80 mg only (Boehringer Ingelheim), and all 25 telmisartan products in the register are 40 or 80 mg, alone or in combination.",
     "queries": [
      "trade=Micardis (5 rows: 40 and 80 mg, plus combinations)",
      "generic=TELMISARTAN (25 rows)"
     ],
     "src": "eda-register--telmisartan"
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
     "src": "ob--telmisartan"
    },
    "label": {
     "state": "superseded",
     "title": "MICARDIS (telmisartan) tablet",
     "labeler": "PHYSICIANS TOTAL CARE, INC. (repackager of the Boehringer Ingelheim label)",
     "setid": "3bb7bc69-7752-4c16-9c60-e61eb5355a4d",
     "published": "2012-02-28",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3bb7bc69-7752-4c16-9c60-e61eb5355a4d",
     "src": "dailymed--telmisartan",
     "note": "Physicians Total Care’s repackaged copy of the Micardis label, used in the earlier pass. A repackager is not the reference, so the fields are re-sourced to Boehringer Ingelheim’s own approved labeling from the FDA. Kept visible.",
     "usedForFields": false
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Tablet, oral",
      "src": "dailymed--telmisartan"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Micardis 40 and 80 mg tablets; Micardis Plus combinations; no 20 mg",
       "US: Micardis 20, 40 and 80 mg tablets"
      ],
      "src": "eda-register--telmisartan"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Sodium hydroxide",
        "f": "pH adjuster",
        "fs": "excref"
       },
       {
        "n": "Meglumine",
        "f": null,
        "fr": "no entry in the tool’s excipient reference under this name"
       },
       {
        "n": "Povidone",
        "f": "Binder; Polymer / binder / film",
        "fs": "excref",
        "fn": "Povidone (PVP)"
       },
       {
        "n": "Sorbitol",
        "f": "Sweetener / tonicity",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant; Lubricant / wetting agent",
        "fs": "excref"
       }
      ],
      "src": "fda-label",
      "note": "Section 11 of the MICARDIS approved labeling, names only. Names only, no quantities. Functions are the tool’s own excipient-reference entries, all functions kept; no Handbook edition or monograph is claimed."
     },
     "physical": {
      "v": {
       "text": "20 mg: white or off-white, round, uncoated tablets imprinted with the Boehringer Ingelheim logo on one side and “50H” on the other",
       "shape": "round",
       "colour": "white or off-white",
       "imprint": "BI logo / 50H",
       "coat": "uncoated"
      },
      "src": "fda-label"
     },
     "packaging": {
      "v": "Individually blister-sealed in cartons of 30 tablets as 3 x 10 cards (NDC 0597-0039-37)",
      "src": "fda-label"
     },
     "shelfLife": {
      "v": null,
      "reason": "The FDA approved labeling states no shelf life for the tablets."
     },
     "storage": {
      "v": "Store at 20 °C to 25 °C (68 °F to 77 °F); excursions permitted to 15 °C to 30 °C. Tablets should not be removed from blisters until immediately before administration",
      "src": "fda-label"
     },
     "dissolution": {
      "v": {
       "fda": "The FDA database row gives no conditions of its own: it says “Refer to USP” (row updated 01/05/2012).",
       "usp": "Telmisartan Tablets: the conditions printed on the References tab are the USP database rows this build holds for this product"
      },
      "src": "usp-diss"
     },
     "labData": {
      "v": null,
      "reason": "Bench measurements are Seif's own data and out of scope for this pass."
     }
    },
    "conflictState": "one-source",
    "conflicts": [
     "The 20 mg strength exists only in the US; Egypt has no telmisartan 20 mg product of any brand."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Telmisartan and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "MICARDIS (telmisartan) tablets",
      "holder": "Boehringer Ingelheim",
      "strength": "20 mg",
      "form": "Tablet, uncoated, oral",
      "activeIngredient": "telmisartan",
      "approvalNumber": "NDA 020850",
      "approvalType": "new drug application (FDA)",
      "approvalDate": "labeling revision 2022 (initial US approval 1998)",
      "status": "prescription, marketed",
      "sourceUrl": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/020850s045lbl.pdf",
      "retrieved": "2026-12-25"
     },
     "whyThisProduct": "Micardis is the originator telmisartan brand and the 20 mg tablet is the same strength as this record. The EU centrally authorised SmPC now covers only 40 and 80 mg, and the UK lists 40 and 80 mg, so the US approved labeling is the record that covers 20 mg.",
     "note": "Foreign reference, not an Egyptian registration. The earlier pass used a repackager’s copy of this label; a repackager is not the reference, so the fields are re-sourced to the holder’s own approved labeling."
    }
   }
  },
  "lacosamide-gr": {
   "state": "foreign_reference",
   "api": "Lacosamide (gastro-retentive)",
   "strength": "see ref",
   "finding": "No Vimpat registration in Egypt. Outside Egypt the reference product is VIMPAT (lacosamide) 100 mg film-coated tablets, UCB, NDA 022253, whose holder’s own label supplies the fields. It is not registered in Egypt. The record is a floating gastro-retentive tablet and the reference is an immediate-release film-coated tablet, so the form differs and that is recorded.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No Vimpat registration in Egypt: a trade search returns nothing. Lacosamide is registered by Egyptian manufacturers only, as 50, 100 and 200 mg film-coated tablets (Cosamidesun by Sun Pharma Egypt, Epilosamide by Zeta, Lacosamet by Inspire, Lacosadelta by Delta Pharma, Lacosanad by INAD) and as an I.V. infusion. No gastro-retentive product of any kind is registered.",
     "queries": [
      "trade=Vimpat (0 rows)",
      "generic=LACOSAMIDE (25 rows)"
     ],
     "src": "eda-register--lacosamide-gr"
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
     "src": "ob--lacosamide-gr",
     "note": "Vimpat tablets are immediate-release. No gastro-retentive lacosamide product is approved in the US."
    },
    "label": {
     "state": "found",
     "title": "VIMPAT (lacosamide) tablet, film coated",
     "labeler": "UCB, INC.",
     "setid": "9e79b42c-38a3-4b2c-a196-a5a1948250e2",
     "published": "2026-11-26",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9e79b42c-38a3-4b2c-a196-a5a1948250e2",
     "src": "dailymed--lacosamide-gr"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral (the registered form in both markets; no gastro-retentive form is registered anywhere in this data)",
      "src": "dailymed--lacosamide-gr"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 50, 100 and 200 mg film-coated tablets from local manufacturers; I.V. infusion",
       "US: Vimpat 50, 100, 150 and 200 mg tablets; oral solution; injection"
      ],
      "src": "eda-register--lacosamide-gr"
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
      "src": "dailymed--lacosamide-gr",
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
      "src": "dailymed--lacosamide-gr"
     },
     "packaging": {
      "v": "US: bottles of 60 and unit-dose cartons of 60 (NDC 0131-2478-35 and -60)",
      "src": "dailymed--lacosamide-gr"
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
    "conflictState": "one-source",
    "conflicts": [
     "This record describes a gastro-retentive lacosamide tablet. No gastro-retentive lacosamide product is registered in Egypt or approved in the US, so the reference data here is for the immediate-release tablet and must not be read as describing a gastro-retentive one."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Lacosamide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "VIMPAT (lacosamide) tablet, film coated",
      "holder": "UCB, Inc.",
      "strength": "100 mg",
      "form": "Film-coated tablet, oral",
      "activeIngredient": "lacosamide",
      "approvalNumber": "NDA 022253",
      "approvalType": "new drug application (FDA)",
      "status": "prescription, marketed",
      "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9e79b42c-38a3-4b2c-a196-a5a1948250e2",
      "retrieved": "2026-12-24"
     },
     "whyThisProduct": "Vimpat is the originator lacosamide product and the 100 mg film-coated tablet is the same strength as this record. No gastro-retentive lacosamide tablet is approved anywhere, so the reference is the immediate-release tablet.",
     "note": "Foreign reference, not an Egyptian registration. Form difference stated: the record is a floating gastro-retentive tablet; the reference is immediate release."
    }
   }
  },
  "pregabalin": {
   "state": "none",
   "api": "Pregabalin (controlled release)",
   "strength": "150 mg",
   "finding": "No extended-release pregabalin product is registered at 150 mg in either register read. Egypt, EDA register, generic name pregabalin: 50 products, 44 hard gelatin capsules from 25 to 300 mg and 6 oral solutions, and no tablet of any kind. United States, FDA: the originator's extended-release product is Lyrica CR (pregabalin extended-release tablets, NDA 209501, approved 11 October 2017, holder Upjohn US 2 LLC) at 82.5, 165 and 330 mg only, so it has no 150 mg strength either.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx",
    "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?ApplNo=209501&event=overview.process"
   ],
   "retrieved": "2026-12-28",
   "ref": {
    "retrieved": "2026-12-28",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "only the Human Pharmaceutical tab was searched; the other six tabs were not",
     "finding": "50 pregabalin products: 44 hard gelatin capsules and 6 oral solutions. No tablet, and nothing extended-release.",
     "queries": [
      "generic=pregabalin (50 rows)"
     ],
     "src": "eda-register--pregabalin"
    },
    "usRld": {
     "state": "none",
     "applNo": "NDA 209501",
     "finding": "Lyrica CR (pregabalin extended-release tablets, NDA 209501, approved 2017-10-11, holder Upjohn US 2 LLC) is the originator extended-release product and is registered at 82.5, 165 and 330 mg. It has no 150 mg strength, so nothing in this application matches this record's strength.",
     "src": "fda--209501"
    },
    "label": {
     "state": "none",
     "finding": "The Lyrica CR prescribing information covers 82.5, 165 and 330 mg extended-release tablets; it has no 150 mg tablet.",
     "src": "dailymed--lyrica-cr"
    },
    "fields": {
     "dosageFormRoute": {
      "v": null,
      "reason": "No extended-release pregabalin product at 150 mg is registered in either market, so no form is claimed for this record."
     },
     "availableStrengths": {
      "v": [
       "Egypt: hard gelatin capsules from 25 to 300 mg, and oral solutions",
       "United States: Lyrica CR extended-release tablets at 82.5, 165 and 330 mg"
      ],
      "src": "eda-register--pregabalin"
     },
     "qualitativeComposition": {
      "v": null,
      "reason": "No 150 mg extended-release product in either market to have a label from. The Egyptian capsules are a different form with a different release, and their composition is not this record's."
     }
    }
   }
  },
  "lacosamide-sr": {
   "state": "none",
   "api": "Lacosamide (sustained release)",
   "strength": "see ref",
   "finding": "No sustained-release lacosamide product is registered in Egypt. The 25 lacosamide products are 50, 100 and 200 mg immediate-release film-coated tablets from local manufacturers plus an I.V. infusion; Vimpat itself is not registered.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No sustained-release lacosamide product is registered in Egypt. The 25 lacosamide products are 50, 100 and 200 mg immediate-release film-coated tablets from local manufacturers plus an I.V. infusion; Vimpat itself is not registered.",
     "queries": [
      "trade=Vimpat (0 rows)",
      "generic=LACOSAMIDE (25 rows)"
     ],
     "src": "eda-register--lacosamide-sr"
    },
    "usRld": {
     "state": "none",
     "finding": "No sustained-release lacosamide product in the Orange Book. Vimpat 50 to 200 mg tablets (N022253) are immediate-release, so nothing matches this record's release type.",
     "src": "ob--lacosamide-sr"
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
      "src": "eda-register--lacosamide-sr"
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
    "conflictState": "one-source",
    "conflicts": [
     "This record is a sustained-release design with no registered or approved counterpart in either market, so it has no reference product at all."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Lacosamide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "found": false,
     "whatWasLookedFor": "a sustained-release lacosamide tablet, as approved by any regulator",
     "checked": [
      {
       "source": "EDA register (Egypt)",
       "result": "no sustained-release lacosamide product; the 25 lacosamide products are 50, 100 and 200 mg immediate-release tablets and an oral solution"
      },
      {
       "source": "FDA Orange Book",
       "result": "Vimpat (lacosamide) tablets and oral solution, immediate release only; no sustained-release tablet"
      },
      {
       "source": "DailyMed label for Vimpat (UCB)",
       "result": "the approved label covers film-coated immediate-release tablets and an oral solution; no modified-release tablet"
      }
     ],
     "conclusion": "No sustained-release lacosamide product is approved in any register checked, so this record has no reference product. Its fields stay empty with reasons rather than being filled from the immediate-release tablet, which dissolves differently.",
     "registeredInEgypt": false
    }
   }
  },
  "semaglutide": {
   "leafletName": "Rybelsus package leaflet, Egyptian Drug Authority-approved (last revised November 2025)",
   "state": "found",
   "api": "Semaglutide (Rybelsus)",
   "strengthRequested": "3, 7 or 14 mg tablet",
   "trade": "Rybelsus 3mg Tablets",
   "strength": "3.000000 mg",
   "form": "Tablets",
   "applicant": "NOVO NORDISK SCIENTIFIC OFFICE",
   "licensor": [],
   "reg": "EGY/BP/Apr.2022/0280/01",
   "mktType": "Local",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "",
     "items": [
      "Salcaprozate sodium (SNAC)",
      "Povidone K90",
      "Cellulose microcrystalline",
      "Magnesium stearate"
     ]
    }
   ],
   "excipNote": "Copied from section 6 of the EDA-approved English package leaflet (last revised November 2025). Names only: the leaflet prints no quantity for any of them, and the register's own composition table prints the active alone.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/55612071486_91278232026983.pdf",
   "retrieved": "2026-12-26",
   "caution": "Three registrations, one per strength: EGY/BP/Apr.2022/0280/01 (3 mg), /02 (7 mg) and /03 (14 mg). Shelf life is 24 months for the 3 mg and 30 months for the 7 and 14 mg. Price at retrieval: 1,575.00 EGP for one strip of 10 tablets and 4,725.00 EGP for three strips. The register prints Marketing Type Local and Registration Data New and has no Licensor Holder row; Novo Nordisk A/S (Denmark) is Manufacturer of finished product and Batch Releaser.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "ref": {
    "retrieved": "2026-12-26",
    "eda": {
     "state": "found",
     "trade": "Rybelsus 3mg Tablets",
     "api": "Semaglutide",
     "strength": "3.000000 mg",
     "dosageForm": "Tablets",
     "route": "Orally",
     "manufacturer": "NOVO NORDISK SCIENTIFIC OFFICE (applicant); Novo Nordisk A/S, Denmark (manufacturer of finished product)",
     "licensor": [],
     "country": "Egypt",
     "reg": "EGY/BP/Apr.2022/0280/01",
     "mktStatus": [
      "Valid"
     ],
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/55612071486_91278232026983.pdf",
     "note": "7 mg and 14 mg are separate registrations under the same applicant, EGY/BP/Apr.2022/0280/02 and /03. Ozempic (0.25, 0.5 and 1 mg) and Wegovy (0.25, 0.5, 1, 1.7 and 2.4 mg) are registered in Egypt too, in the same Biological category. The SmPC scan on the entry is http://196.46.22.218/dicomstorage/Attachments/55612071486_91279402026889.pdf",
     "tabs": [
      "Biological"
     ],
     "queries": [
      "Biological, generic=SEMAGLUTIDE (11 rows)",
      "Biological, trade=Ozempic (3 rows)",
      "Human Pharmaceutical, trade=Rybelsus (0 rows)",
      "Human Pharmaceutical, trade=Ozempic (0 rows)",
      "Human Pharmaceutical, generic=SEMAGLUTIDE (0 rows)"
     ]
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
     "src": "ob--semaglutide",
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
      "src": "eda-leaflet-rybelsus--semaglutide"
     },
     "availableStrengths": {
      "v": [
       "Egypt: Rybelsus 3, 7 and 14 mg tablets (Novo Nordisk Scientific Office), registrations EGY/BP/Apr.2022/0280/01, /02 and /03; Ozempic 0.25, 0.5 and 1 mg pens; Wegovy 0.25, 0.5, 1, 1.7 and 2.4 mg pens",
       "US: Rybelsus 3, 7 and 14 mg tablets; Ozempic oral tablets 1.5, 4 and 9 mg"
      ],
      "src": "eda-register-bio--semaglutide"
     },
     "qualitativeComposition": {
      "v": [
       {
        "n": "Salcaprozate sodium (SNAC)",
        "f": null,
        "fr": "no function recorded in the tool's excipient reference; it is the absorption enhancer in this product, but the leaflet states no function so none is claimed"
       },
       {
        "n": "Povidone K90",
        "f": "Binder",
        "fs": "excref"
       },
       {
        "n": "Cellulose microcrystalline",
        "f": "Diluent",
        "fs": "excref"
       },
       {
        "n": "Magnesium stearate",
        "f": "Lubricant",
        "fs": "excref"
       }
      ],
      "src": "eda-leaflet-rybelsus--semaglutide",
      "note": "Leaflet section 6, names only. The register's composition table prints the active alone (semaglutide 3 mg per tablet) and the leaflet prints the other four ingredients without amounts, so the two sources agree and no quantity is printed for any excipient."
     },
     "physical": {
      "v": {
       "text": "3 mg: white to light yellow, oval tablet, 7.5 mm x 13.5 mm, debossed 3 on one side and novo on the other. The 7 mg and 14 mg tablets are the same tablet with 7 or 14 on one side.",
       "shape": "oval",
       "colour": "white to light yellow",
       "imprint": "3 / novo (7 mg: 7 / novo; 14 mg: 14 / novo)",
       "score": null,
       "coat": "uncoated"
      },
      "src": "eda-leaflet-rybelsus--semaglutide"
     },
     "packaging": {
      "v": "Egypt: Al/Al blister cards, carton of 1 or 3 cards of 10 tablets (10 or 30 tablets); 1,575.00 EGP for one strip of 10 and 4,725.00 EGP for three. The leaflet lists pack sizes of 10, 30, 60 and 90 and adds that not all are marketed.",
      "src": "eda-register-bio--semaglutide"
     },
     "shelfLife": {
      "v": "24 months (3 mg); 30 months (7 mg and 14 mg)",
      "src": "eda-register-bio--semaglutide"
     },
     "storage": {
      "v": "Store below 30 C, in the original blister, protected from light and moisture",
      "src": "eda-register-bio--semaglutide"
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
    "conflictState": "one-source",
    "conflicts": [],
    "correction": "This record used to say that no semaglutide product was registered in Egypt. That came from searching the Human Pharmaceutical tab only: the register files semaglutide under Biological, where the same searches return Rybelsus 3, 7 and 14 mg tablets, Ozempic and Wegovy. The sentence is withdrawn and the Egyptian fields are filled from the Rybelsus 3 mg entry.",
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
   "state": "foreign_reference",
   "api": "Valsartan + hydrochlorothiazide",
   "strength": "see ref",
   "finding": "No valsartan/hydrochlorothiazide originator product is registered in Egypt: searches for Co-Diovan and Diovan return nothing. Outside Egypt the reference product is DIOVAN HCT (valsartan and hydrochlorothiazide) 80/12.5 mg film-coated tablets, NDA 020818, whose holder’s own label supplies the fields. It is not registered in Egypt.",
   "sources": [
    "https://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx"
   ],
   "retrieved": "2026-12-24",
   "ref": {
    "retrieved": "2026-12-24",
    "eda": {
     "state": "none",
     "tabs": [
      "Human Pharmaceutical"
     ],
     "tabsNote": "not recorded when the search ran; the logged queries and their row counts are those of the Human Pharmaceutical tab",
     "finding": "No valsartan/hydrochlorothiazide originator product. Searches for Co-Diovan and Diovan return nothing; the 50 valsartan products include many local valsartan/HCT combinations (Pressothioval, Blokatens HCT, Alkapress Trio, and others) but no Boehringer or Novartis product.",
     "queries": [
      "trade=Co-Diovan (0 rows)",
      "trade=Diovan (0 rows)",
      "generic=VALSARTAN (50 rows)"
     ],
     "src": "eda-register--valsartan-hctz"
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
     "src": "ob--valsartan-hctz"
    },
    "label": {
     "state": "found",
     "title": "DIOVAN HCT (valsartan and hydrochlorothiazide) tablet, film coated",
     "labeler": "NOVARTIS PHARMACEUTICALS CORPORATION",
     "setid": "d76a0419-05ee-437e-884c-65807aea9569",
     "published": "2026-02-16",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d76a0419-05ee-437e-884c-65807aea9569",
     "src": "dailymed--valsartan-hctz"
    },
    "fields": {
     "dosageFormRoute": {
      "v": "Film-coated tablet, oral",
      "src": "dailymed--valsartan-hctz"
     },
     "availableStrengths": {
      "v": [
       "Egypt: local valsartan/HCT combinations at 80/12.5, 160/12.5, 160/25 and 320/25 mg, none from the originator",
       "US: Diovan HCT 80/12.5, 160/12.5, 160/25, 320/12.5 and 320/25 mg"
      ],
      "src": "eda-register--valsartan-hctz"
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
      "src": "dailymed--valsartan-hctz",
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
      "src": "dailymed--valsartan-hctz"
     },
     "packaging": {
      "v": "US: bottles of 90 (NDC 0078-0314-34)",
      "src": "dailymed--valsartan-hctz"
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
    "conflictState": "one-source",
    "conflicts": [
     "The originator combination is not registered in Egypt, so this record has a US reference and only local Egyptian combinations to compare against."
    ],
    "saltBasis": {
     "statedOn": "not stated",
     "statement": "The record names the active as Valsartan ; Hydrochlorothiazide and states neither a salt nor a base equivalent, so the source is silent on which basis its numbers are on.",
     "basisOf": "the record's own active row, which is silent",
     "checked": "2026-12-24",
     "rule": "written as the source states it; no conversion applied"
    },
    "foreignRef": {
     "registeredInEgypt": false,
     "jurisdiction": "United States",
     "regulator": "US Food and Drug Administration (FDA)",
     "product": {
      "tradeName": "DIOVAN HCT (valsartan and hydrochlorothiazide) tablet, film coated",
      "holder": "Novartis Pharmaceuticals Corporation",
      "strength": "80 mg valsartan / 12.5 mg hydrochlorothiazide",
      "form": "Film-coated tablet, oral",
      "activeIngredient": "valsartan and hydrochlorothiazide",
      "approvalNumber": "NDA 020818",
      "approvalType": "new drug application (FDA)",
      "status": "prescription, marketed",
      "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d76a0419-05ee-437e-884c-65807aea9569",
      "retrieved": "2026-12-24"
     },
     "whyThisProduct": "Diovan HCT is the originator combination and the 80/12.5 mg film-coated tablet is the strength this record formulates.",
     "note": "Foreign reference, not an Egyptian registration."
    }
   }
  },
  "azithromycin-250": {
   "state": "found",
   "api": "Azithromycin dihydrate",
   "strengthRequested": "250 mg",
   "trade": "Azithromycin- Zeta Pharma 250 mg",
   "strength": "250.000 mg",
   "form": "Hard Gelatin Capsules",
   "applicant": "Zeta Pharma For Pharmaceutical Industries (Zeta Pharma)",
   "licensor": [],
   "reg": "38047",
   "regType": "Local",
   "mktType": "Tender&Export",
   "mkt": "Marketed",
   "status": [
    "Valid"
   ],
   "excipients": [
    {
     "group": "Capsule contents and shell, from the EDA-approved leaflet",
     "items": [
      "Anhydrous lactose",
      "Magnesium stearate",
      "Sodium lauryl sulfate",
      "Partially pregelatinised starch",
      "Purified talc",
      "Colloidal silicon dioxide (Aerosil 200)",
      "Gelatin",
      "Methylparaben",
      "Propylparaben",
      "Titanium dioxide",
      "Sunset yellow",
      "Carmoisine red",
      "Brilliant blue"
     ]
    }
   ],
   "excipNote": "Copied from the leaflet named in ref.eda.leaflet.",
   "leaflet": "http://196.46.22.218/dicomstorage/Attachments/70923101766_2911432262024715.pdf",
   "retrieved": "2026-12-24",
   "caution": "Marketing type is Tender&Export, not retail. The capsule is size 0, the size this tool's own capsule proposal assumes; no patent source states a capsule size.",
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
     "leaflet": "http://196.46.22.218/dicomstorage/Attachments/70923101766_2911432262024715.pdf",
     "note": "Chosen as the Egyptian 250 mg capsule reference because it is a size 0 capsule, the size this tool's own proposal assumes, and its leaflet is readable. Egyptian 250 mg capsules are also made by Memphis (Azithroheal) and jedco (Xithromin)."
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
     "src": "ob--azithromycin-250",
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
      "src": "eda-leaflet--azithromycin-250"
     },
     "availableStrengths": {
      "v": [
       "Egypt: 250 mg hard gelatin capsules (Zeta Pharma, Memphis as Azithroheal, jedco as Xithromin); 500 mg hard gelatin capsules and film-coated tablets; suspensions",
       "US: Zithromax 250 mg capsules (DISCN); 250 and 500 mg tablets; suspensions"
      ],
      "src": "eda-register--azithromycin-250"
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
      "src": "eda-leaflet--azithromycin-250",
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
      "src": "eda-register--azithromycin-250"
     },
     "packaging": {
      "v": "Carton box containing Al/transparent PVC strips of 3 hard gelatin capsules size zero, with the leaflet",
      "src": "eda-register--azithromycin-250"
     },
     "shelfLife": {
      "v": "24 months",
      "src": "eda-register--azithromycin-250",
      "note": "The register states 24 months; the leaflet says only \"See outer pack\"."
     },
     "storage": {
      "v": "Store at a temperature not exceeding 30 C, in a dry place",
      "src": "eda-register--azithromycin-250"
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
    "conflictState": "disagree",
    "conflicts": [
     "Two different capsule formulations are in play. The record's capsule variant is this tool's proposal, built on lactose, maize starch and a magnesium stearate/sodium lauryl sulfate blend; the Egyptian marketed 250 mg capsule (Zeta Pharma) is built on anhydrous lactose, partially pregelatinised starch, talc and colloidal silicon dioxide with a coloured shell. Both are recorded, neither replaces the other.",
     "Marketing type: the Egyptian reference product is Tender&Export rather than a retail pack."
    ]
   }
  }
 }
};

/* BERBERINE-500, THE CLAIM TO RESTORE -------------------------------------
   The record's `basis` used to say the composition is "used exactly as the
   table prints it". It no longer does, and it must not go back until someone
   has read Table 1 itself. Why: the patent (WO 2019/024949 A1) ships its
   tables as images, so the copy available here cannot be read; the readable
   web text of the same table prints 9 mg of croscarmellose where this record
   carries 18.00 mg (the figure its own 900.0 mg core adds up to, and the one
   the patent's description repeats in Example 5 as a comparative).
   WHERE THE CHECK BELONGS: against a readable copy of Table 1 of Example 1,
   row by row, before "followed as the patent gives it" is strengthened back
   to a claim of exact agreement. If the table agrees, the original sentence
   can return; if it does not, the row that differs has to be settled on the
   card first. No figure was changed by this note or by that edit. */
