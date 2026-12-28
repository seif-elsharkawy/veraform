"""Two checks the record set has to pass before the page is built.

Both exist because the same class of defect keeps returning: a sentence or a
heading that is right today because someone remembered to write it that way.
A check that can be skipped when its input is missing is not a check, so every
one of these raises rather than returning quietly.
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))


def _load(name):
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        return f.read()


def records():
    """The records the page ships, from the snapshot the #data block is built from."""
    data = json.loads(_load("formulas-snapshot.json"))
    if isinstance(data, dict):
        data = [data[k] for k in sorted(data, key=lambda x: int(x))] if all(str(k).isdigit() for k in data) else list(data.values())
    if not isinstance(data, list) or not data:
        raise SystemExit("recordchecks: formulas-snapshot.json did not yield a list of records, so nothing was checked and nothing is built")
    return data


def refblocks():
    """The reference-product blocks, keyed by record id, read from refprod.js.

    refprod.js is a JSON object assigned to one name; a parse failure here stops
    the build rather than skipping the check.
    """
    src = _load("refprod.js")
    m = re.search(r"var\s+REFPROD\s*=\s*", src)
    if not m:
        raise SystemExit("recordchecks: refprod.js has no REFPROD assignment, so the conflict check cannot run and nothing is built")
    body = src[m.end():]
    end = body.rfind("}")
    if end < 0:
        raise SystemExit("recordchecks: refprod.js ends without a closing brace, so the conflict check cannot run")
    try:
        obj = json.loads(body[:end + 1])
    except Exception as e:
        raise SystemExit("recordchecks: refprod.js is not readable as data (%s), so the conflict check cannot run" % e)
    by_id = obj.get("byId")
    if not isinstance(by_id, dict) or not by_id:
        raise SystemExit("recordchecks: refprod.js carries no byId map, so the conflict check cannot run")
    return by_id


# ---------------------------------------------------------------------------
# 1. A record with one conflict entry states what that one entry is
#
# The heading is read from the record's own state, and the state used to be
# inferred from the first word of the entry: an entry beginning "None" meant one
# source and anything else meant a disagreement, so four records whose single
# entry says no US label was available printed "sources that disagree". The
# inference is gone; the state is data. This check is what keeps it data.
# ---------------------------------------------------------------------------
STATES = ("disagree", "agree", "one-source", "unchecked")

# A state is a classification the heading reads; the sentence under it is the
# evidence. Where the two can be compared, they are: a record that says "None"
# is not a disagreement, a record that says one source stands did not compare
# two, and a record headed as a disagreement has to name something that differs.
# A mismatch fails the build, because the sentence is right and the state is
# wrong, and a reader should never meet that on the page.
AGREE_OPEN = re.compile(r"^\s*none\b", re.I)
DIFFER_WORD = re.compile(r"differ|mismatch|against|while|only|not\b|no\b|discontinued|instead|adds", re.I)


def check_conflict_states(recs, refs):
    bad = []
    for a in recs:
        rid = a.get("id")
        blk = refs.get(rid)
        if not isinstance(blk, dict):
            # no reference block, no reference heading: there is nothing on the
            # card for a state to head, so the check has nothing to say here
            continue
        ref = blk.get("ref") or {}
        conflicts = ref.get("conflicts")
        if not conflicts:
            continue
        state = ref.get("conflictState")
        first = str(conflicts[0])
        if state is None:
            bad.append((rid, "missing state", "", first[:200]))
            continue
        if state not in STATES:
            bad.append((rid, "unknown state %r" % state, "", first[:200]))
            continue
        if state == "agree" and not AGREE_OPEN.match(first):
            bad.append((rid, "agree but the entry does not open with None", state, first[:200]))
        if state == "one-source":
            if AGREE_OPEN.match(first):
                bad.append((rid, "one-source but the entry opens with None", state, first[:200]))
            elif re.search(r"\bdiffer", first.split(":")[0], re.I):
                bad.append((rid, "one-source but the entry's own opening says the sources differ", state, first[:200]))
        if state == "disagree":
            if AGREE_OPEN.match(first):
                bad.append((rid, "disagree but the entry opens with None", state, first[:200]))
            elif not DIFFER_WORD.search(first):
                bad.append((rid, "disagree but the entry names nothing that differs", state, first[:200]))
    return bad


# ---------------------------------------------------------------------------
# 2. A level this tool proposed is marked wherever the record's prose prints it
#
# Detection, not rewriting: a renderer that inserts markers into prose can attach
# one to the wrong figure. This finds a percentage in the record's own text that
# equals a proposal row's level and prints no proposal marker near it.
# ---------------------------------------------------------------------------
PROSE_KEYS = ("cautions", "cautionsHTML", "basis", "basisHTML", "process", "challenge",
              "sol", "ph", "possibleHTML", "unknowns", "dose")
MARKER = re.compile(r"propos", re.I)


def _prose_strings(value, path=""):
    if isinstance(value, str):
        yield path, value
    elif isinstance(value, list):
        for i, v in enumerate(value):
            for item in _prose_strings(v, "%s[%d]" % (path, i)):
                yield item
    elif isinstance(value, dict):
        for k, v in value.items():
            for item in _prose_strings(v, "%s.%s" % (path, k)):
                yield item


def _proposal_levels(a):
    out = []
    for r in (a.get("formula") or []) + ((a.get("capsule") or {}).get("formula") or []):
        try:
            src = str(r[8] or "")
            pct = r[2]
        except (IndexError, TypeError):
            continue
        if not re.match(r"\s*this tool'?s proposal", src, re.I):
            continue
        try:
            out.append(float(pct))
        except (TypeError, ValueError):
            continue
    return out


def check_proposal_markers(recs):
    bad = []
    for a in recs:
        levels = _proposal_levels(a)
        if not levels:
            continue
        pats = ["%.2f%%" % v for v in levels]
        for path, text in _prose_strings({k: a[k] for k in PROSE_KEYS if k in a}):
            for p in pats:
                start = 0
                while True:
                    i = text.find(p, start)
                    if i < 0:
                        break
                    start = i + 1
                    window = text[max(0, i - 90): i + len(p) + 90]
                    if MARKER.search(window):
                        continue
                    sent_start = max(text.rfind(". ", 0, i), text.rfind("\n", 0, i)) + 1
                    sent_end = text.find(". ", i)
                    sentence = text[sent_start: sent_end + 1 if sent_end > 0 else len(text)]
                    bad.append((a.get("id"), p, path, sentence.strip()[:200]))
    return bad

def check_layers(recs):
    """A record that carries layers has to name every one of its rows, once.

    The page prints a layered record as one table per layer, cut from the
    record's own printed rows. If a layer names a row the record does not print,
    or two layers name the same row, or a printed row is named by no layer, the
    page would either drop a row or print it twice - so the build stops here
    instead. The masses are checked the same way: where every layer carries a
    subtotal, the subtotals have to add up to the record's own rows, or a layer
    is printing a figure the record does not.
    """
    bad = []
    for a in recs:
        layers = a.get("layers")
        if layers is None:
            continue
        if not isinstance(layers, list) or not layers:
            bad.append((a.get("id"), "layers is present but empty or not a list"))
            continue
        formula = a.get("formula") or ((a.get("capsule") or {}).get("formula")) or []
        printed = [str(r[0] or "") for r in formula if isinstance(r, (list, tuple)) and r]
        named = []
        for i, L in enumerate(layers):
            if not isinstance(L, dict):
                bad.append((a.get("id"), "layer %d is not an object" % (i + 1)))
                continue
            name = str(L.get("name") or "").strip()
            if not name:
                bad.append((a.get("id"), "layer %d has no name" % (i + 1)))
            rows = L.get("rows")
            if not isinstance(rows, list) or not rows:
                bad.append((a.get("id"), "layer %r has no rows" % name))
                continue
            for r in rows:
                if not isinstance(r, (list, tuple)) or not r:
                    bad.append((a.get("id"), "layer %r holds a row that is not a row" % name))
                    continue
                named.append(str(r[0] or ""))
        if bad:
            continue
        if sorted(named) != sorted(printed):
            missing = [n for n in printed if n not in named]
            extra = [n for n in named if n not in printed]
            bad.append((a.get("id"), "the layers do not name the record's rows once each (unnamed: %r, named but not printed: %r)"
                        % (missing[:3], extra[:3])))
            continue
        subs = [L.get("subtotal") for L in layers if isinstance(L, dict)]
        if subs and all(isinstance(s, dict) and (s.get("mg") is not None or s.get("pct") is not None) for s in subs):
            try:
                sp = round(sum(float(s.get("pct") or 0) for s in subs), 2)
                sm = round(sum(float(s.get("mg") or 0) for s in subs), 2)
                rp = round(sum(float(r[2] or 0) for r in formula if isinstance(r, (list, tuple)) and len(r) > 2), 2)
                rm = round(sum(float(r[3] or 0) for r in formula if isinstance(r, (list, tuple)) and len(r) > 3), 2)
            except (TypeError, ValueError):
                bad.append((a.get("id"), "a layer subtotal is not a number"))
                continue
            if abs(sp - rp) > 0.011 or abs(sm - rm) > 0.011:
                bad.append((a.get("id"), "the layer subtotals add to %s%% / %s mg but the record's rows add to %s%% / %s mg"
                            % (sp, sm, rp, rm)))
    return bad

