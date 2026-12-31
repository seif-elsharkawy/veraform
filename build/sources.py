#!/usr/bin/env python3
"""The source registry: one table of documents, keyed by id.

    python3 build/sources.py check          # what the build runs
    python3 build/sources.py check --strict # also fail on any pointer still a position
    python3 build/sources.py add --title "..." [--url "..."]

A pointer to a source is its id, s-xxxxxxxxxx. A position is only read while a
record stored before the migration still carries one; the check counts both and
names every record still on positions, so the migration can be watched finishing.

check fails the build on: a duplicate id, a malformed id, an id cited but not in
the registry, a pointer list that still holds a position under --strict, and a
printed "(ref N)" whose position no longer holds the entry it was bound to in
printed-refs.json. It reports, without failing, the printed numbers whose
sentence names a different document than the number resolves to: that is a
citation to correct, not a build to stop.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
BLOCKS = os.path.join(HERE, "data-blocks.html")
APP = os.path.join(HERE, "app.js")
SNAP = os.path.join(HERE, "formulas-snapshot.json")
PRINTED = os.path.join(HERE, "printed-refs.json")
ID_RE = re.compile(r"^s-[a-z0-9]{10}$")
POINTER_KEYS = ("refs", "src")
SB_DEFAULT = 49


def read_json_block(html, sid):
    m = re.search(r'(<script[^>]*id="%s"[^>]*>)(.*?)(</script>)' % sid, html, re.S)
    if not m:
        sys.exit("no <script id=%r> in data-blocks.html" % sid)
    return json.loads(m.group(2))


def dump(obj):
    return json.dumps(obj, ensure_ascii=False)


def pointer_lists(obj, path=""):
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


def checklist_lists(app_js):
    if "var CHK=[" not in app_js:
        return []
    s = app_js.index("var CHK=[")
    e = app_js.index("\n];", s)
    return [[x.strip().strip("'\"") for x in grp.split(",")]
            for grp in re.findall(r"r:\[([^\]]*)\]", app_js[s:e])]


def cmd_check(strict):
    html = open(BLOCKS, encoding="utf-8").read()
    app_js = open(APP, encoding="utf-8").read()
    src = read_json_block(html, "src")

    errors, warnings = [], []
    ids = {}
    for i, e in enumerate(src):
        if not isinstance(e, dict) or "id" not in e or "title" not in e:
            errors.append("registry entry %d is not {id, title, url}" % i)
            continue
        if not ID_RE.match(e["id"]):
            errors.append("registry entry %d has a malformed id: %r" % (i, e["id"]))
        if e["id"] in ids:
            errors.append("duplicate id %s at %d and %d" % (e["id"], ids[e["id"]], i))
        ids[e["id"]] = i

    counts = {"record": 0, "pairs": 0, "coat": 0, "checklist": 0}
    by_pos = {}
    unresolved = []
    for sid in ("data", "pairs", "coat"):
        obj = read_json_block(html, sid)
        for path, lst in pointer_lists(obj, sid):
            for x in lst:
                key = "record" if sid == "data" else sid
                counts[key] += 1
                if isinstance(x, int):
                    by_pos.setdefault(key, []).append((path, x))
                elif x not in ids:
                    unresolved.append((path, x))
    for grp in checklist_lists(app_js):
        for x in grp:
            counts["checklist"] += 1
            if re.fullmatch(r"\d+", x):
                by_pos.setdefault("checklist", []).append(("CHK", int(x)))
            elif not x.startswith("s-"):
                pass
            elif x not in ids:
                unresolved.append(("CHK", x))

    for path, x in unresolved:
        errors.append("%s cites %s, which is not in the registry" % (path, x))

    total = sum(counts.values())
    moved = sum(len(v) for v in by_pos.values())
    print("sources: %d, ids unique: %s" % (len(src), len(ids) == len(src)))
    print("pointers: %d (record %d, pairs %d, coat %d, checklist %d)" % (
        total, counts["record"], counts["pairs"], counts["coat"], counts["checklist"]))
    print("by id: %d, by position: %d" % (total - moved, moved))
    if moved:
        for key, items in by_pos.items():
            print("  still on positions in %s: %d, first at %s" % (key, len(items), items[0]))
        if strict:
            errors.append("%d pointers are still positions (--strict)" % moved)
        else:
            warnings.append("%d pointers are still positions: the records that carry them have not been migrated yet" % moved)

    # the snapshot is the file the page falls back to; it must agree with the page
    if os.path.exists(SNAP):
        snap = json.load(open(SNAP, encoding="utf-8"))
        data = read_json_block(html, "data")
        db = {r["id"]: r for r in data}
        sb = {r["id"]: r for r in snap}
        if set(db) != set(sb):
            errors.append("the snapshot and the page hold different records: %r" % (set(db) ^ set(sb),))
        else:
            for rid in db:
                if db[rid].get("refs") != sb[rid].get("refs"):
                    errors.append("record %s: refs differ between the page and the snapshot" % rid)
        for r in snap:
            if (r.get("_meta") or {}).get("referencesKeyedBy") != "id":
                warnings.append("record %s in the snapshot does not say referencesKeyedBy id" % r.get("id"))

    # the printed numbers: frozen to an id, and reported where the sentence and the
    # number name different documents
    if os.path.exists(PRINTED):
        printed = json.load(open(PRINTED, encoding="utf-8")).get("printed", {})
        for num, bind in printed.items():
            pos = int(num)
            if pos >= len(src):
                errors.append("printed (ref %s) is past the end of the registry" % num)
                continue
            if src[pos]["id"] != bind["id"]:
                errors.append("printed (ref %s) no longer resolves to %s: position %d now holds %s" % (
                    num, bind["id"], pos, src[pos]["id"]))
            named = (json.load(open(PRINTED, encoding="utf-8")).get("disagreements", {}).get(num) or {}).get("names")
            if named and named.split(",")[0].lower() not in src[pos]["title"].lower():
                warnings.append("printed (ref %s) %s resolves to %r, but the sentence names %r" % (
                    num, bind["says"], src[pos]["title"], named))

    for w in warnings:
        print("warning: " + w)
    for e in errors:
        print("error: " + e)
    return 1 if errors else 0


def cmd_add(title, url):
    html = open(BLOCKS, encoding="utf-8").read()
    src = read_json_block(html, "src")
    for i, e in enumerate(src):
        if e["title"].strip().lower() == title.strip().lower():
            print("already in the registry as %s at position %d: %s" % (e["id"], i, e["title"]))
            return 0
        # One document, two citations: two records that quote the same label under
        # their own product and strength are two entries, not one. Only an entry
        # that repeats a title already present is refused; a repeated URL is noted
        # and added, because the registry matches a citation by the opening of its
        # title, and two citations that open differently need two titles.
        if url and e.get("url") and e["url"].strip() == url.strip():
            print("note: that URL is already in the registry as %s at position %d (%s); adding it again under this title" % (e["id"], i, e["title"]))
    import base64
    import hashlib
    pos = len(src)
    raw = hashlib.sha256(("%s\n%s\n%d" % (title, url, pos)).encode("utf-8")).digest()
    sid = "s-" + base64.b32encode(raw).decode("ascii").lower().rstrip("=")[:10]
    entry = {"id": sid, "title": title, "url": url or ""}
    m = re.search(r'(<script[^>]*id="src"[^>]*>)(.*?)(</script>)', html, re.S)
    html = html[:m.start(2)] + dump(src + [entry]) + html[m.end(2):]
    with open(BLOCKS, "w", encoding="utf-8") as f:
        f.write(html)
    print("added %s at position %d" % (sid, pos))
    print("  \"%s\"" % sid)
    return 0


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    if sys.argv[1] == "check":
        return cmd_check("--strict" in sys.argv)
    if sys.argv[1] == "add":
        if "--title" not in sys.argv:
            sys.exit("add needs --title")
        title = sys.argv[sys.argv.index("--title") + 1]
        url = sys.argv[sys.argv.index("--url") + 1] if "--url" in sys.argv else ""
        return cmd_add(title, url)
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())
