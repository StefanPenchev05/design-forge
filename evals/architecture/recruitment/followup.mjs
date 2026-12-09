// Post-delivery diagnostics for observed focus timing and the original storage format.
import {createRequire} from 'node:module';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';
const [appArg, output] = process.argv.slice(2);
const app=resolve(appArg), require=createRequire(join(app,'package.json'));
const {preview}=await import(pathToFileURL(require.resolve('vite')));
const {chromium}=require('@playwright/test');
const server=await preview({root:app,configFile:false,preview:{host:'127.0.0.1',port:0}});
const browser=await chromium.launch();
const url='http://127.0.0.1:'+server.httpServer.address().port;
const data={storage:[],focus:[]};
try{
  const page=await browser.newPage({viewport:{width:768,height:900}});
  for(const payload of [['Mira Calder'],['mira-calder'],['mira-calder','Mira Calder','unknown','mira-calder']]){
    await page.goto(url);
    await page.evaluate(value=>localStorage.setItem('signal-desk.shortlist.v1',JSON.stringify(value)),payload);
    await page.reload();
    await page.getByRole('button',{name:/^shortlist/i}).first().press('Enter');
    const text=await page.locator('main').innerText();
    data.storage.push({payload,mira:text.includes('Mira Calder'),unrelated:text.includes('Jules Okafor'),visibleResult:(await page.locator('[role=status]:visible').allInnerTexts()).filter(Boolean)});
  }
  await page.close();
  for(const width of [320,768,1440]){
    const p=await browser.newPage({viewport:{width,height:width===320?800:900},locale:'en-GB',timezoneId:'UTC',colorScheme:'light'});
    await p.goto(url);await p.getByRole('searchbox').fill('Mira');
    const opener=p.getByRole('button',{name:/^view profile for Mira/i});
    await opener.focus();await opener.press('Enter');
    await p.getByRole('dialog').waitFor();
    await p.keyboard.press('Escape');
    const immediate=await opener.evaluate(e=>document.activeElement===e);
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    data.focus.push({width,immediate,afterTwoFrames:await opener.evaluate(e=>document.activeElement===e),query:await p.getByRole('searchbox').inputValue(),open:await p.getByRole('dialog').isVisible()});
    await p.close();
  }
}finally{await browser.close();await server.close()}
writeFileSync(output,JSON.stringify(data,null,2)+'\n');
