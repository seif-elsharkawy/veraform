# build

The sources of the single-file tool, and the script that assembles them.

```
build/assemble.py      reads everything below, folds in ../drafts, writes ../index.html
build/head.html        the page shell, the CSS, the toolbar
build/data-blocks.html the data the tool ships with (the records, excipients, sources, coat, pairs)
build/engine.js        the calculation engine
build/studio.js        the formula studio and the sheets around it
build/trace.js         the calculation trace
build/srcrec.js        the source records
build/prov.js          data status and provenance
build/app.js           the list, the card, the forms
build/drafts.js        the Drafts button and sheet
build/corrections.js   the corrections a record's own figures have been through, and
                       the block the Sources tab prints them in
```

Rebuild after any change to the sources or after a lookup writes a draft:

```bash
python3 build/assemble.py
```

It prints how many bytes it wrote and how many drafts it folded in. Pillow is
optional: with it, page images are shrunk to 1000 px wide JPEGs before they go
into the page; without it the PNG is embedded as it is, and the file gets
bigger.

## What a draft is, and who can see it

A draft is the owner's working material: the paper the lookup found, the page it
rests on, the passage around the API name, and the numbers read off that page.
It is not one of the records the tool ships, the published count does not move,
and no calculation reads it. `drafts.js` refuses to display any draft whose
record does not say `"status": "draft"` and `"counts_as_published": false`.

Drafts are private, and the build is what makes that true:

- `assemble.py` does not read `drafts/` and has no flag that puts drafts into
  the page. A draft cannot reach `index.html`'s bytes, a build artifact, or a
  commit, because the build never sees one.
- the repository does not carry drafts. `drafts/` is in `.gitignore`, and the
  workflow's guard step fails the run if a tracked file changed.
- the workflow stores each draft in Firestore, in the `drafts` and
  `draft_pages` collections. `firestore.rules` allows a client to read those two
  collections only for the owner's verified address, and to write them never.
  The page asks for them at runtime, after the signed-in account is the owner's,
  and drops the answer for anyone else.

The page's web config (project id, API key) is public by design: it names the
project. The rules are what decide who reads what, so a browser that is not the
owner is refused by the server before a draft is sent.

Deploying the rules is a separate, deliberate step:

    firebase deploy --only firestore:rules

## Changing the data the tool ships with

`data-blocks.html` is the data as it was published, kept verbatim so the
rebuild reproduces the same records. It is not generated from the drafts:
a draft becomes a record only when a person approves it, and that is a
deliberate edit to this file, not something the workflow does.

## Build

    python3 build/assemble.py     # writes index.html from the blocks
    node build/minify.mjs index.html   # minifies the inline JS and CSS of the built page

The source in `build/` stays readable and commented; only the served `index.html` is
minified. Minification renames local variables only (`mangle: true`, `toplevel: false`),
so every cross-block global keeps its name. Run the test suite after minifying: it is
the check that minification changed nothing.

## The counts we quote

Band claim: a rendered band chip that carries at least one reference number and whose band attribute contains a numeric range (lo-hi). The attribute is the chip's own band when it prints one (data-altrange) and the row's source sentence when it does not (data-rangesrc), so a chip whose attribute is a sentence counts on the first range found in that sentence. A chip with no number is not a claim, because there is no citation to test. Carried: at least one number on the chip points at an entry whose text states that band as a range, both endpoints and not just the digits. Measured by build/measure-bands.mjs from the DOM, with every details element and every row detail row opened. A range directly after p. or pp. is a locator, not a band; carried compares the two endpoints as numbers, so 1-5 and 1.0-5.0% are the same band.

    node build/measure-bands.mjs                                  # the built page in this tree
    node build/measure-bands.mjs --page https://seif-elsharkawy.github.io/veraform/index.html
    node build/measure-bands.mjs --json

The chips sit in each row's detail row (`tr.det`), which is `display:none` until the row's expander is used, so a harness that does not open the detail rows measures a page nobody sees. The script prints the unit with the numbers, so a quoted count carries its own definition, and it exits non-zero when the page renders no record list so a silent zero cannot pass as a clean run.

## The conflict count

    node build/measure-conflicts.mjs [--out /tmp/conflicts.json] [--shots DIR] [--ids a,b,c]

Opens every record, reads the reference block on the card, and prints how many records carry a reference state, how many render a reference block, how many render the conflict block that names the sources, and every record that draws no conflict block, with its reference state - so a record that simply carries no conflict entries is visible next to one that lost its heading. The per-record JSON holds each block's state, heading and entries in order, which is what makes a before-and-after comparison a list of records rather than a number.

## Build cross-check
A clean build of 2d30af5 here reproduces the pusher's md5 exactly (ccf2b7ad05bab788ae901514e1817603), so the two toolchains agree; the 1 Jan divergence came from my working copy differing from the commit, not from terser or node. Rebuild from a clean checkout of the commit before comparing hashes.
