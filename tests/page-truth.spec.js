// Page truth: the page must not say something the code does not do.
//
// Three defects found by eye on 28-29 December all had one shape. The page
// promised behaviour, and nothing checked the promise:
//
//   1. about-this-tool.html said a reader's saved versions stay in the browser,
//      while a saved trial is uploaded to the database.
//   2. The batch-basis strip printed 66.16 labelled "the record's own figure"
//      when 66.16 was the tool's own division, while the readout beside it
//      printed the record's 66.20 for the same quantity.
//   3. The Coating control was set to In-house and the composition table kept
//      printing the record's Opadry row.
//
// Every test here flips the thing, reads the page, and asserts the page did
// what it said. They run the same way as smoke.spec.js: against index.html as
// committed, with every outside origin blocked, so a figure on screen is the
// one in the repository and not the one the database holds today.
//
// Two kinds of test, and they fail differently:
//
//   * A CONTROL test fails when a control changes nothing but its own caption.
//   * A CLAIM test fails when a sentence on the About or help page describes
//     behaviour the page does not have.
//
// Claims on those two pages that cannot be tested from here are listed at the
// bottom of this file with the reason, rather than left untested and silent.

const { test, expect } = require('@playwright/test');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const APP_ORIGIN = new URL(BASE_URL).origin;
const APP = '/index.html';

// ---------------------------------------------------------------------------
// harness
// ---------------------------------------------------------------------------

// Every request that leaves the page's own origin is recorded here, whether it
// was blocked or answered, so a test can assert what did and did not leave.
function outsideRequests() {
  const seen = [];
  return seen;
}

async function routePage(context, opts = {}) {
  const seen = outsideRequests();
  await context.route('**/*', async (route) => {
    const req = route.request();
    const url = req.url();
    if (url.startsWith(APP_ORIGIN)) return route.continue();
    seen.push({ url, method: req.method(), body: req.postData() || '' });
    if (opts.on) {
      const handled = await opts.on(url, route);
      if (handled) return handled;
    }
    return route.abort();
  });
  return seen;
}

// The two services a save can reach: the anonymous sign-in that gives the page
// a token, and the Firestore write itself. Answering them lets a test watch
// what the page would have sent without depending on the network. Each helper
// returns true when it has answered the route, so the caller does not abort a
// request it has already fulfilled.
const ANSWER_SIGN_IN = async (url, route) => {
  if (!url.includes('identitytoolkit.googleapis.com')) return false;
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      localId: 'test-uid',
      idToken: 'test-token',
      refreshToken: 'test-refresh',
      expiresIn: '3600',
      email: 'visitor@example.invalid',
    }),
  });
  return true;
};

// the field names of a Firestore REST write: {"fields":{"record":{...},...}}
function firestoreFields(body) {
  try {
    const j = JSON.parse(body || '{}');
    return Object.keys(j.fields || {});
  } catch (e) {
    return [];
  }
}

const card = (page) => page.locator('#card .card');
const compositionTable = (page) =>
  card(page).locator('.mdpanel[data-tab="Composition"] table.mbt').first();
const tileText = async (page, i) =>
  (await card(page).locator('.sumcell').nth(i).innerText()).replace(/\s+/g, ' ').trim();

// "66.20%" -> 66.2, "1,000 g" -> 1000
function numberOf(text) {
  const m = String(text).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : NaN;
}

async function openRecord(page, id) {
  await page.goto(`${BASE_URL}${APP}#api=${id}`);
  await expect(card(page)).toBeVisible();
}

// The percentages the composition table prints for its active rows, summed.
// A combination record has more than one; every other record has one.
async function printedActivePercent(page) {
  const rows = card(page).locator('.mdpanel[data-tab="Composition"] table.mbt tbody tr.main.act');
  const n = await rows.count();
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const cell = rows.nth(i).locator('td').nth(1);
    sum += numberOf(await cell.innerText());
  }
  return { sum, n };
}

// The same figure the server would send: each row's mass over the sum of the
// masses. This is what the Worker's allocation returns before its largest-
// remainder step, and it is enough to reproduce the 66.16-against-66.20 case
// without the network.
async function answerCalcWithMassShares(page) {
  await page.evaluate(() => {
    window.VF_CALC = {
      percents: (weight, masses) => {
        const total = masses.reduce((a, m) => a + (Number(m) || 0), 0);
        return masses.map((m) => Math.round(((Number(m) || 0) / total) * 100 * 10000) / 10000);
      },
      total: () => 100,
      state: () => 'ok',
      note: () => null,
      pending: () => false,
    };
    window.renderCard();
  });
  // renderCard is synchronous; one tick lets the summary and the table settle
  await page.waitForTimeout(150);
}

// ---------------------------------------------------------------------------
// 1. every control does what it names
// ---------------------------------------------------------------------------

test.describe('a control does what its own label says', () => {
  test.beforeEach(async ({ context }) => {
    await routePage(context);
  });

  test('Coating: In-house replaces the record coat row, Ready-mix puts it back', async ({
    page,
  }) => {
    // The azithromycin tablet carries one coat row, "Opadry film coat", so it is
    // the record where the control was caught doing nothing: the row stayed
    // Opadry with In-house selected.
    await openRecord(page, 'azithromycin');
    const table = compositionTable(page);
    const coatRow = () => table.locator('tbody tr.main').filter({ hasText: /coat|film/i }).first();

    await expect(coatRow()).toContainText(/opadry/i);
    await expect(page.locator('#segcoat button[data-v="ready"]')).toHaveClass(/\bon\b/);

    await page.locator('#segcoat button[data-v="inhouse"]').click();
    await expect(page.locator('#segcoat button[data-v="inhouse"]')).toHaveClass(/\bon\b/);
    // the thing the control is named for: the row the table prints
    await expect(coatRow()).not.toContainText(/opadry/i);
    await expect(coatRow()).toContainText(/in-house/i);
    // and the note beside the control agrees with the row it changed
    await expect(page.locator('#segcoat').locator('..')).toContainText(/in-house coat/i);

    await page.locator('#segcoat button[data-v="ready"]').click();
    await expect(coatRow()).toContainText(/opadry/i);
    await expect(coatRow()).not.toContainText(/in-house/i);
  });

  test('Tablet weight: another weight recomputes the load, and the reset returns it', async ({
    page,
  }) => {
    await openRecord(page, 'paracetamol');
    const read = page.locator('#dlRead');
    const before = await read.innerText();
    expect(numberOf(before), 'the record opens at its own drug load').toBeCloseTo(71.43, 1);

    await page.locator('#tw').fill('800');
    await expect(page.locator('#twReset')).toBeVisible();
    // 500 mg of active over 800 mg is 62.50%, and the readout is named for the
    // weight that produced it
    await expect(read).toHaveText('62.50%');
    await expect(page.locator('#dlNote')).toContainText('800 mg');

    await page.locator('#twReset').click();
    await expect(read).toHaveText(before);
    await expect(page.locator('#twReset')).toBeHidden();
    await expect(page.locator('#tw')).toHaveValue('700');
  });

  test('Dose: another dose changes the formula the card prints, or the card says it will not', async ({
    page,
  }) => {
    // A proposal record (not a document's composition) is the one where another
    // dose is meant to be recomputed: the card's own caption under the controls
    // says "Change the dose or the tablet weight and this tool recomputes the
    // formula". A published record refuses instead, and that is the next test.
    //
    // This test is deliberately written against the promise, not against the
    // code: if it fails, the dose control is the thing to fix. It is not
    // relaxed to "the Active dose caption changed", because that caption is the
    // control's own text and proves nothing about the formula.
    await openRecord(page, 'azithromycin');
    const table = compositionTable(page);
    const activeMg = () => table.locator('tbody tr.main.act').first().locator('td').nth(2);
    expect(numberOf(await activeMg().innerText()), 'opens at the record dose').toBeCloseTo(524, 0);

    await page.locator('#dose').fill('250');
    await expect(page.locator('#activeDose')).toContainText('250 mg');
    await page.waitForTimeout(400);

    const refusal = card(page).locator('[data-doserefused]');
    const refused = (await refusal.count()) > 0;
    const printed = numberOf(await activeMg().innerText().catch(() => ''));
    // 500 mg x 1.048 salt factor = 524 mg; half the dose is 262 mg
    const follows = Math.abs(printed - 262) <= 1;
    expect(
      refused || follows,
      `the dose field says 250 mg, and the composition still prints ${printed} mg of active ` +
        `(the record's own 500 mg dose), with no refusal and no sentence saying the table is not recomputed at this dose`,
    ).toBe(true);

    await page.locator('#dose').fill('500');
    await expect(page.locator('#activeDose')).toContainText('500 mg');
    await page.waitForTimeout(300);
    expect(numberOf(await activeMg().innerText())).toBeCloseTo(524, 0);
  });

  test('Dose: a published record refuses another dose and restores its table', async ({
    page,
  }) => {
    await openRecord(page, 'paracetamol');
    await expect(compositionTable(page)).toBeVisible();

    await page.locator('#dose').fill('800');
    await expect(card(page).locator('[data-doserefused]')).toBeVisible();
    await expect(card(page).locator('[data-doserefused]')).toContainText('800 mg');

    await page.locator('#dose').fill('500');
    await expect(card(page).locator('[data-doserefused]')).toHaveCount(0);
    await expect(compositionTable(page)).toBeVisible();
  });

  test('Form: the picker opens the form it names and the way back restores the record', async ({
    page,
  }) => {
    await openRecord(page, 'paracetamol');
    const formLine = () => page.locator('#formCtl');
    await expect(formLine()).toContainText(/computes Tablet/i);
    const tabletText = await compositionTable(page).innerText();

    await page.locator('#formCtl summary').click();
    await page.locator('#card .fbtn[data-v="capsule"]').click();
    // the form the control names, on the card: the control's own line, the
    // card's content, and the tablet's table gone
    await expect(formLine()).toContainText(/computes Hard capsule/i);
    await expect(compositionTable(page)).toHaveCount(0);
    await expect(card(page)).toContainText(/Hard capsule/i);

    await page.locator('#formCtl summary').click();
    await page.locator('#card .fbtn[data-v="tablet"]').click();
    await expect(formLine()).toContainText(/computes Tablet/i);
    expect(await compositionTable(page).innerText()).toBe(tabletText);
  });

  test('Print: the button prints the tab that is open', async ({ page }) => {
    await openRecord(page, 'paracetamol');
    await page.locator('#card .secbar .secbtn:text-is("Risk assessment")').click();
    await page.evaluate(() => {
      window.__prints = 0;
      window.print = () => {
        window.__prints += 1;
      };
    });
    await page.locator('#mdPrint').click();
    expect(await page.evaluate(() => window.__prints)).toBe(1);
    await expect(page.locator('#mdPrint')).toContainText(/Risk assessment/i);
  });
});

// ---------------------------------------------------------------------------
// 2. one quantity, one truth
// ---------------------------------------------------------------------------

test.describe('one quantity is printed once', () => {
  test.beforeEach(async ({ context }) => {
    await routePage(context);
  });

  // A spread of records: a document's composition, a tool proposal, a capsule,
  // a salt that is not the claim, and one record per source type.
  const SAMPLE = [
    'paracetamol',
    'metformin',
    'ibuprofen',
    'azithromycin',
    'levofloxacin',
    'atorvastatin',
    'celecoxib-200-tablet',
    'doxycycline',
  ];

  test('the total-actives tile prints the figure the composition row prints', async ({ page }) => {
    for (const id of SAMPLE) {
      await openRecord(page, id);
      const tile = await tileText(page, 1);
      const value = numberOf(tile);
      const { sum, n } = await printedActivePercent(page);
      expect(n, `${id}: no active row to compare the tile against`).toBeGreaterThan(0);
      expect(Number.isFinite(value), `${id}: the total-actives tile reads "${tile}"`).toBe(true);

      // The rule: either the two agree, or the tile says the figure is computed
      // here. A tile that says "the record's own figure" and prints a number the
      // record does not print is the 66.16-against-66.20 defect.
      if (/record.s own figure/i.test(tile)) {
        expect(
          Math.abs(value - sum),
          `${id}: the tile calls ${value}% the record's own figure, and the composition row prints ${sum.toFixed(2)}%`,
        ).toBeLessThanOrEqual(0.011);
      } else {
        expect(tile, `${id}: a tile that is not the record's own must say what it is`).toMatch(
          /computed here/i,
        );
      }
    }
  });

  test('the tile and the readout beside the dose agree, or each says whose figure it is', async ({
    page,
  }) => {
    for (const id of ['paracetamol', 'metformin', 'azithromycin', 'levofloxacin', 'atorvastatin']) {
      await openRecord(page, id);
      const tile = await tileText(page, 1);
      const readout = (await page.locator('#dlRead').innerText()).trim();
      const note = await page.locator('#dlNote').innerText();
      const a = numberOf(tile);
      const b = numberOf(readout);

      const agree = Math.abs(a - b) <= 0.011;
      const bothLabelled =
        /(computed here|record.s own figure)/i.test(tile) &&
        /(record.s own figure|this tool.s figure|computed)/i.test(note);
      expect(
        agree || bothLabelled,
        `${id}: the strip prints ${a}% and the readout beside it prints ${b}%, and neither says which is the tool's`,
      ).toBe(true);
    }
  });

  test('a tile labelled "the record\'s own figure" never prints the tool\'s division', async ({
    page,
  }) => {
    // The case that reached the reader: azithromycin prints 66.20% for its
    // active row, and 524 mg over 792 mg is 66.16%. When the calculation server
    // answers, the tile takes the server's figure; it must then stop calling it
    // the record's own. This test answers the server the way the Worker does,
    // so the guard path runs without the network.
    await openRecord(page, 'azithromycin');
    // The record's own printed figure, read from the record itself rather than
    // from the table: the table can be showing the server's column, and that is
    // exactly the confusion this test is about.
    const recordPct = await page.evaluate(() => {
      const a = window.byId['azithromycin'];
      return (a.formula || [])
        .filter((r) => /^active$/i.test(String(r[1] || '')))
        .reduce((s, r) => s + (Number(r[2]) || 0), 0);
    });
    expect(recordPct).toBeCloseTo(66.2, 1);
    expect(numberOf(await tileText(page, 1)), 'the tile opens on the record figure').toBeCloseTo(
      recordPct,
      1,
    );

    await answerCalcWithMassShares(page);

    const tile = await tileText(page, 1);
    const value = numberOf(tile);
    const computed = 524 / 792 * 100; // 66.16..., the tool's own division

    // the server's figure is on the tile
    expect(value, `the tile reads "${tile}"`).toBeCloseTo(computed, 1);
    // ...and it is not the record's own figure, so the tile may not say it is
    if (Math.abs(value - recordPct) > 0.011) {
      expect(
        tile,
        `the tile prints ${value}% (the tool's own division) and calls it "${tile}", while the record prints ${recordPct.toFixed(2)}%`,
      ).toMatch(/computed here/i);
    }
  });

  test('the tile and the readout print one figure for "drug load at this dose"', async ({
    page,
  }) => {
    // The residual case, left open on 29 December: with the calculation server
    // answering, the summary tile prints 66.16% and labels it "computed here",
    // while the readout beside the dose field prints 66.20% and calls itself
    // "the same as the record's own figure". Each number is labelled honestly
    // and a reader still has two figures for one quantity, two inches apart.
    //
    // This test deliberately asserts the one rule the page has not chosen yet:
    // one figure. It is written to fail until the engine decides whether that
    // figure is the record's or the tool's. When the rule lands, keep this
    // test and change only what it reads: if both figures become the tool's,
    // the readout must say so; if both become the record's, the tile must stop
    // saying "computed here". Do not delete it and do not relax it to "each is
    // labelled" - that is the state this test exists to name.
    await openRecord(page, 'azithromycin');
    await answerCalcWithMassShares(page);

    const tile = await tileText(page, 1);
    const readout = (await page.locator('#dlRead').innerText()).trim();
    const note = (await page.locator('#dlNote').innerText()).replace(/\s+/g, ' ').trim();
    const a = numberOf(tile);
    const b = numberOf(readout);

    expect(
      Math.abs(a - b) <= 0.011,
      `one quantity, two figures: the summary tile prints ${a}% ("${tile}") and the readout beside the dose prints ${b}% ("${readout}"), with the note "${note}"`,
    ).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// 3. page claims
// ---------------------------------------------------------------------------

// Each of these reads a sentence off about-this-tool.html or
// help-and-feedback.html and then checks the behaviour the sentence promises.

test.describe('about page: what it promises, the page does', () => {
  test('the storage sentence names the upload that really happens', async ({ page, context }) => {
    // The defect that was live in public: the page said a reader's saved
    // versions stay in the browser, while a saved trial is uploaded. The
    // behaviour is asserted above (a trial is sent). This is the other half:
    // the sentence has to name that exception, because it happens. If a future
    // change removes the exception from the page and keeps the upload, this
    // fails and points at the upload test rather than at the wording.
    const about = await page.goto(`${BASE_URL}/about-this-tool.html`);
    expect(about.ok()).toBe(true);
    const text = (await page.locator('main').innerText()).replace(/\s+/g, ' ');

    const promisesLocalOnly = /stay in this browser/i.test(text);
    const namesTheUpload = /trial you save is sent to this tool.s database/i.test(text);

    expect(promisesLocalOnly, 'the About page no longer makes the storage promise at all').toBe(
      true,
    );
    expect(
      namesTheUpload,
      'the About page says saved work stays in this browser and does not name the trial upload, which the trial form does send (see "a saved trial is sent to the database")',
    ).toBe(true);
    // and the exception is about trials, not a general escape hatch
    expect(text).toMatch(/without your name, your email or your notes/i);
  });

  test('it works offline: a record opens and shows its steps with every outside request blocked', async ({
    page,
    context,
  }) => {
    await routePage(context);
    await openRecord(page, 'paracetamol');
    await expect(compositionTable(page)).toBeVisible();
    // "it does arithmetic ... and it shows every step": the record carries a
    // steps block, and the block prints the arithmetic in words
    const stepsText = await card(page).evaluate((el) => {
      const s = Array.from(el.querySelectorAll('summary')).find((x) =>
        /calculation steps/i.test(x.textContent || ''),
      );
      if (!s) return '';
      s.click();
      return (s.closest('details').textContent || '').replace(/\s+/g, ' ').trim();
    });
    expect(stepsText, 'the record has no calculation steps block').not.toBe('');
    expect(stepsText.length).toBeGreaterThan(120);
    expect(stepsText).toMatch(/mg/);
  });

  test('what you type stays in this browser', async ({ page, context }) => {
    const seen = await routePage(context);
    await page.goto(`${BASE_URL}${APP}`);
    await page.locator('#btnNewFormula').click();

    await page.locator('#f_name').fill('Zztestine phosphate');
    await page.locator('#f_cls').fill('test class');
    await page.locator('#f_refdose').fill('50');
    await page.locator('#f_sol').fill('soluble in water');
    await page.locator('#f_ph').fill('stable pH 4-8');
    await page.locator('#f_chal').fill('test entry');
    await page.locator('#f_src').fill('a test, not a source');
    await page.locator('#f_exc [data-k="n"]').first().fill('Microcrystalline cellulose');
    await page.locator('#f_exc [data-k="p"]').first().fill('20');
    await page.locator('#f_save').click();

    // it is in this browser
    const stored = await page.evaluate(() => localStorage.getItem('apiform.v5.userApis') || '');
    expect(stored, 'the entry was not written to this browser').toContain('Zztestine phosphate');
    // and it did not leave: no request to any outside origin carries it
    const leaked = seen.filter((r) => r.body.includes('Zztestine') || r.url.includes('Zztestine'));
    expect(leaked.map((r) => r.url), 'the entry was sent off the device').toEqual([]);
  });

  test('a saved in-house version stays in this browser', async ({ page, context }) => {
    const seen = await routePage(context);
    await openRecord(page, 'azithromycin');
    await page.locator('#card .secbar .secbtn:text-is("Trials")').click();
    // The record button sits inside a collapsed block on this card, so the test
    // opens the same form the button opens (openVerForm is the page's own entry
    // point for it) and drives the real form from there.
    await page.evaluate(() => window.openVerForm(window.S.id, null));
    await page.locator('#vf_product').fill('Zzversion tablet');
    await page.locator('#verForm button[type="submit"]').click();

    const stored = await page.evaluate(() => localStorage.getItem('apiform.v8.verified') || '');
    expect(stored, 'the version was not written to this browser').toContain('Zzversion tablet');
    const leaked = seen.filter((r) => r.body.includes('Zzversion') || r.url.includes('Zzversion'));
    expect(leaked.map((r) => r.url), 'the saved version was sent off the device').toEqual([]);
  });

  test('a saved trial is sent to the database, without your name, your email or your notes', async ({
    page,
    context,
  }) => {
    const writes = [];
    const seen = await routePage(context, {
      on: async (url, route) => {
        if (await ANSWER_SIGN_IN(url, route)) return true;
        if (url.includes('firestore.googleapis.com') && route.request().method() === 'POST') {
          writes.push({ url, body: route.request().postData() || '' });
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ name: 'projects/test/databases/(default)/documents/trials/t1' }),
          });
          return true;
        }
        return false;
      },
    });

    await openRecord(page, 'azithromycin');
    await page.locator('#card .secbar .secbtn:text-is("Trials")').click();
    const entry = card(page).locator('[data-trialentry]').first();
    await expect(entry).toBeVisible();
    // the form says where the trial goes, where it is saved
    await expect(entry.locator('[data-sharenotice]')).toContainText(/database/i);

    await entry.locator('input.tin.rd').first().fill('12.5');
    await entry.locator('#t_notes').fill('a note that must not be uploaded');
    await entry.locator('#t_confirm').check();
    const save = entry.locator('[data-trialsave]');
    await expect(save).toBeEnabled();
    await save.click();

    await expect
      .poll(() => writes.length, { message: 'the trial was not sent to the database' })
      .toBeGreaterThan(0);

    const fields = firestoreFields(writes[0].body);
    expect(fields).toContain('record');
    expect(fields).toContain('batch');
    // the three things the sentence promises are not sent
    for (const forbidden of ['notes', 'name', 'email', 'contact', 'company']) {
      expect(fields, `the trial upload carries a "${forbidden}" field`).not.toContain(forbidden);
    }
    expect(writes[0].body).not.toContain('a note that must not be uploaded');
    // nothing else left the page carrying the note either
    const leaked = seen.filter((r) => r.body.includes('a note that must not be uploaded'));
    expect(leaked.map((r) => r.url)).toEqual([]);
  });

  test('a trial kept on this device is not sent, and the page says so', async ({
    page,
    context,
  }) => {
    // The other half of the trial upload: the form offers to keep the trial on
    // this device, and with that box ticked nothing may leave it. The sentence
    // above the form, the cloud clause in the confirmation and the entry's own
    // upload line all have to follow the control, because each of them describes
    // what is about to happen.
    const writes = [];
    const seen = await routePage(context, {
      on: async (url, route) => {
        if (await ANSWER_SIGN_IN(url, route)) return true;
        if (url.includes('firestore.googleapis.com') && route.request().method() === 'POST') {
          writes.push({ url, body: route.request().postData() || '' });
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ name: 'projects/test/databases/(default)/documents/trials/t1' }),
          });
          return true;
        }
        return false;
      },
    });

    await openRecord(page, 'azithromycin');
    await page.locator('#card .secbar .secbtn:text-is("Trials")').click();
    const entry = card(page).locator('[data-trialentry]').first();
    await expect(entry).toBeVisible();

    // unchecked: the page says a copy goes, and the box is not ticked
    await expect(entry.locator('[data-sharenotice]')).toContainText(/copy goes to this tool/i);
    const keep = entry.locator('#t_localonly');
    await expect(keep).not.toBeChecked();

    // ticked: the sentence changes to say nothing is sent, and the cloud clause
    // in the confirmation goes with it
    await keep.check();
    await expect(entry.locator('[data-sharenotice]')).toContainText(/nothing is sent to this tool/i);
    await expect(entry.locator('[data-tcloudclause]')).toBeHidden();
    await expect(entry.locator('[data-sharenotice]')).not.toContainText(/copy goes to this tool/i);

    await entry.locator('input.tin.rd').first().fill('12.5');
    await entry.locator('#t_confirm').check();
    await entry.locator('[data-trialsave]').click();
    await expect
      .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('veraform.trials.v1') || '{}').azithromycin.length), {
        message: 'the trial was not written to this browser',
      })
      .toBeGreaterThan(0);

    // nothing was posted to the database, and nothing is waiting in the outbox
    expect(writes.map((w) => w.url), 'a trial kept on the device was sent anyway').toEqual([]);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('veraform.outbox.v1') || '[]').length)).toBe(0);
    const cloud = await page.evaluate(
      () => JSON.parse(localStorage.getItem('veraform.trials.v1')).azithromycin.slice(-1)[0].cloud,
    );
    expect(cloud).toBe('localonly');
    const leaked = seen.filter((r) => r.url.includes('firestore') && r.body.includes('12.5'));
    expect(leaked.map((r) => r.url), 'the kept trial left the device').toEqual([]);

    // and it behaves like a saved trial: it is still there after a reload, and
    // the list counts the record as one of the reader's trials
    await page.reload();
    await expect(card(page)).toBeVisible();
    await page.waitForTimeout(500);
    const after = await page.evaluate(() => ({
      trials: JSON.parse(localStorage.getItem('veraform.trials.v1') || '{}').azithromycin.length,
      pill: (document.getElementById('lfTrialsN') || {}).textContent,
    }));
    expect(after.trials).toBeGreaterThan(0);
    expect(after.pill).toBe('1');
  });

  test('a search that found nothing stays on this device', async ({ page, context }) => {
    const seen = await routePage(context);
    await page.goto(`${BASE_URL}${APP}`);
    const term = 'zzqqxnotanapi';
    await page.locator('#q').fill(term);
    await page.locator('#q').press('Enter');

    const stored = await page.evaluate(() => localStorage.getItem('veraform.demand.v1') || '');
    expect(stored, 'the miss was not written to this browser').toContain(term);
    const leaked = seen.filter((r) => r.body.includes(term) || r.url.includes(term));
    expect(leaked.map((r) => r.url), 'the search was sent off the device').toEqual([]);
  });

  test('the questions are readable only from the owner account', async ({ page, context }) => {
    await routePage(context);

    // The rule, as the project states it: a read of the questions needs a
    // signed-in token whose email is the owner's.
    //
    // CAVEAT: this reads firestore.rules as committed. It proves what the
    // repository would deploy, not what the project currently enforces; only a
    // deploy check can prove the second, and that is not this suite's job.
    const rules = readFileSync(join(__dirname, '..', 'firestore.rules'), 'utf8');
    const asksBlocks = rules.split('match /asks/{doc}').slice(1);
    expect(asksBlocks.length, 'no rule for the questions collection').toBeGreaterThan(0);
    const readable = asksBlocks.filter((b) => /allow\s+read[^;]*request\.auth\.uid/.test(b.split('}')[0]));
    expect(readable.length, 'no asks rule limits reads to the owner account').toBeGreaterThan(0);
    const openReads = asksBlocks.filter((b) => {
      const head = b.split('}')[0];
      return /allow\s+read/.test(head) && !/request\.auth\.uid/.test(head);
    });
    expect(openReads.length, 'a rule lets anyone read the questions').toBe(0);

    // And the page, signed out: the owner view is a sign-in, not a list.
    await page.goto(`${BASE_URL}${APP}#owner=1`);
    await expect(page.locator('#own_email')).toBeVisible();
    await expect(page.locator('#own_pass')).toBeVisible();
    const body = await page.locator('body').innerText();
    expect(body).not.toMatch(/Questions sent to you/i);
  });
});

test.describe('help page: what it promises, the page does', () => {
  test('the message goes to the maintainer, with or without a contact', async ({ page, context }) => {
    const writes = [];
    await routePage(context, {
      on: async (url, route) => {
        if (await ANSWER_SIGN_IN(url, route)) return true;
        if (url.includes('firestore.googleapis.com') && route.request().method() === 'POST') {
          writes.push({ url, body: route.request().postData() || '' });
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ name: 'projects/test/databases/(default)/documents/asks/a1' }),
          });
          return true;
        }
        return false;
      },
    });

    // The help page's own form, not a link written by the test.
    await page.goto(`${BASE_URL}/help-and-feedback.html`);
    await page.locator('#ask_text').fill('zzquestion about the metformin record');
    // the contact box is left empty: "the message still goes without it"
    await page.locator('#ask_send').click();

    // it carries the words to the app, which opens the message form
    await expect(page.locator('#ask_text')).toHaveValue(/zzquestion/);
    await page.locator('#ask_send').click();

    await expect
      .poll(() => writes.length, { message: 'the message was not sent to the maintainer' })
      .toBeGreaterThan(0);
    const sent = writes[0];
    expect(sent.url).toContain('/documents/asks');
    const fields = firestoreFields(sent.body);
    expect(fields).toContain('text');
    expect(fields).toContain('contact');
    expect(sent.body).toContain('zzquestion about the metformin record');
    // an empty contact is still a message
    expect(sent.body).not.toContain('zz@');
  });
});


// ---------------------------------------------------------------------------
// the reference product: the card must not point at a product that is not its own
// ---------------------------------------------------------------------------
//
// Paracetamol 500 mg immediate-release printed TYLENOL 650 mg extended-release
// as its reference product while Panadol 500 mg sat in the record's sources. A
// record that points at the wrong product is worse than one that points at
// nothing, so three things are asserted here, for every record:
//
//   * the product the block carries matches the record's strength, release type
//     and dosage form, or the block says in words that it does not;
//   * the originator claim comes from the EDA record's licensor holder and
//     registration type, and a record whose two fields do not establish one says
//     so instead of naming a brand;
//   * the Egyptian register record is printed before the US listing, and the
//     product's own storage and the record's storage are each labelled by source.

const refBlock = (page) => card(page).locator('.refblock').first();

// refBlock() is pure: it reads the record and the two reference files and
// returns markup. Rendering every block in one page load is what makes a check
// of all fifty-odd records cheap enough to keep in the suite.
async function allRefBlocks(page) {
  return page.evaluate(() =>
    (window.DATA || []).map((a) => ({
      id: a.id,
      name: a.name,
      html: typeof refBlock === 'function' ? refBlock(a) : '',
      state: (function () {
        const e = (typeof eddbEntry === 'function') ? eddbEntry(a.id) : null;
        const r = (typeof refEntry === 'function') ? refEntry(a.id) : null;
        return (e && e.state) || (r && r.state) || (r || e ? 'found' : 'unlooked');
      })(),
      orig: (function () {
        const e = (typeof eddbEntry === 'function') ? eddbEntry(a.id) : null;
        return e && e.orig ? e.orig.verdict : null;
      })(),
      edaFit: (function () {
        const e = (typeof eddbEntry === 'function') ? eddbEntry(a.id) : null;
        return e ? edaFit(a, e) : null;
      })(),
    }))
  );
}

const plain = (html) => String(html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

test('every reference block matches its record, or says in words that it does not', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  let checked = 0;
  let matched = 0;
  for (const b of blocks) {
    if (!b.html) continue;
    checked++;
    const text = plain(b.html);
    if (b.state !== 'found') continue;
    if (b.orig && b.orig !== 'originator') {
      expect(text, `${b.id}: the EDA record does not establish an originator and the block does not say so`)
        .toContain('No originator brand is established for this record');
    }
    if (!b.edaFit) continue;
    if (b.edaFit.ok === false) {
      expect(text, `${b.id}: the register product does not match the record and the block does not say so`)
        .toContain('This register product is not this record');
    } else if (b.edaFit.ok === true) {
      matched++;
    }
  }
  expect(checked, 'no reference blocks were rendered at all').toBeGreaterThan(20);
  // every record the register reading covers carries a product that matches it;
  // a record that stops matching has to go through the branch asserted above
  expect(matched, 'the register products no longer match their records').toBeGreaterThan(20);
});

test('a block prints the Egyptian register record before the US listing', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  let both = 0;
  for (const b of blocks) {
    const text = plain(b.html);
    const iEda = text.indexOf('The EDA register record');
    const cands = [text.indexOf('US Orange Book entry'), text.indexOf('US reference listed drug')].filter((i) => i >= 0);
    if (iEda < 0 || !cands.length) continue;
    both++;
    expect(iEda, `${b.id}: the US listing is printed before the Egyptian record`).toBeLessThan(Math.min(...cands));
  }
  expect(both, 'no record carries both an Egyptian record and a US listing').toBeGreaterThan(10);
});

test('the product\u2019s own storage and the record\u2019s storage are each labelled by source', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  let withBoth = 0;
  for (const b of blocks) {
    const text = plain(b.html);
    if (text.indexOf('Storage, the product\u2019s own record') < 0) continue;
    withBoth++;
    expect(text, `${b.id}: the register storage is printed without the record's own storage beside it`)
      .toContain('Storage, as this record holds it');
    // a register record that states no storage says so rather than leaving it out
    expect(text, `${b.id}: no source is printed for the register record`).toContain('EDA register (EDDB) product record');
  }
  expect(withBoth, 'no block printed the product\u2019s own storage').toBeGreaterThan(20);
});

test('no block implies an EDA dissolution method', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  let n = 0;
  for (const b of blocks) {
    const text = plain(b.html);
    if (text.indexOf('EDA register (EDDB) product record') < 0) continue;
    n++;
    expect(text, `${b.id}: the register section carries no dissolution line`).toContain('No EDA database carries a dissolution method');
  }
  expect(n).toBeGreaterThan(20);
});

test('paracetamol 500 mg leads with Panadol, and the Tylenol listing is headed as not its reference', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const text = plain(await refBlock(page).innerHTML());
  expect(text).toContain('Panadol 500 mg');
  expect(text).toContain('originator brand');
  expect(text).toContain('27330');
  // the US listing still appears, and says what it is
  const us = plain(
    await page.locator('#card .mdpanel[data-tab="References & Source Records"] .kv').first().textContent()
  );
  expect(us).toMatch(/not this record.s reference product/i);
  expect(us).toContain('650 mg');
  // and the finding the block carries names no brand at all
  const finding = await page.evaluate(() => REFPROD.byId.paracetamol.ref.usRld.finding);
  expect(finding).not.toMatch(/TYLENOL/i);
});

test('an EDA record that does not establish the originator says so, and names no reference product', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  const byId = Object.fromEntries(blocks.map((b) => [b.id, plain(b.html)]));

  // a Local registration under a local licensor: the trade name is not the claim
  expect(byId['azithromycin-250']).toContain('No originator brand is established for this record');
  expect(byId['azithromycin-250']).toContain('Not Marketed');
  expect(byId['azithromycin-250']).toContain('which is not the originator');
  // a Local registration on a vitamin product
  expect(byId['vitamind3']).toContain('No originator brand is established for this record');
  // Under License with no licensor holder named on the record
  expect(byId['metformin']).toContain('No originator brand is established for this record');
  expect(byId['metformin']).toContain('names no licensor holder');
  // Bulk and Secondary Bulk are not finished-product registrations
  expect(byId['rosuvastatin']).toContain('Bulk');
  expect(byId['losartan-100']).toContain('Secondary Bulk');
  // and an Under License record with the brand's own holder is still the originator
  expect(byId['paracetamol']).toContain('originator brand');
});

test('semaglutide has no EDA register record and the card prints none', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'semaglutide');
  const text = plain(await refBlock(page).innerHTML());
  expect(text).toContain('No EDA register record');
  expect(text).toContain('Every search returned No Data Found');
  // the retracted registration is explained, not printed as current
  expect(text).toContain('What this card said before');
  expect(text, 'a registration row was printed for a product the register does not hold')
    .not.toContain('Marketing status');
});

test('celecoxib: the 200 mg capsule record carries Celebrex, the 200 mg tablet record carries no reference', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  const byId = Object.fromEntries(blocks.map((b) => [b.id, plain(b.html)]));
  expect(byId['celecoxib']).toContain('Celebrex');
  expect(byId['celecoxib']).toContain('originator brand');
  expect(byId['celecoxib-200-tablet']).toContain('none found');
  expect(byId['celecoxib-200-tablet']).toContain('hard gelatin capsule');
});

// ---------------------------------------------------------------------------
// no originator in Egypt: the originator outside Egypt, with its authority
// ---------------------------------------------------------------------------
//
// The rule he set: if there is no originator in Egypt, look outside Egypt, print
// it with the authority and the country it comes from, and only where neither
// exists say there is no reference product. Every entry has to be the same
// strength and the same form as the record it is printed on, read from the
// regulator's own record rather than from a brand name.

test('every foreign reference is the same strength and form as its record', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const rows = await page.evaluate(() => {
    const out = [];
    (window.DATA || []).forEach((a) => {
      const fe = (typeof foreignEntry === 'function') ? foreignEntry(a.id) : null;
      if (!fe) return;
      out.push({
        id: a.id,
        trade: fe.trade,
        authority: fe.authority,
        country: fe.country,
        strengthOk: (function () {
          const r = recordStrengthNumber(a), c = strengthNumber(fe.strength);
          if (!r || !c) return null; // a record that states no single strength
          return r === c;
        })(),
        // a documented composition states no form, so nothing is compared there
        formOk: ownFormWord(a)
          ? (formOfText(fe.form) === ownFormWord(a) || recHasForm(a, formOfText(fe.form)))
          : null,
      });
    });
    return out;
  });
  expect(rows.length, 'no foreign reference is carried at all').toBeGreaterThan(6);
  for (const r of rows) {
    expect(r.authority, `${r.id}: no authority is named`).toBeTruthy();
    expect(r.country, `${r.id}: no country is named`).toBeTruthy();
    if (r.strengthOk !== null) {
      expect(r.strengthOk, `${r.id}: the foreign reference is a different strength`).toBe(true);
    }
    if (r.formOk !== null) {
      expect(r.formOk, `${r.id}: the foreign reference is a different form`).toBe(true);
    }
  }
});

test('a record with no Egyptian originator prints the one approved outside Egypt, with its authority', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  const byId = Object.fromEntries(blocks.map((b) => [b.id, plain(b.html)]));
  for (const id of ['azithromycin-250', 'semaglutide', 'metformin', 'rosuvastatin', 'esomeprazole', 'cefixime', 'clarithromycin', 'cetirizine', 'losartan-100']) {
    expect(byId[id], `${id}: no block`).toBeTruthy();
    expect(byId[id], `${id}: no foreign reference is printed`).toContain('Reference product outside Egypt');
    expect(byId[id], `${id}: the authority is not named`).toContain('FDA');
    expect(byId[id], `${id}: the country is not named`).toContain('United States');
    expect(byId[id], `${id}: it does not say it is not an Egyptian registration`)
      .toContain('This is not an Egyptian registration');
  }
  // the Egyptian record is still printed as the Egyptian record
  expect(byId['metformin']).toContain('What the EDA register holds at this strength, which is not the originator');
  // and the foreign product is the originator brand, not a generic
  expect(byId['azithromycin-250']).toContain('ZITHROMAX');
  expect(byId['semaglutide']).toContain('RYBELSUS');
});

test('no originator anywhere: the card says so, and names no product', async ({ page, context }) => {
  await routePage(context);
  await openRecord(page, 'paracetamol');
  const blocks = await allRefBlocks(page);
  const byId = Object.fromEntries(blocks.map((b) => [b.id, plain(b.html)]));
  // the originator brand at 200 mg is a capsule in every register checked
  expect(byId['celecoxib-200-tablet']).toContain('none found');
  expect(byId['celecoxib-200-tablet']).not.toContain('Reference product outside Egypt');
  // colecalciferol has no originator listing at 1,000 IU
  expect(byId['vitamind3']).toContain('Reference product: not established');
  expect(byId['vitamind3']).toContain('nothing else is put in its place');
  expect(byId['vitamind3']).not.toContain('Reference product outside Egypt');
});

// ---------------------------------------------------------------------------
// claims this suite cannot test, and why
// ---------------------------------------------------------------------------
//
// The About page, after the corrections, says:
//
//   * "There is no promised reply time, and nothing here is a support desk."
//     A promise of absence. There is no behaviour to assert: nothing in the page
//     could make a reply time appear. Left untested deliberately.
//
//   * "The owner view ... signing in there reads the questions people leave, and
//     nothing else."
//     The first half is tested above (the rules and the sign-in). "And nothing
//     else" is a claim about what the owner's token is used for across the whole
//     page; the only way to check it is to read every call that uses ownerToken()
//     and every rule that accepts an owner read. A test that drove the owner
//     sign-in would need the owner's password, which this suite must not hold.
//
//   * "It is not validated software, it carries no audit certification and no
//     regulatory approval."
//     A disclaimer, not a promise about behaviour.
//
// The help page also says "This message goes to the person who maintains this
// tool, who answers when he can." The send is tested; "who answers when he can"
// is about a person, not the page.

// ---------------------------------------------------------------------------
// the trial manager
// ---------------------------------------------------------------------------

// A trial is a record of one batch. Three things about it are promises, and each
// is tested here by doing the thing and reading what the page did:
//
//   * a saved trial is known by an id that does not move, carries the version of
//     the composition it was run on, and the batch size, the operator and the
//     reader's own conclusion - and none of those four is uploaded, because the
//     rules cap a trial document at the nineteen keys cfPayload sends;
//   * two saved trials can be read side by side, and every value in the
//     comparison says which trial it came from;
//   * a trial saved before any of this existed opens with what it recorded and
//     with the fields it never had left empty, not filled in after the fact.

const SEED_OLD_GEL = {
  n: 1,
  batch: [{ name: 'Aescin', pct: 1 }, { name: 'Diethylamine salicylate', pct: 5 }],
  gelFormed: 'no', ph: 5.2, visc: 1200, spindle: 'RV sp 6', speed: 20, temp: 25,
  appearance: 'hazy', separation: 'no', notes: 'stayed liquid at pH 5.2',
  savedAt: '2026-12-23 09:14 (+02:00 local)',
  result: {
    status: 'evaluated', missing: [],
    verdicts: [{ state: 'survives', text: 'The batch was never brought to the target pH.', basis: 'doc', cite: 'Measured pH 5.20.' }],
    next: null,
  },
  cloud: 'local',
};

async function openTrialsTab(page, id) {
  await openRecord(page, id);
  await page.locator('#card .secbar .secbtn:text-is("Trials")').click();
  await expect(card(page).locator('[data-trialentry]').first()).toBeVisible();
}

test.describe('the trial manager', () => {
  test('a saved trial keeps its id, the composition it was run on and its batch, and none of it is uploaded', async ({
    page,
    context,
  }) => {
    const writes = [];
    await routePage(context, {
      on: async (url, route) => {
        if (await ANSWER_SIGN_IN(url, route)) return true;
        if (url.includes('firestore.googleapis.com') && route.request().method() === 'POST') {
          writes.push(route.request().postData() || '');
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ name: 'projects/test/databases/(default)/documents/trials/t1' }),
          });
          return true;
        }
        return false;
      },
    });

    await openTrialsTab(page, 'azithromycin');
    const entry = card(page).locator('[data-trialentry]').first();
    await entry.locator('input.tin.rd').first().fill('12.5');
    await entry.locator('#t_batchqty').fill('500');
    await entry.locator('#t_batchunit').selectOption('g');
    await entry.locator('#t_operator').fill('R. Farouk');
    await entry.locator('#t_conclusion').fill('One reading, one batch.');
    await entry.locator('#t_confirm').check();
    await entry.locator('[data-trialsave]').click();

    await expect
      .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('veraform.trials.v1') || '{}').azithromycin.length))
      .toBeGreaterThan(0);
    const saved = await page.evaluate(
      () => JSON.parse(localStorage.getItem('veraform.trials.v1')).azithromycin.slice(-1)[0],
    );
    expect(saved.trialId, 'the trial was saved with no id of its own').toMatch(/^T-/);
    expect(saved.formulaAtTrial && saved.formulaAtTrial.v, 'no formula version was recorded').toMatch(/^f-[0-9a-f]{8}$/);
    expect((saved.formulaAtTrial.rows || []).length, 'the composition was not copied into the trial').toBeGreaterThan(0);
    expect(saved.batchQty).toBe(500);
    expect(saved.batchUnit).toBe('g');
    expect(saved.operator).toBe('R. Farouk');
    expect(saved.conclusion).toBe('One reading, one batch.');

    // the manager prints the id it was saved under
    await expect(card(page).locator('[data-trialmgr]')).toContainText(saved.trialId);

    // and none of the four reaches the database
    await expect.poll(() => writes.length).toBeGreaterThan(0);
    const fields = firestoreFields(writes[0]);
    for (const forbidden of ['trialId', 'formulaAtTrial', 'batchQty', 'batchUnit', 'operator', 'conclusion']) {
      expect(fields, `the trial upload carries a "${forbidden}" field`).not.toContain(forbidden);
    }
    expect(writes[0]).not.toContain('R. Farouk');
    expect(writes[0]).not.toContain('One reading, one batch.');
  });

  test('two saved trials are compared, and every value says which trial it came from', async ({ page, context }) => {
    await routePage(context);
    const trials = [
      {
        n: 1, id: 'e-testone-aaaa', savedAt: '2026-12-29 10:00 (+02:00 local)',
        batch: [{ name: 'Azithromycin dihydrate', pct: 66.2 }],
        readings: [{ test: 'Dissolution, single (30 min)', limit: 'Q 80%', value: 88, verdict: 'pass' }],
        result: { status: 'readings', readings: [{ test: 'Dissolution, single (30 min)', limit: 'Q 80%', value: 88, verdict: 'pass' }], judged: [], outside: [], verdicts: [] },
        cloud: 'local',
      },
      {
        n: 2, id: 'e-testtwo-bbbb', savedAt: '2026-12-30 10:00 (+02:00 local)',
        batch: [{ name: 'Azithromycin dihydrate', pct: 66.2 }],
        readings: [{ test: 'Dissolution, single (30 min)', limit: 'Q 80%', value: 71, verdict: 'fail' }],
        result: { status: 'readings', readings: [{ test: 'Dissolution, single (30 min)', limit: 'Q 80%', value: 71, verdict: 'fail' }], judged: [], outside: [], verdicts: [] },
        cloud: 'local',
      },
    ];
    await page.goto(`${BASE_URL}${APP}`);
    await page.evaluate((t) => {
      localStorage.setItem('veraform.trials.v1', JSON.stringify({ azithromycin: t }));
    }, trials);

    await openTrialsTab(page, 'azithromycin');
    const picks = card(page).locator('[data-cmp-pick]');
    await expect(picks).toHaveCount(2);
    await picks.nth(0).check();
    await picks.nth(1).check();
    await card(page).locator('[data-cmp-run]').click();

    const cmp = card(page).locator('[data-cmpout]');
    await expect(cmp).toBeVisible();
    await expect(cmp).toContainText('T-testone-aaaa');
    await expect(cmp).toContainText('T-testtwo-bbbb');
    await expect(cmp).toContainText('88');
    await expect(cmp).toContainText('71');
    // the suggestion is labelled as one
    await expect(cmp.locator('[data-suggestion]')).toContainText(/suggestion, not a finding/i);
  });

  test('a trial saved before the manager existed opens with what it recorded and nothing filled in', async ({
    page,
    context,
  }) => {
    await routePage(context);
    await page.goto(`${BASE_URL}${APP}`);
    await page.evaluate((e) => {
      localStorage.setItem('veraform.trials.v1', JSON.stringify({ 'aescin-deas-gel': [e] }));
    }, SEED_OLD_GEL);

    await openTrialsTab(page, 'aescin-deas-gel');
    await card(page).locator('.tmgrdet > summary').first().click();
    const row = card(page).locator('[data-trialrow]').first();
    await expect(row).toContainText('Trial ID');
    // the id is derived from the entry, and it is there
    await expect(row.locator('.tid')).toHaveText(/^T-[0-9a-f]{8}$/);
    // the fields the entry never had say so, and are not invented
    await expect(row).toContainText('saved before the manager existed');
    // and the entry prints the line it printed when it was saved
    await expect(row).toContainText('pH 5.2');
    await expect(row).toContainText('gel did not form');
    await expect(row).toContainText('hazy');
  });
});

// ---------------------------------------------------------------------------
// the versions of one composition
// ---------------------------------------------------------------------------

// A record carries one composition at a time; a saved trial carries the copy it
// was run on. Comparing those is the other half of item 8, and four promises are
// tested here by doing the thing and reading what the page did:
//
//   * the composition the record carries now and the copy a trial was run on are
//     set side by side, and the rows that moved, appeared or went are marked;
//   * the comparison reads stored data on both sides - the record's own
//     composition is not rewritten by looking at it, and no new figure is
//     printed;
//   * a trial saved before the tool copied the composition into a trial reads as
//     "not recorded" on every row, and is never treated as equal;
//   * the sentence that names a next variable is labelled a recommendation and
//     carries the reason it is being made.

const VER_RECORD = 'paracetamol';

// The trial seeds are built from the record's own composition as the page holds
// it, so the comparison is against real rows rather than a fixture that could
// drift away from the record it claims to be about.
async function seedVersionTrials(page) {
  await page.goto(`${BASE_URL}${APP}#api=${VER_RECORD}`);
  await expect(card(page)).toBeVisible();
  await page.evaluate((id) => {
    const rec = (window.DATA || []).find((x) => x.id === id);
    const rows = ((rec && rec.formula) || []).map((r) => ({
      name: String(r[0]),
      pct: r[2] == null ? null : Number(r[2]),
    }));
    const snap = rows
      .filter((r) => r.name !== 'Copovidone (Kollidon VA 64)')
      .map((r) => (r.name.indexOf('Microcrystalline') === 0 ? { name: r.name, pct: 22 } : r));
    snap.push({ name: 'Pregelatinised starch', pct: 3.5 });
    const readings = [{ test: 'Dissolution, single (30 min)', limit: 'Q 80%', value: 88, verdict: 'pass' }];
    const t1 = {
      n: 1,
      id: 'e-verone-aaaa',
      trialId: 'T-verone-aaaa',
      savedAt: '2026-12-28 10:12 (+02:00 local)',
      formulaAtTrial: { v: 'f-1a2b3c4d', rows: snap },
      batch: snap,
      readings,
      result: { status: 'readings', readings, judged: ['Dissolution, single (30 min)'], outside: [], verdicts: [] },
      cloud: 'local',
    };
    const t2 = {
      n: 2,
      id: 'e-vertwo-bbbb',
      trialId: 'T-vertwo-bbbb',
      savedAt: '2026-12-23 09:40 (+02:00 local)',
      readings,
      result: { status: 'readings', readings, judged: ['Dissolution, single (30 min)'], outside: [], verdicts: [] },
      cloud: 'local',
    };
    localStorage.setItem('veraform.trials.v1', JSON.stringify({ [id]: [t1, t2] }));
  }, VER_RECORD);
}

test.describe('the versions of one composition', () => {
  test('the record now and the copy a trial was run on are compared row by row, and the rows that moved are marked', async ({
    page,
    context,
  }) => {
    await routePage(context);
    await seedVersionTrials(page);
    await openTrialsTab(page, VER_RECORD);

    // the record's own composition, before anything is compared
    const before = await page.evaluate(
      (id) => JSON.stringify(((window.DATA || []).find((x) => x.id === id) || {}).formula || []),
      VER_RECORD,
    );

    await card(page).locator('.tmgrdet > summary').first().click();
    await card(page).locator('[data-vsnow="T-verone-aaaa"]').click();

    const block = card(page).locator('[data-verout] [data-vercmp]');
    await expect(block).toBeVisible();
    await expect(block).toContainText('Versions of this composition');

    // one row per component, and the three kinds of change are each marked
    const moved = block.locator('[data-verrow]', { hasText: 'Microcrystalline cellulose' }).first();
    await expect(moved).toHaveClass(/vchg/);
    await expect(moved).toContainText('19.57%');
    await expect(moved).toContainText('22.00%');
    await expect(moved.locator('.vtag')).toHaveText(/moved/i);

    const went = block.locator('[data-verrow]', { hasText: 'Copovidone (Kollidon VA 64)' }).first();
    await expect(went).toHaveClass(/vchg/);
    await expect(went.locator('.vtag')).toHaveText(/went/i);

    const appeared = block.locator('[data-verrow]', { hasText: 'Pregelatinised starch' }).first();
    await expect(appeared).toHaveClass(/vchg/);
    await expect(appeared.locator('.vtag')).toHaveText(/appeared/i);

    // a row that did not move is not marked
    const same = block.locator('[data-verrow]', { hasText: 'Magnesium stearate' }).first();
    await expect(same).not.toHaveClass(/vchg/);

    // the change is also said in words, with both stored levels and no computed
    // distance between them
    const changes = block.locator('[data-verchange]');
    await expect(changes).toHaveCount(3);
    await expect(changes.first()).toContainText('19.57%');
    await expect(changes.first()).toContainText('22.00%');

    // the next variable is labelled a recommendation and says why
    const rec = block.locator('[data-recommendation]');
    await expect(rec).toContainText(/recommendation, not a finding/i);
    await expect(rec).toContainText(/change one level at a time|change only/i);
    await expect(rec.locator('[data-why]')).toContainText(/why this is suggested/i);

    // and looking at the comparison changed nothing on the record
    const after = await page.evaluate(
      (id) => JSON.stringify(((window.DATA || []).find((x) => x.id === id) || {}).formula || []),
      VER_RECORD,
    );
    expect(after, 'the comparison rewrote the record it was reading').toBe(before);
  });

  test('two trials and the record are compared as three versions', async ({ page, context }) => {
    await routePage(context);
    await seedVersionTrials(page);
    await openTrialsTab(page, VER_RECORD);

    const picks = card(page).locator('[data-cmp-pick]');
    await expect(picks).toHaveCount(2);
    await picks.nth(0).check();
    await picks.nth(1).check();
    await card(page).locator('[data-ver-run]').click();

    const block = card(page).locator('[data-verout] [data-vercmp]');
    await expect(block).toBeVisible();
    await expect(block.locator('.vverhead')).toContainText('The record now');
    await expect(block.locator('.vverhead')).toContainText('Trial 1');
    await expect(block.locator('.vverhead')).toContainText('Trial 2');
    // the third column carries no composition, and says so in its own head
    await expect(block.locator('.vverhead')).toContainText('composition not recorded with this trial');
  });

  test('a trial with no composition snapshot reads as not recorded, and is not compared as equal', async ({
    page,
    context,
  }) => {
    await routePage(context);
    await seedVersionTrials(page);
    await openTrialsTab(page, VER_RECORD);

    await card(page).locator('.tmgrdet > summary').nth(1).click();
    await card(page).locator('[data-vsnow="T-vertwo-bbbb"]').click();

    const block = card(page).locator('[data-verout] [data-vercmp]');
    await expect(block).toBeVisible();
    // every row of that column reads as not recorded
    const rows = block.locator('[data-verrow]');
    const n = await rows.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      await expect(rows.nth(i)).toContainText('not recorded');
    }
    await expect(block).toContainText('composition not recorded with this trial');
    // it is not called unchanged, and no level is claimed to be the same
    await expect(block).not.toContainText('At the same level in every version');
    await expect(block.locator('[data-verchange]')).toHaveCount(0);
    // and no next variable is recommended from a comparison with one side
    const rec = block.locator('[data-recommendation]');
    await expect(rec).toContainText(/recommendation, not a finding/i);
    await expect(rec).toContainText(/only one version here carries a composition/i);
    await expect(rec.locator('[data-why]')).toContainText(/why this is suggested/i);
  });
});
