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
    records: ["berberine","berberine-100-marketed","berberine-300","berberine-500","berberine-combo"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "patent databases, journal literature, the Chinese NMPA register and the Egyptian market for berberine tablets and combinations",
    found: "five documented tablet compositions (100 mg dispersible patent, 100 mg marketed label, 300 mg patent, 500 mg patent, and an EP combination example), a 552.5 mg journal formulation not built here, a 552.5 mg journal formulation that is not built here, because it states no label claim, contradicts itself about which formula was optimised, and its assay assumes a 100 mg tablet, and a set of actives-only products that state no amounts",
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
    swept_on: "2026-12-23",
    searched: "journal literature and patents for metronidazole tablet compositions, the UK SmPC for the 400 mg film-coated tablet, and patents for the 50 mg enteric-coated pellet capsule",
    found: "two documented 200 mg tablet formulas (a published reference batch built here, and a patent example listed on that card as an alternate), a 50 mg enteric-coated pellet capsule whose formulation tables are images and are therefore a documented strength with no readable composition, a 400 mg strength with no quantitative composition published, and 250 and 500 mg strengths whose labels name excipients without amounts",
    strengths: [
      {label: "200 mg", record: "metronidazole-200", note: "Ars Pharmaceutica Table 1, batch II - the reference formula"},
      {label: "50 mg enteric-coated capsule", record: "metronidazole-50ec", note: "WO 2013/186191 A1 - composition not readable (image tables)"},
      {label: "400 mg", record: "metronidazole", note: "no quantitative composition published; the record is the tool's starting range"},
      {label: "250 mg and 500 mg", state: "nothing", note: "labels name excipients, no amounts"}
    ]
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
    found: "six documented formulas: two 500 mg direct-compression variants, a 500 mg wet-granulation core, a 200 mg children's tablet, a 300 mg chewable and a 500 mg effervescent. One is built here",
    strengths: [ {label: "500 mg", record: "paracetamol", note: "BASF Generic Drug Formulations No. 1"} ]
  },
  "metformin": {
    state: "swept",
    swept_on: "2026-12-23",
    searched: "the BASF formulary, patents and the UK SmPC for metformin tablet compositions",
    found: "two strengths with a complete composition (500 mg immediate release in the BASF formulary and in a wet-granulation paper, and 1000 mg immediate release in US 6,667,054 B2), three extended-release strengths with percentages only (US 6,676,966 B1), an 850 mg immediate release with excipients named and no amounts, and ten or more fixed combinations that publish no excipient-level composition",
    strengths: [
      {label: "500 mg IR", record: "metformin", note: "the record on this tool is the tool's starting range around that paper's excipient list; the BASF formula is documented and not built yet"},
      {label: "1000 mg IR", state: "not-built", note: "US 6,667,054 B2, five variants"},
      {label: "500, 850, 1000 mg ER", state: "not-built", note: "US 6,676,966 B1, percentages only, no mg per tablet"},
      {label: "850 mg IR", state: "nothing", note: "excipients named, no amounts"}
    ]
  },
  "ibuprofen": {
    state: "swept",
    swept_on: "2026-12-23",
    searched: "the BASF formulary, patents, the Health Canada monograph and the UK market for ibuprofen tablet compositions",
    found: "five tablet strengths (150, 200, 400, 600 and 800 mg), complete compositions for 150 mg and for 400 mg in four variants (two direct compression, two wet granulation), the 200 mg record already on the tool, built from the published direct-compression formula it cites, and no quantified composition for 600 mg or 800 mg",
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
    swept_on: "2026-12-23",
    searched: "the BASF formulary, patents, a manufacturer formulation sheet and labels for diclofenac tablet compositions",
    found: "four strengths with a complete composition. The 50 mg strength has three separate documents: BASF's wet-granulation core formula, BASF's direct-compression formula, and the enteric-coated formula from Muca et al. that the record on this tool is built from - three documents, not one counted twice. The 75 mg extended release is from a Lubrizol sheet, and 100 mg and 125 mg sustained release are in US 5,874,107. A 25 mg strength is marketed with no quantified composition, and the combinations with misoprostol and omeprazole are actives-only in every source found",
    strengths: [
      {label: "50 mg", record: "diclofenac", state: "found", note: "the record on this tool, enteric coated"},
      {label: "75 mg ER", state: "not-built", note: "Lubrizol formulation sheet, Carbopol 971P matrix - a full composition"},
      {label: "100 mg SR and 125 mg SR", state: "not-built", note: "US 5,874,107 - full compositions"},
      {label: "25 mg", state: "nothing", note: "marketed as sodium and potassium salts; the labels name the excipients and give no amounts"}
    ]
  },
  "atorvastatin": {
    records: ["atorvastatin","atorvastatin-80"],
    state: "swept",
    swept_on: "2026-12-23",
    searched: "patent databases and the Lipitor label for atorvastatin tablet compositions",
    found: "one strength with a complete published composition (80 mg, in two documents, one of them with four variants and dissolution data), no quantified composition for the 10, 20 or 40 mg strengths, and a patent whose examples are about 9 mg tablets, which this tool keeps for its disintegrant comparison only",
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
    swept_on: "2026-12-23",
    searched: "patent databases and the product SmPCs for losartan potassium tablet compositions",
    found: "two strengths with a complete composition (50 mg as a manufacturer's quantitative declaration closing at 164 mg, and 100 mg as a patent table closing exactly at a 300.00 mg core and 309.05 mg coated tablet, with its intra/extragranular split), and a 25 mg strength with no quantified composition",
    strengths: [
      {label: "50 mg", record: "losartan", note: "manufacturer's quantitative declaration"},
      {label: "100 mg", record: "losartan-100", note: "US 2009/0215756 A1, Tables 1 and 2"},
      {label: "25 mg", state: "nothing", note: "SmPCs name the active and a lactose amount only"}
    ]
  }
};
