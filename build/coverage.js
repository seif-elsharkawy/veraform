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
  "telmisartan": {
    records: ["telmisartan"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "patent literature and published composition documents for telmisartan tablets",
    layout: "list",
    strengths: [
      {label: "80 mg", record: "telmisartan", note: "US 2011/0189295 A1: a 480.0 mg sorbitol core"},
      {label: "80 mg", state: "not-built", note: "WO 2010/063997 A1: a 520 mg mannitol tablet. It disagrees with the other 80 mg document; both are shown and neither is averaged"},
      {label: "20 mg and 40 mg", state: "nothing", note: "no quantified composition found at either strength"},
      {label: "percentage ranges only", state: "nothing", note: "US 2009/0030057 gives ranges, not a composition"}
    ]
  },
  "lacosamide-gr": {
    records: ["lacosamide-gr"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "the journal literature for gastro-retentive lacosamide tablets",
    layout: "list",
    strengths: [
      {label: "100 mg", record: "lacosamide-gr", note: "IJPAR 15(1) 2026, Table 1 (formulation LGT8)"}
    ]
  },
  "lacosamide-sr": {
    records: ["lacosamide-sr"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "the journal literature for sustained-release lacosamide tablets",
    layout: "list",
    strengths: [
      {label: "100 mg", record: "lacosamide-sr", note: "Bull. Korean Chem. Soc. 2014, 35(2) 557, Table 1"}
    ]
  },
  "semaglutide": {
    records: ["semaglutide"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "the tablet label and the patent literature for oral semaglutide",
    layout: "list",
    strengths: [
      {label: "tablet, amounts without a weight", record: "semaglutide", note: "the record holds the amounts the label states and no tablet weight, which its badge already says"},
      {label: "injection, 1.34 mg/mL", state: "not-built", note: "EP 3,448,416 A1 documents it in full and it is not on this tool"}
    ]
  },
  "vitamind3": {
    records: ["vitamind3"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "the patent literature for cholecalciferol tablets",
    layout: "list",
    strengths: [
      {label: "50,000 IU", state: "not-built", note: "US 9,801,821 B2: two complete tablets, printed at 210 mg and 210.079 mg, both row sums closing"},
      {label: "1000 IU (this record)", state: "nothing", note: "no document found at 1000 IU; the milligram basis here is a blend at 100,000 IU/g, not pure cholecalciferol"}
    ]
  },
  "aescin": {
    records: ["aescin-deas-gel"],
    state: "swept",
    swept_on: "2026-12-24",
    /* the sentence carries only what the table under it cannot: which registers
       were swept and that nothing else was. The strength, the product and the
       document behind it are the table's three columns. */
    searched: "the Egyptian Drug Authority register and the Polish register of medicinal products; no other register or market was searched",
    layout: "list",
    strengths: [
      {label: "1 g aescin + 5 g diethylamine salicylate per 100 g", record: "aescin-deas-gel", note: "Reparil-Gel N, EDA registration 24521 (CID, Under License); section 2 of its summary of product characteristics, Polish register"}
    ]
  },
  "berberine": {
    records: ["berberine","berberine-100-marketed","berberine-300","berberine-500","berberine-combo"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "patent databases, journal literature, the Chinese NMPA register and the Egyptian market for berberine tablets and combinations",
    layout: "list",
    strengths: [
      {label: "100 mg", record: "berberine-100-marketed", note: "approved label, 国药准字 H44021349"},
      {label: "100 mg", record: "berberine", note: "CN1682720A dispersible tablet"},
      {label: "300 mg", record: "berberine-300", note: "CN103301084B Example 1"},
      {label: "500 mg", record: "berberine-500", note: "WO2019024949A1 Example 1"},
      {label: "320 mg combination", record: "berberine-combo", note: "EP3117825A1 Example 1, four actives"},
      {label: "552.5 mg journal formulation", state: "not-built", note: "not built here: it states no label claim, contradicts itself about which formula was optimised, and its assay assumes a 100 mg tablet"},
      {label: "actives-only products", state: "nothing", note: "they state no amounts"}
    ]
  },
  "metronidazole": {
    records: ["metronidazole","metronidazole-200","metronidazole-50ec"],
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "journal literature and patents for metronidazole tablet compositions, the UK SmPC for the 400 mg film-coated tablet, and patents for the 50 mg enteric-coated pellet capsule",
    strengths: [
      {label: "200 mg", record: "metronidazole-200", note: "Ars Pharmaceutica Table 1, batch II - the reference formula; a patent example is listed on that card as an alternate"},
      {label: "50 mg enteric-coated capsule", record: "metronidazole-50ec", note: "WO 2013/186191 A1 - composition not readable (image tables)"},
      {label: "400 mg", record: "metronidazole", note: "no quantitative composition published; the record is the tool's starting range"},
      {label: "250 mg and 500 mg", state: "nothing", note: "labels name excipients, no amounts"}
    ]
  },
  "letrozole": {
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "patent databases and the UK SmPC for letrozole tablet compositions",
    strengths: [ {label: "2.5 mg", record: "letrozole", note: "CN107737112B Example 1"} ,
      {label: "2.5 mg, wet-granulation example", state: "not-built", note: "the patent's second example, not built here"}]
  },
  "paracetamol": {
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "the BASF Generic Drug Formulations collection and journal literature for paracetamol tablet compositions",
    strengths: [ {label: "500 mg", record: "paracetamol", note: "BASF Generic Drug Formulations No. 1"} ,,
      {label: "500 mg, second direct-compression variant", state: "not-built", note: "documented in the same collection, not built here"},
      {label: "500 mg, wet-granulation core", state: "not-built", note: "documented in the same collection, not built here"},
      {label: "200 mg children's tablet", state: "not-built", note: "documented in the same collection, not built here"},
      {label: "300 mg chewable", state: "not-built", note: "documented in the same collection, not built here"},
      {label: "500 mg effervescent", state: "not-built", note: "documented in the same collection, not built here"}]
  },
  "metformin": {
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "the BASF formulary, patents and the UK SmPC for metformin tablet compositions",
    strengths: [
      {label: "500 mg IR", record: "metformin", note: "the record on this tool is that paper's own Table 1 formulation F1, with the tablet mass its text states; the BASF formula is documented and not built yet"},
      {label: "1000 mg IR", state: "not-built", note: "US 6,667,054 B2, five variants"},
      {label: "500, 850, 1000 mg ER", state: "not-built", note: "US 6,676,966 B1, percentages only, no mg per tablet"},
      {label: "850 mg IR", state: "nothing", note: "excipients named, no amounts"}
    ,,
      {label: "fixed combinations", state: "nothing", note: "ten or more publish no excipient-level composition"}]
  },
  "ibuprofen": {
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "the BASF formulary, patents, the Health Canada monograph and the UK market for ibuprofen tablet compositions",
    strengths: [
      {label: "200 mg", record: "ibuprofen", note: "the record built on this tool"},
      {label: "150 mg", state: "not-built", note: "BASF, children's tablets"},
      {label: "400 mg", state: "not-built", note: "BASF, four variants"},
      {label: "600 mg", state: "nothing", note: "excipients named, no amounts"},
      {label: "800 mg", state: "nothing", note: "US 4,609,675 gives ranges and a granulate, not fixed amounts: a composition could only be built by choosing a point inside each range, which this tool does not do"}
    ]
  },
  "diclofenac": {
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "the BASF formulary, patents, a manufacturer formulation sheet and labels for diclofenac tablet compositions",
    strengths: [
      {label: "50 mg", record: "diclofenac", state: "found", note: "the record on this tool, enteric coated"},
      {label: "75 mg ER", state: "not-built", note: "Lubrizol formulation sheet, Carbopol 971P matrix - a full composition"},
      {label: "100 mg SR and 125 mg SR", state: "not-built", note: "US 5,874,107 - full compositions"},
      {label: "25 mg", state: "nothing", note: "marketed as sodium and potassium salts; the labels name the excipients and give no amounts"}
    ,,
      {label: "combinations with misoprostol and omeprazole", state: "nothing", note: "actives-only in every source found"}]
  },
  "atorvastatin": {
    records: ["atorvastatin","atorvastatin-80"],
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "patent databases and the Lipitor label for atorvastatin tablet compositions",
    strengths: [
      {label: "80 mg", record: "atorvastatin-80", note: "US 2009/0226515 A1 Example 1, formulation I"},
      {label: "20 mg", record: "atorvastatin", note: "no published composition: the record is the tool's starting range"},
      {label: "10 mg and 40 mg", state: "nothing", note: "Lipitor label names excipients, no amounts"},
      {label: "about 9 mg", state: "not-built", note: "US 7,790,197 B2 examples - not a marketed strength"}
    ]
  },
  "losartan": {
    records: ["losartan","losartan-100"],
    state: "swept",
    layout: "list",
    swept_on: "2026-12-23",
    searched: "patent databases and the product SmPCs for losartan potassium tablet compositions",
    strengths: [
      {label: "50 mg", record: "losartan", note: "manufacturer's quantitative declaration"},
      {label: "100 mg", record: "losartan-100", note: "US 2009/0215756 A1, Tables 1 and 2"},
      {label: "25 mg", state: "nothing", note: "SmPCs name the active and a lactose amount only"}
    ]
  }
};
