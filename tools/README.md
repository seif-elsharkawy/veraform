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

## The one step that is not built

`tools/extract_table.py` holds `extract_formulation_table()`. It raises
`NotImplementedError` on purpose: reading the numbers off the page needs a
model call, and that needs a key. The draft records `extraction.state` as
`pending-model` and says, in the tool, that no numbers were read. The function's
docstring states the exact shape it must return and the rules it must keep: a
verbatim quote for every number, nothing inferred, nothing corrected.

## The licence rule

A page image is only kept when the open-access record states a licence that
allows it (CC-BY, CC-BY-SA, CC-BY-NC, CC-BY-NC-SA, CC-BY-ND, CC0, public
domain). Without one the draft is still written, naming the page and the
document, and the image is withheld with the reason printed in the record.
When the best paper carries no licence, the lookup also drafts the best
licensed alternative, so the reviewer has something they can actually look at.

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
