// The printed sheet carries the sources its numbers point at, or says where they
// are. This walks every record in the tool, not a sample: a documented record, a
// proposed one, one with no composition, the capsule and the gel are all judged
// by the same rule, because a brief is the sheet someone takes to the bench and
// a number on it with no entry is a dead end.
//
// It asserts three things per record:
//   1. the brief prints every entry of the record's own numbered list, or prints
//      a sentence naming the tab the list is on;
//   2. no number the brief prints is left without an entry;
//   3. the page's own print - Ctrl+P, which fires beforeprint and wraps the card -
//      carries the list, or the one sentence that says where it is.
//
// The last one is the case that was silent: the list lives in the Sources tab,
// and a sheet printed from another tab used to cite [1]..[7] with nothing under
// it. build/app.js moves the list onto the sheet at print time and prints the
// sentence when it cannot.

const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const records = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'build', 'formulas-snapshot.json'), 'utf8')
).map((r) => r.id);

test.describe('the printed brief carries its references', () => {
  test('every record prints its list, or says where the list is', async ({ page }) => {
    const problems = [];
    for (const id of records) {
      await page.goto(`${BASE_URL}/index.html#api=${id}`);
      await expect(page.locator('#card .card')).toBeVisible();
      await page.waitForTimeout(120);
      const r = await page.evaluate(() => {
        const card = document.getElementById('card');
        const html = window.briefHTML ? window.briefHTML() : '';
        const d = document.createElement('div');
        d.innerHTML = html;
        const heads = [...d.querySelectorAll('h2')];
        const refHead = heads.find((h) => /^References$/i.test((h.textContent || '').trim()));
        const entries = refHead && refHead.nextElementSibling
          ? refHead.nextElementSibling.querySelectorAll('li').length
          : 0;
        const docEntries = heads
          .filter((h) => /documents this card rests on|what the reference states/i.test((h.textContent || '').trim()))
          .reduce((s, h) => s + (h.nextElementSibling ? h.nextElementSibling.querySelectorAll('li').length : 0), 0);
        const saysWhere = /References & Source Records tab/i.test(html);
        // numbers printed anywhere outside the list itself
        let body = html;
        if (refHead && refHead.nextElementSibling) body = body.replace(refHead.nextElementSibling.outerHTML, '');
        const cited = [...new Set([...body.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])))];
        return {
          cardEntries: card.querySelectorAll('.refnumlist li').length,
          entries, docEntries, saysWhere, cited, brief: html.length,
        };
      });
      if (!r.brief) { problems.push(`${id}: the brief is empty`); continue; }
      if (r.cardEntries > r.entries && !r.saysWhere) {
        problems.push(`${id}: the card holds ${r.cardEntries} references, the brief prints ${r.entries}, and nothing says where the rest are`);
      }
      const dangling = r.cited.filter((n) => n > r.entries);
      if (dangling.length) {
        problems.push(`${id}: the brief prints [${dangling.join('] [')}] with no entry`);
      }
    }
    expect(problems, problems.join('\n')).toEqual([]);
  });

  test('the page print carries the list, or the sentence that says where it is', async ({ page }) => {
    const problems = [];
    for (const id of records) {
      await page.goto(`${BASE_URL}/index.html#api=${id}`);
      await expect(page.locator('#card .card')).toBeVisible();
      await page.waitForTimeout(120);
      const r = await page.evaluate(() => {
        window.dispatchEvent(new Event('beforeprint'));
        const card = document.querySelector('#card .card');
        const wrap = document.getElementById('mdprintwrap');
        const listOnSheet = !!(wrap && wrap.querySelector('.refnumlist li'));
        const note = document.getElementById('mdPrintRefNote');
        const noteOn = !!(note && note.getAttribute('data-on') && /References & Source Records tab/.test(note.textContent || ''));
        const holdsList = !!card.querySelector('.refnumlist li');
        return { listOnSheet, noteOn, holdsList };
      });
      if (r.holdsList && !r.listOnSheet && !r.noteOn) {
        problems.push(`${id}: the printed sheet carries neither the reference list nor the sentence that says where it is`);
      }
    }
    expect(problems, problems.join('\n')).toEqual([]);
  });
});
