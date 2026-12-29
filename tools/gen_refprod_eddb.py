#!/usr/bin/env python3
"""Build build/refprod-eddb.js from the EDA register reading of 2026-12-28.

Run from the repository root:

    python3 tools/gen_refprod_eddb.py

Input:  docs/eda-register-reading-2026-12-28.md - one section per Veraform
        record, every value quoted as the EDA register (EDDB) prints it.
Output: build/refprod-eddb.js - var REFPROD_EDDB, read by build/app.js.

The file this writes sits beside build/refprod.js rather than replacing it. The
earlier block stays exactly as it was: it is the record of a different pass, and
a newer reading does not delete it. Where the two disagree the page shows this
file's reading, dated, and says what the card used to carry (see the correction
entries below).

Two fields decide whether the product is the originator brand, and both are
read from the register record itself, never from the brand name:

  - the licensor holder, and
  - the registration type: Imported or Under License is a licensed product;
    Local and F-Toll are not the originator, whatever the trade name says.

VERDICTS below holds the conclusion for each record, written by hand from the
record's own two fields. A record whose two fields do not establish an
originator is marked not_established, and its card says so instead of naming a
reference product. Nothing here is inferred from the brand name alone.
"""

import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, "docs", "eda-register-reading-2026-12-28.md")
OUT = os.path.join(ROOT, "build", "refprod-eddb.js")

RETRIEVED = "2026-12-28"
REGISTER_URL = ("http://eservices.edaegypt.gov.eg/EDASearch/SearchRegDrugs.aspx")

# ---------------------------------------------------------------------------
# The originator check, record by record.
#
#   originator        registration type Imported or Under License, and the
#                     licensor holder named on the record is the company that
#                     holds the brand (the innovator, or the company the
#                     innovator's brand passed to)
#   not_established   the two fields do not establish an originator: no licensor
#                     holder row, a licensor that is a licensee rather than the
#                     brand's owner, or a Bulk / Secondary Bulk registration,
#                     which is not a finished-product registration at all
#   not_originator    a Local or F-Toll registration, or a licensor that is the
#                     local company itself
# ---------------------------------------------------------------------------
VERDICTS = {
    "atorvastatin": ("originator",
        "Registration type Under License, and the licensor holder named on the record is Pfizer PFE Switzerland GmbH, the company that holds the Lipitor brand."),
    "atorvastatin-80": ("originator",
        "Registration type Under License, and the licensor holder is Viatris Pharma GmbH, the company the Lipitor brand now sits with (Viatris took over Pfizer's Upjohn brands); the record does not name Pfizer."),
    "losartan": ("originator",
        "Registration type Imported, and the licensor holder is N.V. Organon, the company that holds the Cozaar brand."),
    "losartan-100": ("not_established",
        "Registration type Secondary Bulk, which is not Imported or Under License. The licensor holder is N.V. Organon, the brand's holder, but the registration is a bulk type rather than a finished-product registration, so the record does not establish an originator product."),
    "letrozole": ("originator",
        "Registration type Imported, and the licensor holder is Novartis Pharma Schweiz AG, the company that holds the Femara brand."),
    "metformin": ("not_established",
        "Registration type Under License, but the record names no licensor holder at all: its only company row is the Egyptian manufacturer Minapharm. The licence therefore has no named licensor on the record, so the originator is not established from it."),
    "paracetamol": ("originator",
        "Registration type Under License, and the licensor holder is GlaxoSmithKline Consumer Health-Ireland, the company that holds the Panadol brand."),
    "ibuprofen": ("originator",
        "Registration type Under License, and the licensor holder is Abbott Laboratories (Pakistan) Limited, the company that holds the Brufen brand."),
    "diclofenac": ("originator",
        "Registration type Under License, and the licensor holder is Novartis Pharma Schweiz AG, the company that holds the Voltaren brand."),
    "azithromycin": ("originator",
        "Registration type Imported, and the licensor holder is Pfizer Italia s.r.l., the company that holds the Zithromax brand."),
    "vitamind3": ("not_originator",
        "Registration type Local, and the licensor holder is Multicare Egypt for Pharmaceutical Industries, the Egyptian company that makes it. A local registration under a local licensor is not the originator brand, whatever the trade name says."),
    "amlodipine": ("originator",
        "Registration type Under License, and the licensor holder is Upjohn UK Limited (Pfizer), the company that holds the Norvasc brand."),
    "cefixime": ("not_established",
        "Registration type Under License, but the licensor holder named on the record is Hikma Pharmaceutical Jordan, a licensee group rather than the innovator of cefixime, and the record names no innovator company. The licensor holder and the brand's origin are therefore not the same company on this record."),
    "levofloxacin": ("originator",
        "Registration type Under License, and the licensor holder is Sanofi-Aventis Deutschland GmbH, the company that holds the Tavanic brand."),
    "clarithromycin": ("not_established",
        "Registration type Under License, but the record names no licensor holder: its company rows are two Egyptian manufacturers, Kahira and Global Advanced Pharmaceuticals. The originator is not established from the record."),
    "doxycycline": ("originator",
        "Registration type Under License, and the licensor holder is Pfizer Limited (United Kingdom), the company that holds the Vibramycin brand."),
    "bisoprolol": ("originator",
        "Registration type Under License, and the licensor holder is Merck Healthcare Germany GmbH, the company that holds the Concor brand."),
    "carvedilol": ("originator",
        "Registration type Imported, and the licensor holder is Cheplapharm Arzneimittel GmbH, the company the Dilatrend brand now sits with; the record names no other rights holder."),
    "glimepiride": ("originator",
        "Registration type Under License, and the licensor holder is Sanofi-Aventis Deutschland GmbH, the company that holds the Amaryl brand."),
    "sitagliptin": ("originator",
        "Registration type Imported, and the licensor holder is Merck Sharp and Dohme B.V., the company that holds the Januvia brand."),
    "empagliflozin": ("originator",
        "Registration type Imported, and the licensor holder is Boehringer Ingelheim International GmbH, the company that holds the Jardiance brand."),
    "celecoxib": ("originator",
        "Registration type Under License, and the licensor holder is Viatris Pharma GmbH, the company the Celebrex brand now sits with. The form is a hard gelatin capsule, which is what this record is."),
    "esomeprazole": ("not_established",
        "Registration type Bulk, which is not Imported or Under License, and the record lists no company rows at all: no licensor holder, no manufacturer. Neither field establishes an originator."),
    "pantoprazole": ("originator",
        "Registration type Imported, and the licensor holder is Takeda GmbH, the company that holds the Controloc brand."),
    "rosuvastatin": ("not_established",
        "Registration type Bulk, which is not Imported or Under License. The licensor holder is AstraZeneca UK Limited, the brand's holder, but a bulk registration is not a finished-product registration, so the record does not establish an originator product."),
    "cetirizine": ("not_established",
        "Registration type Under License, but the record names no licensor holder: its company rows are GlaxoSmithKline (Egypt) as manufacturer and storage site. The originator is not established from the record."),
    "desloratadine": ("originator",
        "Registration type Imported, and the licensor holder is N.V. Organon, the company that holds the Aerius brand."),
    "semaglutide": ("no_record",
        "The register holds no semaglutide product: the trade name, the generic name and the registration number this card used to carry all returned No Data Found."),
    "azithromycin-250": ("not_originator",
        "Registration type Local, and the licensor holder is Zeta Pharma, the Egyptian company that makes it. The register also records it as Not Marketed, of marketing type Tender&Export. A local registration under a local licensor is not the originator brand."),
    "aescin-deas-gel": ("originator",
        "Registration type Under License, and the licensor holders are Meda Pharma GmbH (a subsidiary of Meda AB, Sweden) and Cooper Consumer Health Deutschland GmbH, the companies the Reparil brand sits with."),
}

# Records the reading did not open a register page for, because the register has
# no product for them. Written from the same reading, and dated the same day.
EXTRA = {
    "semaglutide": {
        "state": "not_in_register",
        "finding": ("No EDA register record was found for semaglutide. The register was searched by trade name "
                    "Rybelsus on the Human Pharmaceutical tab and on the Biological tab, by generic name semaglutide "
                    "on the Human Pharmaceutical tab, and by the registration number this card used to carry "
                    "(EGY/BP/Apr.2022/0280/01). Every search returned No Data Found."),
        "correction": ("This block used to print Rybelsus 3mg Tablets as an EDA registration, with registration number "
                       "EGY/BP/Apr.2022/0280/01. On 28 December 2026 the register returned no record under that number, "
                       "and no semaglutide record at all, so the card no longer prints it as an Egyptian registration. "
                       "The number and trade name are kept here, marked as not confirmed by the register, rather than deleted."),
        "retrieved": RETRIEVED,
    },
    # Celecoxib 200 mg: the register's originator record at this strength is a
    # capsule, and a second record of this tool is the 200 mg tablet.
    "celecoxib-200-tablet": {
        "state": "none",
        "finding": ("The originator record registered in Egypt at 200 mg is a hard gelatin capsule, and this record is "
                    "a tablet. The register reading of 28 December 2026 holds no 200 mg originator tablet for celecoxib, "
                    "so this record has no reference product of its own."),
        "retrieved": RETRIEVED,
    },
}

IDENTITY = re.compile(
    r"^(?P<trade>.+?), (?P<strength>[0-9.]+ (?:mg|I\.U\.|comb)), registration no (?P<reg>[^,]+), "
    r"registration type (?P<regtype>[^,]+), applicant (?P<applicant>[^;]+); "
    r"marketing type (?P<mkttype>[^,]+), marketing status (?P<mktstatus>[^,]+), licence status (?P<licence>[^.]+)\.")


def sections(text):
    """One block per '### N. ... (record-id)' heading."""
    out = []
    cur = None
    for line in text.splitlines():
        m = re.match(r"^### \d+\. .*\(([a-z0-9\-]+)\)\s*$", line)
        if m:
            if cur:
                out.append(cur)
            cur = {"id": m.group(1), "lines": []}
            continue
        if line.startswith("## "):
            if cur:
                out.append(cur)
                cur = None
            continue
        if cur is not None:
            cur["lines"].append(line)
    if cur:
        out.append(cur)
    return out


def bullet(lines, label):
    for i, line in enumerate(lines):
        if line.startswith("- " + label):
            return line[len("- " + label):].strip(), i
    return None, -1


def quoted(v):
    m = re.match(r'^"(.*)"$', (v or "").strip())
    return m.group(1) if m else None


def parse(sec):
    lines = sec["lines"]
    ident, _ = bullet(lines, "EDDB identity:")
    form, _ = bullet(lines, "Dosage form / route (EDDB):")
    shelf, _ = bullet(lines, "Shelf life (EDDB):")
    storage, si = bullet(lines, "Storage (EDDB record):")
    physical, _ = bullet(lines, "Physical description (EDDB):")
    pack, _ = bullet(lines, "Pack (EDDB):")

    chain = []
    for i, line in enumerate(lines):
        if line.startswith("- Registration chain (EDDB):"):
            j = i + 1
            while j < len(lines) and lines[j].startswith("    - "):
                item = lines[j].strip()[2:]
                m = re.match(r"^(?P<role>[^:]+): (?P<rest>.*)$", item)
                if m:
                    rest = m.group("rest").strip()
                    cm = re.match(r"^(?P<name>.*?)\s*\((?P<country>[A-Z][A-Z ]+)\)\s*$", rest)
                    if cm:
                        chain.append({"role": m.group("role").strip(),
                                      "name": cm.group("name").strip(),
                                      "country": cm.group("country").strip()})
                    else:
                        chain.append({"role": m.group("role").strip(), "name": rest, "country": ""})
                j += 1
            break

    rec = {"id": sec["id"], "chain": chain, "retrieved": RETRIEVED}
    if ident:
        m = IDENTITY.match(ident)
        if not m:
            raise SystemExit("identity line not parsed for %s: %r" % (sec["id"], ident))
        rec.update({
            "trade": m.group("trade").strip(),
            "strength": m.group("strength").strip(),
            "reg": m.group("reg").strip(),
            "regType": m.group("regtype").strip(),
            "applicant": m.group("applicant").strip(),
            "mktType": m.group("mkttype").strip(),
            "mkt": m.group("mktstatus").strip(),
            "licence": m.group("licence").strip(),
        })
    if form:
        parts = [p.strip() for p in form.split("/")]
        rec["form"] = parts[0]
        if len(parts) > 1 and parts[1]:
            rec["route"] = parts[1]
    if shelf:
        rec["shelf"] = shelf
    if storage is not None:
        q = quoted(storage)
        if q:
            rec["storage"] = {"v": q}
        else:
            rec["storage"] = {"v": None,
                              "reason": "the EDA record's storage field prints only \"\u00b0C\", with no value, so storage is not stated"}
    if physical is not None:
        rec["physical"] = quoted(physical) or physical
    if pack is not None:
        rec["pack"] = quoted(pack) or pack
    return rec


def main():
    text = open(SRC, encoding="utf-8").read()
    byId = {}
    order = []
    for sec in sections(text):
        rid = sec["id"]
        if rid in EXTRA:
            byId[rid] = dict(EXTRA[rid])
            order.append(rid)
            continue
        rec = parse(sec)
        if "trade" not in rec:
            raise SystemExit("no identity for %s" % rid)
        verdict, why = VERDICTS[rid]
        licensors = [c for c in rec["chain"] if c["role"].lower().startswith("licensor")]
        rec["orig"] = {
            "verdict": verdict,
            "licensor": "; ".join(c["name"] for c in licensors) if licensors else None,
            "why": why,
        }
        byId[rid] = rec
        order.append(rid)

    for rid in EXTRA:
        if rid not in byId:
            byId[rid] = dict(EXTRA[rid])
            order.append(rid)

    missing = [r for r in byId if r not in VERDICTS and r not in EXTRA]
    if missing:
        raise SystemExit("no verdict for: %s" % ", ".join(missing))

    meta = {
        "title": "EDA register record per Veraform record (EDDB reading of 2026-12-28)",
        "source": "Egyptian Drug Authority public register (EDDB), product detail page",
        "url": REGISTER_URL,
        "retrieved": RETRIEVED,
        "note": ("Every value is quoted as the register record prints it. A field the record leaves empty is "
                 "not stated here and is printed as not stated on the card: nothing is filled in from HSDB, "
                 "DailyMed or any other database. No EDA database carries a dissolution method, so the card "
                 "states that rather than printing one."),
        "originatorRule": ("A product counts as the originator brand only where the register record names the "
                           "brand's holder as licensor holder and its registration type is Imported or Under "
                           "License. Local and F-Toll registrations do not count, whatever the trade name says."),
        "caveats": [
            "Three records print only \"\u00b0C\" in the storage field (LIPITOR 20 mg, Dilatrend, NEXIUM) and are recorded as not stated.",
            "Two records print a broken degree sign in storage (Metformin \"30?\", Brufen \"30 ?C\"); copied exactly as printed.",
            "Cozaar 100 mg, Crestor 10 mg and NEXIUM carry the registration types Secondary Bulk and Bulk, which are not finished-product registrations.",
            "Some storage-site names are Arabic on the record itself and are copied as printed, not translated.",
        ],
    }

    payload = {"meta": meta, "byId": {k: byId[k] for k in order}}
    js = (
        "/* EDA register records, read from EDDB on 2026-12-28, generated by\n"
        "   tools/gen_refprod_eddb.py from docs/eda-register-reading-2026-12-28.md.\n"
        "   Do not edit by hand: change the reading, then re-run the generator.\n"
        "\n"
        "   This sits beside REFPROD, not inside it: the earlier block is the record of\n"
        "   an earlier pass and is left as it stands. Where both speak, the page shows\n"
        "   this reading, dated, and prints what the card used to carry.\n"
        "\n"
        "   orig.verdict is the originator check, made from the licensor holder and the\n"
        "   registration type on the record itself, never from the brand name:\n"
        "     originator       Imported or Under License, licensor holder is the brand's holder\n"
        "     not_established  the two fields do not establish one (no licensor, a licensee\n"
        "                      as licensor, or a Bulk registration)\n"
        "     not_originator   Local or F-Toll, or a local company as licensor */\n"
        "var REFPROD_EDDB=" + json.dumps(payload, ensure_ascii=False, indent=1) + ";\n"
    )
    open(OUT, "w", encoding="utf-8").write(js)
    print("wrote %s (%d bytes, %d records)" % (OUT, len(js), len(byId)))
    for k in order:
        e = byId[k]
        o = e.get("orig") or {}
        print("%-24s %-16s %-14s %s" % (k, e.get("state", "found"), o.get("verdict", "-"),
                                        e.get("trade") or "-"))


if __name__ == "__main__":
    main()
