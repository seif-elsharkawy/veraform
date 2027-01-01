#!/usr/bin/env python3
"""Rebuild index.html from the sources in this folder.

Run from anywhere:

    python3 build/assemble.py

It reads build/head.html, build/data-blocks.html and the script files next to
them, and writes index.html at the repository root.

It does not read drafts/ and it never has to. Drafts are the owner's working
material: the workflow stores them in Firestore and the page asks for them at
runtime, only for the owner's signed-in account. Nothing in this build knows a
draft exists, so no draft can reach the page's bytes, the repository, or a
build artifact even by accident. There is deliberately no flag that puts them
back: a build that can embed drafts is a build that can publish them.
"""

import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

# Where the page is written. Overridable for a test run.
OUT_PATH = os.environ.get("VERAFORM_OUT", os.path.join(ROOT, "index.html"))


def read(name):
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        return f.read()


def snapshot_data_block(blocks):
    """The #data block carries build/formulas-snapshot.json.

    The page reads the records from Firestore and falls back to exactly this
    snapshot when the database does not answer in two seconds. The snapshot is
    written by build/export-snapshot.py from the same data the Firestore seed
    writes, so the two cannot drift without the file changing.
    """
    with open(os.path.join(HERE, "formulas-snapshot.json"), encoding="utf-8") as f:
        snap = json.load(f)
    snap.sort(key=lambda r: (r.get("_meta") or {}).get("order", 0))
    for r in snap:
        r.pop("_meta", None)
    payload = json.dumps(snap, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return re.sub(
        r'(<script id="data" type="application/json">).*?(</script>)',
        lambda m: m.group(1) + payload + m.group(2),
        blocks, count=1, flags=re.S)

def chem_extra_block(blocks):
    """Add substances this build holds in build/chem-extra.json to #chemdata.

    The chemical block is keyed on the substance, so a substance is added once
    and every record that names it finds it. This only ever adds a key that is
    not already there: an existing entry is the record of a reading that was
    checked, and a generated file must not overwrite it. Idempotent, so a build
    run twice writes the same page.
    """
    path = os.path.join(HERE, "chem-extra.json")
    if not os.path.exists(path):
        return blocks
    with open(path, encoding="utf-8") as f:
        extra = json.load(f)
    m = re.search(r'(<script id="chemdata"[^>]*>)(.*?)(</script>)', blocks, re.S)
    if not m:
        return blocks
    chem = json.loads(m.group(2))
    apis = chem.setdefault("apis", {})
    added = 0
    for key, entry in extra.items():
        if key in apis:
            # an existing entry is a reading that was checked: this file may
            # only fill a field that is absent - a structure image the entry
            # never carried - and may never replace one it holds
            for fld, val in entry.items():
                if fld not in apis[key] or apis[key][fld] in (None, "", []):
                    apis[key][fld] = val
                    added += 1
            continue
        apis[key] = entry
        added += 1
    if not added:
        return blocks
    payload = json.dumps(chem, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return blocks[:m.start(2)] + payload + blocks[m.end(2):]

def main():
    # both checks are part of the build, not optional extras: a check that can go
    # missing without saying so is a check that is not there. A tree without them
    # stops here rather than building a page nobody verified.
    try:
        import sources
    except ImportError:
        sys.exit("sources.py is missing from build/: the reference check cannot run, so nothing is built")
    if sources.cmd_check(False):
        sys.exit("sources: the reference check failed; nothing built")
    # a sentence added to a record's plain field and not to the field the card
    # renders is invisible on the page: this stops the build instead
    try:
        import twincheck
    except ImportError:
        sys.exit("twincheck.py is missing from build/: the field check cannot run, so nothing is built")
    bad = twincheck.check()
    if bad:
        sys.stderr.write("twincheck: %d sentence(s) would not appear on the card:\n" % len(bad))
        for rid, field, text in bad:
            sys.stderr.write("  %s .%s: %s\n" % (rid, field, text))
        sys.exit(1)
    if bad is not None:
        print("twincheck: new plain-field sentences all reach the card")
    # the record checks: the heading states what the conflict list holds, and a
    # proposed level is marked wherever the record's prose prints it. Both stop
    # the build; neither skips itself when its input is missing.
    try:
        import recordchecks
    except ImportError:
        sys.exit("recordchecks.py is missing from build/: the record checks cannot run, so nothing is built")
    _recs = recordchecks.records()
    _refs = recordchecks.refblocks()
    _c = recordchecks.check_conflict_states(_recs, _refs)
    if _c:
        sys.stderr.write("recordchecks: %d record(s) whose heading state and sentence do not agree:\n" % len(_c))
        for rid, why, state, text in _c:
            sys.stderr.write("  %s: %s (state=%r) %r\n" % (rid, why, state, text))
        sys.exit("recordchecks: the conflict heading would claim what the record does not say; nothing built")
    _p = recordchecks.check_proposal_markers(_recs)
    if _p:
        sys.stderr.write("recordchecks: %d unmarked proposal figure(s) in record prose:\n" % len(_p))
        for rid, fig, path, sentence in _p:
            sys.stderr.write("  %s: %s in .%s: %s\n" % (rid, fig, path, sentence))
        sys.exit("recordchecks: a proposed level is printed without its marker; nothing built")
    _l = recordchecks.check_layers(_recs)
    if _l:
        sys.stderr.write("recordchecks: %d layered record(s) whose layers do not match their rows:\n" % len(_l))
        for rid, why in _l:
            sys.stderr.write("  %s: %s\n" % (rid, why))
        sys.exit("recordchecks: a layered record names its rows wrongly; nothing built")
    print("recordchecks: conflict states and proposal markers clean, layers name their rows once each")
    # the draft rules: the five refusals the promotion workflow applies are the
    # same sentences the draft card must print, and the card is JavaScript in the
    # page, so the contract between them is data - build/draft-rules.fixtures.json.
    # This checks the Python side of that contract on every build; the smoke suite
    # checks the card side against the same file. A reworded rule fails both.
    try:
        import draftrules
    except ImportError:
        sys.exit("draftrules.py is missing from build/: the draft-rule contract cannot be checked, so nothing is built")
    _dprobs, _dcounts = draftrules.check()
    if _dprobs:
        for _case, _what, _want, _got in _dprobs:
            sys.stderr.write("  %s: %s\n    expected: %r\n    got:      %r\n" % (_case, _what, _want, _got))
        sys.exit("draftrules: the refusals and the fixtures disagree, so nothing is built")
    print("draftrules: " + draftrules.report(_dcounts))
    # the evidence layer: every class sits on a sentence that is the record's
    # own words, and every pointer is a reference that record holds. A sentence
    # that was reworded in the sidecar stops the build rather than printing a
    # class on words nobody wrote.
    try:
        import importlib.util as _ilu
        _spec = _ilu.spec_from_file_location("evidence_check", os.path.join(HERE, "evidence-check.py"))
        _evmod = _ilu.module_from_spec(_spec)
        _spec.loader.exec_module(_evmod)
    except Exception as _e:
        sys.exit("evidence-check.py cannot be loaded (%s): the evidence layer cannot be checked, so nothing is built" % _e)
    _probs, _evcounts = _evmod.check()
    if _probs:
        for _rid, _f, _why in _probs:
            sys.stderr.write("  %s .%s: %s\n" % (_rid, _f, _why))
        sys.exit("evidence-check: a class would sit on a sentence that is not the record's own; nothing built")
    print("evidence: %d statement(s) - %s" % (sum(_evcounts.values()), _evmod.report(_evcounts)))
    head = read("head.html")
    data = read("data-blocks.html")
    prov = read("prov.js")
    cover = read("coverage.js")
    eng = read("engine.js").replace(
        "if(typeof module!=='undefined'&&module.exports) module.exports=ENG;\n", "")
    calc = read("calcapi.js")
    studio = read("studio.js")
    # the corrections a record's own figures have been through: data and its one
    # renderer, read by the Sources tab's pass in app.js
    corr = read("corrections.js")
    app = read("app.js")
    trace = read("trace.js")
    srcp = read("srcrec.js")
    drf = read("draft-store.js") + "\n;\n" + read("drafts.js")
    refp = read("refprod.js") + "\n" + read("refprod-eddb.js") + "\n" + read("refprod-foreign.js")
    # the places inside documents that the records' figures were read from: the
    # reference list prints them beside the link, and a locator that is not in
    # this file is not printed at all
    refl = read("refloc.js")
    ev = ("var EVIDENCE=" + json.dumps(
              json.load(open(os.path.join(HERE, "evidence.json"), encoding="utf-8")),
              ensure_ascii=False, separators=(",", ":")) + ";\n" + read("evidence.js"))
    uspd = read("uspdiss.js")
    ft = read("finished-tests.js")
    mons = read("monograph-specs.js")
    riskn = read("risk-notes.js")

    # Error reporting sits first, before any of the app's scripts, so that a
    # throw on the first render is still reported. The SDK is not inlined: the
    # loader script fetches it, which keeps 358 KB off a page opened on a phone,
    # and it leaves a stub that queues init until the SDK lands. The release
    # string names the build an error came from: build/release.txt holds the
    # commit sha, and VERAFORM_RELEASE overrides it for a one-off build.
    sentry_loader = ('<script src="https://js.sentry-cdn.com/'
                     '373b2eeb7f0f1f3229339015794c0a8e.min.js" '
                     'crossorigin="anonymous"></script>')
    sentry_init = read("sentry-init.js")
    rel = os.environ.get("VERAFORM_RELEASE")
    if not rel:
        try:
            rel = open(os.path.join(HERE, "release.txt"), encoding="utf-8").read().strip()
        except OSError:
            rel = "dev"
    sentry_init = sentry_init.replace("__VF_RELEASE__", (rel or "dev").replace("'", ""))

    # the four blocks that run on the record data, kept in one text/plain block
    # so the loader can start them once the records are settled
    app_js = "\n;\n".join([app, trace, srcp, drf])
    loader = read("firestore-loader.js")

    out = (
        head.rstrip("\n") + "\n"
        + sentry_loader + "\n"
        + "<script>\n" + sentry_init + "\n</script>\n"
        + chem_extra_block(snapshot_data_block(data)) + "\n"
        + "<script>\n" + prov + "\n</script>\n"
        + "<script>\n" + cover + "\n</script>\n"
        + "<script>\n" + eng + "\n</script>\n"
        + "<script>\n" + refp + "\n</script>\n"
        + "<script>\n" + refl + "\n</script>\n"
        + "<script>\n" + uspd + "\n</script>\n"
        + "<script>\n" + ft + "\n</script>\n"
        + "<script>\n" + mons + "\n</script>\n"
        + "<script>\n" + riskn + "\n</script>\n"
        + "<script>\n" + calc + "\n</script>\n"
        + "<script>\n" + ev + "\n</script>\n"
        + "<script>\n" + corr + "\n</script>\n"
        + "<script>\n" + studio + "\n</script>\n"
        + '<script id="appsrc" type="text/plain">' + app_js + "</script>\n"
        + "<script>\n" + loader + "\n</script>\n"
        + "</body>\n</html>\n"
    )
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(out)
    print("wrote %s (%d bytes; no drafts: the page fetches them for the owner only)" % (OUT_PATH, len(out)))


if __name__ == "__main__":
    main()
