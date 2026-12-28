#!/usr/bin/env python3
"""The evidence layer's own check. Run by assemble.py before anything is built.

Three things it will not let through:

1. A statement that is not a slice of the record's own text. The statements in
   evidence.json are the record's sentences split at spaces; joining them has to
   reproduce the field character for character. If it does not, somebody
   reworded a sentence in a sidecar file, which is exactly the defect this layer
   is meant to expose and not to create.
2. A class that is not one of the owner's five (or null, for a statement that
   makes no claim).
3. A reference pointer that the record does not hold, or a record id that this
   build does not carry.

It prints what it measured, so a run that classified nothing cannot pass as a
clean one.
"""

import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CLASSES = {"ec", "ls", "mi", "fr", "er", "plain"}
NAMES = {"ec": "established chemistry", "ls": "literature-supported",
         "mi": "mechanistic inference", "fr": "formulation recommendation",
         "er": "experimental requirement", "plain": "unmarked (the card about itself)",
         None: "absence"}


def load():
    with open(os.path.join(HERE, "evidence.json"), encoding="utf-8") as f:
        ev = json.load(f)
    with open(os.path.join(HERE, "formulas-snapshot.json"), encoding="utf-8") as f:
        recs = {r["id"]: r for r in json.load(f)}
    return ev, recs


def check(ev=None, recs=None):
    """Returns (problems, counts). problems is a list of (record, field, why)."""
    if ev is None or recs is None:
        ev, recs = load()
    problems = []
    counts = {}
    for rid, entry in ev.items():
        rec = recs.get(rid)
        if not rec:
            problems.append((rid, "-", "record is not in this build"))
            continue
        for field, sts in (entry.get("fields") or {}).items():
            src = rec.get(field)
            _check_list(rid, field, sts, src, rec, problems, counts)
        for i, sts in enumerate(entry.get("cautions") or []):
            cautions = rec.get("cautions") or []
            if i >= len(cautions):
                problems.append((rid, "cautions[%d]" % i, "no such caution on the record"))
                continue
            _check_list(rid, "cautions[%d]" % i, sts, cautions[i], rec, problems, counts)
    return problems, counts


def _check_list(rid, field, sts, src, rec, problems, counts):
    if not isinstance(sts, list) or not sts:
        problems.append((rid, field, "no statements"))
        return
    if src is None:
        problems.append((rid, field, "the record has no such field"))
        return
    joined = " ".join(s[0] for s in sts)
    if joined != src:
        problems.append((rid, field, "the statements do not join back to the record's own sentence"))
        return
    refs = rec.get("refs") or []
    for s in sts:
        cls = s[1]
        if cls not in CLASSES and cls is not None:
            problems.append((rid, field, "class %r is not one of the five" % (cls,)))
            continue
        if len(s) > 2 and s[2] is not None:
            if s[2] not in refs:
                problems.append((rid, field, "pointer %r is not a reference this record holds" % (s[2],)))
                continue
            if cls is None:
                problems.append((rid, field, "an absence carries a document pointer"))
                continue
        counts[cls] = counts.get(cls, 0) + 1


def report(counts):
    parts = ["%d %s" % (counts[k], NAMES[k]) for k in ("ec", "ls", "mi", "fr", "er", "plain", None) if counts.get(k)]
    return ", ".join(parts) if parts else "nothing"


if __name__ == "__main__":
    problems, counts = check()
    for rid, field, why in problems:
        print("%s .%s: %s" % (rid, field, why))
    print("evidence: %d statement(s) - %s" % (sum(counts.values()), report(counts)))
    raise SystemExit(1 if problems else 0)
