# Known defects

Problems that are known, not yet fixed, and not worth a patch on their own. Each
line says what the defect is and what it affects.

- **poc.html loads a file the repository has never carried.** `assemble-poc.py`
  writes two files, `poc.html` and `poc-app.js`, and `poc.html` loads
  `poc-app.js` from beside it; `poc-app.js` is not in the repository and never
  has been (`git log -- poc-app.js` is empty), so the committed `poc.html` is
  broken for anyone who clones the repository. It is a proof of concept and not
  the tool, and it is undeployed, so it is recorded here rather than patched.

- **A record that leaves the formula table has to leave the source record too.**
  The page census counts a record as built on this tool when it has an entry in
  `build/srcrec.js`, so a record that moves to the documented-composition shape
  keeps being counted as built until that entry is removed. Remove it in the same
  commit that changes the record, or the census and the list disagree.
