# The record review standard

Version 3, 26 December 2026.

Version 3 adds rules 14 and 15 and the closed-disclosure paragraph, and says
that the page renders the build before the stored record; no existing rule
changed and no rule changed number.

A record is accepted when all fifteen rules below pass on the rendered card.
Each rule is a test: run it, and it either passes or it names the sentence that
fails. A failure is listed, not averaged away.

A rule's number is its name. The daily check cites rules by number, so a rule
keeps its number when its text is extended, and a new rule takes the next
number. Rules 7, 11 and 12 are extended in this version, and rules 13, 14 and 15 are
new; no rule changed number.

The version line is part of the rulebook. Any change to a rule, or to what the
review does, bumps the version, and the note under the line says what the
new version adds. A document whose label does not match its contents is how
a rule gets quietly retired.

The rules come from the defects found in the aescin with diethylamine salicylate
gel record on 26 December 2026, and from the first weekly deep audit run against
version 1. Every failure line below is a state that record was actually in when
it was reviewed. They apply to every record in the set, whatever its dosage
form.

## 1. A check reads the composition rows

Every figure a check prints is read from the formula's rows as they stand now.
A value kept beside the row, in the record's form fields, is a copy, and a copy
goes stale.

Test: for each check, find the row it reads, then change that row's percentage
in a scratch copy and reload. The check must print the new number.

Failure: the electrolyte check printed 5.00% from a stored copy in the record's
gel fields while the row beside it carried the same figure. Edit the row and the
check would have gone on printing the old level, which is the exact shape of the
defect that had the vehicle check calling isopropyl alcohol "ethanol 0.00%".

## 2. No check names a chemical the formula does not contain

Every chemical name printed on the card belongs to a row of the formula, spelled
as the row spells it.

Test: take each chemical name on the tab and find its row. If there is no row,
the sentence is wrong however sensible it reads.

Failure: "Water 80.30% and ethanol 0.00% of the batch" on a gel whose alcohol is
isopropyl alcohol at 10.00%, with a field labelled "Ethanol, % w/w" filled from
the isopropyl alcohol row.

## 3. A block that evaluates part of a formula says so, and the total is checked

A block that calls itself the same checks on the reader's figures evaluates
every row, or names the rows it does not evaluate. Whatever it evaluates, it
checks that the batch still totals 100, because the reader can change any figure
it does evaluate.

Test: count the rows the block evaluates against the rows the formula has. Then
change one evaluated figure so the batch no longer totals 100 and reload. The
card must say the total is wrong, or say which rows it did not evaluate.

Failure: a block headed "your own composition: the same checks, on your figures"
evaluated 5 of 10 rows and printed nothing about the other five (2.90% of the
batch) and nothing about the total. Its own introduction promised that where a
check cannot be computed it says so, so the silence read as a pass.

## 4. A comparison states what was compared

Where a value is compared against two or more cited ranges, it is compared
against each one and each result is printed. Where two sources are cited for one
field, the conflicts list names the field, the two sources and what disagreed.
A heading may not claim agreement that was not tested.

Test: for every heading or sentence that contains a comparison word (no
conflict, both, inside, agrees, each), find the list or the figures under it and
count them.

Failure: "NO CONFLICT BETWEEN THE SOURCES" above a list that says "there is no
US counterpart for this product, so every field on this card has one source and
there is nothing to reconcile", on a card carrying the EDA register and the
Polish SPC for the actives and the excipient handbook and the manufacturer's
guide for the carbomer band. The same record printed "Each band is compared on
its own and none is merged into another" after comparing one of its two bands.

## 5. A citation points at an entry that carries the claim

For every bracketed number, read the claim it is attached to, then read the
numbered entry. The entry must state the thing claimed. A document that probably
contains it is not enough: the reader only has the entry.

Test: cover the sentence, read the entry, and ask whether the claim can be
reconstructed from the entry alone.

Failure: [5] attached to "electrolytes and cationics ... may lower viscosity,
reduce clarity and contribute to precipitation" while entry [5] recorded only
the usage-level band 0.5-3.0%. The guide does carry the statement; the entry
does not, so the citation pointed at nothing a reader could check.

## 6. An entry may not claim a page the record says it could not reach

Every page, table and section number printed anywhere on the card agrees with
every other statement about that source's locator.

Test: for each source, collect every locator the card prints for it, in every
field and every entry, and compare them.

Failure: entry [4] ended "the printed page number could not be reached to check"
while the checklist's References field printed "Handbook of Pharmaceutical
Excipients, 6th ed. (2009), p.111 Table I - carbomer as a gelling agent".

## 7. One document, one entry, and one entry per document

The numbered list is a list of documents, and each entry carries one. Two
entries that resolve to the same document, edition and section are one entry,
whatever words introduced them. An entry that carries a second document inside
it is split, so each document has one entry and one number. An entry that is not
a document (a row's provenance note, "this tool's proposal") is not numbered
among the references.

Test: for each entry, list every document it names; then for each document, find
every entry that names it. Both directions must come out at one. A duplicates
check that compares entries with each other will not catch a document quoted
inside another entry, so read each entry for the documents in it.

Failure: the Polish summary of product characteristics, section 2, printed three
times, as [9] with the strength in its title, as [10] without it, and a third
time inside [1], whose sentence about the EDA registration row quoted the same
SPC. Entry [1] passed the duplicates check because it was compared with other
entries and not read for the document inside it.

## 8. A proposal is marked as a proposal wherever its number appears

Every figure carries its kind where it is printed, not only where it was
defined. A level this tool proposed is marked as a proposal in the table, in
every check that quotes it, and in every field pre-filled from it.

Test: for each printed figure, find its source kind and check that the marking
travels with the figure to this place on the card.

Failure: the own-composition block opened "Every field starts at the level in
this record" and pre-filled carbomer 0.80, isopropyl alcohol 10.00 and water
80.30, all of which are this tool's proposals rather than any document's levels.

## 9. An absence is cited to a source that could have shown the presence

For every "none", "not registered", "no report", the source named beside it must
cover the jurisdiction, the market or the set that the absence is claimed over.

Test: read the absence, read the source, and ask whether that source would have
shown the thing if it existed.

Failure: "US: none registered" sourced to "Egyptian Drug Authority public
register ... national medicines register". No US register is cited anywhere on
the card, so the absence had no source that could have contradicted it.

## 10. An assumption standing in for a measurement says so

Every number a reader could mistake for a measured value carries either its
measurement or the word that marks it assumed, in the same sentence where it is
printed. A field's label is part of that: a label may not call a target a
measurement.

Test: for each number, ask what produced it. If the answer is an assumed
constant or a target rather than a reading, the printed sentence must say so.

Failure: the ionisation check ran at pH 7.00 and the input was labelled "pH you
measured", while 7.00 is the record's target pH. The same record marked its
1131 g/mol and its 1 g/mL as assumptions, then quoted the 8.84 mM that follows
from them without the marker.

## 11. Chemical data belongs to the substance

The chemical data block is keyed on the substance, not on the record. A record
with two actives shows both. A variant record of a substance that has data
shows that data.

A block that carries a heading and nothing under it is a failure. A record with
no block at all is a failure. The only way an empty block passes is a sentence
that names the substance and says in words that no chemical data is held for it.

Test: open the record, each variant of it, and any combination record carrying
the same substance. For each, the block must either show that substance's data
or name the substance and say that none is held. Then look at the block itself:
a heading with nothing under it fails, and a missing block fails.

Failure: aescin's block printed "No chemical record is held for this entry in
this build", which names the entry and not the substance, so a reader cannot
tell whether aescin has no data or the lookup missed the record. The same
paragraph appeared on metronidazole-200 and the four berberine variants, whose
substances do have entries in the same build, because the lookup was keyed on
the record id.

## 12. The printed sheet and the screen show the same thing

The sheet carries every figure, name and reference number the screen carries,
and it prints no figure the screen does not. Any block the sheet leaves out is
named on the sheet as left out.

Test: print the card, then read the sheet against the screen in both directions.
Every figure on the screen must be on the sheet; every figure on the sheet must
be findable on the screen. Then read the sheet's column headers against the
units of the numbers under them.

Failure: the brief's composition table carried a column headed "mg" holding the
stored mass field, which on this record is in grams, so the sheet printed
"Aescin 1.00 mg" for a batch that carries 1.00 g. The screen has no mg column
for this record at all: it prints the same numbers under "g / 100 g". A figure
that exists only on the sheet, under a unit the screen never uses, is the
failure this rule is for.

## 13. A row's percentage, its mass and the stated strength agree

Every row's % w/w agrees with the mass printed beside it at the batch size the
table states, and every active's % w/w agrees with the strength the record
states, in the unit it states: mg/g, mg/mL, or mg per unit. A stored mass holds
the unit its column header claims.

Test: for each row, multiply % w/w by the batch basis and compare with the
printed mass. Convert each active's % w/w into the unit the strength is stated
in and compare it with the strength on the card and with the record's own row in
the list. Then read each mass column's header and check that the numbers under
it are in that unit.

Failure: the list printed "Aescin with diethylamine salicylate 100 mg" for a
record whose stated basis is 100 g and whose rows are 1.00% and 5.00% w/w, so
the strength shown was out by a thousand. The same record's stored mass field
holds grams, 1.0 for 1.00% of a 100 g batch, and the brief printed that field
under a header that reads mg. The percentage was right in both places; the mass
was not.

## 14. One kind word per document

A kind word is a claim about the thing a reader will open, so it covers one
document. A row whose band comes from two documents of different kinds carries
one label per document, each with its own number and its own sentence. Where a
layout forces one line, the label names both, never one of the two. Where the
card decides whether two labels are the same label, it compares the kind it
recorded, not the words it printed, so a compact layout cannot detach a label
from the number it belongs to.

Test: for each row, list the documents behind it and the kind of each, then
count the kind words over that row. Two documents of different kinds under one
kind word fails. Then read the code that merges labels: if it compares printed
text rather than the recorded kind, it fails the test even where today's card
happens to render correctly.

Failure: the carbomer row read "MONOGRAPH [12] [2]", one kind word over the
Handbook monograph and the manufacturer's guide, so a reader who followed
"monograph" to [2] found a technical guide. The merge step behind it joined two
chips on their verdict alone, which is how a label and a number that do not
belong together became one line.

## 15. A source nobody can re-check says on the card when it was read

Where a claim rests on a source the reader cannot open again - a captcha-gated
register, a gated leaflet, a subscription chapter - the card says so in the
block where it names that source: when it was read, and that it cannot be
re-checked independently. The card does not imply a check it cannot support was
made.

The obligation sits on the card, not on the entry. The entry-level reading was
measured on the 28 December 2026 tip (0678ab1) and rejected: it would have put
the same sentence on 104 entries across the 49 stored records, for no reader's
benefit.

Test: for each source, try to open it as a reader would. Where it cannot be
opened, open every card that names it and look, in the block where the source is
named, for the date of the reading and the statement that nobody can re-check
it. Then look at what the card says about how the check was made: a card that
presents a gated source as something the reader can go and verify fails.

Failure: the excipient list rested on a captcha-gated leaflet with no date and
no note, and the EDA register entry gave a retrieval date while implying the
reader could follow it. Three sources could not be reached at all in the pass
that checked the card, and nothing on it said so.

## Measured state of the automated checks

Written after the re-check on 27 December 2026, on the tip 87bc7ce, because the
same three checks failed three separate attempts each and the reasons are worth
more than the attempts.

- Rule 6. The usable check is the narrow phrase pair: a statement that no page
  is claimed beside a printed page for the same document. A document-name match
  is not usable, because it pairs two different documents.
- Rule 1. Holds on ten records read by hand: amoxicillin, aescin-deas-gel,
  omeprazole, metformin, amlodipine, atorvastatin, bisoprolol, cetirizine,
  diclofenac, pantoprazole. To fail it, a check must print a level that no row
  on that card carries. Ten records is not fifty-two.
- Rule 4B. Exercised on aescin only, because it is the only record that makes
  the claim, and consistent on that record. No failure case has been
  constructed for it, so it is not proven: consistent on one record is not the
  same as a check that can fail.

### The three failure modes found while building those checks

1. A component name appearing in a sentence is not a sentence about that
   component's bands. A check that matches the name will fire on prose that has
   nothing to do with bands.
2. A percentage in a check sentence has to be tied to the row the sentence
   names before it means anything. Comparing it against every row on the card,
   or against no row at all, produces either noise or a pass that cannot fail.
3. A document match on a name prefix pairs two different documents. It produced
   thirteen hits that were not evidence, and then, by luck, the right count.

A harness that cannot be shown to fire on a planted failure is not a
measurement. Every check in this file has to carry one line saying what it was
shown to catch before its pass is quoted.

## How to run the review

Read the rendered card, not the data. Open the record on the live page and read
each tab in the order it renders. The record's JSON will not show a heading, a
collapsed block, a label, or a number printed in the wrong field.

A closed disclosure is not an empty field, and rule 11 does not make it one. Most
blocks on the card open: closed, a block puts its summary into the rendered text
and nothing else, so a text read shows the heading and then the next heading
with the body missing. Check one by opening it, or by reading its `.body` in the
DOM - never by re-reading the rendered page, which cannot open it. A block is
empty only when its body is empty or absent with the block open.

Read the record's row in the list as well as the card. The strength badge, the
status word and the count are computed by their own functions, and they can
disagree with the card that opens from them.

Read the printed sheet as well as the screen. The brief is built by a different
code path, and the two can disagree in a column header, a unit or a reference
number.

Work every figure independently. Take the composition rows, do the arithmetic
yourself, and compare it with the printed value. Checking a number against the
code that produced it proves only that the code agrees with itself.

Confirm each item in a frame. A screenshot of the block, or the rendered text of
that block alone, is the evidence; the record is not. When the question is what
the card says, the card is the witness.

Write one line per block: the heading as printed, the field or row it reads, the
value it prints, whether that value matches the rows worked out independently,
whether the conclusion follows from the input, and sound, wrong or cannot tell.
"Cannot tell" is a result; do not upgrade it to sound.

Record the build each line describes. A live page can deploy a new build in the
middle of a review, and a line written against the old one is then false. The page also renders the record it carries
in its own build first and replaces it with the stored record when that arrives,
so a reading taken in the first seconds after load describes the build and not
the card: wait for the record to settle before writing a line.

Finish with the defects, worst first, each with the sentence that fails and the
rule it fails.

What this standard does not test is whether a source is right about the world.
It tests whether the card agrees with itself, with its formula, with its list,
and with its own references. Whether the reference is correct needs the
document.
