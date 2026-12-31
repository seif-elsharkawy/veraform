// Smoke tests for the built page.
//
// These assert behaviour, not appearance: the numbers a card prints, whether a
// refusal fires, whether the tabs open, whether anything threw. They run
// against index.html as committed, so a build that breaks the page fails the
// push instead of the reader.
//
// Two other origins are blocked in every test: Firebase, which serves the live
// copy of the records, and the Cloudflare Worker that allocates the percentage
// column. Neither accepts any origin but the published site, and both would
// make a run depend on what the database holds today rather than on the file
// under test. With them blocked the page falls back the way it does for an
// offline reader, and the figures on screen are the ones in the repository.

const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const APP_ORIGIN = new URL(BASE_URL).origin;
const APP = '/index.html';

// The five tabs a full record carries, in the order the card draws them.
// It was four until the finished-product tests moved out of the references tab
// into a tab of their own, and six before that, until the landing page merged
// Calculation & Traceability into the record's own arithmetic. The count is
// still asserted exactly, so a tab that goes missing, or a sixth that appears
// unannounced, fails here rather than being noticed by a reader.
// The label the bar prints, and the panel it opens. The two differ for three of
// the five: the bar was shortened when the page became a one-line header, and
// the panels kept their own names.
const TABS = [
  { label: 'Composition', panel: 'Composition' },
  // the calculation blocks left Composition for their own tab: the mass balance
  // and the steps that reach it are what a reader opens the card to check
  { label: 'Calculation & trace', panel: 'Calculation & Traceability' },
  { label: 'Risk assessment', panel: 'Risk Assessment' },
  { label: 'Trials', panel: 'Development Trials' },
  { label: 'Finished-product tests', panel: 'Finished-product tests' },
  // the product and market information left Composition for its own tab
  { label: 'Properties', panel: 'Properties' },
  { label: 'Sources', panel: 'References & Source Records' },
];

function watch(page) {
  const consoleErrors = [];
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(String((e && e.message) || e)));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const from = (m.location() && m.location().url) || '';
    // A request to another origin that the harness blocked is not the page's
    // own error; anything the page itself reports is.
    if (from && !from.startsWith(APP_ORIGIN)) return;
    consoleErrors.push(from ? `${m.text()}  [${from}]` : m.text());
  });
  return { consoleErrors, pageErrors };
}

const card = (page) => page.locator('#card .card');
const cells = (page) => card(page).locator('.sumcell');
const compositionTables = (page) =>
  card(page).locator('.mdpanel[data-tab="Composition"] table.mbt');
const compositionTable = (page) => compositionTables(page).first();
const refusal = (page) => card(page).locator('[data-doserefused]');

async function openRecord(page, id) {
  await page.goto(`${APP}#api=${id}`);
  await expect(card(page)).toBeVisible();
}

// "71.43%" -> 71.43, "700 mg" -> 700
function numberOf(text) {
  const m = String(text).replace(/\s+/g, ' ').match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : NaN;
}

async function headNumbers(page) {
  const read = async (i) => (await cells(page).nth(i).innerText()).replace(/\s+/g, ' ').trim();
  const [drugLoad, weight, activeMass, total] = [
    await read(0),
    await read(1),
    await read(2),
    await read(3),
  ];
  return { drugLoad, weight, activeMass, total };
}

test.beforeEach(async ({ context }) => {
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(APP_ORIGIN)) return route.continue();
    return route.abort();
  });
});

test('a record card opens at its own dose and prints its composition table', async ({ page }) => {
  await page.goto(APP);
  await page.locator('button.idxrow[data-id="paracetamol"]').click();

  await expect(card(page).locator('h2')).toContainText('Paracetamol');
  // The four tiles the head carries now: the batch basis, the record's own
  // total actives, what the printed rows add up to, and the excipient count.
  // The old head printed drug load, weight, active mass and total; the landing
  // page replaced those four with these four.
  await expect(cells(page)).toHaveCount(4);
  await expect(cells(page).nth(0)).toContainText(/batch basis/i);
  await expect(cells(page).nth(1)).toContainText('71.43%');
  await expect(cells(page).nth(1)).toContainText(/total actives/i);
  await expect(cells(page).nth(2)).toContainText(/rows add up to/i);
  await expect(cells(page).nth(3)).toContainText(/excipient levels/i);
  await expect(refusal(page)).toHaveCount(0);

  const table = compositionTable(page);
  await expect(table).toBeVisible();
  // header row + 12 component rows + the total row
  await expect(table.locator('tr')).toHaveCount(14);
  await expect(table.locator('tbody tr').first()).toContainText('Paracetamol, crystalline');
  await expect(table.locator('tbody tr').first()).toContainText('500');
  await expect(table.locator('tr').last()).toContainText('Total');
  await expect(table.locator('tr').last()).toContainText('700');
});

test('a published record refuses another dose, and prints its table at its own dose', async ({
  page,
}) => {
  await openRecord(page, 'paracetamol');

  // The record's own dose draws the document's table.
  await expect(compositionTable(page)).toBeVisible();
  await expect(refusal(page)).toHaveCount(0);

  // Another dose: the refusal, and no composition table at all. The dose field
  // is in the four-cell row and always editable; it used to sit behind a toggle.
  const dose = page.locator('#dose');
  await expect(dose).toBeVisible();
  await dose.fill('800');

  await expect(refusal(page)).toBeVisible();
  await expect(refusal(page)).toContainText('800 mg');
  await expect(refusal(page)).toContainText('500 mg');
  // the composition table, not every table in the card: the finished-product
  // tests tab draws a table of its own and a refusal has nothing to say about it
  await expect(compositionTables(page)).toHaveCount(0);

  // Back to the record's own dose: the table returns, whole.
  await dose.fill('500');
  await expect(refusal(page)).toHaveCount(0);
  await expect(compositionTable(page)).toBeVisible();
  await expect(compositionTable(page).locator('tr')).toHaveCount(14);
});

test('a deep link to another dose refuses on first paint, without a render', async ({ page }) => {
  await page.goto(`${APP}#api=paracetamol&dose=800`);

  // No click, no key, no reload: the first paint has to carry the refusal.
  await expect(refusal(page)).toBeVisible();
  await expect(refusal(page)).toContainText('800 mg');
  await expect(compositionTables(page)).toHaveCount(0);

  // The same link at the record's own dose draws the table. A fresh load,
  // because editing only the hash of the page already open is not a load.
  await page.goto('about:blank');
  await page.goto(`${APP}#api=paracetamol&dose=500`);
  await expect(refusal(page)).toHaveCount(0);
  await expect(compositionTable(page)).toBeVisible();
});

test('the head tiles agree with the composition table underneath them', async ({ page }) => {
  // The head used to print drug load, weight and active mass, and this test
  // checked that the drug load was the active mass over the weight. The landing
  // page replaced those tiles with the record's own total actives and the sum
  // of the printed rows, so the same guard is now head against table: a tile
  // that keeps an older figure, or a table whose column no longer adds up to
  // what the head claims, shows up here as a gap.
  const SAMPLE = [
    'paracetamol',
    'metformin',
    'ibuprofen',
    'celecoxib-200-tablet',
    'lacosamide-sr',
    'letrozole',
    'omeprazole', // capsule, and a documented composition: skipped below by type, not by position
    'doxycycline',
  ];

  // A documented composition has no head tiles and no composition table by
  // design, so this test is not about it. It is selected out by the card type
  // the page holds, not by dropping it from the list: a formula record that
  // loses its head tiles still fails here.
  await page.goto(APP);
  const documented = await page.evaluate(() =>
    (window.DATA || []).filter((a) => a.kind === 'docgap').map((a) => a.id),
  );

  const columnSum = async (table, selector) =>
    table.locator(selector).evaluateAll((trs) =>
      trs
        .map((tr) => {
          const cell = tr.children[1];
          const m = (cell ? cell.innerText : '').match(/-?\d+(?:\.\d+)?/);
          return m ? Number(m[0]) : NaN;
        })
        .filter((n) => Number.isFinite(n))
        .reduce((a, b) => a + b, 0),
    );

  for (const id of SAMPLE.filter((x) => !documented.includes(x))) {
    await openRecord(page, id);
    await expect(cells(page)).toHaveCount(4);

    const totalActives = numberOf(await cells(page).nth(1).innerText());
    const rowsAddUp = numberOf(await cells(page).nth(2).innerText());
    expect(Number.isFinite(totalActives), `${id}: total actives tile reads "${await cells(page).nth(1).innerText()}"`).toBe(true);
    expect(Number.isFinite(rowsAddUp), `${id}: rows tile reads "${await cells(page).nth(2).innerText()}"`).toBe(true);
    expect(totalActives, `${id}: total actives must be positive`).toBeGreaterThan(0);

    const table = compositionTable(page);
    await expect(table, `${id}: no composition table to check the head against`).toBeVisible();
    const all = await columnSum(table, 'tbody tr.main');
    const actives = await columnSum(table, 'tbody tr.main.act');

    expect(
      Math.abs(rowsAddUp - all),
      `${id}: the head says the rows add up to ${rowsAddUp}%, the printed column sums to ${all.toFixed(2)}%`,
    ).toBeLessThanOrEqual(0.011);
    expect(
      Math.abs(totalActives - actives),
      `${id}: the head says ${totalActives}% total actives, the active rows print ${actives.toFixed(2)}%`,
    ).toBeLessThanOrEqual(0.011);
  }
});

test('all five section tabs open and show content', async ({ page }) => {
  await openRecord(page, 'paracetamol');

  const buttons = card(page).locator('.secbar .secbtn');
  await expect(buttons).toHaveCount(TABS.length);

  for (const { label, panel: panelName } of TABS) {
    await card(page).locator(`.secbar .secbtn:text-is("${label}")`).click();
    const panel = card(page).locator(`.mdpanel[data-tab="${panelName}"]`);
    await expect(panel, `the ${label} tab did not open`).toBeVisible();
    /* a tab must be substantial or say why it is empty: more than 200
       characters of textContent, or the absence line the card puts there when a
       record holds nothing for that tab. innerText is the wrong measure now that
       every tab is sections that open and close: a closed section's text is in
       the panel but not on screen. */
    await expect
      .poll(async () => {
        const len = (await panel.evaluate((el) => (el.textContent || ''))).trim().length;
        const says = await panel.locator('.mdsaid').count();
        return len > 200 || says > 0;
      }, { message: `the ${label} tab opened empty` })
      .toBe(true);
  }
});

// The gel is drawn by its own renderer, not by the composition one, so its
// finished-product tests block is placed by the tab builder rather than arriving
// in the card with the rest of the record. That path is where the sixth tab was
// dead: the click set the tab, the builder found nothing behind it and put the
// reader back on Composition, and the panel it then made carried no hidden
// attribute, so the six tests printed under every tab. A record drawn by its own
// renderer is the case the five-tab test above never met, because it opens
// paracetamol.
test('the sixth tab opens on a record drawn by its own renderer, and its panel stays in it', async ({
  page,
}) => {
  await openRecord(page, 'aescin-deas-gel');

  await expect(card(page).locator('.secbar .secbtn')).toHaveCount(TABS.length);

  const tests = card(page).locator('.mdpanel[data-tab="Finished-product tests"]');
  await expect(tests, 'the finished-product tests print before their tab is chosen').toBeHidden();

  for (const { label, panel: panelName } of TABS) {
    await card(page).locator(`.secbar .secbtn:text-is("${label}")`).click();
    /* a tab must be substantial or say why it is empty: more than 200
       characters, or the absence line this card puts there when a record holds
       nothing for that tab. Neither half alone is a test - "non-empty" passes a
       panel holding only its title, and "carries the line" lets every panel be
       empty - so the two together are the rule the card follows everywhere.
       textContent, not innerText: a closed section's text is in the panel but
       not in the rendered text. */
    await expect
      .poll(
        async () => {
          const panel = card(page).locator(`.mdpanel[data-tab="${panelName}"]`);
          const len = (await panel.evaluate((el) => (el.textContent || ''))).trim().length;
          const says = await panel.locator('.mdsaid').count();
          return len > 200 || says > 0;
        },
        { message: `the ${label} tab did not open` },
      )
      .toBe(true);
    if (panelName === 'Finished-product tests') await expect(tests).toBeVisible();
    else await expect(tests, `the six tests printed under the ${label} tab`).toBeHidden();
  }
});

// A record this tool does not build draws its own card, and the six tests were
// drawn into that card as well as into their tab. The loose copy sat at card
// level, where no panel claimed it: it printed under every tab, and on the
// printed sheet beside the open tab's own copy. The tab is the one place they
// belong, so the count is asserted exactly here, the way the tab count is
// asserted above.
test('the six tests print once, and only on their own tab, on a documented-composition record', async ({
  page,
}) => {
  await openRecord(page, 'omeprazole');

  // #card, not #card .card: the copy that leaked sat beside the card element,
  // inside the container the page renders into, where the sweep never looked
  const tests = page.locator('#card [data-tests]');
  await expect(tests).toHaveCount(1);
  await expect(tests, 'the six tests print before their tab is chosen').toBeHidden();

  await card(page).locator('.secbar .secbtn:text-is("Finished-product tests")').click();
  await expect(tests).toBeVisible();
  await expect(tests).toContainText('Six tests, always in this order');

  // the first tab on this record is labelled "Documented composition", not
  // "Composition": the label follows the record, the panel name does not
  for (const label of ['Risk assessment', 'Trials', 'Sources']) {
    await card(page).locator(`.secbar .secbtn:text-is("${label}")`).click();
    await expect(tests, `the six tests printed under the ${label} tab`).toBeHidden();
  }
});

test('a sample of records across the forms opens without refusal at its own dose', async ({
  page,
}) => {
  const SAMPLE = [
    { id: 'paracetamol', form: 'tablet' },
    { id: 'metformin', form: 'tablet' },
    { id: 'azithromycin-250', form: 'capsule' },
    { id: 'doxycycline', form: 'capsule' },
    { id: 'aescin-deas-gel', form: 'gel' },
  ];

  for (const { id, form } of SAMPLE) {
    await openRecord(page, id);
    await expect(refusal(page), `${id} (${form}) refused its own dose`).toHaveCount(0);
    await expect(card(page).locator('h2'), `${id} (${form}) has no card heading`).toBeVisible();
    await expect(
      compositionTable(page),
      `${id} (${form}) prints no composition table`,
    ).toBeVisible();
    await expect(compositionTable(page).locator('tbody tr')).not.toHaveCount(0);
  }

  // A capsule card has to present itself as a capsule. It used to be the weight
  // tile that carried this ("fill mass", not a tablet weight); the landing page
  // took the weight tile out of the head, so the form is asserted where it is
  // printed now: in the card's own heading, and nowhere as a tablet weight.
  await openRecord(page, 'azithromycin-250');
  await expect(card(page).locator('h2')).toContainText(/capsule/i);
  await expect(cells(page).nth(0)).toContainText(/batch basis/i);
});

test('a documented composition renders one card, no batch basis, and its gap', async ({
  page,
}) => {
  // The other shape. A documented composition is not a formula with holes in
  // it: it has one card, no head tiles, and an amounts table whose gap is
  // printed as words. This is also the assertion that catches a card rendered
  // inside a card, which is what the documented compositions did until today.
  // Two of them now: a capsule of pellets whose core is a percentage range, and
  // a tablet the label describes without weighing any of it. Both are checked,
  // because a shape asserted on one record is a shape the next one can miss.
  for (const id of ['omeprazole', 'amlodipine']) {
    await openRecord(page, id);
    await expect(page.locator('#card > .card'), `${id}: more than one card`).toHaveCount(1);
    await expect(page.locator('#card .card'), `${id}: more than one card`).toHaveCount(1);
    await expect(cells(page), `${id}: a documented composition grew head tiles`).toHaveCount(0);
    await expect(card(page).locator('h2')).toContainText(new RegExp(id, 'i'));
    await expect(
      card(page).locator('text=amount not published').first(),
      `${id}: the documented composition prints no row whose amount is the gap`,
    ).toBeVisible();
  }
});

test('nothing is thrown on load or when a record opens', async ({ page }) => {
  const { consoleErrors, pageErrors } = watch(page);

  await page.goto(APP);
  await expect(page.locator('button.idxrow[data-id="paracetamol"]')).toBeVisible();
  await page.locator('button.idxrow[data-id="paracetamol"]').click();
  await expect(card(page).locator('h2')).toBeVisible();

  // A capsule and the gel go down their own render paths.
  await openRecord(page, 'omeprazole');
  await expect(compositionTable(page)).toBeVisible();
  await openRecord(page, 'aescin-deas-gel');
  await expect(card(page).locator('h2')).toBeVisible();

  expect(pageErrors, `uncaught errors:\n${pageErrors.join('\n')}`).toEqual([]);
  expect(consoleErrors, `console errors:\n${consoleErrors.join('\n')}`).toEqual([]);
});

test('every number a card prints has an entry, and every entry is pointed at', async ({
  page,
}) => {
  // The reference list is rebuilt every time the card is numbered, and a card is
  // numbered more than once: the render numbers it, and the finished-tests fill
  // numbers it again because that panel is written after the first pass. A pass
  // that skipped the pointers an earlier pass had already numbered minted only
  // the new ones and replaced the card's list with those, so the earlier numbers
  // stayed on the card pointing at nothing - cefixime printed [7] to [16]
  // against a six-entry list, metformin [23] against eight. Nothing threw and
  // the card looked finished. refAudit is the rule that catches it, and this is
  // the record-by-record assertion that keeps it caught.
  test.slow();

  const audit = async () =>
    page.evaluate(() => {
      const host = document.querySelector('#card .card');
      if (!host || !window.refAudit) return null;
      const au = window.refAudit(host);
      return { ...au, attr: host.getAttribute('data-refaudit') };
    });

  await page.goto(APP);
  const ids = await page.evaluate(() =>
    Array.from(document.querySelectorAll('button.idxrow[data-id]')).map((b) =>
      b.getAttribute('data-id'),
    ),
  );
  expect(ids.length, 'no records on the landing page').toBeGreaterThan(40);

  for (const id of ids) {
    await openRecord(page, id);
    // The last pass is the one that counts: the panel that fills after the
    // first numbering replaces content, so the card is given a beat to settle
    // before it is read, and the read waits for the two sides to agree.
    let au = null;
    try {
      await page.waitForFunction(
        () => {
          const host = document.querySelector('#card .card');
          if (!host || !window.refAudit) return false;
          const a = window.refAudit(host);
          return a.listed > 0 && a.dangling.length === 0 && a.orphans.length === 0;
        },
        null,
        { timeout: 10000 },
      );
    } catch (e) {
      /* the assertion below reports what the card holds, which is more use than
         a bare timeout */
    }
    au = await audit();
    expect(au, `${id}: the card could not be read`).not.toBeNull();
    expect(au.listed, `${id}: the card prints no reference list`).toBeGreaterThan(0);
    expect(au.dangling, `${id}: numbers printed with no entry under them`).toEqual([]);
    expect(au.orphans, `${id}: entries nothing on the card points at`).toEqual([]);
    expect(au.attr, `${id}: the card still carries a failed audit mark`).toBeNull();
  }
});
