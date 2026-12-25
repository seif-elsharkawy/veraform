#!/usr/bin/env python3
"""Write the changed fields of the aescin-deas-gel record, using the credentials
of whoever runs it (gcloud auth print-access-token). Reads the document before
and after so both states are recorded.

    python3 aescin-write.py                   # the nine fields of the Egypt-first pass
    python3 aescin-write.py brands brandNote  # only the fields named on the command line

The values come from build/formulas-snapshot.json on main, so the record on the
page and the record in Firestore are written from one file."""
import json, subprocess, sys, urllib.request

PROJECT = "veraform-5dc23"
DOC = "projects/%s/databases/(default)/documents/formulas/aescin-deas-gel" % PROJECT
BASE = "https://firestore.googleapis.com/v1/" + DOC
SNAP = "https://raw.githubusercontent.com/seif-elsharkawy/veraform/main/build/formulas-snapshot.json"
FIELDS = ["basis", "cautions", "cautionsHTML", "formula", "possibleHTML", "process", "refs", "trial", "unknowns"]

def token():
    return subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()

def get(tok):
    req = urllib.request.Request(BASE, headers={"Authorization": "Bearer " + tok})
    return json.load(urllib.request.urlopen(req))

def wrap(v):
    if isinstance(v, list):
        return {"_vfa": [wrap(x) for x in v]}
    if isinstance(v, dict):
        return {k: wrap(x) for k, x in v.items()}
    return v

def typed(v):
    if v is None: return {"nullValue": None}
    if isinstance(v, bool): return {"booleanValue": v}
    if isinstance(v, (int, float)):
        if isinstance(v, int) or float(v).is_integer(): return {"integerValue": str(int(v))}
        return {"doubleValue": float(v)}
    if isinstance(v, str): return {"stringValue": v}
    if isinstance(v, list): return {"arrayValue": {"values": [typed(x) for x in v]}}
    if isinstance(v, dict): return {"mapValue": {"fields": {k: typed(x) for k, x in v.items()}}}
    raise TypeError(type(v))

def rows_of(f):
    try:
        return len(f["formula"]["mapValue"]["fields"]["_vfa"]["arrayValue"]["values"])
    except KeyError:
        return len(f.get("formula", {}).get("arrayValue", {}).get("values", []))

def main():
    fields = sys.argv[1:] or FIELDS
    tok = token()
    before = get(tok)
    bf = before.get("fields", {})
    print("BEFORE: %d fields, %d formula rows" % (len(bf), rows_of(bf)))
    print("BEFORE process: %s" % str(bf.get("process", {}).get("stringValue"))[:70])

    rec = [r for r in json.load(urllib.request.urlopen(SNAP)) if r.get("id") == "aescin-deas-gel"][0]
    payload = {k: typed(wrap(rec[k])) for k in fields}
    body = json.dumps({"fields": payload}).encode()
    mask = "&".join("updateMask.fieldPaths=" + k for k in fields)
    req = urllib.request.Request(BASE + "?" + mask, data=body, method="PATCH",
                                 headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json"})
    urllib.request.urlopen(req)
    print("PATCH: ok")

    after = get(tok)
    af = after.get("fields", {})
    print("AFTER: %d fields, %d formula rows" % (len(af), rows_of(af)))
    print("AFTER process: %s" % str(af.get("process", {}).get("stringValue"))[:70])
    print("AFTER basis: %s" % str(af.get("basis", {}).get("stringValue"))[:80])
    lost = [k for k in bf if k not in af]
    changed = [k for k in bf if k in af and json.dumps(bf[k], sort_keys=True) != json.dumps(af[k], sort_keys=True)]
    print("FIELDS LOST: %s" % (lost or "none"))
    print("FIELDS CHANGED: %s" % (",".join(changed) or "none"))
    print("CHANGED OUTSIDE THE REQUESTED FIELDS: %s" % (",".join([k for k in changed if k not in fields]) or "none"))

if __name__ == "__main__":
    main()
