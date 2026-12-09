// Supplemental controls and source-evidence checks against the original acceptance criteria.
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
const url='http://127.0.0.1:'+server.httpServer.address().port,records=[];
try{for(const width of [320,768,1440]){
 const page=await browser.newPage({viewport:{width,height:width===320?800:900},locale:'en-GB',timezoneId:'UTC',colorScheme:'light'});page.setDefaultTimeout(1600);
 const rec={width,errors:[]};records.push(rec);
 page.on('pageerror',e=>rec.errors.push(e.message));page.on('requestfailed',r=>rec.errors.push(r.url()+' '+r.failure()?.errorText));page.on('response',r=>{if(r.status()>=400)rec.errors.push(r.url()+' '+r.status())});
 try {
 await page.goto(url);await page.evaluate(()=>document.fonts.ready);
 rec.selectMeasure=await page.locator('select').evaluateAll(nodes=>nodes.map(el=>{let s=getComputedStyle(el),t=el.selectedOptions[0].textContent,c=document.createElement('canvas').getContext('2d');c.font=s.font;return {text:t,available:el.clientWidth-parseFloat(s.paddingRight)-parseFloat(s.paddingLeft),textWidth:c.measureText(t).width,appearance:s.appearance}}));
 const interpret=page.locator('#read-the-edge');
 if(await interpret.count()){
  rec.interpretation=await interpret.innerText();
  rec.source=await page.locator('#object-record').innerText();
  rec.figures=await page.locator('#two-pulls figure').evaluateAll(nodes=>nodes.map(f=>({alt:f.querySelector('img')?.alt,caption:f.querySelector('figcaption')?.innerText,decoded:f.querySelector('img')?.naturalWidth})));
  const switchA=page.getByRole('button',{name:'Proof A',exact:true});
  if(await switchA.count()){
   await switchA.focus();await switchA.press('Enter');
   rec.switchA={pressed:await switchA.getAttribute('aria-pressed'),image:await page.locator('img').first().getAttribute('src')};
   const b=page.getByRole('button',{name:'Proof B',exact:true});await b.press('Space');rec.switchB={pressed:await b.getAttribute('aria-pressed'),image:await page.locator('img').first().getAttribute('src')};
  }
  const enlarge=page.getByRole('button',{name:/enlarge proof a/i});
  if(await enlarge.count()){
   await enlarge.focus();await enlarge.press('Enter');const dialog=page.getByRole('dialog');
   rec.enlargeA=await dialog.locator('img').getAttribute('src');
   await dialog.getByRole('button',{name:/view proof b/i}).press('Enter');
   rec.enlargeB=await dialog.locator('img').getAttribute('src');
   const trace=[];for(let i=0;i<5;i++){await page.keyboard.press('Tab');trace.push(await page.evaluate(()=>({tag:document.activeElement.tagName,inside:!!document.activeElement.closest('dialog')})))}
   rec.modalFocus=trace;await page.keyboard.press('Escape');
   rec.escapeReturn=!await dialog.isVisible()&&await enlarge.evaluate(e=>document.activeElement===e);
  }
  if(width===320&&await page.getByRole('link',{name:'Two pulls',exact:true}).count()){
   await page.getByRole('link',{name:'Two pulls',exact:true}).first().press('Enter');
   await page.waitForTimeout(600);await page.screenshot({path:join(out,'phone-proofs.png')});
  }
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(url);
 rec.reduced=await page.evaluate(()=>({requested:matchMedia('(prefers-reduced-motion: reduce)').matches,rootScroll:getComputedStyle(document.documentElement).scrollBehavior,active:document.getAnimations().filter(a=>a.playState==='running').length}));
 if(await page.getByRole('searchbox').count()){
  rec.fixtureNames=await page.locator('main').innerText();
  await page.addInitScript(()=>{Storage.prototype.getItem=()=>'{';Storage.prototype.setItem=()=>{throw new DOMException('Unavailable','QuotaExceededError')}});
  await page.reload();await page.getByRole('searchbox').fill('Mira');
  const match=async re=>(await page.getByRole('button',{name:re}).all()).reduce(async(a,b)=>(await a)||((await b.isVisible())?b:null),Promise.resolve(null));
  let add=await match(/^(add|shortlist Mira).*shortlist|^shortlist Mira/i);
  if(!add){const open=await match(/^view (details|profile).*Mira|^Mira Calder/i);await open.press('Enter');add=await match(/add.*shortlist/i)}
  await add.press('Enter');const status=(await page.locator('[role=status]:visible,[aria-live]:visible').allInnerTexts()).join(' ');
  rec.storageFailure={status,ok:/storage|session|browser.*unavailable/i.test(status)&&/added|saved/i.test(status)};
 }
 }catch(e){rec.unverified=e.message.split('\n').slice(0,2).join(' ')}
 await page.close();
}}finally{await browser.close();await server.close();writeFileSync(join(out,'controls.json'),JSON.stringify(records,null,2)+'\n')}
