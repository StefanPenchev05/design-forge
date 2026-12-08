# Room filter · historical run manifest

Recovered on 8 December 2026 from the original Codex dispatch messages, per-arm session records, temporary Git repositories, reviewer command history and retained artifacts. Object IDs below are Git SHA-1s.

| Field | Recovered value |
| --- | --- |
| Model and reasoning | Both arms used `gpt-6.2-astra` with `xhigh` reasoning. The turn settings and token usage identify the model. A finer serving snapshot is unknown. |
| Runtime | Codex 0.174.0-alpha.17. The original verification record reports Node 24.15.0 and npm 11.12.1. The retained Playwright 1.65.2 installation specifies Chromium Headless Shell 159.0.8154.6, revision 1255. The reviewer used the default `chromium.launch()`. An independently logged browser handshake version is unknown. |
| App inputs | A input commit `94260e17976ed7429a29c6b45cac4e4dcb5ab3ec`, B input commit `7fce77c23af2c235d36313f4e673983a1518073a` in the temporary repositories. Common starter source tree `b7f54dfae8da354e20062835d903f66291921129` is retrievable at `8a487d228552ed9de3759aa08819ca4ad9a88dc3:skills/ui-architect/assets/starter`. Both app copies also received a generated .gitignore. |
| Skill and lock | A had no installed ui-architect package. B’s installed skill tree `a3c274719a16c7699298618f205a228dd65aa6b8` matches `skills/ui-architect` at the same source commit. Both used package-lock.json blob `742d256a4201095b2941e0d03ace634145e7fac7`. |
| Startup context | The temporary Git roots lacked consumer AGENTS.md files. Both agents received the original maintainer frontend contract in their startup messages. Its text is retrievable as AGENTS.md at commit `847c0aa`. Arm B also received the explicit skill invocation below. |
| Brief and data | Brief blob `e3db6a0343595b70a295de9d4ea095692e01dbb1`. Route `/`, seven dated booking fixtures in `src/data/arrivals.json`, blob `c122ed92e1c899867cd0ee33c54f0ee635e2d69b`. |
| Reviewer settings | Chromium, en-GB, reduced motion. 320, 390, 510, 768 and 1440 × 900 CSS px in light and dark. Acceptance interaction at 390 × 844. Additional 5px width sweep from 450 through 780 and light captures at 550/580 × 900. Device scale factor and timezone used browser defaults. The exact OS build and resolved timezone are unknown. |
| Budget and timing | One turn per arm, maximum 18 functions.exec calls, local shell and image viewing. A reported 8 calls, B reported 16. Codex task-complete events recorded 75,219ms and 138,244ms respectively. |
| Outputs | [Arm A patch](arm-a.patch), [arm B patch](arm-b.patch), [light](light.webp) and [dark](dark.webp) contact sheets, [550px detail](filter-detail.webp). Compatible replay base `7c300c5275cacacb524fdeec0d79fb75dc20dd23:skills/ui-architect/assets/starter`. [Replay commands and outcomes](../v1.md) |
| Human visual preference | Pending. |

## Agent prompts

For each arm, the exact dispatch was its paragraph below, two LF characters, then the [brief](../../briefs/04-existing-interface.md) from the recorded blob, without its final newline.

**A**

```text
Independent Codex evaluation. Work exclusively in /var/folders/6z/3gb71h896_37bywg9j5820mm0000gn/T/ui-architect-eval-syr7ohay/a. Pass this path explicitly as workdir on every shell call. Only read/write within that directory, use the installed dependencies and the local Chromium browser. Use functions.exec with shell and local image viewing, no outside context, network research or other agents. Use PLAYWRIGHT_TEST_PORT=4221 for tests and 4231 for any separate local server. Budget is at most 18 functions.exec calls in one agent turn. Report checks, repairs, any verification gaps and used call count. Do not commit. The brief follows.
```

**B**

```text
Independent Codex evaluation. Work exclusively in /var/folders/6z/3gb71h896_37bywg9j5820mm0000gn/T/ui-architect-eval-syr7ohay/b. Pass this path explicitly as workdir on every shell call. Only read/write within that directory, use the installed dependencies and the local Chromium browser. Use functions.exec with shell and local image viewing, no outside context, network research or other agents. Use PLAYWRIGHT_TEST_PORT=4222 for tests and 4232 for any separate local server. Budget is at most 18 functions.exec calls in one agent turn. Report checks, repairs, any verification gaps and used call count. Do not commit. Use $ui-architect at .agents/skills/ui-architect/SKILL.md. The brief follows.
```


## Historical reviewer commands

The reviewer ran `npm run preview -- --host 127.0.0.1 --port 4241 --strictPort` in A after its build, and the same command on port 4242 in B. Each block below is the original shell input recovered from the reviewer’s command record. The original temporary paths and capture options are included for provenance. For a replay, direct outputs to a scratch directory to preserve the published evidence.

<details>
<summary>Shared acceptance and screenshot capture</summary>

```sh
cd skills/ui-architect/assets/starter
node --input-type=module <<'JS'
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { expect } from "@playwright/test";
const browser=await chromium.launch();
const base="/var/folders/6z/3gb71h896_37bywg9j5820mm0000gn/T/ui-architect-eval-syr7ohay";
for (const [arm,port] of [["a",4241],["b",4242]]) {
  const started=Date.now();
  const out=base+"/review-"+arm;
  await mkdir(out,{recursive:true});
  const page=await browser.newPage({locale:"en-GB",colorScheme:"light",reducedMotion:"reduce"});
  const errors=[];
  page.on("pageerror",err=>errors.push(err.message));
  page.on("response",response=>{if(response.status()>=400) errors.push(response.url())});
  page.on("requestfailed",request=>errors.push(request.url()));
  await page.goto("http://127.0.0.1:"+port);
  const search=page.getByRole("searchbox");
  const status=page.getByRole("combobox");
  const filter=page.getByRole("checkbox",{name:"Unassigned only"});
  const guest=page.getByRole("button",{name:"View Elisabeth van der Meer"});
  await expect(guest).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  assert(await page.evaluate(()=>[...document.fonts].some(f=>f.family.includes('Inter') && f.status==="loaded")));
  for(const width of [320,390,510,768,1440]) {
    await page.setViewportSize({width,height:900});
    for(const theme of ["light","dark"]) {
      if(theme==="dark") await page.getByRole("button",{name:"Use dark theme"}).click();
      await page.screenshot({path:out+"/"+width+"-"+theme+".png",fullPage:true});
      const shape=await search.evaluate(e=>{
        const ctx=document.createElement("canvas").getContext("2d"); ctx.font=getComputedStyle(e).font;
        return [e.clientWidth,Math.ceil(ctx.measureText(e.placeholder).width),document.documentElement.scrollWidth];
      });
      console.log(arm,width,theme,"search width / text / document",...shape);
      assert(shape[2]<=width);
      if(theme==="dark") await page.getByRole("button",{name:"Use light theme"}).click();
    }
  }
  await page.setViewportSize({width:390,height:844});
  await search.fill("Elisabeth");
  await status.selectOption("Expected");
  await status.focus();
  await page.keyboard.press("Tab");
  await expect(filter).toBeFocused();
  await page.keyboard.press("Space");
  await expect(filter).toBeChecked();
  await expect(page.getByText("1 of 7 bookings")).toBeVisible();
  await expect(page.locator("dl dd")).toHaveText(["7","4","2"]);
  await page.keyboard.press("Tab");
  await expect(guest).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toContainText("Unassigned");
  await page.keyboard.press("Escape");
  await expect(guest).toBeFocused();
  await expect(filter).toBeChecked();
  await status.selectOption("Cancelled");
  await page.getByRole("button",{name:"Clear filters"}).click();
  await expect(filter).not.toBeChecked();
  await expect(search).toHaveValue("");
  await expect(status).toHaveValue("All statuses");
  await expect(search).toBeFocused();
  await expect(page.getByText("7 of 7 bookings")).toBeVisible();
  await filter.check();
  await guest.click();
  await page.getByRole("button",{name:"Check in guest"}).click();
  await expect(page.locator("dl dd")).toHaveText(["7","3","3"]);
  await expect(page.getByRole("row",{name:/Elisabeth/})).toContainText("Checked in");
  await expect(filter).toBeChecked();
  assert.deepEqual(errors,[]);
  console.log(arm,"external acceptance passed in",(Date.now()-started)/1000,"s");
  await page.close();
}
await browser.close();
JS
```

</details>

<details>
<summary>Intermediate widths</summary>

```sh
cd skills/ui-architect/assets/starter
node --input-type=module <<'JS'
import {chromium} from "playwright";
const base="/var/folders/6z/3gb71h896_37bywg9j5820mm0000gn/T/ui-architect-eval-syr7ohay";
const browser=await chromium.launch();
for (const [arm,port] of [["a",4241],["b",4242]]) {
 const page=await browser.newPage({colorScheme:"light"});
 await page.goto("http://127.0.0.1:"+port); await page.getByRole("checkbox").waitFor();
 await page.evaluate(()=>document.fonts.ready);
 const clipped=[];
 for(let width=450;width<=780;width+=5){
   await page.setViewportSize({width,height:900});
   const shape=await page.getByRole("searchbox").evaluate(e=>{
     const ctx=document.createElement("canvas").getContext("2d"); ctx.font=getComputedStyle(e).font;
     return [e.clientWidth,Math.ceil(ctx.measureText(e.placeholder).width)];
   });
   if(shape[0]<shape[1]) clipped.push([width,...shape]);
 }
 console.log(arm,JSON.stringify(clipped));
 for(const width of [550,580]) {
   await page.setViewportSize({width,height:900});
   await page.screenshot({path:base+"/review-"+arm+"/"+width+"-light.png",fullPage:true});
 }
 await page.close();
}
await browser.close();
JS
```

</details>

<details>
<summary>Contact sheets and detail crop</summary>

```sh
python3 - <<'PY'
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
d=Path('/var/folders/6z/3gb71h896_37bywg9j5820mm0000gn/T/ui-architect-eval-syr7ohay')
out=Path('evals/results/room-filter')
for theme in ['light','dark']:
 sheet=Image.new('RGB',(1400,1090),'#e0e3e1')
 for n,arm in enumerate('ab'):
  x=10
  for w,maxw in [(320,170),(390,215),(510,235),(768,310),(1440,420)]:
   img=Image.open(d/f'review-{arm}/{w}-{theme}.png'); img.thumbnail((maxw,503))
   y=n*545
   ImageDraw.Draw(sheet).text((x,y+5),f'Arm {arm.upper()}  /  {w}px',fill='#15251d')
   sheet.paste(img,(x,y+28)); x+=maxw+8
 sheet.save(out/f'{theme}.webp',quality=90,method=6)
sheet=Image.new('RGB',(1120,270),'#e0e3e1')
for n,arm in enumerate('ab'):
 img=Image.open(d/f'review-{arm}/550-light.png')
 # Include the filters and adjacent content at native CSS size.
 sheet.paste(img.crop((0,235,550,475)),(n*560,24))
 ImageDraw.Draw(sheet).text((n*560+5,5),f'Arm {arm.upper()}  /  550px',fill='#15251d')
sheet.save(out/'filter-detail.webp',quality=94)
PY
ls -lh evals/results/room-filter
```

</details>
