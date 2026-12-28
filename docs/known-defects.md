# Known defects

Problems that are known, not yet fixed, and not worth a patch on their own. Each
line says what the defect is and what it affects.

- **poc.html loads a file the repository has never carried.** `assemble-poc.py`
  writes two files, `poc.html` and `poc-app.js`, and `poc.html` loads
  `poc-app.js` from beside it; `poc-app.js` is not in the repository and never
  has been (`git log -- poc-app.js` is empty), so the committed `poc.html` is
  broken for anyone who clones the repository. It is a proof of concept and not
  the tool, and it is undeployed, so it is recorded here rather than patched.
