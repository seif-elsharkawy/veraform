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

    plan, layer_problems = layer_plan(r, rec.get("api") or "")
    for sentence in layer_problems:
        out.append(("layers", sentence))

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


# The paper's own words for the dosage form, and the label they stand for. A
# record that states no form leaves the field empty, and the card then says the
# record states no form rather than printing the tool's own selection as if the
# record had said it: an empty form once read as "Tablet, immediate release" on a
# published controlled-release trilayer tablet.
FORM_WORDS = (
    (r"controlled[- ]release|controlled release|\bCR\b", "Tablet, controlled release"),
    (r"extended[- ]release|sustained[- ]release|prolonged[- ]release", "Tablet, extended release"),
    (r"gastro[- ]retentive|floating", "Tablet, gastro-retentive"),
    (r"immediate[- ]release|\bIR\b", "Tablet, immediate release"),
)


def form_from_source(src, page):
    """The form the paper states, and the words it used, or empty and empty."""
    import re as _re
    text = " ".join(str(x or "") for x in (src.get("title"), page.get("table_caption")))
    for pat, label in FORM_WORDS:
        m = _re.search(pat, text, _re.I)
        if m:
            return label, m.group(0)
    return "", ""


def api_key(name):
    """An API's name as rows may spell it: "Paracetamol (acetaminophen)" and
    "Paracetamol" are one API, and so are "Pregabalin" and "pregabalin"."""
    import re as _re
    return _re.sub(r"[^a-z0-9]+", "", (name or "").lower().split("(")[0])


def layer_plan(r, api=""):
    """How this draft's rows divide into the record's layers, or why they do not.

    The record shape holds record.layers = [{name, rows, subtotal?}], and the
    page's guard refuses a record whose layers do not name its own rows once
    each. So a layered draft becomes a record only when every row lands in
    exactly one named layer. A subtotal is written only where the paper prints
    one: our arithmetic in a subtotal would be a figure the page does not carry.

    Returns (layers, problems). layers is None for a draft that is not layered.
    """
    rows = r.get("rows") or []
    labels = [str(row.get("layer") or "").strip() for row in rows]
    if not any(labels):
        return None, []

    problems = []
    unnamed = [row for row, label in zip(rows, labels) if not label]
    if unnamed:
        names = [str(row.get("name") or "") for row in unnamed]
        problems.append(
            "This draft is a layered tablet, but its rows do not all land in one layer: %s "
            "no layer (%s). A record names every row in exactly one layer, so this draft "
            "stays a draft."
            % ("1 row names" if len(unnamed) == 1 else "%d rows name" % len(unnamed),
               ", ".join('"%s"' % n for n in names[:3])))

    order = []
    for label in labels:
        if label and label not in order:
            order.append(label)

    for label in order:
        for i, row in enumerate(rows):
            if labels[i] != label:
                continue
            if not str(row.get("name") or "").strip():
                problems.append(
                    "This draft is a layered tablet, but one of its rows has no ingredient "
                    "name (in \"%s\"), and the record shape holds only named rows. This draft "
                    "stays a draft." % label)
                break

    subtotals = r.get("layer_subtotals") or {}
    layers = []
    for label in order:
        idx = [i for i, l in enumerate(labels) if l == label]
        sub = None
        if isinstance(subtotals, dict) and isinstance(subtotals.get(label), dict):
            st = subtotals[label]
            if st.get("mg") is not None or st.get("pct") is not None:
                sub = {"pct": st.get("pct"), "mg": st.get("mg"),
                       "label": str(st.get("label") or label)}
        layers.append({"name": label, "row_indexes": idx, "subtotal": sub})

    if layers and api:
        key = api_key(api)
        for L in layers:
            mine = [i for i in L["row_indexes"]
                    if api_key(str(rows[i].get("name") or "")) == key]
            if not mine:
                problems.append(
                    "This draft is a layered tablet, and its \"%s\" holds no row of the "
                    "active itself (%s), so that layer's share of the API is not on the "
                    "page. A record's active is the sum of its layers' API rows, and a "
                    "layer with none of them cannot be part of that sum. This draft "
                    "stays a draft." % (L["name"], api))
            elif len(mine) > 1:
                problems.append(
                    "This draft is a layered tablet, and its \"%s\" holds %d rows of the "
                    "active (%s), so the layer's API would be counted more than once. "
                    "This draft stays a draft." % (L["name"], len(mine), api))

    if layers and api and not problems:
        # the record's active is the sum of its layers' rows of the active, so
        # (only where nothing above already explains the shape: a layer missing
        # its row of the active also makes the sums disagree, and saying both
        # would name a consequence as if it were a second fault)
        # that sum and the strength the page prints are one figure seen twice.
        # If they disagree, one of them is not the paper's.
        key = api_key(api)
        api_mg = [float(rows[i].get("mg_per_tablet") or 0) for L in layers
                  for i in L["row_indexes"]
                  if api_key(str(rows[i].get("name") or "")) == key]
        printed = (r.get("strength") or {}).get("printed")
        if api_mg and printed is not None:
            total = round(sum(api_mg), 2)
            if abs(total - float(printed)) > max(0.5, 0.01 * float(printed)):
                problems.append(
                    "This draft is a layered tablet, and its layers hold %s mg of %s while "
                    "the page prints a %s mg strength. A record's active is the sum of its "
                    "layers' API rows, so the two cannot disagree. This draft stays a draft."
                    % (total, api, printed))

    if layers and all(L["subtotal"] for L in layers):
        totals = r.get("totals") or {}
        try:
            sub_mg = round(sum(float(L["subtotal"].get("mg") or 0) for L in layers), 2)
            row_mg = round(float(totals.get("computed") or 0), 2)
        except (TypeError, ValueError):
            sub_mg = row_mg = None
        if sub_mg is not None and abs(sub_mg - row_mg) > 0.011:
            problems.append(
                "The paper prints a subtotal for each layer, and they add to %s mg against "
                "the record's own rows at %s mg. A subtotal is the paper's figure or it is not "
                "written, so this draft stays a draft." % (sub_mg, row_mg))

    return layers, problems

# --------------------------------------------------------------------------
# the record
# --------------------------------------------------------------------------
def build_record(rec, source_id, order=0):
    r = rec["extraction"]["result"]
    api = rec.get("api") or ""
    page = rec.get("page") or {}
    src = rec.get("source") or {}
    plan = layer_plan(r, api)[0]
    rows = []
    # A table that prints several formulations side by side prints one row of
    # numbers per column, so the quote repeats figures that are not this record's:
    # "Upper Pregabalin 150 150 150 60 60 60" is six values and this record took
    # the 60. The quote stays the page's line character for character, and the
    # column is stated beside it, so a reader can check the record against the page
    # without counting columns in their head.
    columns = [c.get("label") for c in (r.get("columns") or []) if c.get("label")]
    selected = r.get("selected") or ""
    multi = len(columns) > 1 and bool(selected)
    for row in r["rows"]:
        quote = str(row.get("quote") or "")
        if multi:
            note = ("Printed as %s mg from the %s column (the page prints %d: %s); "
                    "the page's line: \"%s\""
                    % (row.get("mg_per_tablet"), selected, len(columns), ", ".join(columns), quote))
        else:
            note = "Printed as %s mg; the page's line: \"%s\"" % (row.get("mg_per_tablet"), quote)
        rows.append([
            str(row.get("name") or ""),
            # the layer's row of the active is the active row for that layer; a
            # record whose layer API rows carry no role hands them to the engine
            # as excipients, and the tablet then refuses at its own weight
            ("Active" if api and api_key(str(row.get("name") or "")) == api_key(api)
             else str(row.get("role") or "")),
            row.get("percent_ww"),
            row.get("mg_per_tablet"),
            note,
            None, None, 0,
            "printed on page %s of the source document" % page.get("number"),
            None, None,
        ])
    form_label, form_quote = form_from_source(src, page)
    basis = ("Composition printed by %s, %s, page %s, table \"%s\", in milligrams per tablet and "
             "used as printed: %s mg %s at a %s mg label claim, so this record is the document's own "
             "strength, not the tool's refit. The page prints the tablet weight as %s mg."
             % (src.get("title"), src.get("journal"), page.get("number"), page.get("table_caption"),
                r["strength"]["printed"], api, r["strength"]["printed"], r["totals"]["printed"]))
    out_layers = None
    if plan:
        out_layers = []
        for L in plan:
            layer = {"name": L["name"], "rows": [rows[i] for i in L["row_indexes"]]}
            if L["subtotal"]:
                layer["subtotal"] = L["subtotal"]
            out_layers.append(layer)
    record = {
        # the record is named for the drug, the way every record in the build is;
        # the slug names the paper, and the two are not the same thing
        "id": rec.get("api") or rec.get("slug"),
        # what the record is and where its figures come from, in the shape the
        # page's badge is derived from: a document, a page and a table. Without
        # it the card says the formal basis is not stated, which is false for a
        # record whose basis sentence names all three.
        "srcRec": {
            "id": rec.get("api") or rec.get("slug"),
            "sourceType": "published",
            "document": {
                "title": src.get("title") or "",
                "edition": " ".join(x for x in [src.get("journal") or "",
                                                str(src.get("year") or "")] if x),
                "locator": "page %s" % (page.get("number") if page.get("number") is not None else ""),
                "table": page.get("table_caption") or "",
                "doi": src.get("doi") or "",
                "url": src.get("url") or "",
            },
            "reviewState": "self-checked",
        },
        "name": api[:1].upper() + api[1:] if api else "",
        "aliases": [api] if api else [],
        # nothing below this line is on the page, so nothing below this line is written
        "cls": "", "bcs": "", "dose": "", "sol": "", "ph": "", "challenge": "", "process": "",
        # the form the paper states, in its own words; empty when it states none
        "form": form_label, "formQuote": form_quote,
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
    if out_layers:
        # the record's formula holds every row once, and each layer names its
        # own: the page's guard refuses anything else, and duplicating a row
        # into both places would print it twice
        record["layers"] = out_layers
    return record


def engine_verdict(record):
    """Run the page's own engine on this record, and report whether it prints.

    The record reaches a reader through the page, and the page prints a record
    by computing it at the record's own dose. A record that computes to no rows
    prints nothing at all, so it is not a record yet however good the page it
    came from was. The engine is JavaScript and this tool is Python, so the
    check runs the page's code with node rather than re-implementing it: if node
    is not there, that is a refusal too, because a check that cannot run must
    not pass.
    """
    import shutil
    import tempfile
    node = shutil.which("node")
    if not node:
        return False, ["the page's engine could not be run: node is not on the PATH, so nothing shows this record prints"]
    fd, path = tempfile.mkstemp(suffix=".json")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(record, f, ensure_ascii=False)
        proc = subprocess.run([node, os.path.join(HERE, "engine-check.mjs"), path],
                              capture_output=True, text=True)
    finally:
        os.unlink(path)
    out = ((proc.stdout or "") + (proc.stderr or "")).strip()
    return proc.returncode == 0, [l for l in out.splitlines() if l.strip()]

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
    ap.add_argument("--show-record", action="store_true",
                    help="print the record this draft would become, as JSON, and write nothing")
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
    plan_now = layer_plan(r, rec.get("api") or "")[0]
    print("  layers          %s" % (
        "%d, and every row lands in one: %s" % (len(plan_now), ", ".join(L["name"] for L in plan_now))
        if plan_now else "none: the page prints no layer labels"))

    html = open(BLOCKS, encoding="utf-8").read()
    m_data, data = read_block(html, "data")
    rid = rec.get("api") or rec.get("slug")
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

    preview = build_record(rec, "s-pending000", order=0)
    ok, lines = engine_verdict(preview)
    print("\nCAN THE PAGE PRINT IT")
    for line in lines:
        print("  " + line)
    if not ok:
        print("\nREFUSED - the page would print nothing for this record, so it does not become one.\n"
              "  The draft stays a draft. Nothing was written.")
        return 1

    if args.show_record:
        # the record it would add, built from the page and nothing else. The
        # source id is a placeholder because nothing is written here; the pull
        # request carries the id the build registers.
        print("\nTHE RECORD, AS JSON")
        print(json.dumps(preview, ensure_ascii=False, indent=1))
        layers = preview.get("layers") or []
        print("\nTHE LAYERS IT NAMES")
        for L in layers:
            mg = sum(float(row[3] or 0) for row in L["rows"])
            pct = sum(float(row[2] or 0) for row in L["rows"])
            print("  %-14s %d row(s), %s mg, %s%% w/w%s"
                  % (L["name"], len(L["rows"]), mg, round(pct, 2),
                     (", subtotal %s mg" % L["subtotal"]["mg"]) if L.get("subtotal") else ""))
        if layers:
            print("  the record's own formula holds %d row(s), the union of the layers once each"
                  % len(preview.get("formula") or []))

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
