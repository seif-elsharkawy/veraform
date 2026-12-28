#!/usr/bin/env python3
"""Turn a reviewed draft into a record, behind a pull request.

    python3 tools/promote.py --draft drafts/<slug>/record.json            # what it would do
    python3 tools/promote.py --draft drafts/<slug>/record.json --apply    # write the files

A promotion is a decision, so this tool refuses more than it accepts. It stops,
and says why in the words the draft card uses, when:

  * the draft is layered and the record shape cannot hold layers;
  * the rows do not add up to the total the page prints;
  * no numbers were read from the page (needs-model, or no rows);
  * a row's quote is not verbatim in the page's text;
  * the strength the page prints disagrees with the strength the record would carry.

What it writes when it does accept, and nothing else:

  build/data-blocks.html        the record, in the data block the page ships
  build/formulas-snapshot.json  the same record, where the gates read it
  build/data-blocks.html (src)  the paper, registered as a source

Fields the page cannot supply - the class, the BCS note, the dose text, the
process, the cautions, the brand list - are left empty rather than written from
memory. An empty field on the card is honest; an invented one is not.

It never publishes: the record reaches the repository only through the pull
request the workflow opens, and a person merges it.
"""
import argparse
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
BLOCKS = os.path.join(ROOT, "build", "data-blocks.html")
SNAP = os.path.join(ROOT, "build", "formulas-snapshot.json")


# --------------------------------------------------------------------------
# the refusals, each in the words the card uses
# --------------------------------------------------------------------------
def refusals(rec):
    out = []
    x = rec.get("extraction") or {}
    r = x.get("result") or {}
    state = x.get("state")

    if state == "needs-model" or not (r.get("rows") or []):
        # the note is the reader's own sentence, already punctuated: taking its
        # full stop off is what stops the refusal printing ".." at the end of it
        note = str(x.get("note") or "").strip().rstrip(".")
        out.append(("no rows",
                    "No numbers were read from this page%s. There is nothing to promote."
                    % (": " + note if note else "")))
        return out

    layers = [l for l in (r.get("layers") or []) if l]
    row_layers = sorted({(row.get("layer") or "") for row in (r.get("rows") or []) if row.get("layer")})
    if len(layers) > 1 or len(row_layers) > 1:
        names = row_layers or layers
        out.append(("layered",
                    "This draft is a layered tablet: the page prints %d layers (%s), and the "
                    "record shape has no layer field. Flattening them would put the same "
                    "ingredient in one formula more than once. It stays a draft until the "
                    "record shape can hold a layer." % (len(names), ", ".join(names))))

    totals = r.get("totals") or {}
    if totals.get("match") is False:
        out.append(("totals",
                    "The rows do not add up to the total the page prints: the rows add to %s mg, "
                    "the page prints %s mg. Nothing was adjusted." % (totals.get("computed"), totals.get("printed"))))
    elif totals.get("printed") is None:
        out.append(("totals",
                    "The page prints no total weight for this column, so the rows cannot be "
                    "checked against anything. A record has to carry a total it can be checked against."))

    q = r.get("quote_check") or {}
    if q.get("rows") and q.get("verbatim") != q.get("rows"):
        bad = [row for row in (r.get("rows") or [])
               if row.get("quote") and row["quote"] not in (r.get("page_text") or row["quote"])]
        out.append(("quotes",
                    "%s of %s rows were found verbatim in the page's text layer, so at least one "
                    "number on this card is not quoted from the page." % (q.get("verbatim"), q.get("rows"))))

    st = r.get("strength") or {}
    if st.get("printed") is None:
        out.append(("strength",
                    "The page prints no strength for the column this draft reads, so the record "
                    "would carry a strength nothing on the page states."))

    return out


# --------------------------------------------------------------------------
# the record
# --------------------------------------------------------------------------
def build_record(rec, source_id, order=0):
    r = rec["extraction"]["result"]
    api = rec.get("api") or ""
    page = rec.get("page") or {}
    src = rec.get("source") or {}
    rows = []
    for row in r["rows"]:
        quote = str(row.get("quote") or "")
        note = "Printed as %s mg; the page's line: \"%s\"" % (row.get("mg_per_tablet"), quote)
        rows.append([
            str(row.get("name") or ""),
            str(row.get("role") or ""),
            row.get("percent_ww"),
            row.get("mg_per_tablet"),
            note,
            None, None, 0,
            "printed on page %s of the source document" % page.get("number"),
            None, None,
        ])
    basis = ("Composition printed by %s, %s, page %s, table \"%s\", in milligrams per tablet and "
             "used as printed: %s mg %s at a %s mg label claim, so this record is the document's own "
             "strength, not the tool's refit. The page prints the tablet weight as %s mg."
             % (src.get("title"), src.get("journal"), page.get("number"), page.get("table_caption"),
                r["strength"]["printed"], api, r["strength"]["printed"], r["totals"]["printed"]))
    return {
        "id": rec.get("slug") or rec.get("api"),
        "name": api[:1].upper() + api[1:] if api else "",
        "aliases": [api] if api else [],
        # nothing below this line is on the page, so nothing below this line is written
        "cls": "", "bcs": "", "dose": "", "sol": "", "ph": "", "challenge": "", "process": "",
        "basis": basis,
        "cautions": [],
        "refs": [source_id],
        "tw": r["totals"]["printed"],
        "twDoc": r["totals"]["printed"],
        "formula": rows,
        "doseUnit": "mg",
        "refDose": r["strength"]["printed"],
        "factor": 1,
        "doseMode": "scale",
        "_meta": {"schema": 2, "order": order, "referencesKeyedBy": "id",
                  "schemaName": "veraform.formula-record",
                  "source": "promoted from a reviewed draft by tools/promote.py",
                  "revision": 2},
    }


# --------------------------------------------------------------------------
# the files
# --------------------------------------------------------------------------
def read_block(html, sid):
    m = re.search(r'(<script[^>]*id="%s"[^>]*>)(.*?)(</script>)' % sid, html, re.S)
    if not m:
        sys.exit("promote: no <script id=%r> in build/data-blocks.html" % sid)
    return m, json.loads(m.group(2))


def write_block(html, m, obj):
    return html[:m.start(2)] + json.dumps(obj, ensure_ascii=False) + html[m.end(2):]


def register_source(title, url):
    """Register the paper through the build's own tool, so the id is the build's id."""
    proc = subprocess.run([sys.executable, os.path.join(ROOT, "build", "sources.py"),
                           "add", "--title", title, "--url", url],
                          capture_output=True, text=True)
    out = (proc.stdout or "") + (proc.stderr or "")
    m = re.search(r"(s-[a-z0-9]{10})", out)
    if proc.returncode != 0 or not m:
        sys.exit("promote: the source could not be registered:\n" + out.strip()[:800])
    return m.group(1), out.strip()


def main(argv):
    ap = argparse.ArgumentParser()
    ap.add_argument("--draft", required=True)
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args(argv[1:])

    with open(args.draft, encoding="utf-8") as f:
        rec = json.load(f)
    if rec.get("status") != "draft" or rec.get("counts_as_published") is not False:
        print("REFUSED: this file does not say status \"draft\" and counts_as_published false.")
        return 2

    bad = refusals(rec)
    if bad:
        print("REFUSED - this draft does not become a record:\n")
        for name, why in bad:
            print("  [%s] %s" % (name, why))
        print("\nNothing was written.")
        return 1

    src = rec.get("source") or {}
    print("CHECKS PASSED")
    r = rec["extraction"]["result"]
    print("  rows            %d" % len(r["rows"]))
    print("  totals          %s mg of %s mg printed (agree)" % (r["totals"]["computed"], r["totals"]["printed"]))
    print("  quotes          %s of %s verbatim" % (r["quote_check"]["verbatim"], r["quote_check"]["rows"]))
    print("  strength        %s mg printed" % r["strength"]["printed"])
    print("  layers          none: %s" % (r["layers"] or "the page prints no layer labels"))

    html = open(BLOCKS, encoding="utf-8").read()
    m_data, data = read_block(html, "data")
    rid = rec.get("slug") or rec.get("api")
    if any(x.get("id") == rid for x in data):
        print("\nREFUSED: a record with id %r is already in the build." % rid)
        return 1

    print("\nTHE RECORD IT WOULD ADD")
    print("  id              %s" % rid)
    print("  source          %s (%s)" % (src.get("title"), src.get("doi")))
    print("  formula rows    %d, each carrying the page's own line as its note" % len(r["rows"]))
    print("  written from the page: composition, tablet weight, strength")
    print("  left empty, because the page does not print it: class, BCS, dose, solubility, pH,")
    print("  challenge, process, cautions, brands")

    if not args.apply:
        print("\nDry run: nothing written. Run again with --apply to write the files.")
        return 0

    source_id, source_out = register_source(src.get("title") or rid, src.get("url") or src.get("doi") or "")
    print("\n  registered the paper as source %s" % source_id)
    order = max([(x.get("_meta") or {}).get("order", 0) for x in data] + [0]) + 1
    record = build_record(rec, source_id, order)

    html = open(BLOCKS, encoding="utf-8").read()
    m_data, data = read_block(html, "data")
    data.append(record)
    html = write_block(html, m_data, data)
    with open(BLOCKS, "w", encoding="utf-8") as f:
        f.write(html)

    snap = json.load(open(SNAP, encoding="utf-8"))
    snap.append(record)
    with open(SNAP, "w", encoding="utf-8") as f:
        json.dump(snap, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print("  wrote build/data-blocks.html and build/formulas-snapshot.json")

    build = subprocess.run([sys.executable, os.path.join(ROOT, "build", "assemble.py")],
                           capture_output=True, text=True, cwd=ROOT)
    print("\nTHE BUILD GATES")
    for line in ((build.stdout or "") + (build.stderr or "")).strip().splitlines():
        print("  " + line)
    if build.returncode != 0:
        print("\nREFUSED: the build failed with the record in place, so the files were put back.")
        subprocess.run(["git", "checkout", "--", BLOCKS, SNAP], cwd=ROOT)
        return 1
    print("\nThe record is in the build. It reaches the repository only through the pull request.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
