#!/usr/bin/env python3
"""Move Veraform's reference pointers from registry positions to stable ids.

    python3 build/migrate-refs.py --check          # verify only, change nothing
    python3 build/migrate-refs.py --proof-dir DIR  # migrate and write the proofs

What it changes
  build/data-blocks.html   <script id="src">   [title, url]      -> {id, title, url}
                           every "refs" or "src" list in #data, #coat and #pairs
                                                                [12, 30] -> ["s-...", ...]
  build/app.js             var CHK=[...]       r:[SB+7, SB+8]    -> ['s-...', ...]
  build/formulas-snapshot.json                 the same as #data, plus _meta.schema 2

Every pointer list is found by walking the data, not by a list of places someone
remembered: a record's refs, a record's capsule refs, the coating block's refs,
a pair's sources and a pair's mechanism sources are all converted, and the proof
walks the same structures again to show each one still names the same document.

What it does not change
  The order of the registry. The order of any pointer list. Any printed text.

The ids are minted once, from the entry as it stands at migration time, and then
they are data: nothing recomputes them. Re-running this script on an already
migrated tree changes nothing.
"""
import base64
import hashlib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
BLOCKS = os.path.join(HERE, "data-blocks.html")
APP = os.path.join(HERE, "app.js")
SNAP = os.path.join(HERE, "formulas-snapshot.json")
ID_CHARS = 10
POINTER_KEYS = ("refs", "src")
SB_DEFAULT = 49


def read_json_block(html, sid):
    m = re.search(r'(<script[^>]*id="%s"[^>]*>)(.*?)(</script>)' % sid, html, re.S)
    if not m:
        sys.exit("no <script id=%r> in data-blocks.html" % sid)
    return json.loads(m.group(2))


def dump(obj):
    return json.dumps(obj, ensure_ascii=False)


def mint(title, url, pos):
    """An opaque, reproducible id. Stored once, never derived again."""
    raw = hashlib.sha256(("%s\n%s\n%d" % (title, url, pos)).encode("utf-8")).digest()
    b32 = base64.b32encode(raw).decode("ascii").lower().rstrip("=")
    return "s-" + b32[:ID_CHARS]


def build_registry(old):
    out, seen = [], set()
    for pos, entry in enumerate(old):
        if isinstance(entry, dict):
            sid, title, url = entry["id"], entry["title"], entry.get("url", "")
        else:
            title, url = entry[0], entry[1]
            sid = mint(title, url, pos)
            salt = 0
            while sid in seen:
                salt += 1
                sid = mint(title, url, pos + salt * 100000)
        seen.add(sid)
        out.append({"id": sid, "title": title, "url": url or ""})
    return out


def pointer_lists(obj, path=""):
    """Every list of pointers in the data, wherever it is."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            p = path + "/" + k
            if k in POINTER_KEYS and isinstance(v, list) and v and all(isinstance(x, (int, str)) for x in v):
                yield p, v
            else:
                for hit in pointer_lists(v, p):
                    yield hit
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            for hit in pointer_lists(v, path + "[%d]" % i):
                yield hit


def convert_all(obj, by_pos, n, where):
    """Convert every pointer list in place. Returns how many pointers moved."""
    moved = 0
    for path, lst in pointer_lists(obj, where):
        for i, x in enumerate(lst):
            if isinstance(x, str):
                continue
            if not isinstance(x, int) or x < 0 or x >= n:
                sys.exit("%s%s cites position %r, outside the registry" % (where, path, x))
            lst[i] = by_pos[x]
            moved += 1
    return moved


def convert_checklist(app_js, by_pos):
    if "var SB=" not in app_js:
        return app_js, 0                     # already migrated
    start = app_js.index("var SB=")
    chk = app_js.index("var CHK=[", start)
    end = app_js.index("\n];", chk) + 3
    block = app_js[start:end]
    sb = int(re.search(r"var SB=(\d+);", block).group(1))
    moved = {"n": 0}

    def repl(m):
        out = []
        for tok in (t.strip() for t in m.group(1).split(",")):
            mm = re.fullmatch(r"SB\+(\d+)", tok)
            if mm:
                out.append("'" + by_pos[sb + int(mm.group(1))] + "'")
                moved["n"] += 1
            elif re.fullmatch(r"\d+", tok):
                out.append("'" + by_pos[int(tok)] + "'")
                moved["n"] += 1
            else:
                out.append(tok)
        return "r:[" + ",".join(out) + "]"

    block2 = re.sub(r"r:\[([^\]]*)\]", repl, block)
    block2 = re.sub(r"^var SB=\d+;\n", "", block2, flags=re.M)
    return app_js[:start] + block2 + app_js[end:], moved["n"]


def resolve(registry, value):
    if isinstance(value, int):
        return registry[value] if 0 <= value < len(registry) else None
    for e in registry:
        if e["id"] == value:
            return e
    return None


def title_of(entry):
    if entry is None:
        return None
    return entry["title"] if isinstance(entry, dict) else entry[0]


def url_of(entry):
    if entry is None:
        return None
    return entry["url"] if isinstance(entry, dict) else entry[1]


def compare(before_obj, after_obj, before_reg, after_reg, where):
    """Every pointer, at the same path, resolving to the same document."""
    rows, bad = [], 0
    b = dict(pointer_lists(before_obj, where))
    a = dict(pointer_lists(after_obj, where))
    if set(b) != set(a):
        sys.exit("%s: pointer lists differ after the migration" % where)
    for path in b:
        if len(b[path]) != len(a[path]):
            sys.exit("%s%s: %d pointers before, %d after" % (where, path, len(b[path]), len(a[path])))
        for k, (xb, xa) in enumerate(zip(b[path], a[path])):
            tb, ta = title_of(resolve(before_reg, xb)), title_of(resolve(after_reg, xa))
            ub, ua = url_of(resolve(before_reg, xb)), url_of(resolve(after_reg, xa))
            ok = tb == ta and ub == ua and tb is not None
            bad += 0 if ok else 1
            rows.append((where + path, k + 1, xa, tb or "", ta or "", ok))
    return rows, bad


def main():
    check_only = "--check" in sys.argv
    outdir = None
    if "--proof-dir" in sys.argv:
        outdir = sys.argv[sys.argv.index("--proof-dir") + 1]
        os.makedirs(outdir, exist_ok=True)

    html = open(BLOCKS, encoding="utf-8").read()
    app_js = open(APP, encoding="utf-8").read()
    snap = json.load(open(SNAP, encoding="utf-8"))

    src = read_json_block(html, "src")
    data = read_json_block(html, "data")
    pairs = read_json_block(html, "pairs")
    coat = read_json_block(html, "coat")

    db = {r["id"]: r for r in data}
    sb = {r["id"]: r for r in snap}
    if set(db) != set(sb):
        sys.exit("data-blocks.html and the snapshot hold different records: %r" % (set(db) ^ set(sb),))
    for rid in db:
        if db[rid].get("refs") != sb[rid].get("refs"):
            sys.exit("record %s: refs differ between data-blocks.html and the snapshot" % rid)

    before = {"registry": src,
              "data": [json.loads(json.dumps(r)) for r in snap],
              "pairs": json.loads(json.dumps(pairs)),
              "coat": json.loads(json.dumps(coat))}
    after_reg = build_registry(src)
    if len(after_reg) != len(src):
        sys.exit("registry changed length")
    if len({e["id"] for e in after_reg}) != len(after_reg):
        sys.exit("duplicate id minted")
    by_pos = [e["id"] for e in after_reg]
    n = len(after_reg)

    after_data = [json.loads(json.dumps(r)) for r in data]
    after_snap = [json.loads(json.dumps(r)) for r in snap]
    after_pairs = json.loads(json.dumps(pairs))
    after_coat = json.loads(json.dumps(coat))
    moved = {
        "records": sum(convert_all(x, by_pos, n, "") for x in after_data),
        "snapshot": sum(convert_all(x, by_pos, n, "") for x in after_snap),
        "pairs": convert_all(after_pairs, by_pos, n, ""),
        "coat": convert_all(after_coat, by_pos, n, ""),
    }
    after_app, chk_moved = convert_checklist(app_js, by_pos)
    for r in after_snap:
        meta = r.get("_meta") or {}
        if meta.get("referencesKeyedBy") != "id":
            meta["schema"] = 2
            meta["schemaName"] = "veraform.formula-record"
            meta["referencesKeyedBy"] = "id"
            meta["revision"] = int(meta.get("revision") or 1) + 1
        r["_meta"] = meta

    rows, bad = compare(before["data"], after_snap, before["registry"], after_reg, "record")
    prows, pbad = compare(before["pairs"], after_pairs, before["registry"], after_reg, "pairs")
    crows, cbad = compare(before["coat"], after_coat, before["registry"], after_reg, "coat")

    # the checklist lives in JS: compare the two literals token by token
    chk_rows, kbad = [], 0
    def chk_lists(js):
        s = js.index("var CHK=[")
        e = js.index("\n];", s)
        return re.findall(r"r:\[([^\]]*)\]", js[s:e])
    for o, nw in zip(chk_lists(app_js), chk_lists(after_app)):
        for xb, xa in zip([t.strip() for t in o.split(",")], [t.strip().strip("'\"") for t in nw.split(",")]):
            mm = re.fullmatch(r"SB\+(\d+)", xb)
            if mm:
                pos = SB_DEFAULT + int(mm.group(1))
            elif re.fullmatch(r"\d+", xb):
                pos = int(xb)
            else:
                pos = xb.strip("'\"")
            tb, ta = title_of(resolve(before["registry"], pos)), title_of(resolve(after_reg, xa))
            ok = tb == ta and tb is not None
            kbad += 0 if ok else 1
            chk_rows.append(("checklist", pos, xa, tb or "", ta or "", ok))

    def strip(rec):
        c = json.loads(json.dumps(rec))
        c.pop("refs", None)
        c.pop("_meta", None)
        if isinstance(c.get("capsule"), dict):
            c["capsule"].pop("refs", None)
        return c
    snap_after_by_id = {r["id"]: r for r in after_snap}
    other_changes = [r["id"] for r in before["data"] if strip(r) != strip(snap_after_by_id[r["id"]])]

    reg_same_order = all(after_reg[i]["title"] == (src[i][0] if isinstance(src[i], list) else src[i]["title"])
                         and after_reg[i]["url"] == (src[i][1] if isinstance(src[i], list) else src[i].get("url", ""))
                         for i in range(len(src)))

    allrows = rows + prows + crows + chk_rows
    summary = [
        "registry entries: %d, ids unique: %s, order and text unchanged: %s" % (
            n, len({e['id'] for e in after_reg}) == n, reg_same_order),
        "record citations: %d (changed source: %d)" % (len(rows), bad),
        "pair citations: %d (changed source: %d)" % (len(prows), pbad),
        "coating citations: %d (changed source: %d)" % (len(crows), cbad),
        "checklist pointers: %d (changed source: %d)" % (len(chk_rows), kbad),
        "records with a field other than a pointer list or _meta changed: %d %s" % (len(other_changes), other_changes or ""),
        "records: %d, with refs: %d, record citations: %d" % (
            len(after_snap), sum(1 for r in after_snap if r.get("refs")),
            sum(len(r.get("refs") or []) for r in after_snap)),
        "pointers moved: %s" % json.dumps(moved),
    ]
    for line in summary:
        print(line)

    if outdir:
        def write(name, header, rs):
            with open(os.path.join(outdir, name), "w", encoding="utf-8") as f:
                f.write(header + "\n")
                for r in rs:
                    f.write("\t".join(str(x).replace("\t", " ") for x in r[:-1]) + "\t" + ("same" if r[-1] else "CHANGED") + "\n")
        write("citations.tsv", "path\tcitation\tid\tsource before\tsource after\tresult", allrows)
        with open(os.path.join(outdir, "summary.txt"), "w", encoding="utf-8") as f:
            f.write("\n".join(summary) + "\n")

    if bad or pbad or cbad or kbad or other_changes or not reg_same_order:
        sys.exit("MIGRATION WRONG: something changed that should not have")
    if check_only:
        print("check only: nothing written")
        return

    for sid, obj in (("src", after_reg), ("data", after_data), ("pairs", after_pairs), ("coat", after_coat)):
        m = re.search(r'(<script[^>]*id="%s"[^>]*>)(.*?)(</script>)' % sid, html, re.S)
        html = html[:m.start(2)] + dump(obj) + html[m.end(2):]
    with open(BLOCKS, "w", encoding="utf-8") as f:
        f.write(html)
    with open(APP, "w", encoding="utf-8") as f:
        f.write(after_app)
    with open(SNAP, "w", encoding="utf-8") as f:
        json.dump(after_snap, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print("wrote %s, %s and %s" % (os.path.relpath(BLOCKS), os.path.relpath(APP), os.path.relpath(SNAP)))


if __name__ == "__main__":
    main()
