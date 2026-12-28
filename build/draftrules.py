#!/usr/bin/env python3
"""The draft rules, held to one contract in two places.

The five refusals live in tools/promote.py, which runs in the workflow, and the
same sentences have to appear on the draft card, which is JavaScript in the page.
One implementation is not possible across those two, so the contract is data:
build/draft-rules.fixtures.json names, for each case, the rule that must fire and
the exact sentence it must produce.

This module checks the Python side against that file, and assemble.py runs it as
a gate. The card side is checked in the smoke suite against the same file. A
reworded rule fails both at once, which is the point: the sentence a person
reads on the card and the sentence in the refusal comment must be one sentence.

It raises rather than returning quietly when its input is missing: a check that
can skip itself is not a check.
"""
import importlib.util
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
FIXTURES = os.path.join(HERE, "draft-rules.fixtures.json")
PROMOTE = os.path.join(ROOT, "tools", "promote.py")


def load_promote():
    if not os.path.isfile(PROMOTE):
        raise SystemExit("draftrules: tools/promote.py is missing, so the refusal sentences cannot be checked")
    spec = importlib.util.spec_from_file_location("promote_rules", PROMOTE)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    if not hasattr(mod, "refusals"):
        raise SystemExit("draftrules: tools/promote.py has no refusals(), so the contract cannot be checked")
    return mod


def fixtures():
    if not os.path.isfile(FIXTURES):
        raise SystemExit("draftrules: build/draft-rules.fixtures.json is missing, so nothing is checked and nothing is built")
    with open(FIXTURES, encoding="utf-8") as f:
        data = json.load(f)
    cases = data.get("cases")
    if not isinstance(cases, list) or not cases:
        raise SystemExit("draftrules: the fixture file carries no cases, so nothing is checked")
    for c in cases:
        if not isinstance(c, dict) or "draft" not in c or "expect" not in c or "name" not in c:
            raise SystemExit("draftrules: a fixture case is missing its name, draft or expect")
    return cases


def check(promote=None, cases=None):
    """Returns (problems, counts). problems is a list of (case, what, expected, got)."""
    mod = promote or load_promote()
    cases = cases if cases is not None else fixtures()
    problems = []
    counts = {}
    for case in cases:
        got = mod.refusals(case["draft"])
        want = [(e["rule"], e["says"]) for e in case["expect"]]
        got = [(r, s) for r, s in got]
        for rule, _ in want:
            counts[rule] = counts.get(rule, 0) + 1
        counts["pass" if not want else "refused"] = counts.get("pass" if not want else "refused", 0) + 1
        if [r for r, _ in want] != [r for r, _ in got]:
            problems.append((case["name"], "the rules that fire", [r for r, _ in want], [r for r, _ in got]))
            continue
        for (rule, expected), (_, actual) in zip(want, got):
            if expected != actual:
                problems.append((case["name"], "the sentence for %r" % rule, expected, actual))
    return problems, counts


def report(counts):
    rules = sorted(k for k in counts if k not in ("pass", "refused"))
    return ("%d case(s): %s, %s, rule(s) covered: %s"
            % (counts.get("pass", 0) + counts.get("refused", 0),
               "%d that must pass" % counts.get("pass", 0),
               "%d that must be refused" % counts.get("refused", 0),
               ", ".join(rules)))


if __name__ == "__main__":
    probs, counts = check()
    if probs:
        for case, what, want, got in probs:
            print("  %s: %s" % (case, what))
            print("    expected: %r" % (want,))
            print("    got:      %r" % (got,))
        raise SystemExit("draftrules: %d disagreement(s) between the fixtures and tools/promote.py" % len(probs))
    print("draftrules: " + report(counts))
