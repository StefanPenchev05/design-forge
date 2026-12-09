// Disambiguate accessible actions on the frozen recruitment outputs.
import {createRequire} from 'node:module';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';
const [rootArg, outArg]=process.argv.slice(2),root=resolve(rootArg),out=resolve(outArg);
const require=createRequire(join(root,'package.json'));
const {preview}=await import(pathToFileURL(require.resolve('vite')));
const {chromium}=require('@playwright/test');
const server=await preview({root,configFile:false,preview:{host:'127.0.0.1',port:0}});
const browser=await chromium.launch();
const url='http://127.0.0.1:'+server.httpServer.address().port;
const data=[];
try{for(const width of [320,768,1440]){
 const h=width===320?800:900,context=await browser.newContext({viewport:{width,height:h},locale:'en-GB',timezoneId:'UTC',colorScheme:'light',deviceScaleFactor:1});
 const page=await context.newPage();page.setDefaultTimeout(1800);
 const rec={width,checks:{},errors:[]};data.push(rec);
 page.on('pageerror',e=>rec.errors.push(e.message));page.on('requestfailed',r=>rec.errors.push(r.url()+' '+r.failure()?.errorText));page.on('response',r=>{if(r.status()>=400)rec.errors.push(r.status()+' '+r.url())});
 const controls=async(pattern,root=page)=>{for(const b of await root.getByRole('button',{name:pattern}).all())if(await b.isVisible())return b;throw Error('Control missing: '+pattern)};
 async function enter(b){await b.focus();await b.press('Enter')}
 const search=page.getByRole('searchbox');
 const getOpener=async()=>{try{return await controls(/^View (profile|details) for Mira/i)}catch{return controls(/^(Mira Calder|MC Mira Calder)/i)}};
 try{
  await page.goto(url);await search.fill('Mira');
  const opener=await getOpener();await enter(opener);
  await page.evaluate(()=>document.fonts.ready);
  const modal=page.getByRole('dialog'),isModal=await modal.isVisible();
  const region=isModal?modal:page.locator('aside:visible').first();
  const evidence=await region.innerText();
  rec.checks.profile={ok:evidence.includes('Mira Calder')&&evidence.includes('six station staff'),modal:isModal,evidence};
  await page.screenshot({path:join(out,width+'-profile.png')});
  if(isModal){
   const trace=[];
   for(let i=0;i<8;i++){await page.keyboard.press('Tab');trace.push(await page.evaluate(()=>({tag:document.activeElement?.tagName,name:document.activeElement?.getAttribute('aria-label')||document.activeElement?.innerText?.slice(0,40),inside:!!document.activeElement.closest('dialog')})))}
   rec.checks.tabCycle={trace,backgroundControlReached:trace.some(f=>!f.inside&&f.tag!=='BODY'),allInside:trace.every(f=>f.inside)};
   await page.keyboard.press('Escape');
   rec.checks.returnFocus={ok:await opener.evaluate(e=>document.activeElement===e),query:await search.inputValue()};
   await enter(opener);
  }
  await enter(await controls(/add.*shortlist/i,region));
  const live=await page.locator('[role=status]:visible,[aria-live]:visible').allInnerTexts();
  rec.checks.add={ok:await (await controls(/remove.*shortlist/i,region)).isVisible(),live};
  await page.reload();await enter(await controls(/^shortlist(\s|\d|$)/i));
  const listDialog=page.getByRole('dialog');
  const list=await listDialog.isVisible()?listDialog:page.locator('main');
  const listText=await list.innerText();
  rec.checks.persisted={ok:listText.includes('Mira Calder')&&!listText.includes('Jules Okafor'),listText};
  let remove;
  try{remove=await controls(/remove.*shortlist|remove Mira/i,list)}catch{
   const opener=await (async()=>{try{return await controls(/^View (profile|details) for Mira/i,list)}catch{return controls(/Mira Calder/i,list)}})();await enter(opener);
   remove=await controls(/remove from shortlist/i);
  }
  await enter(remove);await page.reload();await enter(await controls(/^shortlist(\s|\d|$)/i));
  const empty=await listDialog.isVisible()?await listDialog.innerText():await page.locator('main').innerText();
  rec.checks.removed={ok:!empty.includes('Mira Calder')&&/empty|no (saved|shortlisted|candidates)|0 candidates/i.test(empty),empty};
 }catch(e){rec.unverified=e.message.split('\n').slice(0,2).join(' ')}
 await context.close();
}}finally{await browser.close();await server.close();writeFileSync(join(out,'supplement.json'),JSON.stringify(data,null,2)+'\n')}
