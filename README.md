# Veraform

Veraform is a single-file, offline tool for tablet and capsule formulations: pick an active ingredient, set a dose and a dosage form, and it calculates the excipient amounts, checks them against the ranges on record, and shows the arithmetic behind every number. I built it for my own work, as a second pair of eyes on a calculation rather than an answer.

Live: https://seif-elsharkawy.github.io/veraform/

This copy is for reading and personal use. The licence reserves the rest: it does not permit republishing, redistributing or commercial use without the author's written permission.

## What it is not

It is not validated software. No one has reviewed, approved or certified it, and it is not a regulatory document. Most of the compositions inside it are starting ranges the tool wrote around an excipient list from a named document, not published formulas. Where a formula is published the record names the document; where it is a starting range, it says that in the same place.

## How to use it

Open the link, or download `index.html` and open it in a browser. No build step, no install, no server, no network request. It runs from the one file, and everything you enter stays in that browser.

## How the data is organised

Each active ingredient the tool ships with is a record with its own formulation. The count
is on the page, computed from the records: a number written down here goes stale the first
time a record is added, and the engine now adds them.

Every record carries a mark saying where its numbers come from: Published, Published (adapted), or Starting range. Some rest on a published formula; each record says which, and the page prints how many. The mark is on the list and the card, before any number.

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

## Tests

`tests/smoke.spec.js` is a Playwright suite that checks the built page's
behaviour, not its appearance. It runs on every push to `main` and on every pull
request, and a failed assertion fails the run.

It asserts that a record card opens at its own dose and prints its composition
table; that a published record refuses another dose and prints its table again at
its own; that a deep link carrying another dose refuses on the first paint,
without anyone clicking; that the four head numbers agree with each other; that
all five section tabs open and hold content; that a sample of records across the
forms opens without refusal at its own dose; and that nothing is thrown.

Run it locally:

```
npm install
npx playwright install chromium
npm test
```

It serves `index.html` from this folder with `python3 -m http.server` and tests
that copy, so a build that breaks the page fails before it is published. To point
the same suite at another copy, set `BASE_URL`:

```
BASE_URL=https://seif-elsharkawy.github.io/veraform/ npm test
```

Firebase (the live copy of the records) and the calculation Worker are blocked
during the run. Neither accepts an origin other than the published site, and
testing against them would make the result depend on what the database holds that
day instead of on the file under test. With them blocked the page falls back the
way it does for an offline reader.

Live: https://seif-elsharkawy.github.io/veraform/
