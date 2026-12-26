#!/usr/bin/env python3
"""Guard the nightly export: the snapshot it writes must keep source pointers as
ids, and must carry the _meta the build reads.

    python3 build/export-guard.py

Run by .github/workflows/formulas-export.yml after tools/export-formulas.mjs has
written build/formulas-snapshot.json and before anything is committed. That
export writes the documents exactly as Firestore holds them, so if the stored
records still carry positions the snapshot comes back positional, and because
the export never adds _meta, a snapshot written from documents that carry none
loses record order and the referencesKeyedBy marker.

It says which record, which field, and whether each value it found is a position
or an id, because a red build with no detail gets read as a flaky job. Exit 1
when any record's pointers differ from the page, when any record holds a
position where the page holds an id, or when any record lacks
_meta.referencesKeyedBy. Exit 0 otherwise, printing what it checked.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
BLOCKS = os.path.join(HERE, "data-blocks.html")
SNAP = os.path.join(HERE, "formulas-snapshot.json")
POINTER_KEYS = ("refs", "src")


def read_json_block(html, sid):
    m = re.search(r'(<script[^>]*id="%s"[^>]*>)(.*?)(</script>)' % sid, html, re.S)
    if not m:
        sys.exit("no <script id=%r> in data-blocks.html" % sid)
    return json.loads(m.group(2))


def kind(v):
    if isinstance(v, bool):
        return "boolean"
    if isinstance(v, int):
        return "position"
    if isinstance(v, str):
        return "id" if v.startswith("s-") else ("text %r" % v)
    return type(v).__name__


def describe(values):
    counts = {}
    for v in values or []:
        k = kind(v)
        counts[k] = counts.get(k, 0) + 1
    if not counts:
        return "nothing"
    parts = []
    for k in sorted(counts):
        n = counts[k]
        word = k + ("s" if n != 1 and k in ("position", "id") else "")
        parts.append("%d %s" % (n, word))
    return ", ".join(parts)


def pointers(rec):
    return {k: rec[k] for k in POINTER_KEYS if isinstance(rec.get(k), list)}


def main():
    page = {r["id"]: r for r in read_json_block(open(BLOCKS, encoding="utf-8").read(), "data")}
    snap_list = json.load(open(SNAP, encoding="utf-8"))
    snap = {r["id"]: r for r in snap_list}

    problems = []
    only_page = sorted(set(page) - set(snap))
    only_snap = sorted(set(snap) - set(page))
    if only_page:
        problems.append("records in the page and missing from the snapshot: %s" % ", ".join(only_page))
    if only_snap:
        problems.append("records in the snapshot and not in the page: %s" % ", ".join(only_snap))

    positions = 0
    compared = 0
    for rid in sorted(set(page) & set(snap)):
        pp, sp = pointers(page[rid]), pointers(snap[rid])
        for field in sorted(set(pp) | set(sp)):
            want, got = pp.get(field), sp.get(field)
            if want == got:
                compared += 1
                continue
            if any(isinstance(v, int) and not isinstance(v, bool) for v in (got or [])):
                positions += 1
            problems.append(
                "record %s, field %s: the snapshot holds %s; the page holds %s. The export writes what "
                "Firestore holds, so this record's pointers have not been migrated in the database."
                % (rid, field, describe(got), describe(want)))

    missing_meta = [r["id"] for r in snap_list if (r.get("_meta") or {}).get("referencesKeyedBy") != "id"]
    if missing_meta:
        problems.append(
            "%d of %d records carry no _meta.referencesKeyedBy (first: %s). The export writes documents as "
            "stored and never adds _meta, so this snapshot would lose record order and the migration marker; "
            "the export needs to write _meta before it can be enabled."
            % (len(missing_meta), len(snap), ", ".join(missing_meta[:6]) + (" ..." if len(missing_meta) > 6 else "")))

    print("export guard: %d records compared, %d pointer fields agree" % (len(snap), compared))
    for p in problems:
        print("export guard: " + p)
    if problems:
        print("export guard: FAILED - %d problem(s), %d record(s) holding a position" % (len(problems), positions))
        return 1
    print("export guard: OK - every record's pointers match the page, every value is an id, and every record "
          "carries _meta.referencesKeyedBy")
    return 0


if __name__ == "__main__":
    sys.exit(main())
