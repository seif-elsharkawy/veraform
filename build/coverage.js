/* ---------------- coverage: has this API been swept? ----------------
   A record proves one documented formulation exists. It says nothing about
   whether other strengths were looked for and not found. That difference is
   the whole question a reader has when they see a single-strength card, so it
   is stated on the card, above the formula, before any number.

   This map is the only place the state lives. It is keyed by API id and holds
   one entry per API, never one per strength, so an API with two or three
   documented strengths states its coverage once and lists them under it. A
   record absent from this map has not been swept, and says so.

   Shape:
     COVERAGE["<api id>"] = {
       state:      "swept" | "not_swept",
       swept_on:   "YYYY-MM-DD",      // the day the search ran
       searched:   "what was searched, in one sentence",
       found:      "what the search found, in one sentence",
       strengths:  [ {label:"100 mg", record:"<api id>", note:"which document"} ]
     };

   Nothing is added here until the search has actually been done. An empty
   entry, or an entry with state "not_swept", prints the not-swept line: a
   record that has not been swept must never look like one that has. */
var COVERAGE = {
  "berberine": {
    state: "swept",
    swept_on: "2026-12-23",
    searched: "patent databases, journal literature, the Chinese NMPA register and the Egyptian market for berberine tablets and combinations",
    found: "five documented tablet compositions (100 mg dispersible patent, 100 mg marketed label, 300 mg patent, 500 mg patent, and an EP combination example), a 552.5 mg journal formulation not built here, and a set of actives-only products that state no amounts",
    strengths: [
      {label: "100 mg", record: "berberine-100-marketed", note: "approved label, 国药准字 H44021349"},
      {label: "100 mg", record: "berberine", note: "CN1682720A dispersible tablet"},
      {label: "300 mg", record: "berberine-300", note: "CN103301084B Example 1"},
      {label: "500 mg", record: "berberine-500", note: "WO2019024949A1 Example 1"},
      {label: "320 mg combination", record: "berberine-combo", note: "EP3117825A1 Example 1, four actives"}
    ]
  },
  "metronidazole": {
    state: "swept",
    swept_on: "2026-12-23",
    searched: "journal literature and the Egyptian market for metronidazole tablet compositions",
    found: "two documented 200 mg tablet formulas from the published literature; the record on the tool is the one this build models, and the second is held for a decision",
    strengths: [ {label: "200 mg", record: "metronidazole", note: "the record this build models"} ]
  },
  "letrozole": {
    state: "swept",
    swept_on: "2026-12-23",
    searched: "patent databases and the UK SmPC for letrozole tablet compositions",
    found: "two documented 2.5 mg formulas (a direct-compression patent example built here, and a wet-granulation patent example not built), plus the originator product whose excipients are named without amounts",
    strengths: [ {label: "2.5 mg", record: "letrozole", note: "CN107737112B Example 1"} ]
  },
  "paracetamol": {
    state: "swept",
    swept_on: "2026-12-23",
    searched: "the BASF Generic Drug Formulations collection and journal literature for paracetamol tablet compositions",
    found: "six documented formulas: two 500 mg direct-compression variants, a 500 mg wet-granulation core, a 200 mg children's tablet, a 300 mg chewable and a 500 mg effervescent. One is modelled here",
    strengths: [ {label: "500 mg", record: "paracetamol", note: "BASF Generic Drug Formulations No. 1"} ]
  }
};
