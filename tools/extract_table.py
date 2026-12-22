"""The one step that needs a model: reading the formulation table off a page.

This is deliberately not implemented. Everything else in the lookup runs today
without a paid account; this function is the only place a key is needed, so it
stays in one clearly marked place.

What it must return, once it is filled in
-----------------------------------------
A dict, or None when the page does not actually carry a formulation table:

    {
      "label_claim_mg": 500,            # the strength printed on the paper
      "tablet_weight_mg": 620.0,        # the paper's stated or summed weight
      "rows": [                         # one per excipient, in the paper's order
        {"name": "Microcrystalline cellulose",
         "role": "diluent",             # diluent, binder, disintegrant, lubricant,
                                        # glidant, film, other, or null if unclear
         "mg_per_tablet": 150.0,
         "percent_ww": 24.19,
         "quote": "MCC 150 mg (24.19%)"} # the exact words on the page for this row
      ],
      "table_caption": "Table 1. Composition of the tablets",
      "quotes": {"tablet_weight": "...", "label_claim": "..."},
      "confidence": "high"              # high, medium or low
    }

Rules that the implementation must keep, because the rest of the tool depends
on them:

  * Every number carries a verbatim `quote` copied from the page. No number
    without a quote.
  * Nothing is inferred. If the paper does not state the tablet weight, return
    it as None rather than adding the rows up and calling it the weight.
  * Nothing is corrected. If the paper's percentages do not add to 100, return
    them as printed; the tool shows the gap.
  * The strength on the page wins over the strength in the request.

The caller (tools/lookup.py) treats a NotImplementedError as "the page is
attached, the numbers are not", and the record says so in `extraction.state`.
"""

EXTRACTION_STATE = "pending-model"

MODEL_CALL_BUDGET_NOTE = (
    "One call per candidate page. On Claude Haiku 5.5 ($0.10 input and $0.50 "
    "output per million tokens) a page plus instructions is roughly $0.004."
)


def extract_formulation_table(page_text, page_image_path, api_name):
    """Read the formulation table off one page.

    Args:
        page_text: the page's text layer, layout kept (str).
        page_image_path: a rendered PNG of the same page, for a vision model (str).
        api_name: the API that was searched for (str).

    Returns:
        dict as described in the module docstring, or None.

    Raises:
        NotImplementedError until a model key exists.
    """
    raise NotImplementedError(
        "Table extraction is not implemented yet: this step needs a model key. "
        "The draft holds the page image, the source and the passage around the "
        "API name, and says no numbers were read. " + MODEL_CALL_BUDGET_NOTE
    )
