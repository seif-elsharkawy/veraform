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
var COVERAGE = {};
