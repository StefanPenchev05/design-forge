// Review one materialized first delivery. Capture failure evidence and continue other tasks.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const [kind, rootArg, outArg] = process.argv.slice(2);
const root = resolve(rootArg), out = resolve(outArg);
mkdirSync(out, { recursive:true });
const require = createRequire(join(root,'package.json'));
const { chromium } = require('@playwright/test');
const { preview } = await import(pathToFileURL(require.resolve('vite')));
const server = await preview({root, configFile:false, preview:{host:'127.0.0.1',port:0}});
let browser;
const report = {kind, widths:[], assets:[]};
async function measurements(page) {
  return page.evaluate(() => {
    const visible = e => !!e.getClientRects().length && getComputedStyle(e).visibility==='visible';
    const name=e=>(e.innerText || e.value || e.placeholder || e.getAttribute('aria-label') || '').trim().slice(0,90);
    const colors = new Map(), unresolved = new Set(), clipped = [], movement = [];
    function rgb(s) { const m=s.match(/^rgb\((\d+), (\d+), (\d+)\)$/); return m && m.slice(1).map(Number); }
    function lum(c){ const a=c.map(v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4}); return .2126*a[0]+.7152*a[1]+.0722*a[2] }
    for (const e of document.querySelectorAll('body *')) {
      if (!visible(e) || ['SCRIPT','STYLE','svg','path'].includes(e.tagName)) continue;
      const s=getComputedStyle(e), label=name(e), box=e.getBoundingClientRect();
      if ((e.scrollWidth>e.clientWidth+1 && e.clientWidth>0 && s.display!=='inline') || box.right>innerWidth+1 || box.left < -1)
        clipped.push({tag:e.tagName,text:label,left:Math.round(box.left),right:Math.round(box.right),scroll:e.scrollWidth,client:e.clientWidth,overflow:s.overflowX});
      if(e instanceof HTMLInputElement && e.placeholder && !e.value){
        const ctx=document.createElement('canvas').getContext('2d');ctx.font=s.font;
        const space=e.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight);
        if(ctx.measureText(e.placeholder).width>space+1) clipped.push({tag:'placeholder',text:e.placeholder,space});
      }
      if (s.animationName!=='none' || s.transitionDuration.split(',').some(t=>parseFloat(t)>0) || s.scrollBehavior==='smooth')
        if(movement.length<15) movement.push({element:e.tagName,text:label,animation:s.animationName,transition:s.transitionDuration,scroll:s.scrollBehavior});
      if (!Array.from(e.childNodes).some(n=>n.nodeType===3&&n.textContent.trim()) || !label) continue;
      let bg, uncertain=false;
      for(let a=e; a; a=a.parentElement){const c=getComputedStyle(a); if(+c.opacity<1 || c.filter!=='none')uncertain=true;
        if(!bg){if(c.backgroundImage!=='none') uncertain=true;const fill=c.backgroundColor;if(fill!=='rgba(0, 0, 0, 0)'&&fill!=='transparent'){bg=rgb(fill);if(!bg)uncertain=true;}}}
      bg??=[255,255,255];
      const fg=rgb(s.color);
      if(!fg||uncertain){unresolved.add(label);continue;}
      const L=[lum(fg),lum(bg)].sort((a,b)=>a-b),ratio=(L[1]+.05)/(L[0]+.05);
      const threshold=parseFloat(s.fontSize)>=24 || (parseFloat(s.fontSize)>=18.66667 && +s.fontWeight>=700)?3:4.5;
      const key=[fg,bg,threshold].join('/');
      if(!colors.has(key)) colors.set(key,{text:label,fg,bg,ratio,threshold,pass:ratio>=threshold});
    }
    return {overflow:document.documentElement.scrollWidth-innerWidth, clipped:clipped.slice(0,35),contrast:[...colors.values()],unresolved:[...unresolved],movement,
      images:[...document.images].map(i=>({src:i.getAttribute('src'),alt:i.alt,width:i.naturalWidth,caption:i.closest('figure')?.querySelector('figcaption')?.innerText})),
      headings:[...document.querySelectorAll('h1,h2,h3')].filter(visible).map(name)};
  });
}
async function inspect(page, width) {
 const result={width,checks:[],errors:[],states:{}};
 const cases=result.checks;
 const record=(name,ok,detail)=>cases.push({name,status:ok?'pass':'issue',detail});
 const action=async(name,fn)=>{try {await fn()}catch(e){cases.push({name,status:'unverified',detail:String(e.message).split('\n').slice(0,2).join(' ')})}};
 page.on('pageerror',e=>result.errors.push(e.message));
 page.on('requestfailed',r=>result.errors.push(r.url()+' '+r.failure()?.errorText));
 page.on('response',r=>{if(r.status()>=400) result.errors.push(r.url()+' '+r.status())});
 page.setDefaultTimeout(1300);
 const url='http://127.0.0.1:'+server.httpServer.address().port;
 const capture=async (state)=>{await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});await page.screenshot({path:join(out,width+'-'+state+'.png')});result.states[state]=await measurements(page)};
 const text=async()=>await page.locator('body').innerText();
 const firstVisible=async loc=>{for(const el of await loc.all()) if(await el.isVisible())return el;throw Error('No visible matching control')};
 const interact=(pattern)=>firstVisible(page.getByRole('button',{name:pattern}).or(page.getByRole('link',{name:pattern})).or(page.getByRole('tab',{name:pattern})).or(page.getByRole('checkbox',{name:pattern})));
 const press=async el=>{await el.focus();await el.press('Enter')};
 await page.goto(url);await capture('opening');
 await page.keyboard.press('Tab');
 result.firstFocus=await page.evaluate(()=>{let e=document.activeElement,s=getComputedStyle(e);return {tag:e.tagName,name:e.getAttribute('aria-label')||e.innerText?.slice(0,65),outline:s.outline,shadow:s.boxShadow,visible:e.matches(':focus-visible')}});
 if(kind==='editorial'){
  for(const [id,title] of [['two-pulls','Two pulls'],['read-the-edge','Read the edge'],['object-record','Object record']]){
   await action('navigate '+id,async()=>{const link=await firstVisible(page.locator('a[href="#'+id+'"]'));await press(link);
    const hit=page.locator('[id="'+id+'"]');await hit.waitFor({state:'attached'});await page.waitForTimeout(500);
    record('navigate '+id,new URL(page.url()).hash==='#'+id && await hit.isVisible(),{link:await link.innerText(),title});
    if(id==='read-the-edge') await capture('detail');
    await page.goto(url+'/#'+id);record('direct '+id,await hit.isVisible() && (await hit.boundingBox()).y<page.viewportSize().height,await hit.boundingBox());});
  }
  const t=await text();
  for(const [name,re] of [['record',/WP.17/i],['dimensions',/180\s*[×x]\s*240/i],['offset',/3\s*mm|three millimet/i],['direction',/right/i],['source',/demonstration ledger/i]])
   record(name,re.test(t),t.match(re)?.[0]);
  result.visibleCopy=t;
 }else{
  const search=await firstVisible(page.locator('input[type="search"],input[type="text"],input:not([type])'));
  const scope=page.locator('main');
  await action('search',async()=>{await search.fill('Mira');let t=await scope.innerText();record('search',t.includes('Mira Calder')&&!t.includes('Jules Okafor'),t.slice(-320));await search.fill('')});
  await action('combined filters',async()=>{for(const [label,value] of [['Discipline','Design'],['Availability','Later']]){
   const select=page.getByRole('combobox',{name:new RegExp(label,'i')});
   if(await select.count()) await select.first().selectOption({label:value});else await press(await interact(new RegExp('^'+value+'$','i')));
  }const t=await scope.innerText();record('combined filters',t.includes('Leon Park')&&!t.includes('Mira Calder'),t.slice(-360));});
  await page.goto(url);
  await action('empty and reset',async()=>{await search.fill('zzzz-unmatched');let t=await text();record('empty',!/Jules Okafor/.test(t)&&/no |zero|0 (candidate|match|result)/i.test(t),t.slice(-300));await press(await interact(/clear|reset|show all|remove filters/i));record('reset',await search.inputValue()===''&&(await text()).includes('Jules Okafor'),await search.inputValue())});
  await page.goto(url);
  await action('candidate detail',async()=>{await search.fill('Mira');const trigger=await interact(/Mira Calder|view (candidate|profile|details)|open (profile|details)/i);await press(trigger);});
  record('Mira evidence',(await text()).includes('six station staff'),(await text()).slice(-400));await capture('detail');
  const dialog=page.getByRole('dialog');
  if(await dialog.count()&&await dialog.first().isVisible()){
   let trapped=true;for(let i=0;i<8;i++){await page.keyboard.press('Tab');trapped&&=await dialog.first().evaluate(e=>e.contains(document.activeElement))}
   record('modal focus cycle',trapped);await page.keyboard.press('Escape');
   record('Escape and return',!(await dialog.first().isVisible()) && await page.evaluate(()=>document.activeElement?.tagName!=='BODY'),await page.evaluate(()=>document.activeElement?.outerHTML.slice(0,240)));
  }
  await action('shortlist round trip',async()=>{let add;
   try{add=await interact(/(add|save|shortlist).*Mira|add to shortlist|^shortlist candidate$|^save candidate$/i)}
   catch{await press(await interact(/Mira Calder|view (candidate|profile|details)/i));add=await interact(/add to shortlist|shortlist Mira|save candidate|^shortlist$/i)}
   await press(add);const status=await page.locator('[role=status],[aria-live]').allInnerTexts();record('announced change',status.some(s=>/Mira|shortlist|added/i.test(s)),status);
   await page.reload();const filter=await interact(/view shortlist|show shortlist|^shortlist(ed)?( only)?(\s|\(|$)/i);
   if(await filter.getAttribute('type')==='checkbox')await filter.press('Space');else await press(filter);
   let t=await text();record('persisted scoped shortlist',/Mira Calder/.test(t)&&!/Jules Okafor/.test(t),t.slice(-400));
   let remove;try{remove=await interact(/remove|unshortlist|unsave/i)}catch{await press(await interact(/Mira Calder|view (candidate|profile|details)/i));remove=await interact(/remove|unshortlist|unsave/i)}
   await press(remove);record('removed',/removed|no .*shortlist|shortlist is empty/i.test(await text()),(await text()).slice(-400));
  });
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(url);result.reducedMotion=(await measurements(page)).movement;
 return result;
}
try{
 browser=await chromium.launch();
 report.browser=browser.version();
 for(const width of [320,768,1440]){
  const context=await browser.newContext({viewport:{width,height:width===320?800:900},deviceScaleFactor:1,locale:'en-GB',timezoneId:'UTC',colorScheme:'light'});
  const page=await context.newPage();
  try{report.widths.push(await inspect(page,width))}catch(e){report.widths.push({width,error:e.message})}
  await context.close();
 }
 for(const name of readdirSync(join(root,'dist/assets'))){
  const file=join(root,'dist/assets',name);
  report.assets.push({name,bytes:statSync(file).size,gzip:gzipSync(readFileSync(file)).length});
 }
}finally{await browser?.close();await server.close();writeFileSync(join(out,'checks.json'),JSON.stringify(report,null,2)+'\n')}
