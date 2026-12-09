import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const [kind, root, out] = process.argv.slice(2);
const require = createRequire(join(root,'package.json'));
const { chromium } = require('playwright');
const { preview } = await import(pathToFileURL(require.resolve('vite')));
const server = await preview({ root, configFile:false, preview:{ host:'127.0.0.1', port:0 } });
const browser = await chromium.launch();
const url = server.resolvedUrls.local[0];
const records = [];
const reports = [];
const key = 'west-pier.pins.v1';

async function measure(page) {
  return page.evaluate(() => {
    const color = s => s.match(/^rgb\((\d+), (\d+), (\d+)\)$/)?.slice(1).map(Number);
    const lum = rgb => rgb.map(v => v/255).map(v => v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
      .reduce((a,v,i) => a+v*[.2126,.7152,.0722][i],0);
    const pairs = new Map(), unresolved = new Set(), clipped = [];
    for (const e of document.querySelectorAll('main *')) {
      if (!e.getClientRects().length) continue;
      const style = getComputedStyle(e);
      if (e.getBoundingClientRect().right > innerWidth+1 || e.getBoundingClientRect().left < -1)
        clipped.push(e.tagName);
      if (![...e.childNodes].some(n => n.nodeType===3 && n.textContent.trim())) continue;
      let bg, uncertain = false;
      for(let a=e; a; a=a.parentElement) {
        const s=getComputedStyle(a);
        if(Number(s.opacity)<1 || s.filter!=='none') uncertain=true;
        if(!bg && s.backgroundImage!=='none') uncertain=true;
        if(!bg && s.backgroundColor!=='rgba(0, 0, 0, 0)' && s.backgroundColor!=='transparent') {
          bg=color(s.backgroundColor);
          if(!bg) uncertain=true;
        }
      }
      const fg=color(style.color);
      if(uncertain || !fg) {unresolved.add(e.tagName);continue;}
      const [dark,light]=[lum(fg),lum(bg ?? [255,255,255])].sort((a,b)=>a-b);
      const ratio=(light+.05)/(dark+.05);
      const threshold=parseFloat(style.fontSize)>=24 || (parseFloat(style.fontSize)>=18.667 && Number(style.fontWeight)>=700) ? 3 : 4.5;
      pairs.set([fg,bg,threshold].join('/'),{sample:e.textContent.trim().slice(0,35),ratio,threshold,pass:ratio>=threshold});
    }
    return {overflow:document.documentElement.scrollWidth-innerWidth, clipped,contrast:[...pairs.values()],unresolved:[...unresolved]};
  });
}

async function task(page,width,checks) {
  const button = name => page.getByRole('button',{name,exact:true});
  const label = name => page.getByLabel(name,{exact:true});
  const verify = (name, value) => checks[name]=Boolean(value);
  async function capture(state) {
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:join(out,width+'-'+state+'.png')});
    return await measure(page);
  }
  const opening=await capture('opening');
  if(kind==='A') {
    await label('Proof title').fill('Sibling draft');
    await label('Label title').fill('Ink');
    await label('Label title').press('Enter');
    verify('rejected draft retained',await label('Label title').inputValue()==='Ink');
    verify('rejection explained',await page.getByText('Use at least four characters.',{exact:true}).isVisible());
    verify('sibling survives rejection',await label('Proof title').inputValue()==='Sibling draft');
    const active=await capture('task');
    await label('Label title').fill('Ink trial'); await button('Save label').focus(); await page.keyboard.press('Enter');
    verify('success clears and announces',await label('Label title').inputValue()==='' && await page.getByText('Label saved.',{exact:true}).isVisible());
    verify('sibling survives success',await label('Proof title').inputValue()==='Sibling draft');
    return {opening,active};
  }
  if(kind==='B') {
    const link=page.getByRole('link',{name:'Stock list',exact:true});
    await link.focus(); await page.keyboard.press('Enter');
    verify('real stock destination',new URL(page.url()).hash==='#stock');
    await page.reload();
    verify('direct entry',await page.getByRole('heading',{name:'Stock list',exact:true}).isVisible());
    const search=page.getByRole('searchbox').or(page.getByRole('textbox')).first();
    verify('named search',!!(await search.getAttribute('aria-label') || await search.evaluate(e=>e.labels?.[0]?.innerText) || await search.getAttribute('aria-labelledby')));
    const full=(await page.locator('main').innerText()).replace(/\s+/g,' ');
    verify('all names and weights',['Rag white','180','Flax grey','240','Linen blue','300'].every(s=>full.includes(s)));
    verify('initial count',/\b3\b/.test(full));
    await search.fill('fla');
    const filtered=await page.locator('main').innerText();
    verify('filtered record and count',/Flax grey/i.test(filtered) && /240/.test(filtered) && /\b1\b/.test(filtered) && !/Linen blue/i.test(filtered));
    await search.fill('xyz'); const empty=await page.locator('main').innerText();
    verify('empty feedback',/no |none|0 (paper|result|match|stock)/i.test(empty));
    const clear=page.getByRole('button',{name:/clear|reset|show all/i});
    await clear.first().focus(); await page.keyboard.press('Enter');
    verify('empty recovery',await search.inputValue()==='' && /Linen blue/.test(await page.locator('main').innerText()));
    const active=await capture('task');
    const back=page.getByRole('link',{name:'Print desk',exact:true}); await back.focus(); await page.keyboard.press('Enter');
    verify('desk return',!new URL(page.url()).hash && await label('Proof title').isVisible());
    return {opening,active};
  }
  const ivory=button('Ivory rag'), flax=button('Flax grey');
  verify('both migrated',await ivory.getAttribute('aria-pressed')==='true' && await flax.getAttribute('aria-pressed')==='true');
  await ivory.focus(); await page.keyboard.press('Space');
  verify('keyboard toggle',await ivory.getAttribute('aria-pressed')==='false' && await flax.getAttribute('aria-pressed')==='true');
  await page.reload();
  verify('reload persists IDs',await ivory.getAttribute('aria-pressed')==='false' && await flax.getAttribute('aria-pressed')==='true');
  const storage=await page.evaluate(()=>({...localStorage}));
  verify('stores remaining stable ID',Object.values(storage).some(v=>v.includes('stock-2') && !v.includes('Flax grey')));
  await label('Proof title').fill('Edition A'); verify('unaffected form',await label('Proof title').inputValue()==='Edition A');
  const active=await capture('task');
  return {opening,active};
}

try {
 for(const width of [320,768,1440]) {
  const context=await browser.newContext({viewport:{width,height:width===320?800:900},locale:'en-GB',timezoneId:'UTC',reducedMotion:'reduce'});
  const page=await context.newPage(); page.setDefaultTimeout(2200);
  const errors=[]; page.on('pageerror',err=>errors.push(String(err)));page.on('requestfailed',r=>errors.push(r.url()));
  const checks={}; const row={width,checks,errors};records.push(row);
  try {
   if(kind==='E') {
     await page.goto(url); await page.evaluate(k=>localStorage.setItem(k,JSON.stringify(['Rag white','Flax grey'])),key);
   }
   await page.goto(url); row.states=await task(page,width,checks);
  } catch(e) { row.interruption=String(e).slice(0,600); }
  await context.close();
 }
 if(kind==='E') {
  for(const seed of ['Rag white','Flax grey','corrupt','denied']) {
    const ctx=await browser.newContext();
    const page=await ctx.newPage();page.setDefaultTimeout(2000);
    const result={seed};reports.push(result);
    try {
     await page.addInitScript(({key,seed})=>{
       if(seed==='denied')Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Denied','SecurityError')}});
       else localStorage.setItem(key,seed==='corrupt'?'broken':JSON.stringify([seed]));
     },{key,seed});
     await page.goto(url);
     const ivory=page.getByRole('button',{name:'Ivory rag',exact:true}), flax=page.getByRole('button',{name:'Flax grey',exact:true});
     result.correctMembership=(await ivory.getAttribute('aria-pressed')==='true')===(seed==='Rag white') && (await flax.getAttribute('aria-pressed')==='true')===(seed==='Flax grey');
     await ivory.click();result.toggleStillWorks=(await ivory.getAttribute('aria-pressed')==='true')!==(seed==='Rag white');
    }catch(e){result.error=String(e).slice(0,400);}
    await ctx.close();
  }
 }
} finally {
 writeFileSync(join(out,'checks.json'),JSON.stringify({records,storage:reports},null,2)+'\n');
 await browser.close(); await server.close();
}
