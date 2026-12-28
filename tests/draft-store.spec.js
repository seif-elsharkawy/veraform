// The store document -> the draft, held still.
//
// The approve link is built from the draft the page read out of the store, and
// that draft's slug comes from the document id, not from the record.json inside
// it. On 2026-12-28 the page did not put it back: the issue came out titled
// "Approve draft:" with an empty Draft: line, and the workflow had nothing to
// work on. These cases pin the repair against the same fixtures the page's own
// function is written to satisfy.

const { test, expect } = require('@playwright/test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const FIXTURES = JSON.parse(readFileSync(join(__dirname, '..', 'build', 'draft-store.fixtures.json'), 'utf8'));

test.describe('a document from the drafts collection', () => {
  test('becomes a draft that names itself', async ({ page }) => {
    await page.goto('/index.html', { waitUntil: 'domcontentloaded' });
    // The page's own bundle is started by the loader, after the records settle,
    // so the function is not there at domcontentloaded and is there a couple of
    // seconds later. Asking once was the bug in the first version of this test:
    // it asserted the page's timing rather than the function's behaviour, and
    // failed a page that works. Wait for it, then test it.
    await page.waitForFunction(() => typeof window.draftFromStoreDoc === 'function', null, { timeout: 15_000 });

    for (const c of FIXTURES.cases) {
      const got = await page.evaluate((doc) => {
        const d = draftFromStoreDoc(doc);
        return d ? d.slug : null;
      }, c.doc);
      expect(got, c.name).toBe(c.expect_slug);
    }
  });
});
