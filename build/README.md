# build

The sources of the single-file tool, and the script that assembles them.

```
build/assemble.py      reads everything below, folds in ../drafts, writes ../index.html
build/head.html        the page shell, the CSS, the toolbar
build/data-blocks.html the data the tool ships with (the 35 APIs, excipients, sources, coat, pairs)
build/engine.js        the calculation engine
build/studio.js        the formula studio and the sheets around it
build/trace.js         the calculation trace
build/srcrec.js        the source records
build/prov.js          data status and provenance
build/app.js           the list, the card, the forms
build/drafts.js        the Drafts button and sheet
```

Rebuild after any change to the sources or after a lookup writes a draft:

```bash
python3 build/assemble.py
```

It prints how many bytes it wrote and how many drafts it folded in. Pillow is
optional: with it, page images are shrunk to 1000 px wide JPEGs before they go
into the page; without it the PNG is embedded as it is, and the file gets
bigger.

## What a draft can and cannot do

A draft adds the paper, the page, the passage and the page image to the Drafts
sheet, and nothing else. It is not one of the 35 records, the "5 of 35" line
does not move, and no calculation reads it. `drafts.js` refuses to display any
draft whose record does not say `"status": "draft"` and
`"counts_as_published": false`.

## Changing the data the tool ships with

`data-blocks.html` is the data as it was published, kept verbatim so the
rebuild reproduces the same 35 records. It is not generated from the drafts:
a draft becomes a record only when a person approves it, and that is a
deliberate edit to this file, not something the workflow does.
