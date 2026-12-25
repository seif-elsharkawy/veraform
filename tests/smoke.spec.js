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
const TABS = [
  'Composition',
  'Risk Assessment',
  'Calculation & Traceability',
  'Development Trials',
  'References & Source Records',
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
const compositionTable = (page) =>
  card(page).locator('.mdpanel[data-tab="Composition"] table.mbt').first();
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
  await expect(cells(page)).toHaveCount(4);
  await expect(cells(page).nth(0)).toContainText('71.43%');
  await expect(cells(page).nth(1)).toContainText('700 mg');
  await expect(cells(page).nth(2)).toContainText('500 mg');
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

  // Another dose: the refusal, and no composition table at all.
  await page.locator('#twToggle').click();
  const dose = page.locator('#dose');
  await expect(dose).toBeVisible();
  await dose.fill('800');

  await expect(refusal(page)).toBeVisible();
  await expect(refusal(page)).toContainText('800 mg');
  await expect(refusal(page)).toContainText('500 mg');
  await expect(card(page).locator('table.mbt')).toHaveCount(0);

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
  await expect(card(page).locator('table.mbt')).toHaveCount(0);

  // The same link at the record's own dose draws the table. A fresh load,
  // because editing only the hash of the page already open is not a load.
  await page.goto('about:blank');
  await page.goto(`${APP}#api=paracetamol&dose=500`);
  await expect(refusal(page)).toHaveCount(0);
  await expect(compositionTable(page)).toBeVisible();
});

test('the four head numbers agree: drug load is the active mass over the weight', async ({
  page,
}) => {
  // At the record's own dose the drug load the head prints is the active mass
  // divided by the weight beside it. A tile that keeps an older figure, or a
  // weight that no longer matches the mass, shows up here as a gap.
  const SAMPLE = [
    'paracetamol',
    'metformin',
    'ibuprofen',
    'celecoxib-200-tablet',
    'lacosamide-sr',
    'letrozole',
    'omeprazole', // capsule: the second cell is the fill mass
    'doxycycline',
  ];

  for (const id of SAMPLE) {
    await openRecord(page, id);
    await expect(cells(page)).toHaveCount(4);

    const { drugLoad, weight, activeMass, total } = await headNumbers(page);
    const load = numberOf(drugLoad);
    const mass = numberOf(activeMass);
    const weightMg = numberOf(weight);

    expect(Number.isFinite(load), `${id}: drug load reads "${drugLoad}"`).toBe(true);
    expect(Number.isFinite(mass), `${id}: active mass reads "${activeMass}"`).toBe(true);
    expect(Number.isFinite(weightMg), `${id}: weight reads "${weight}"`).toBe(true);
    expect(weightMg, `${id}: weight must be positive`).toBeGreaterThan(0);
    expect(numberOf(total), `${id}: total reads "${total}"`).toBeGreaterThan(0);

    // The printed drug load is the record's own percentage column rounded row
    // by row, so it can sit up to a tenth of a point from the two masses; a
    // figure that is stale or computed from another weight is far further off.
    const fromMasses = (mass / weightMg) * 100;
    expect(
      Math.abs(load - fromMasses),
      `${id}: drug load ${load}% but ${activeMass} / ${weight} = ${fromMasses.toFixed(2)}%`,
    ).toBeLessThanOrEqual(0.1);
  }

  // The record this suite was written around prints the ratio exactly.
  await openRecord(page, 'paracetamol');
  const { drugLoad, weight, activeMass } = await headNumbers(page);
  expect(numberOf(drugLoad)).toBeCloseTo((numberOf(activeMass) / numberOf(weight)) * 100, 2);
});

test('all five section tabs open and show content', async ({ page }) => {
  await openRecord(page, 'paracetamol');

  const buttons = card(page).locator('.secbar .secbtn');
  await expect(buttons).toHaveCount(TABS.length);

  for (const name of TABS) {
    await card(page).locator(`.secbar .secbtn:text-is("${name}")`).click();
    const panel = card(page).locator(`.mdpanel[data-tab="${name}"]`);
    await expect(panel, `the ${name} tab did not open`).toBeVisible();
    await expect
      .poll(async () => (await panel.innerText()).trim().length, {
        message: `the ${name} tab opened empty`,
      })
      .toBeGreaterThan(200);
  }
});

test('a sample of records across the forms opens without refusal at its own dose', async ({
  page,
}) => {
  const SAMPLE = [
    { id: 'paracetamol', form: 'tablet' },
    { id: 'metformin', form: 'tablet' },
    { id: 'omeprazole', form: 'capsule' },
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

  // A capsule's weight tile is the fill mass, not a tablet weight.
  await openRecord(page, 'omeprazole');
  await expect(cells(page).nth(1)).toContainText(/fill mass/i);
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
