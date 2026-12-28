/* Finished-product tests: the patent method a record's own document discloses.
   The sixth tab carries six tests; dissolution prints two labelled methods side
   by side and never merged - the reference method the public databases hold for
   this product, and the method the record's own document used, which is not
   binding on anything. Only three records' documents give one today, so the map
   is short on purpose: an absent entry means the document discloses no method,
   and the tab prints the reference method alone rather than an empty heading.

   Transcribed from finished-tests-patch-2026-12-28.json. A condition the paper
   does not state is absent here rather than filled with a default: the tab says
   what the paper says and no more. */
var FT_PATENT={
 "atorvastatin-80": {
  "label": "Patent method",
  "stated": "The patent reports its own dissolution data at pH 2.2 and 75 rpm, and the best of its four formulations released 81% at ten minutes.",
  "conditions": {
   "medium_pH": "2.2",
   "speed": "75 rpm",
   "timepoint": "10 min, 81% (formulation I)"
  },
  "apparatus": null,
  "apparatusNote": "The record's summary states no apparatus, so none is recorded.",
  "source": "the record's own document (the patent), as summarised in the record's cautions; the patent was not re-read in this pass",
  "binding": false
 },
 "metronidazole-50ec": {
  "label": "Patent method",
  "stated": "The document reports one dissolution test on the capsules at pH 1.0 (0.1 N HCl), 120 minutes, n=6, mean release 6% against a specification of not more than 10% at 120 minutes (Ph. Eur.).",
  "conditions": {
   "medium": "0.1 N HCl (pH 1.0)",
   "time": "120 min",
   "replicates": "6",
   "result": "6% mean",
   "spec": "not more than 10% at 120 min (Ph. Eur.)"
  },
  "apparatus": null,
  "apparatusNote": "The document prints no apparatus or volume, so none is recorded.",
  "source": "the record's own document, quoted in its docgap field",
  "binding": false
 },
 "lacosamide-gr": {
  "label": "Patent method",
  "stated": "The paper's dissolution medium is 0.1 N HCl. It gives a medium and nothing else.",
  "conditions": {
   "medium": "0.1 N HCl"
  },
  "apparatus": null,
  "apparatusNote": "No apparatus, volume or time is stated in the paper as the record summarises it, so none is recorded. This is a medium, not a full method.",
  "source": "the record's own document, as summarised in its cautions",
  "binding": false
 }
};
