#!/usr/bin/env python3
"""Write build/formulas-snapshot.json: the copy of the records that lives in the repo.

    python3 build/export-snapshot.py paracetamol aescin-deas-gel

This is the source the page falls back to and the file the daily export refreshes,
so the two cannot drift apart: the proof-of-concept page embeds exactly this file,
and the Firestore seed writes exactly this file.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, "formulas-snapshot.json")


def main():
    ids = sys.argv[1:]
    with open(os.path.join(HERE, "data-blocks.html"), encoding="utf-8") as f:
        blocks = f.read()
    m = re.search(r'<script id="data" type="application/json">(.*?)</script>', blocks, re.S)
    all_records = json.loads(m.group(1))

    out = []
    for i, rec in enumerate(all_records):
        if ids and rec["id"] not in ids:
            continue
        rec = json.loads(json.dumps(rec))
        rec["_meta"] = {
            "schema": 2,
            "schemaName": "veraform.formula-record",
            "referencesKeyedBy": "id",
            "revision": 1,
            "order": i,
            "source": "veraform index.html, build/data-blocks.html",
        }
        out.append(rec)

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print("wrote %s (%d records, %d bytes)" % (OUT, len(out), os.path.getsize(OUT)))


if __name__ == "__main__":
    main()
