#!/usr/bin/env python3
"""Build the Firestore proof-of-concept page.

    python3 build/assemble-poc.py            # writes poc.html and poc-app.js

It is assemble.py with two changes, and nothing else:

  * the #data block is written empty — the formulation records are no longer
    baked into the page; build/firestore-loader.js fills that block from
    Firestore before the application code starts;
  * the application code that reads #data at startup (app.js and the three
    scripts after it: trace.js, srcrec.js, drafts.js) is written to poc-app.js
    instead of inline, so the loader can load it after the records arrive.

Every other block — head.html, the excipient reference, the source records, the
registered-product data, the drafts, the engine, the studio — is written inline
exactly as assemble.py writes it. index.html is not touched.
"""

import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

DRAFT_DIR = os.environ.get("VERAFORM_DRAFTS", os.path.join(ROOT, "drafts"))
OUT_HTML = os.environ.get("VERAFORM_POC_OUT", os.path.join(ROOT, "poc.html"))
OUT_JS = os.environ.get("VERAFORM_POC_JS", os.path.join(ROOT, "poc-app.js"))


def read(name):
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        return f.read()


def draft_payload(root):
    """Same as assemble.py: every draft in the folder, without page images we cannot build."""
    out = []
    if not os.path.isdir(root):
        return out
    for name in sorted(os.listdir(root)):
        rec_path = os.path.join(root, name, "record.json")
        if not os.path.isfile(rec_path):
            continue
        with open(rec_path, encoding="utf-8") as f:
            r = json.load(f)
        out.append({
            "slug": name,
            "api": r.get("api"),
            "status": r.get("status"),
            "counts_as_published": r.get("counts_as_published"),
            "generated_at": r.get("generated_at"),
            "source": r.get("source") or {},
            "page": r.get("page") or {},
            "evidence": {"excerpt": (r.get("evidence") or {}).get("excerpt")},
            "extraction": {
                "state": (r.get("extraction") or {}).get("state"),
                "note": (r.get("extraction") or {}).get("note"),
            },
        })
    return out


def snapshot_data_block(blocks):
    """The #data block carries the snapshot the build wrote, not the whole data set.

    The page tries Firestore first and falls back to exactly these records, so the
    snapshot is regenerated on every build from build/formulas-snapshot.json — the
    same file the Firestore seed writes. It cannot drift from what is in Firestore
    without the file changing.
    """
    with open(os.path.join(HERE, "formulas-snapshot.json"), encoding="utf-8") as f:
        snap = json.load(f)
    snap.sort(key=lambda r: (r.get("_meta") or {}).get("order", 0))
    for r in snap:
        r.pop("_meta", None)
    payload = json.dumps(snap, ensure_ascii=False).replace("</", "<\\/")
    return re.sub(
        r'(<script id="data" type="application/json">).*?(</script>)',
        lambda m: m.group(1) + payload + m.group(2),
        blocks, count=1, flags=re.S)


def main():
    head = read("head.html")
    blocks = snapshot_data_block(read("data-blocks.html"))
    loader = read("firestore-loader.js")
    prov = read("prov.js")
    cover = read("coverage.js")
    eng = read("engine.js").replace(
        "if(typeof module!=='undefined'&&module.exports) module.exports=ENG;\n", "")
    refp = read("refprod.js")
    calc = read("calcapi.js")
    studio = read("studio.js")
    app = read("app.js")
    trace = read("trace.js")
    srcp = read("srcrec.js")
    drf = read("drafts.js")

    drafts = draft_payload(DRAFT_DIR)
    draft_block = ('<script id="drafts" type="application/json">'
                   + json.dumps(drafts, ensure_ascii=False).replace("</", "<\\/")
                   + "</script>")

    # The four blocks that run on the record data, in their original order.
    app_js = "\n;\n".join([app, trace, srcp, drf]) + "\n"

    html = (
        head.rstrip("\n") + "\n" + blocks + "\n" + draft_block + "\n"
        + "<script>\n" + prov + "\n</script>\n"
        + "<script>\n" + cover + "\n</script>\n"
        + "<script>\n" + eng + "\n</script>\n"
        + "<script>\n" + refp + "\n</script>\n"
        + "<script>\n" + calc + "\n</script>\n"
        + "<script>\n" + studio + "\n</script>\n"
        + "<script>\n" + loader + "\n</script>\n"
        + "</body>\n</html>\n"
    )
    with open(OUT_HTML, "w", encoding="utf-8") as f:
        f.write(html)
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write(app_js)
    print("wrote %s (%d bytes) and %s (%d bytes; %d draft(s))"
          % (OUT_HTML, len(html), OUT_JS, len(app_js), len(drafts)))


if __name__ == "__main__":
    main()
