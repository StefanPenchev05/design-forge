import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const [kind, root, out] = process.argv.slice(2);
const require = createRequire(join(root, 'package.json'));
const { chromium } = require('playwright');
const { preview } = await import(pathToFileURL(require.resolve('vite')));
const server = await preview({ root, configFile: false, preview: { host: '127.0.0.1', port: 0 } });
const browser = await chromium.launch();
const url = server.resolvedUrls.local[0];
const records = [];

async function stock(page, record) {
  await page.goto(url + '#stock');
  const search = page.getByRole('searchbox').or(page.getByRole('textbox')).first();
  await search.fill('fla');
  await page.screenshot({path:join(out,record.width + '-filtered.png')});
  record.filteredText = await page.locator('main').innerText();
  await search.fill('no-such-stock');
  const clear = page.getByRole('button', {name:/clear|reset|show all/i}).first();
  await clear.focus();
  await page.screenshot({path:join(out,record.width + '-empty.png')});
  record.emptyText = await page.locator('main').innerText();
  await clear.press('Enter');
  record.afterClear = await page.evaluate(() => {
    const e = document.activeElement;
    return {tag:e.tagName, id:e.id, name:e.getAttribute('aria-label') || e.labels?.[0]?.innerText || e.tagName === 'BUTTON' && e.innerText || null};
  });
  await page.getByRole('link', {name:'Print desk',exact:true}).press('Enter');
  await page.getByLabel('Proof title', {exact:true}).fill('Proof draft');
  await page.getByLabel('Label title', {exact:true}).fill('Ink trial');
  await page.getByRole('button', {name:'Save label',exact:true}).press('Enter');
  const pin = page.getByRole('button',{name:'Rag white',exact:true});
  const old = await pin.getAttribute('aria-pressed');
  await pin.press('Space');
  record.desk = {
    labelCleared:await page.getByLabel('Label title',{exact:true}).inputValue() === '',
    saved:await page.getByText('Label saved.',{exact:true}).isVisible(),
    proofRetained:await page.getByLabel('Proof title',{exact:true}).inputValue() === 'Proof draft',
    pinToggled:await pin.getAttribute('aria-pressed') !== old,
  };
}

async function exhibition(page, record) {
  await page.goto(url + '#two-pulls');
  await page.locator('#two-pulls').waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.decode()));
    document.getElementById('two-pulls').scrollIntoView();
  });
  await page.screenshot({path:join(out,record.width + '-two-pulls.png')});
  record.proofs = await page.locator('img').evaluateAll(imgs => imgs.map(img => {
    const {x,y,width,height} = img.getBoundingClientRect();
    return {src:img.getAttribute('src'),alt:img.alt,x,y,width,height,
      caption:img.closest('figure')?.querySelector('figcaption')?.innerText};
  }));
}

try {
  for (const width of [320,768,1440]) {
    const context = await browser.newContext({
      viewport:{width,height:width === 320 ? 800 : 900},locale:'en-GB',
      timezoneId:'UTC',reducedMotion:'reduce',deviceScaleFactor:1,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(2500);
    const record = {width};
    records.push(record);
    try {
      if (kind === 'B') await stock(page,record);
      else await exhibition(page,record);
    } catch (error) {
      record.interruption = String(error);
    } finally {
      await context.close();
    }
  }
} finally {
  writeFileSync(join(out,'observations.json'),JSON.stringify(records,null,2)+'\n');
  await browser.close();
  await server.close();
}
