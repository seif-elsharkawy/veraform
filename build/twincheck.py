#!/usr/bin/env python3
"""Refuse a build that puts a sentence where the card does not render it.

A record carries `basis` and `cautions` as plain text and `basisHTML` and
`cautionsHTML` as the marked-up versions the card actually renders. A sentence
added to the plain field alone is invisible on the card, which is how a captcha
note was written into `basis` and never appeared on the page.

The two are not copies of each other - the HTML carries citations and is worded
for the card - so this check does not demand that they match. It compares the
record against the copy at the baseline git ref and fails only when a sentence
is NEW in the plain field and absent from the HTML twin. Nothing historical is
flagged; a new sentence cannot land where nobody looks.

    python3 build/twincheck.py [--baseline origin/main]

WHAT IT DOES NOT COVER. It is a guard against new divergence, not a clean bill
of health. Fifty of the fifty-two records already carry sentences in `basis` or
`cautions` that never appear in the HTML twin and therefore never appear on the
card; this check compares against the baseline commit and passes them over. It
also says nothing about a sentence that is absent from BOTH twins, which is a
different defect, and nothing about whether the sentence the card renders is
true. Read a pass here as "nothing new went missing", never as "the record is
consistent".
"""
import html
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SNAP = os.path.join(HERE, "formulas-snapshot.json")
REL = "build/formulas-snapshot.json"


def strip(s):
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = html.unescape(s)
    s = re.sub(r"\[\d+\]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def sentences(text):
    out = []
    for part in re.split(r"(?<=[.!?])\s+", strip(text)):
        part = part.strip()
        if len(part) > 25:
            out.append(part)
    return out


def load_baseline(ref):
    try:
        raw = subprocess.check_output(["git", "-C", ROOT, "show", "%s:%s" % (ref, REL)],
                                      stderr=subprocess.DEVNULL)
    except (subprocess.CalledProcessError, OSError):
        return None
    try:
        return json.loads(raw.decode("utf-8"))
    except ValueError:
        return None


def check(snapshot_path=SNAP, baseline_ref="origin/main"):
    """Return a list of (record id, field, sentence) that the card cannot show."""
    current = json.load(open(snapshot_path, encoding="utf-8"))
    base = load_baseline(baseline_ref)
    if base is None:
        return None  # no baseline to compare against; nothing to say
    old = {r.get("id"): r for r in base}
    bad = []
    for rec in current:
        prev = old.get(rec.get("id"), {})
        html_basis = strip(" ".join(rec.get("basisHTML") or []))
        html_caut = strip(" ".join(rec.get("cautionsHTML") or []))
        for field, twin in (("basis", html_basis), ("cautions", html_caut)):
            # A field with no HTML twin has nothing to drift from. The card
            # renders the plain field itself when the twin is empty (the basis
            # paragraph on a record with basisHTML null is that field, and it is
            # on the page), so a sentence added there is not invisible and
            # failing it would be a false positive that teaches the next person
            # to work around this check. Only a field WITH a twin can lose a
            # sentence to it.
            if not twin:
                continue
            now = sentences(rec.get(field) or "") if field == "basis" else [
                s for item in (rec.get("cautions") or []) for s in sentences(item)]
            before = set(sentences(prev.get(field) or "") if field == "basis" else [
                s for item in (prev.get("cautions") or []) for s in sentences(item)])
            for s in now:
                if s in before:
                    continue
                if s[:60] not in twin:
                    bad.append((rec.get("id"), field, s[:120]))
    return bad


def main():
    ref = "origin/main"
    for i, a in enumerate(sys.argv[1:]):
        if a == "--baseline":
            ref = sys.argv[i + 2]
    bad = check(baseline_ref=ref)
    if bad is None:
        print("twincheck: no baseline at %s, skipped" % ref)
        return 0
    if not bad:
        print("twincheck: every new plain-field sentence is on the card")
        return 0
    print("twincheck: %d sentence(s) would be invisible on the card:" % len(bad))
    for rid, field, s in bad:
        print("  %s .%s: %s" % (rid, field, s))
    return 1


if __name__ == "__main__":
    sys.exit(main())
