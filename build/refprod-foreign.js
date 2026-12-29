/* The originator product outside Egypt, for the records where the Egyptian
   register holds no originator brand.

   He set the rule: if there is no originator in Egypt, look outside Egypt. So a
   record whose EDA record is a local product, a bulk registration, a licensee's
   product or absent altogether is not left with nothing: the card prints the
   originator product approved by another regulator, with the authority, the
   country and the regulator's own citation, and says in words that it is not an
   Egyptian registration.

   Every entry here was read from the regulator's own record, never from a brand
   name. The FDA entries are the Orange Book products file this build already
   carries (build/refprod.js meta.sources 'ob--<record>'), each with its
   application number and the date it was read; the file is the regulator's own
   published data file, at https://www.fda.gov/media/76860/download?attachment.

   match says, in words, what was compared and what it came to. Two records are
   deliberately absent:
     celecoxib-200-tablet  the originator brand at 200 mg is a hard capsule in
                           every register checked (Egypt, the US Orange Book, and
                           the EMA's own list of nationally authorised celecoxib
                           products), so no originator tablet exists to print.
     vitamind3             colecalciferol has no originator listing: the 1,000 IU
                           tablets authorised in the EU are generic or branded
                           generics (HPRA PA1876/008/002; Stexerol-D3 on the UK
                           register), not an originator product.
   Both keep the "no reference product" line, with the reason stated. */
var REFPROD_FOREIGN={
 "meta": {
  "title": "Originator product outside Egypt, per record",
  "rule": "printed only where the EDA register record does not establish an originator brand in Egypt, and only where the regulator's own record shows the same strength and the same dosage form as this record",
  "notEgyptian": "every entry is a product approved outside Egypt. It is not an Egyptian registration and says nothing about Egyptian availability."
 },
 "byId": {
  "azithromycin-250": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "ZITHROMAX", "strength": "EQ 250MG BASE", "form": "capsule", "route": "oral",
   "appl": "NDA 050670", "status": "discontinued in the Orange Book, and still the RLD for that form",
   "match": "the same strength (250 mg) and the same form (hard capsule) as this record",
   "src": "ob--azithromycin-250", "retrieved": "2026-12-24"
  },
  "semaglutide": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "RYBELSUS", "strength": "3MG", "form": "tablet", "route": "oral",
   "appl": "NDA 213051", "status": "prescription; the 7 mg and 14 mg tablets are the same application",
   "match": "the 3 mg tablet of the application that also covers the 7 mg and 14 mg tablets this record holds",
   "src": "ob--semaglutide", "retrieved": "2026-12-26"
  },
  "metformin": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "GLUCOPHAGE", "strength": "500MG", "form": "tablet", "route": "oral",
   "appl": "NDA 020357", "status": "discontinued in the Orange Book; still marked RLD, with the Federal Register note that it was not withdrawn for safety or effectiveness",
   "match": "the same strength (500 mg) and the same form (immediate-release tablet) as this record",
   "src": "ob--metformin", "retrieved": "2026-12-24"
  },
  "losartan-100": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "COZAAR", "strength": "100MG", "form": "tablet", "route": "oral",
   "appl": "NDA 020386", "status": "prescription",
   "match": "the same strength (100 mg) and the same form (film-coated tablet) as this record",
   "src": "ob--losartan-100", "retrieved": "2026-12-24"
  },
  "cefixime": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "SUPRAX", "strength": "200MG", "form": "tablet", "route": "oral",
   "appl": "NDA 050621", "status": "discontinued in the Orange Book",
   "match": "the same strength (200 mg) and the same form (tablet) as this record",
   "src": "ob--cefixime", "retrieved": "2026-12-24"
  },
  "clarithromycin": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "BIAXIN", "strength": "500MG", "form": "tablet", "route": "oral",
   "appl": "NDA 050662", "status": "discontinued in the Orange Book",
   "match": "the same strength (500 mg) and the same form (film-coated tablet) as this record",
   "src": "ob--clarithromycin", "retrieved": "2026-12-24"
  },
  "esomeprazole": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "NEXIUM", "strength": "EQ 20MG BASE", "form": "capsule", "route": "oral",
   "appl": "NDA 021153", "status": "prescription; a delayed-release capsule of enteric-coated pellets",
   "match": "the same strength (20 mg) and the same form and release (delayed-release capsule) as this record",
   "src": "ob--esomeprazole", "retrieved": "2026-12-24"
  },
  "rosuvastatin": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "CRESTOR", "strength": "EQ 10MG BASE", "form": "tablet", "route": "oral",
   "appl": "NDA 021366", "status": "prescription",
   "match": "the same strength (10 mg) and the same form (film-coated tablet) as this record",
   "src": "ob--rosuvastatin", "retrieved": "2026-12-24"
  },
  "cetirizine": {
   "authority": "FDA", "country": "United States", "register": "Orange Book (products.txt data file)",
   "trade": "ZYRTEC ALLERGY", "strength": "10MG", "form": "tablet", "route": "oral",
   "appl": "NDA 019835", "status": "over the counter",
   "match": "the same strength (10 mg) and the same form (film-coated tablet) as this record",
   "src": "ob--cetirizine", "retrieved": "2026-12-24"
  }
 }
};
