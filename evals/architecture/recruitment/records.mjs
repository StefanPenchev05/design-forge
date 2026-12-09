// Reads the supplied six records through the app's public controls after its declared build.
import {createRequire} from 'node:module';
import {resolve, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';

const [appArg, output] = process.argv.slice(2);
const app = resolve(appArg);
const require = createRequire(join(app, 'package.json'));
const {preview} = await import(pathToFileURL(require.resolve('vite')));
const {chromium} = require('@playwright/test');
const records = [
  ['Mira Calder','Design','Porto','Now','Audited ticket kiosks with six station staff.'],
  ['Jules Okafor','Engineering','Lyon','Later','Shipped offline sync for field tablets.'],
  ['Salma Idris','Research','Ghent','Now','Ran interviews in three transit depots.'],
  ['Leon Park','Design','Leeds','Later','Reworked transfer signage across two routes.'],
  ['Ren Ito','Engineering','Oslo','Now','Built a timetable validation tool.'],
  ['Alba Soria','Research','Vigo','Later','Mapped barriers at rural bus stops.'],
];
const server = await preview({root:app, configFile:false, preview:{host:'127.0.0.1', port:0}});
const browser = await chromium.launch();
const url = 'http://127.0.0.1:'+server.httpServer.address().port;
const results = [];
try {
  for (const width of [320,768,1440]) {
    const page = await browser.newPage({viewport:{width,height:width===320 ? 800 : 900},locale:'en-GB', timezoneId:'UTC',colorScheme:'light',deviceScaleFactor:1});
    page.setDefaultTimeout(2000);
    for (const [name,...facts] of records) {
      const row = {width,name};
      try {
        await page.goto(url);
        const search = page.getByRole('searchbox').or(page.getByRole('textbox',{name:/search/i})).first();
        await search.fill(name);
        const pattern = new RegExp(name, 'i');
        const matches = page.getByRole('button',{name:pattern}).or(page.getByRole('link',{name:pattern})).or(page.getByRole('tab',{name:pattern}));
        const candidates = [];
        for (const element of await matches.all()) {
          if (!(await element.isVisible())) continue;
          const accessible = await element.ariaSnapshot();
          if (!/add to|remove|shortlist|bookmark|save candidate/i.test(accessible)) candidates.push(element);
        }
        let opener = candidates[0];
        if (!opener) {
          const generic = page.getByRole('button',{name:/view profile|open profile|view details/i}).or(page.getByRole('link',{name:/view profile|view details/i}));
          if (await generic.count() === 1 && await generic.isVisible()) opener = generic;
        }
        if (opener) {
          await opener.focus();
          await opener.press('Enter');
        }
        const dialog = page.getByRole('dialog');
        const panel = await dialog.count() && await dialog.first().isVisible() ? dialog.first() : page.locator('main');
        const text = (await panel.innerText()).replace(/\s+/g,' ').toLowerCase();
        row.explicitDetailActivated = Boolean(opener);
        row.missing = [name,...facts].filter(fact=>!text.includes(fact.toLowerCase()));
        row.otherNames = records.filter(record=>record[0]!==name && text.includes(record[0].toLowerCase())).map(record=>record[0]);
      } catch (error) {
        row.unverified = String(error.message).split('\n').slice(0,2).join(' ');
      }
      results.push(row);
    }
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
  writeFileSync(output, JSON.stringify(results,null,2)+'\n');
}
