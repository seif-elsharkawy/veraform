# Reading a record before it is called done

A record is finished when every sentence on its card has been read against the
formula as it now stands, not when the table and the head tiles agree. The
table and the tiles are what gets checked first and they are the smallest part.

## What to read, in the order the card renders it

For each field: read the text, then check it against the formula's current rows
(names, roles, percentages, masses), the record's active levels, its row count
and its excipient count. A sentence that names an excipient, a count, a
percentage, a weight or a step the formula no longer contains is a defect even
if it reads well.

1. `name`, `cls` — product line and the class sentence.
2. Head strip and tiles — the four numbers, and each tile's basis label.
3. `basis` — the whole paragraph, including every figure it quotes.
4. `process` — every excipient it names, in the order it names them.
5. `cautions[]` and `cautionsHTML[]` — each item separately; these are the
   sentences that survive a formula change longest, because they read as prose.
6. `unknowns[]` — each item, especially any count of rows or excipients.
7. `possibleHTML[]` — the claims about the reference product.
8. `basisHTML[]` — the citations and what each one is claimed to establish.
9. `trial.head`, `trial.order[]` — variable, `from.text`, `from.cite`,
   `to.text`, `to.cite`, `why`, `measure[]`, `next`, `stop`, `limits`. A trial
   that starts from an excipient the formula no longer carries is worse than a
   wrong sentence: it is an instruction.
10. `methods.*` — the method and the reason it is absent.
11. `gel.*` / `capsule.*` — the form's own fields.
12. `formula[]` rows — name, role, percentage, mass, source kind, band.
13. Reference block: the product line, every field, the `conflicts` list and
    the heading above it, and the "What it contains" expansion.
14. Every tab that is not Composition: Risk Assessment, Development Trials,
    Calculation & Traceability, References & Source Records.
15. `brandNote`, `_meta` — the small print a reader still reads.

## Headings

Check every heading against the paragraph under it. A heading that is fixed
text while its body is generated will eventually contradict it. The reference
block's conflict heading is generated from the list it heads; treat any other
heading that names a count, a source or a comparison as suspect until it is
shown to be generated.

A closed disclosure is not an empty field. Most blocks on the card open: they
are `<details>` elements, and closed they put their summary into the rendered
text and nothing else. A text read of a closed section therefore shows its
heading and then the next heading, with the body missing, and the phrase the
heading names may appear nowhere else on the page. Check a disclosure by
opening it, or by reading its `.body` in the DOM - never by re-reading the
rendered page, which cannot open it. A section is empty only when its body is
empty or absent with the section open.

## Claims about the whole set

A sentence that says "the only record", "the one record in the set", "no other
record" is a claim about all 52 records. Either verify it against the set or
drop it: a reader cannot check it from the card.

## Before pushing

- every changed sentence re-read against the formula, in the built page;
- the page checked at 390 and at 1280;
- the smoke suite green;
- the record written to Firestore as well as the snapshot, or the card will
  keep showing the old text.
