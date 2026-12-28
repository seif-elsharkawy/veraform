# Draft lookup

One API name in, one draft out. This is the first slice of the "the tool finds
its own records" idea, built to run on GitHub Actions with no server and no
paid account.

## What a run does

1. **Search.** OpenAlex and Crossref, for papers about the API in a tablet
   formulation. OpenAlex is asked for open-access records only; Crossref
   supplies the DOI metadata.
2. **Choose.** Candidates are ranked: a tablet paper in a journal, with a real
   open-access PDF, beats a preprint, and anything about a buccal film, a gel
   or an injection is pushed down, because the tool does not calculate those.
3. **Download and read.** The PDF is downloaded (30 MB cap), and every page is
   read with `pdftotext`.
4. **Find the page.** Each page is scored on what a formulation table looks
   like: a caption that names the formulation, rows of numbers, excipient
   names, a run of mg values, the API's name. A page with no caption naming a
   formulation and no rows of numbers is refused, not guessed at.
5. **Keep the page.** That page is rendered to a PNG with `pdftoppm`, at 130 dpi.
6. **Write the draft.** `drafts/<slug>/record.json` plus the page image.

## The reading step

`tools/extract_table.py` holds `extract_formulation_table()`. It has two readers.

**The text layer** (built, no key, no cost). A table a PDF carries as text is
read by column position: the caption names the table, the header line gives the
column positions, and every body line is split at those positions into a layer
cell, an ingredient cell and one cell per printed formulation. What it returns,
and why each part is there:

- `rows`: one per ingredient per layer, with the mg the page prints and the
  whole printed line as its `quote`. A cell the page leaves empty is `None`,
  never zero.
- `layers`: the layer labels printed in the margin (upper, middle, lower...).
  A layered tablet prints the same ingredient once per layer, so each becomes
  its own row: flattening them would put three actives in one formula.
- `columns`: one per printed formulation (MM1..MM3, TL1..TL3), each with the
  strength and the total weight the page prints for it. `selected` says which
  column the draft reads, and `selected_because` says why in words: a strength
  that was asked for, a sentence that names the optimised batch, or the first
  column with rows in every printed layer.
- `totals`: the sum of the rows against the total weight the page prints. A
  mismatch is not corrected: both numbers are returned and `state` becomes
  `extracted-total-mismatch`.
- `strength`: the API's mg in the selected column, summed across the layers it
  is printed in, with the sentence that produced the sum.
- `quote_check`: how many rows were found verbatim in the page's text layer.
- `cost`: what the read spent. The text reader spends nothing.

**A model** (not built). A page with no text layer, or a table the position
reader cannot resolve, returns `state: "needs-model"` with a note naming what is
needed: `VERAFORM_MODEL_KEY` in the workflow's environment, as a repository
secret. No key is stored in the repository, in a record, or in a message.

States a draft can carry: `extracted`, `extracted-total-mismatch` (rows and
printed total disagree), `needs-model` (no text layer, no key), `no-table` (a
table was found but not the column that was asked for). The draft card shows the
rows, the layers, the quote beside every number, the totals check and the cost.

## The licence rule

A page image is only kept when the open-access record states a licence that
allows it (CC-BY, CC-BY-SA, CC-BY-NC, CC-BY-NC-SA, CC-BY-ND, CC0, public
domain). Without one the draft is still written, naming the page and the
document, and the image is withheld with the reason printed in the record.
When the best paper carries no licence, the lookup also drafts the best
licensed alternative, so the reviewer has something they can actually look at.

## How the PDF is found

A gold open-access paper often carries no direct PDF link: OpenAlex's best
location is the publisher page, and the PDF hangs off it. Dropping a candidate
on a missing link reported "no data" about a paper anyone can read, so the link
is resolved before a candidate is dropped:

1. the record's own PDF link;
2. the PDF link of any open-access location (PubMed Central, a repository);
3. the record's landing page, then each open-access location's landing page:
   the `citation_pdf_url` metadata, a `link rel=alternate type=application/pdf`,
   then an anchor whose href or label says PDF;
4. Unpaywall, which needs one contact address. Set `UNPAYWALL_EMAIL` in the
   workflow environment to turn this step on. With it unset the step is skipped
   and the skip is recorded against the candidate.

A server that answers with a web page instead of a file is recorded as such,
browser check included: PubMed Central serves its PDFs behind a JavaScript
challenge, so a paper that exists only there is named as such rather than
counted as an absence of data.

## What a run leaves behind

- `drafts/<slug>/record.json` and the page image: the draft, as before. Its
  source block now also says where the PDF came from (`pdf_found_via`) and what
  was tried first (`pdf_resolution`).
- `drafts/search-<api>.json`: the run log. The exact queries, how many records
  each returned, and every candidate considered with its outcome and the reason
  it was dropped. A run that finds nothing still writes it, so an absence is a
  searched absence with a reason attached.

## Running it

On GitHub: Actions → Draft lookup → Run workflow, on the branch you want the
draft committed to.

Locally:

```bash
sudo apt-get install -y poppler-utils   # pdftotext, pdftoppm
python3 tools/lookup.py --api lacosamide --out drafts
```

Exit code 3 means no draft was produced; the printed `tried` list says what
each candidate failed on.

## What it does not do

- It does not publish. `counts_as_published` is always `false`, and the tool
  refuses to display any draft that claims otherwise.
- It does not read the table. That is the stub above.
- It does not judge the paper. A draft names the document, the page and the
  passage; a person decides.
