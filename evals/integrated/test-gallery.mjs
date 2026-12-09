import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve,join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const [app,gallery,out]=process.argv.slice(2);
const require=createRequire(join(resolve(app),'package.json'));
const {chromium}=require('@playwright/test');
const browser=await chromium.launch();
const result={pairs:0,states:0,imageLoads:0,unavailableSides:0};
try{
 const page=await browser.newPage({viewport:{width:1280,height:950}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(pathToFileURL(resolve(gallery,'index.html')).href);
 for(const brief of ['recruitment','editorial']){
  await page.selectOption('#brief',brief);
  for(let i=0;i<6;i++){
   await page.selectOption('#pair',String(i));result.pairs++;
   for(const width of ['320','768','1440']){
    await page.selectOption('#width',width);
    for(const state of ['opening','detail']){
     await page.selectOption('#state',state);result.states++;
     for(const fig of await page.locator('#views figure').all()){
      const img=fig.locator('img');
      if(await img.count()){
       await img.evaluate(i=>i.decode());assert.equal(await img.evaluate(i=>i.naturalWidth),Number(width));
       result.imageLoads++;
      }else{assert.match(await fig.innerText(),/unavailable/);result.unavailableSides++}
     }
    }
   }
  }
 }
 for(const i of [0,1,2,3])await page.selectOption('#q'+i,'Insufficient evidence');
 await page.fill('#reason','Temporary automated persistence check.');
 await page.getByText('Save this pair',{exact:true}).click();
 assert.match(await page.locator('#message').innerText(),/Saved/);
 const download=page.waitForEvent('download');await page.locator('#export').click();
 assert.equal((await download).suggestedFilename(),'interface-reviews.json');
 await page.reload();await page.selectOption('#brief','editorial');await page.selectOption('#pair','5');
 assert.equal(await page.inputValue('#reason'),'Temporary automated persistence check.');
 await page.setViewportSize({width:320,height:800});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
 assert.deepEqual(errors,[]);
 result.savedAndReloaded=true;result.exported=true;result.mobileReflow=true;result.errors=errors;
 result.testContext='Disposable Chromium storage. No test ballot is retained.';
}finally{await browser.close()}
writeFileSync(out,JSON.stringify(result,null,2)+'\n');
