"""Veraform draft lookup.

One API name in, one draft record out. The steps, in order:

  1. search OpenAlex and Crossref for papers about this API in a tablet formulation
  2. keep only papers whose full text is open access and downloadable
  3. download the PDF and read it page by page
  4. pick the page that carries the formulation table
  5. render that page to a PNG, as the evidence a reviewer looks at
  6. call the table-extraction step (tools/extract_table.py), which is NOT
     implemented yet and needs a paid model key
  7. write drafts/<slug>/record.json and drafts/<slug>/page-NN.png

Nothing here sets a record to published. A draft is a draft until a person
approves it, and `counts_as_published` is always false in this file.

Standard library only, plus poppler's `pdftotext` and `pdftoppm` on the PATH.
"""

import argparse
import hashlib
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract_table import extract_formulation_table, EXTRACTION_STATE  # noqa: E402

USER_AGENT = (
    "VeraformDraftLookup/0.1 (open-access formulation records; "
    "+https://github.com/seif-elsharkawy/veraform)"
)
MAX_PDF_BYTES = 30 * 1024 * 1024
MAX_CANDIDATES = 3
RENDER_DPI = 130

# Words that show a page is talking about a tablet formulation rather than,
# say, a bioequivalence study or a review.
EXCIPIENT_WORDS = [
    "microcrystalline", "cellulose", "lactose", "starch", "croscarmellose",
    "sodium starch glycolate", "povidone", "polyvinylpyrrolidone", "pvp",
    "magnesium stearate", "talc", "colloidal", "silica", "hypromellose",
    "hpmc", "talcum", "mannitol", "sorbitol", "calcium phosphate",
    "sodium lauryl", "sds", "aerosil", "crospovidone", "carboxymethyl",
]
TABLE_WORDS = ["table", "formula", "formulation", "composition", "ingredients"]


# --------------------------------------------------------------------------
# small helpers
# --------------------------------------------------------------------------

def log(msg):
    print(msg, flush=True)


def get_json(url, tries=4):
    """GET a JSON document, backing off on rate limits."""
    last = None
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": USER_AGENT,
                "Accept": "application/json",
            })
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.loads(r.read().decode("utf-8", "replace"))
        except urllib.error.HTTPError as e:
            last = e
            if e.code in (429, 503, 502):
                wait = 3 * (attempt + 1)
                log(f"    {e.code} from {urllib.parse.urlsplit(url).netloc}, waiting {wait}s")
                time.sleep(wait)
                continue
            log(f"    HTTP {e.code} from {urllib.parse.urlsplit(url).netloc}")
            return None
        except Exception as e:  # network hiccup, timeout, bad JSON
            last = e
            time.sleep(2 * (attempt + 1))
    log(f"    gave up on {urllib.parse.urlsplit(url).netloc}: {last}")
    return None


def get_bytes(url, limit=MAX_PDF_BYTES):
    """GET a file, refusing anything bigger than `limit`."""
    try:
        req = urllib.request.Request(url, headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/pdf,*/*",
        })
        with urllib.request.urlopen(req, timeout=90) as r:
            data = r.read(limit + 1)
            if len(data) > limit:
                log(f"    refused: larger than {limit // (1024 * 1024)} MB")
                return None
            return data
    except Exception as e:
        log(f"    download failed: {e}")
        return None


def slugify(text):
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    text = re.sub(r"[^a-zA-Z0-9]+", "-", text).strip("-").lower()
    return text or "record"


def norm_title(t):
    return re.sub(r"[^a-z0-9]+", " ", (t or "").lower()).strip()


def sha256_bytes(b):
    return hashlib.sha256(b).hexdigest()


def api_pattern(api_name):
    """Match the API name, allowing a space or hyphen inside it."""
    parts = [re.escape(p) for p in re.split(r"[\s\-]+", api_name.strip()) if p]
    return re.compile(r"\b" + r"[\s\-]?".join(parts) + r"\b", re.I)


# --------------------------------------------------------------------------
# 1. search
# --------------------------------------------------------------------------

def search_openalex(api_name, per_page=25):
    """OpenAlex: good relevance, and it states the open-access location."""
    query = urllib.parse.quote(f"{api_name} tablet formulation")
    url = (
        "https://api.openalex.org/works"
        f"?search={query}"
        "&filter=is_oa:true,type:article"
        f"&per-page={per_page}"
        "&select=id,doi,title,publication_year,open_access,best_oa_location,primary_location,is_retracted"
    )
    data = get_json(url)
    if not data:
        return []
    out = []
    for w in data.get("results", []):
        loc = w.get("best_oa_location") or {}
        primary = w.get("primary_location") or {}
        source = (primary.get("source") or {})
        out.append({
            "from": "openalex",
            "doi": (w.get("doi") or "").replace("https://doi.org/", "").lower() or None,
            "title": w.get("title") or "",
            "year": w.get("publication_year"),
            "journal": source.get("display_name"),
            "publisher": source.get("host_organization_name"),
            "pdf_url": loc.get("pdf_url"),
            "landing_url": loc.get("landing_page_url") or primary.get("landing_page_url"),
            "license": loc.get("license"),
            "oa_status": (w.get("open_access") or {}).get("oa_status"),
            "is_retracted": bool(w.get("is_retracted")),
        })
    return out


def search_crossref(api_name, rows=40):
    """Crossref: the DOI authority. Used to confirm the metadata we print."""
    query = urllib.parse.quote(f"{api_name} tablet formulation")
    url = (
        "https://api.crossref.org/works"
        f"?query.bibliographic={query}"
        "&filter=type:journal-article"
        f"&rows={rows}"
        "&select=DOI,title,container-title,issued,publisher,license,link,is-referenced-by-count"
    )
    data = get_json(url)
    if not data:
        return []
    out = []
    for it in (data.get("message") or {}).get("items", []):
        title = (it.get("title") or [""])[0]
        year = None
        parts = (it.get("issued") or {}).get("date-parts") or [[None]]
        if parts and parts[0]:
            year = parts[0][0]
        pdf = None
        for l in it.get("link") or []:
            if l.get("content-type") == "application/pdf":
                pdf = l.get("URL")
                break
        out.append({
            "from": "crossref",
            "doi": (it.get("DOI") or "").lower() or None,
            "title": title,
            "year": year,
            "journal": (it.get("container-title") or [None])[0],
            "publisher": it.get("publisher"),
            "pdf_url": pdf,
            "landing_url": ("https://doi.org/" + it["DOI"]) if it.get("DOI") else None,
            "license": None,
            "oa_status": None,
            "is_retracted": False,
            "citations": it.get("is-referenced-by-count"),
        })
    return out


def merge_candidates(openalex, crossref, api_name):
    """One entry per DOI (or per title when there is no DOI), API name required."""
    pattern = api_pattern(api_name)
    by_key = {}
    for c in openalex + crossref:
        key = c["doi"] or norm_title(c["title"])
        if not key:
            continue
        if key in by_key:
            # Crossref fills the gaps; it does not overwrite what OpenAlex knows
            # about open access, because Crossref does not report that.
            for k, v in c.items():
                if by_key[key].get(k) in (None, "", False) and v:
                    by_key[key][k] = v
            by_key[key].setdefault("also_in", []).append(c["from"])
        else:
            c["also_in"] = [c["from"]]
            by_key[key] = c
    kept = []
    for c in by_key.values():
        if not pattern.search(c["title"] or ""):
            continue
        kept.append(c)
    return kept


# Dosage forms this tool does not cover. A paper about one of them is a worse
# candidate even when it is about the right molecule, because the tablet it
# describes is not the tablet the calculator handles.
OFF_SCOPE = [
    "buccal", "sublingual", "mucoadhesive", "film", "gel", "nanoparticle",
    "niosome", "liposome", "suspension", "syrup", "inject", "cream",
    "ointment", "suppositor", "implant", "patch", "inhal", "nasal",
]
# Repositories that host preprints and student papers rather than a journal.
PREPRINT_HOSTS = ["zenodo", "preprints", "research square", "ssrn", "osf"]

# Licences that let this tool hold and show a copy of the page, with the
# attribution the record already carries. Anything else: the draft still gets
# made, the image does not.
REDISTRIBUTABLE = {
    "cc-by", "cc-by-sa", "cc-by-nc", "cc-by-nc-sa", "cc-by-nd",
    "cc0", "public-domain", "pd", "other-oa",
}


def rank(c):
    """Prefer an oral tablet paper in a journal, with a real open-access PDF."""
    t = (c["title"] or "").lower()
    score = 0
    if "tablet" in t:
        score += 8
    if "formulation" in t or "preparation" in t or "development" in t:
        score += 3
    for w in OFF_SCOPE:
        if w in t:
            score -= 6
    if c.get("pdf_url"):
        score += 5
    if c.get("doi"):
        score += 2
    # A licence that allows the page to be shown is worth a lot here: without
    # one the draft can name the page but cannot carry its image.
    if c.get("license") in REDISTRIBUTABLE:
        score += 6
    elif c.get("license"):
        score += 1
    if any(h in ((c.get("journal") or "") + " " + (c.get("publisher") or "")).lower()
           for h in PREPRINT_HOSTS):
        score -= 4
    if c.get("citations"):
        score += min(3, c["citations"] // 20)
    if c.get("is_retracted"):
        score -= 50
    return -score


# --------------------------------------------------------------------------
# 2. read the PDF and find the formulation table
# --------------------------------------------------------------------------

def page_texts(pdf_path):
    """One string per page, layout kept, form feeds split the file."""
    import subprocess
    proc = subprocess.run(
        ["pdftotext", "-layout", "-enc", "UTF-8", pdf_path, "-"],
        capture_output=True,
    )
    if proc.returncode != 0:
        log("    pdftotext failed: " + proc.stderr.decode("utf-8", "replace")[:200])
        return []
    return proc.stdout.decode("utf-8", "replace").split("\f")


def score_page(text, api_name):
    """How much does this page look like the page with the formulation table?"""
    low = text.lower()
    hits = []
    score = 0
    if api_pattern(api_name).search(text):
        score += 2
        hits.append("api name")
    found_exc = [w for w in EXCIPIENT_WORDS if w in low]
    if len(found_exc) >= 4:
        score += 4
        hits.append(f"{len(found_exc)} excipient names")
    elif len(found_exc) >= 2:
        score += 2
        hits.append(f"{len(found_exc)} excipient names")
    # A caption is the strongest single signal: it is the paper naming its own table.
    caption = table_caption_near(text)
    if caption:
        score += 2
        hits.append("table caption")
        if re.search(r"(?i)(formulation|composition|ingredients|quantit|tablet)", caption):
            score += 4
            hits.append("caption names a formulation")
    if any(w in low for w in TABLE_WORDS):
        score += 1
        hits.append("table/formula wording")
    rows = numeric_rows(text)
    if rows >= 4:
        score += 4
        hits.append(f"{rows} table rows of numbers")
    elif rows >= 2:
        score += 2
        hits.append(f"{rows} table rows of numbers")
    # a run of mg values is what a composition table actually looks like
    mgs = re.findall(r"\b\d+(?:\.\d+)?\s?mg\b", low)
    if len(mgs) >= 8:
        score += 4
        hits.append(f"{len(mgs)} mg values")
    elif len(mgs) >= 4:
        score += 2
        hits.append(f"{len(mgs)} mg values")
    if "tablet" in low:
        score += 1
        hits.append("tablet")
    return score, hits


def numeric_rows(text):
    """Lines that look like a table row: a label and four or more numbers.

    This is the signal a composition table gives even when its unit is in the
    header (Ingredients (mg)) and no cell repeats it.
    """
    n = 0
    for line in text.splitlines():
        if re.search(r"\d+(?:\.\d+)?(?:\s+\d+(?:\.\d+)?){3,}\s*$", line) and re.match(r"\s*[^\d\s]", line):
            n += 1
    return n


def table_caption_near(text):
    """The nearest line that looks like a table caption, for the reviewer.

    A two-column PDF puts the other column on the same line, so the caption is
    cut at the column gap and capped: it names the table, it is not a paragraph.
    """
    for line in text.splitlines():
        s = line.strip()
        # "Table 1", "Table No: 1", "Table 2." and the like
        if not re.match(r"(?i)^table\s*(?:no\.?|number|#)?\s*[:.]?\s*\d+", s):
            continue
        s = re.split(r"\s{2,}", s)[0].strip()
        if len(s) > 120:
            s = s[:117].rstrip() + "..."
        return s
    return None


def render_page(pdf_path, page_no, out_png):
    import subprocess
    proc = subprocess.run(
        ["pdftoppm", "-f", str(page_no), "-l", str(page_no),
         "-r", str(RENDER_DPI), "-png", "-singlefile", pdf_path, out_png[:-4]],
        capture_output=True,
    )
    if proc.returncode != 0 or not os.path.exists(out_png):
        log("    pdftoppm failed: " + proc.stderr.decode("utf-8", "replace")[:200])
        return False
    return True


def excerpt_around(text, api_name, width=700):
    """The passage a reviewer reads first: around the API name, near the table."""
    m = api_pattern(api_name).search(text)
    if not m:
        return text.strip()[:width]
    start = max(0, m.start() - width // 3)
    return re.sub(r"\n{3,}", "\n\n", text[start:start + width]).strip()


# --------------------------------------------------------------------------
# 3. the whole run
# --------------------------------------------------------------------------

def process_candidate(c, api_name, out_root):
    """Turn one candidate paper into a draft directory. Returns (record, reason)."""
    label = f"{c['year']} {c['title'][:70]}"
    log(f"2. candidate: {label}")
    log(f"   doi={c.get('doi')} license={c.get('license')} pdf={bool(c.get('pdf_url'))}")
    if not c.get("pdf_url"):
        return None, "no open-access PDF"
    if c.get("is_retracted"):
        return None, "retracted"

    data = get_bytes(c["pdf_url"])
    if not data or not data.startswith(b"%PDF"):
        return None, "PDF download failed or was not a PDF"

    slug = slugify(api_name) + "-" + (c["doi"].split("/")[-1] if c.get("doi") else slugify(c["title"])[:40])
    slug = slug[:90]
    out_dir = os.path.join(out_root, slug)
    os.makedirs(out_dir, exist_ok=True)
    pdf_path = os.path.join(out_dir, "source.pdf")
    with open(pdf_path, "wb") as f:
        f.write(data)
    log(f"   downloaded {len(data) // 1024} KB")

    pages = page_texts(pdf_path)
    if not pages:
        return None, "no text layer (scanned PDF)"

    scored = []
    for i, t in enumerate(pages):
        if not t.strip():
            continue
        sc, hits = score_page(t, api_name)
        scored.append((sc, i + 1, t, hits))
    scored.sort(key=lambda x: -x[0])
    if scored:
        # the best page has to show a table, not just talk about tablets
        top = scored[0]
        caption = table_caption_near(top[2]) or ""
        looks_like_a_table = bool(re.search(r"(?i)(formulation|composition|ingredients|quantit|tablet)", caption)) \
            or numeric_rows(top[2]) >= 4
    else:
        looks_like_a_table = False
    if not scored or scored[0][0] < 8 or not looks_like_a_table:
        best = scored[0] if scored else (0, 0, "", [])
        return None, f"no page looked like a formulation table (best score {best[0]})"

    score, page_no, text, hits = scored[0]
    log(f"3. page {page_no} of {len(pages)} scored {score} ({', '.join(hits)})")

    png_name = f"page-{page_no:02d}.png"
    png_path = os.path.join(out_dir, png_name)
    if not render_page(pdf_path, page_no, png_path):
        return None, "page render failed"
    log(f"   rendered {png_name}")

    licence = (c.get("license") or "").lower()
    withheld = None
    if licence not in REDISTRIBUTABLE:
        withheld = (
            "The open-access record states no licence that allows this page to be "
            "shown here, so the image is not kept. Open the document at the URL "
            "above and read the table on page %d." % page_no
        )
        os.remove(png_path)
        png_name = None
        log("   licence does not allow showing the page: image withheld")

    extraction = {
        "state": EXTRACTION_STATE,
        "function": "tools/extract_table.py:extract_formulation_table",
        "note": (
            "The formulation table on this page has not been read yet. "
            "Reading it needs a model call and a key; until then the record "
            "holds the page, the source and the passage, and no numbers."
        ),
    }
    try:
        result = extract_formulation_table(page_text=text, page_image_path=png_path, api_name=api_name)
        extraction["state"] = "extracted"
        extraction["result"] = result
    except NotImplementedError as e:
        extraction["note"] = str(e)

    record = {
        "schema": "veraform-draft/1",
        "status": "draft",
        "counts_as_published": False,
        "api": api_name,
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "generator": {"name": "veraform-draft-lookup", "version": "0.1.0"},
        "source": {
            "doi": c.get("doi"),
            "title": c.get("title"),
            "journal": c.get("journal"),
            "publisher": c.get("publisher"),
            "year": c.get("year"),
            "url": c.get("landing_url"),
            "pdf_url": c.get("pdf_url"),
            "license": c.get("license"),
            "oa_status": c.get("oa_status"),
            "found_via": sorted(set(c.get("also_in") or [])),
            "is_retracted": bool(c.get("is_retracted")),
        },
        "page": {
            "number": page_no,
            "of_pages": len(pages),
            "image": png_name,
            "image_withheld_reason": withheld,
            "table_caption": table_caption_near(text),
            "why_this_page": hits,
            "score": score,
        },
        "evidence": {
            "excerpt": excerpt_around(text, api_name),
            "page_text_sha256": sha256_bytes(text.encode("utf-8")),
            "pdf_sha256": sha256_bytes(data),
        },
        "extraction": extraction,
        "review": {"approved": False, "approved_by": None, "approved_at": None},
    }
    with open(os.path.join(out_dir, "record.json"), "w", encoding="utf-8") as f:
        json.dump(record, f, ensure_ascii=False, indent=2)
        f.write("\n")
    # the PDF is a working file, not evidence to keep in the repository
    os.remove(pdf_path)
    log(f"4. wrote {out_dir}/record.json")
    record["_dir"] = out_dir
    return record, None


def lookup(api_name, out_root):
    """Search, then turn up to two papers into drafts.

    The second one exists only when the best paper carries no licence that
    lets its page be shown: then the best licensed alternative is drafted too,
    so the reviewer has something they can actually look at.
    """
    log(f"API: {api_name}")
    log("1. searching OpenAlex and Crossref")
    openalex = search_openalex(api_name)
    log(f"   OpenAlex returned {len(openalex)} open-access records")
    crossref = search_crossref(api_name)
    log(f"   Crossref returned {len(crossref)} journal articles")
    candidates = merge_candidates(openalex, crossref, api_name)
    log(f"   {len(candidates)} mention the API name in the title")
    candidates.sort(key=rank)
    if not candidates:
        log("   nothing to work with: no open-access paper about this API was found")
        return {"api": api_name, "drafts": [], "tried": []}

    chosen = []
    tried = []
    primary_index = None
    for i, c in enumerate(candidates):
        rec, reason = process_candidate(c, api_name, out_root)
        if rec:
            chosen.append(rec)
            primary_index = i
            break
        tried.append({"title": c.get("title"), "doi": c.get("doi"), "result": reason})
        log(f"   skipped: {reason}")

    # If the best paper carries no licence that lets its page be shown, look
    # for the next one that does: a draft the reviewer can see beats a better
    # paper they cannot.
    if chosen and (chosen[0]["source"].get("license") or "").lower() not in REDISTRIBUTABLE:
        for c in candidates[primary_index + 1:]:
            if (c.get("license") or "").lower() not in REDISTRIBUTABLE:
                continue
            rec, reason = process_candidate(c, api_name, out_root)
            if rec:
                chosen.append(rec)
                break
            tried.append({"title": c.get("title"), "doi": c.get("doi"), "result": reason})
            log(f"   skipped: {reason}")
    if not chosen:
        log("no candidate produced a usable page; nothing was written")
    return {"api": api_name, "drafts": chosen, "tried": tried}


def write_index(out_root):
    """drafts/index.json: what the tool build reads."""
    entries = []
    if os.path.isdir(out_root):
        for name in sorted(os.listdir(out_root)):
            rec = os.path.join(out_root, name, "record.json")
            if os.path.isfile(rec):
                with open(rec, encoding="utf-8") as f:
                    r = json.load(f)
                entries.append({
                    "slug": name,
                    "api": r.get("api"),
                    "status": r.get("status"),
                    "counts_as_published": r.get("counts_as_published", False),
                    "generated_at": r.get("generated_at"),
                    "title": (r.get("source") or {}).get("title"),
                    "page": (r.get("page") or {}).get("number"),
                    "extraction": (r.get("extraction") or {}).get("state"),
                })
    path = os.path.join(out_root, "index.json")
    os.makedirs(out_root, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump({"schema": "veraform-drafts/1", "count": len(entries), "drafts": entries}, f,
                  ensure_ascii=False, indent=2)
        f.write("\n")
    log(f"index: {len(entries)} draft(s) in {out_root}")


def main():
    ap = argparse.ArgumentParser(description="Look up one API and write draft records.")
    ap.add_argument("--api", required=True, help="the API name, e.g. lacosamide")
    ap.add_argument("--out", default="drafts", help="where drafts are written (default: drafts)")
    args = ap.parse_args()

    res = lookup(args.api, args.out)
    write_index(args.out)
    summary = {
        "api": res["api"],
        "drafts": [
            {
                "dir": d.get("_dir"),
                "doi": d["source"].get("doi"),
                "title": d["source"].get("title"),
                "page": d["page"].get("number"),
                "table_caption": d["page"].get("table_caption"),
                "image": d["page"].get("image"),
                "image_withheld": bool(d["page"].get("image_withheld_reason")),
                "licence": d["source"].get("license"),
                "extraction": d["extraction"].get("state"),
            } for d in res["drafts"]
        ],
        "tried": res.get("tried"),
    }
    print(json.dumps(summary, ensure_ascii=False, indent=2)[:2500])
    if not res["drafts"]:
        sys.exit(3)


if __name__ == "__main__":
    main()
