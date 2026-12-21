# Veraform

Veraform is a single-file, offline tool for tablet and capsule formulations: pick an active ingredient, set a dose and a dosage form, and it calculates the excipient amounts, checks them against the ranges on record, and shows the arithmetic behind every number. I built it for my own work, as a second pair of eyes on a calculation rather than an answer.

Live: https://seif-elsharkawy.github.io/veraform/

## What it is not

It is not validated software. No one has reviewed, approved or certified it, and it is not a regulatory document. Most of the compositions inside it are starting ranges the tool wrote around an excipient list from a named document, not published formulas. Where a formula is published the record names the document; where it is a starting range, it says that in the same place.

## How to use it

Open the link, or download `index.html` and open it in a browser. No build step, no install, no server, no network request. It runs from the one file, and everything you enter stays in that browser.

## How the data is organised

Thirty-five active ingredients, each a record with its own formulation.

Every record carries a mark saying where its numbers come from: Published, Published (adapted), or Starting range. Seven of the thirty-five rest on a published formula. The mark is on the list and the card, before any number.

Each row carries its own source status, because a formula's basis and a single percentage's basis are not always the same. Where two sources give different values for the same figure, both are shown and labelled as conflicting. Nothing is averaged or adjusted to make a calculation come out.

Your entries, in-house records and saved versions live in the browser. Export writes a JSON file; import reads it back. A saved version keeps the calculation version that produced it, so an old number can be traced to its rules.

## Limits

Tablets and capsules are calculated in full. Some other forms appear in a record but stop short of a formula, and the tool says why.

No design of experiments, no statistical optimisation, no QbD scoring. It does not predict stability, dissolution, bioavailability, or whether a blend will run on your press. A calculated formula is a starting point for experimental work; the arithmetic closing does not mean the formulation is sound.

## How the calculations work

There are three ways to fix the tablet weight: the smallest weight the constraints allow, a target drug loading, or a weight you specify. The tool prints the formula, the interval of weights your constraints permit, and the reason for each bound.

The equations are on the tool's Calculation steps panel, next to the result they produced, and the documents behind the stored data are on the Sources screen. I have not repeated them here; a README that drifts from the code is worse than none.

## What it refuses to do

It will not adjust a stored value to make a formula fit. When the constraints cannot be met it prints no formula, shows the possible interval, and says which input caused the refusal.

It will not average conflicting sources, mark a formula as verified when it has not been made, or call itself validated, approved or reviewed. It will not print a composition for a sterile or ophthalmic form on the strength of a calculation alone.

That is the character of the tool: it would rather say it does not know, or that something is impossible, than print a number that looks finished.

Live: https://seif-elsharkawy.github.io/veraform/
