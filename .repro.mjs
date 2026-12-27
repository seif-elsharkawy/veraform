import { chromium } from 'playwright';
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const p = await c.newPage();
const errs = [];
p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
await p.goto('http://127.0.0.1:8857/index.html#api=paracetamol', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(2600);
const state = async (tag) => {
  const r = await p.evaluate(() => ({
    tw: !!document.querySelector('#twToggle'),
    dose: !!document.querySelector('#dose'),
    ctlKids: document.getElementById('controls').childElementCount,
    bandKids: (document.querySelector('.ctlband') || { childElementCount: null }).childElementCount,
    doseInBand: !!(document.querySelector('.ctlband #dose'))
  }));
  console.log(tag, JSON.stringify(r));
};
await state('initial');
await p.click('#twToggle').catch(e => console.log('click err', String(e).slice(0, 80)));
await p.waitForTimeout(700);
await state('after toggle');
await p.fill('#dose', '800').catch(e => console.log('fill800 err', String(e).slice(0, 80)));
await p.waitForTimeout(900);
await state('after 800');
await p.fill('#dose', '500').catch(e => console.log('fill500 err', String(e).slice(0, 120)));
await p.waitForTimeout(900);
await state('after 500');
console.log('errors', JSON.stringify(errs));
await c.close(); await b.close();
