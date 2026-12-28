// Firestore values, in one place.
//
// A Firestore REST document holds typed values: {stringValue}, {integerValue},
// {doubleValue}, {booleanValue}, {nullValue}, {mapValue:{fields}}, {arrayValue:
// {values}}. The seed and the export also wrap a list as {_vfa: [...]}, because
// the store refuses an array whose elements are arrays and a formula is a list of
// rows that are lists.
//
// Everything that reads or writes those shapes goes through this file, so there
// is one decoder and one encoder in the repository rather than one per script.
// It is here because a second decoder, written by hand in tools/store-heal.mjs,
// compared typed documents with plain records, found every field different,
// rewrote 54 documents and then called all 54 of its own writes wrong.

/* typed REST value -> plain JSON */
export function value(v) {
  if (!v || typeof v !== 'object') return null;
  if ('stringValue' in v) return v.stringValue;
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('integerValue' in v) return Number(v.integerValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(value);
  if ('mapValue' in v) return fields(v.mapValue.fields || {});
  return null;
}

/* a document's fields object -> plain JSON */
export function fields(f) {
  const o = {};
  for (const k of Object.keys(f || {})) o[k] = value(f[k]);
  return o;
}

/* the {_vfa} wrapper -> the list it holds, at every depth */
export function unwrap(v) {
  if (Array.isArray(v)) return v.map(unwrap);
  if (v && typeof v === 'object') {
    const k = Object.keys(v);
    if (k.length === 1 && k[0] === '_vfa' && Array.isArray(v._vfa)) return v._vfa.map(unwrap);
    const o = {};
    for (const key of k) o[key] = unwrap(v[key]);
    return o;
  }
  return v;
}

/* a REST document (the object with .fields) -> the record it holds */
export function decodeDocument(doc) {
  if (!doc) return null;
  return unwrap(fields(doc.fields || doc));
}

/* plain JSON -> the {_vfa} wrapper the store's arrays use */
export function wrap(v) {
  if (Array.isArray(v)) return { _vfa: v.map(wrap) };
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) o[k] = wrap(v[k]);
    return o;
  }
  return v;
}

/* plain JSON -> the typed REST value */
export function typed(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(typed) } };
  if (typeof v === 'object') {
    const f = {};
    for (const k of Object.keys(v)) f[k] = typed(v[k]);
    return { mapValue: { fields: f } };
  }
  throw new TypeError('cannot store ' + typeof v);
}

/* a record -> the fields object a PATCH body carries */
export function documentFields(record) {
  const f = {};
  for (const k of Object.keys(record)) f[k] = typed(wrap(record[k]));
  return f;
}

/* a canonical string, so two structures compare by content and not by the order
   their keys happen to be in */
export function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  }
  return JSON.stringify(v === undefined ? null : v);
}

/* What differs between a record and a stored document, decoded. */
export function compareRecord(record, storedDoc) {
  if (!storedDoc) return { state: 'missing', fields: [] };
  const got = decodeDocument(storedDoc) || {};
  const wantKeys = Object.keys(record);
  const gotKeys = Object.keys(got);
  const out = [];
  for (const k of wantKeys) if (canon(record[k]) !== canon(got[k])) out.push(k);
  for (const k of gotKeys) if (!wantKeys.includes(k)) out.push(k + ' (only in the store)');
  return out.length ? { state: 'differs', fields: out } : { state: 'same', fields: [] };
}
