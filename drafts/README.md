# Drafts

What the lookup found. **Nothing in here is a record.**

Each folder is one draft:

```
drafts/<api>-<doi-suffix>/
  record.json     the source, the page, the passage, and the extraction state
  page-NN.png     the page that carries the formulation table, when its licence allows
```

`record.json` always carries `"status": "draft"` and
`"counts_as_published": false`. A draft is not one of the 35 records, it is not
counted as published anywhere in the tool, and no calculation reads it.

A draft becomes a record only when a person opens the document, checks the
table against the page, and approves it. At that point the record is written
into the tool's own data with its source, and the draft folder is removed.

`index.json` lists the drafts and is regenerated on every run.
