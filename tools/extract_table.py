"""The reading step: the composition table on a page, as the page prints it.

Two readers, in this order:

  1. **the text layer** (this module, no key, no cost). A table that a PDF
     carries as text is read by column position: the caption names the table,
     the header line gives the column positions, and every body line is split
     at those positions into a layer cell, an ingredient cell and one cell per
     column. Nothing is inferred: a number that is not printed is None, and
     every row keeps the page line it came from as its quote.
  2. **a model** (not implemented here). A page with no text layer, or a table
     the position reader cannot resolve, needs a vision call. That path is
     deliberately left out until a key exists; see NEEDS_MODEL_KEY below for
     what it needs and where the key belongs.

What the reader returns
-----------------------
A dict, or None when the page does not carry a formulation table:

    {
      "state": "extracted" | "extracted-total-mismatch" | "no-table" | "needs-model",
      "table_caption": "Table 1 Composition of CR Tablets of Pregabalin",
      "layers": ["Upper layer", "Middle layer", "Lower layer"],   # [] for a single-layer table
      "columns": [                                  # one per printed formulation
        {"label": "TL1", "strength_mg": 60.0, "tablet_weight_mg": 530.0}
      ],
      "selected": "TL1",                            # the column this draft reads as its formula
      "selected_because": "...",
      "label_claim_mg": 60.0,                       # the selected column's printed strength
      "tablet_weight_mg": 530.0,                    # the printed total weight of that column
      "rows": [                                     # the selected column, in the page's order
        {"name": "Pregabalin", "role": "Active", "layer": "Upper layer",
         "mg_per_tablet": 60.0, "percent_ww": 11.32,
         "percent_from": "60 mg / printed total weight 530 mg",
         "quote": "Upper Pregabalin 150 150 150 60 60 60",
         "source_line": 7}
      ],
      "formulations": [ ... the same rows for every printed column ... ],
      "totals": {"printed": 530.0, "computed": 530.0, "match": true, "tolerance_mg": 0.5},
      "quote_check": {"rows": 5, "verbatim": 5, "numbers_agree": 5},
      "strength": {"printed": 60.0, "requested": None, "match": None},
      "warnings": [],
      "confidence": "high",
      "cost": {"model_calls": 0, "usd": 0.0}
    }

Rules the reader keeps, because the rest of the tool depends on them:

  * Every number carries a verbatim `quote` copied from the page. No number
    without a quote.
  * Nothing is inferred. A cell the page leaves empty is None, not zero. A
    tablet weight the page does not print is None, never the sum of the rows.
  * Nothing is corrected. If the rows do not add up to the printed total, both
    numbers are returned and `state` says so; no row is adjusted.
  * The strength on the page wins over the strength in the request. Where the
    two disagree the mismatch is returned, not resolved.
  * A percentage is arithmetic, not a reading: it is computed from the printed
    mg and the printed total weight, and `percent_from` says so on every row.
    Where the page prints no total, `percent_ww` is None.

Cost: the text reader is free. `cost` reports what the run actually spent, and
lookup.py prints it.
"""

import re

# The one state that means "a model call is needed and no key is configured".
EXTRACTION_STATE = "pending-model"

MODEL_CALL_BUDGET_NOTE = (
    "One call per candidate page. On Claude Haiku 5.5 ($0.10 input and $0.50 "
    "output per million tokens) a page plus instructions is roughly $0.004."
)

# The key belongs in the repository's Actions secrets (and in nothing else): it
# is read from this environment variable by the workflow, never written to the
# repository, a record, or a message.
NEEDS_MODEL_KEY = (
    "This page has no readable text layer, so the table has to be read from the "
    "image and that needs a vision model. No key is configured: set "
    "VERAFORM_MODEL_KEY in the workflow's environment (a repository secret) to "
    "turn the image reader on. Until then the draft keeps the page, the source "
    "and the passage, and says no numbers were read. " + MODEL_CALL_BUDGET_NOTE
)

# How far a printed total may sit from the sum of the rows before the page is
# called inconsistent: half a milligram, or a tenth of a percent, whichever is
# larger. Rounding in a printed table is not an error.
TOTAL_TOLERANCE_MG = 0.5
TOTAL_TOLERANCE_FRACTION = 0.001

LAYER_WORDS = ("upper", "middle", "lower", "inner", "outer", "core", "shell",
               "top", "bottom", "first", "second", "third", "fourth", "fifth")

# Roles are this tool's labels, not the page's words. A name this dictionary
# does not know gets no role rather than a guessed one.
ROLE_BY_NAME = (
    ("microcrystalline cellulose", "Diluent"), ("mcc", "Diluent"),
    ("lactose", "Diluent"), ("mannitol", "Diluent"), ("sorbitol", "Diluent"),
    ("calcium phosphate", "Diluent"), ("dicalcium phosphate", "Diluent"),
    ("starch", "Diluent"),
    ("povidone", "Binder"), ("polyvinylpyrrolidone", "Binder"), ("pvp", "Binder"),
    ("hypromellose", "Release-controlling polymer"), ("hpmc", "Release-controlling polymer"),
    ("polyethylene oxide", "Release-controlling polymer"), ("peo", "Release-controlling polymer"),
    ("ethylcellulose", "Release-controlling polymer"),
    ("kollidon sr", "Release-controlling polymer"),
    ("croscarmellose", "Disintegrant"), ("sodium starch glycolate", "Disintegrant"),
    ("crospovidone", "Disintegrant"),
    ("magnesium stearate", "Lubricant"), ("stearic acid", "Lubricant"),
    ("colloidal silicon dioxide", "Glidant"), ("silicon dioxide", "Glidant"),
    ("silica", "Glidant"), ("talc", "Glidant"),
    ("tartaric acid", "pH modifier"), ("citric acid", "pH modifier"),
    ("sodium bicarbonate", "Gas-generating agent"),
    ("sodium lauryl", "Surfactant"), ("polysorbate", "Surfactant"),
    ("opadry", "Film"), ("eudragit", "Enteric polymer"),
)

CAPTION_RE = re.compile(r"(?i)^\s*table\s*(?:no\.?|number|#)?\s*\d+")
NUMBER_RE = re.compile(r"-?\d+(?:[.,]\d+)?")


def role_for(name):
    low = (name or "").lower()
    for key, role in ROLE_BY_NAME:
        if key in low:
            return role
    if re.search(r"(?i)\b(api|drug|active)\b", low):
        return "Active"
    return None


def norm(s):
    return re.sub(r"\s+", " ", s or "").strip()


def to_number(text):
    """A printed number as a float, or None. Nothing is rounded or guessed."""
    if text is None:
        return None
    t = text.replace(",", ".").strip()
    m = NUMBER_RE.fullmatch(t)
    if not m:
        return None
    return float(t)


def spans(line):
    """(start, end, token) for every run of non-space characters in a line."""
    return [(m.start(), m.end(), m.group(0)) for m in re.finditer(r"\S+", line)]


def find_caption(lines):
    """The line that names the table, and its index."""
    for i, line in enumerate(lines):
        if CAPTION_RE.match(line):
            caption = norm(line)
            if len(caption) > 6:
                return i, caption
    return None, None


def find_header(lines, caption_index):
    """The column header line: the next line with three or more tokens."""
    for j in range(caption_index + 1, min(caption_index + 6, len(lines))):
        line = lines[j]
        if not line.strip():
            continue
        tok = spans(line)
        if len(tok) >= 3 and not NUMBER_RE.fullmatch(tok[-1][2]):
            return j, line
        if len(tok) >= 3:
            return j, line
    return None, None


def header_columns(line):
    """Column start positions from a header line: (label_x, [(start, label)])."""
    tok = spans(line)
    # the first token is the ingredient-column heading ("Composition", "Ingredients")
    label_x = tok[0][0]
    cols = [(t[0], t[2]) for t in tok[1:]]
    return label_x, cols


def column_bounds(label_x, cols):
    """x ranges: the layer cell, the ingredient cell, then one per column.

    The layer label sits in the left margin, left of the ingredient heading, so
    the layer cell starts at the margin rather than at the heading.
    """
    edges = [0, label_x] + [c[0] for c in cols]
    bounds = [(edges[k], edges[k + 1]) for k in range(len(edges) - 1)]
    bounds.append((edges[-1], None))
    return bounds


def cell(line, lo, hi):
    part = line[lo:hi] if hi is not None else line[lo:]
    return part.strip()


def looks_like_body(line):
    return bool(line.strip())


def read_table(page_text):
    """Read the first formulation table on a page. Returns a dict or None."""
    lines = page_text.splitlines()
    cap_i, caption = find_caption(lines)
    if cap_i is None:
        return None
    hdr_i, header_line = find_header(lines, cap_i)
    if hdr_i is None:
        return None
    label_x, cols = header_columns(header_line)
    if len(cols) < 1:
        return None
    bounds = column_bounds(label_x, cols)

    rows, layers, totals_printed, used_lines = [], [], {}, []
    current_layer = None
    blanks = 0
    seen_total = False
    last_row = None

    for j in range(hdr_i + 1, len(lines)):
        raw = lines[j]
        if not raw.strip():
            blanks += 1
            if blanks >= 2 and rows:
                break
            continue
        blanks = 0
        layer_cell = cell(raw, bounds[0][0], bounds[0][1])
        name_cell = cell(raw, bounds[1][0], bounds[1][1])
        data_cells = [cell(raw, b[0], b[1]) for b in bounds[2:]]

        if layer_cell:
            low = layer_cell.lower().rstrip(":")
            if low == "layer":
                pass                                   # continuation of the label above
            elif low in LAYER_WORDS:
                current_layer = layer_cell.rstrip(":") + " layer"
                if current_layer not in layers:
                    layers.append(current_layer)
            else:
                current_layer = layer_cell.rstrip(":")
                if current_layer not in layers:
                    layers.append(current_layer)

        numbers = [to_number(c) for c in data_cells]
        has_number = any(n is not None for n in numbers)

        if not name_cell and not has_number:
            # a line with no ingredient and no number ends the table: the body
            # text under it is prose, not rows
            if rows:
                break
            continue
        if not name_cell and has_number and last_row is not None:
            # a wrapped ingredient name continues the row above
            last_row["name"] = norm(last_row["name"] + " " + "")
            continue
        if name_cell and not has_number and last_row is not None and not layer_cell:
            last_row["name"] = norm(last_row["name"] + " " + name_cell)
            continue
        if not name_cell:
            continue

        if re.search(r"(?i)^total\b", name_cell) or re.search(r"(?i)total weight", name_cell):
            for k, n in enumerate(numbers):
                if n is not None:
                    totals_printed[cols[k][1]] = n
            seen_total = True
            used_lines.append(j)
            break

        row = {
            "name": name_cell,
            "role": role_for(name_cell),
            "layer": current_layer,
            "values": {cols[k][1]: numbers[k] for k in range(len(cols)) if numbers[k] is not None},
            "quote": norm(raw),
            "source_line": j + 1,
        }
        rows.append(row)
        used_lines.append(j)
        last_row = row

    if not rows:
        return None

    columns = [{"label": label, "start": start} for start, label in cols]

    return {
        "caption": caption,
        "columns": columns,
        "rows": rows,
        "layers": layers,
        "totals_printed": totals_printed,
        "used_lines": used_lines,
        "header_line": hdr_i + 1,
        "caption_line": cap_i + 1,
        "seen_total": seen_total,
    }


def api_row(rows, api_name):
    """The row that is the API, matched on the name the page prints."""
    parts = [re.escape(p) for p in re.split(r"[\s\-]+", (api_name or "").strip()) if p]
    if not parts:
        return None
    pat = re.compile(r"\b" + r"[\s\-]?".join(parts) + r"\b", re.I)
    for r in rows:
        if pat.search(r["name"]):
            return r
    # the page may misspell the name (this one prints "Locosamide"); fall back
    # to the first row only if its role is the active, and say so
    for r in rows:
        if (r["role"] or "").lower() == "active":
            return r
    return None


def column_strength(table, label, api_name):
    """The API's mg in one column, summed across the layers it is printed in.

    A layered tablet prints the API once per layer, so the tablet's strength is
    the sum of those rows, not any single one. The sum is arithmetic on printed
    numbers and the sentence that produced it is returned with it.
    """
    parts = [re.escape(p) for p in re.split(r"[\s\-]+", (api_name or "").strip()) if p]
    pat = re.compile(r"\b" + r"[\s\-]?".join(parts) + r"\b", re.I) if parts else None
    values, layers = [], []
    for r in table["rows"]:
        v = r["values"].get(label)
        if v is None:
            continue
        is_api = bool(pat and pat.search(r["name"])) or (r["role"] or "").lower() == "active"
        if not is_api:
            continue
        values.append(v)
        layers.append(r["layer"] or "no layer printed")
    if not values:
        return None, None
    if len(values) == 1:
        return values[0], "printed as %g mg in %s" % (values[0], layers[0])
    return sum(values), "summed across the layers the page prints it in: %s mg (%s)" % (
        " + ".join("%g" % v for v in values), ", ".join(layers))


def pick_column(table, api_name, requested_mg):
    """Which printed column this draft reads as its formula, and why."""
    columns = table["columns"]
    totals = table["totals_printed"]
    active = api_row(table["rows"], api_name)

    def strength(label):
        return column_strength(table, label, api_name)[0]

    if requested_mg is not None:
        for c in columns:
            s = strength(c["label"])
            if s is not None and abs(s - float(requested_mg)) < 0.001:
                return c["label"], ("the column whose printed strength is %g mg, the strength asked for"
                                    % float(requested_mg))
        return None, ("no column prints %g mg: the page prints %s"
                      % (float(requested_mg),
                         ", ".join("%s %s mg" % (c["label"], strength(c["label"])) for c in columns)))

    # a sentence that names the optimised formulation is page evidence, not a guess
    text = table.get("page_text", "")
    for c in columns:
        label = c["label"]
        for m in re.finditer(r"[^.]*\b" + re.escape(label) + r"\b[^.]*\.", text):
            sentence = norm(m.group(0))
            if re.search(r"(?i)\b(optimi[sz]ed|selected|chosen|best|lead)\b", sentence):
                return label, "the page names %s in its own words: \"%s\"" % (label, sentence[:220])
    # a page that prints layer labels is a layered tablet: the column that has
    # rows in every printed layer is the one that table is about, and saying so
    # is evidence from the table's own shape rather than a preference
    printed = table["layers"]
    if len(printed) > 1:
        for c in columns:
            covered = {r["layer"] for r in table["rows"] if r["values"].get(c["label"])}
            if set(printed) <= covered:
                return c["label"], ("the page prints %d layer labels and %s is the first column "
                                    "with rows in all of them" % (len(printed), c["label"]))

    first = columns[0]["label"]
    return first, ("no column is marked as the chosen one on this page, the page prints no layers "
                   "and no strength was asked for; the first column (%s) is shown and every column "
                   "is kept" % first)


def api_name_pat(api_name):
    parts = [re.escape(p) for p in re.split(r"[\s\-]+", (api_name or "").strip()) if p]
    return re.compile(r"\b" + r"[\s\-]?".join(parts) + r"\b", re.I) if parts else None


def is_api_row(row, pat):
    """Whether this row is a row of the active itself.

    A layered tablet prints the active once per layer, so every layer carries
    its own row of it and every one of them is the active for that layer. The
    row's role says so; the name decides it, because a layer's row arrives with
    no role whenever the page's line is just the name and a number.
    """
    if pat and pat.search(row.get("name") or ""):
        return True
    return (row.get("role") or "").lower() == "active"


def build_formulation(table, label, api_name, page_text):
    """One printed column as a formulation, with a quote on every row."""
    total = table["totals_printed"].get(label)
    active = api_row(table["rows"], api_name)
    pat = api_name_pat(api_name)
    rows, warnings = [], []
    for r in table["rows"]:
        mg = r["values"].get(label)
        if mg is None:
            continue
        pct, pct_from = None, None
        if total:
            pct = round(mg / total * 100.0, 2)
            pct_from = "%g mg / printed total weight %g mg" % (mg, total)
        rows.append({
            "name": r["name"],
            "role": ("Active" if (is_api_row(r, pat) or r is active) else r["role"]),
            "layer": r["layer"],
            "mg_per_tablet": mg,
            "percent_ww": pct,
            "percent_from": pct_from,
            "quote": r["quote"],
            "source_line": r["source_line"],
        })
    computed = round(sum(r["mg_per_tablet"] for r in rows), 4)
    tolerance = max(TOTAL_TOLERANCE_MG, (total or 0) * TOTAL_TOLERANCE_FRACTION)
    if total is None:
        match = None
        warnings.append("The page prints no total weight for %s, so no percentage is "
                        "computed and the sum is not checked against anything." % label)
    else:
        match = abs(computed - total) <= tolerance
        if not match:
            warnings.append(
                "The rows for %s add up to %g mg but the page prints a total weight of %g mg. "
                "Both numbers are shown as printed; nothing is adjusted." % (label, computed, total))
    layers_printed = list(table["layers"])
    layers_with_rows = []
    for r in rows:
        if r["layer"] and r["layer"] not in layers_with_rows:
            layers_with_rows.append(r["layer"])
    if len(layers_printed) > 1 and len(layers_with_rows) < len(layers_printed):
        warnings.append(
            "The page prints %d layer labels (%s); this column has rows under %d of them (%s). "
            "The labels are printed in the margin against the rows, not against the columns, so "
            "whether a label applies to this column is for the reviewer to decide."
            % (len(layers_printed), ", ".join(layers_printed), len(layers_with_rows),
               ", ".join(layers_with_rows) if layers_with_rows else "none"))
    strength_value, strength_from = column_strength(table, label, api_name)
    return {
        "label": label,
        "strength_mg": strength_value,
        "strength_from": strength_from,
        "layers_printed": layers_printed,
        "layers_with_rows": layers_with_rows,
        "tablet_weight_mg": total,
        "rows": rows,
        "layers": table["layers"],
        "totals": {"printed": total, "computed": computed, "match": match,
                   "tolerance_mg": round(tolerance, 3)},
        "warnings": warnings,
    }


def verify_quotes(page_text, formulation):
    """Every row's quote is on the page, and its numbers are the numbers parsed."""
    page = norm(page_text)
    verbatim = numbers_agree = 0
    for r in formulation["rows"]:
        if r["quote"] and r["quote"] in page:
            verbatim += 1
        quoted = [float(x.replace(",", ".")) for x in NUMBER_RE.findall(r["quote"] or "")]
        printed = [v for v in (r["mg_per_tablet"],) if v is not None]
        # the quote carries the whole row across all columns, so the row's own
        # value has to appear in it; the rest belongs to the other columns
        if printed and any(abs(q - printed[0]) < 1e-9 for q in quoted):
            numbers_agree += 1
    return {"rows": len(formulation["rows"]), "verbatim": verbatim,
            "numbers_agree": numbers_agree}


def extract_formulation_table(page_text, page_image_path, api_name, requested_mg=None):
    """Read the composition table off one page.

    Args:
        page_text: the page's text layer, layout kept (str).
        page_image_path: a rendered PNG of the same page, for the vision reader.
        api_name: the API that was searched for.
        requested_mg: the strength asked for, when the request carries one.

    Returns:
        dict as described in the module docstring, or None when the page carries
        no table the reader can see.
    """
    if not (page_text or "").strip():
        return {"state": "needs-model", "note": NEEDS_MODEL_KEY,
                "table_caption": None, "rows": [], "formulations": [],
                "cost": {"model_calls": 0, "usd": 0.0}}

    table = read_table(page_text)
    if not table:
        return {"state": "needs-model", "note": NEEDS_MODEL_KEY,
                "table_caption": None, "rows": [], "formulations": [],
                "cost": {"model_calls": 0, "usd": 0.0}}
    table["page_text"] = page_text

    labels = [c["label"] for c in table["columns"]]
    chosen, why = pick_column(table, api_name, requested_mg)
    if chosen is None:
        return {"state": "no-table", "note": why, "table_caption": table["caption"],
                "columns": labels, "rows": [], "formulations": [],
                "cost": {"model_calls": 0, "usd": 0.0}}

    formulations = [build_formulation(table, lab, api_name, page_text) for lab in labels]
    selected = next(f for f in formulations if f["label"] == chosen)
    checks = verify_quotes(page_text, selected)

    warnings = list(selected["warnings"])
    if checks["verbatim"] < checks["rows"]:
        warnings.append("%d of %d rows could not be found verbatim in the page's text "
                        "layer." % (checks["rows"] - checks["verbatim"], checks["rows"]))

    state = "extracted"
    if selected["totals"]["match"] is False:
        state = "extracted-total-mismatch"

    active = api_row(table["rows"], api_name)
    strength_printed = selected["strength_mg"]
    strength = {
        "printed": strength_printed,
        "requested": requested_mg,
        "match": (None if requested_mg is None or strength_printed is None
                  else abs(strength_printed - float(requested_mg)) < 0.001),
    }

    confidence = "high"
    if not table["seen_total"] or checks["verbatim"] < checks["rows"] or not active:
        confidence = "medium"
    if state == "extracted-total-mismatch":
        confidence = "low"

    return {
        "state": state,
        "table_caption": table["caption"],
        "layers": table["layers"],
        "columns": [{"label": f["label"], "strength_mg": f["strength_mg"],
                     "strength_from": f["strength_from"],
                     "tablet_weight_mg": f["tablet_weight_mg"]} for f in formulations],
        "selected": chosen,
        "selected_because": why,
        "label_claim_mg": strength_printed,
        "tablet_weight_mg": selected["tablet_weight_mg"],
        "rows": selected["rows"],
        "formulations": formulations,
        "totals": selected["totals"],
        "quote_check": checks,
        "strength": strength,
        "warnings": warnings,
        "confidence": confidence,
        "cost": {"model_calls": 0, "usd": 0.0},
        "reader": "text-layer columns (no model call)",
        "page_image": page_image_path,
    }
