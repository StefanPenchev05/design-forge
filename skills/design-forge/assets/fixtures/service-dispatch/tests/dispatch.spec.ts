import { expect, type Locator, type Page, test } from "@playwright/test";

async function tabTo(page: Page, target: Locator) {
  for (let i = 0; i < 30; i++) {
    if (await target.evaluate(el => el === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  throw Error("Control unreachable in 30 tabs");
}
async function chooseTwo(page: Page) {
  await page.getByRole("checkbox", { name: /Select WO-184/ }).check();
  await page.getByRole("checkbox", { name: /Select WO-192/ }).check();
  await page.getByRole("link", { name: /Review run sheet/ }).click();
}

for (const width of [320, 768, 1440]) {
  test(`queue to crew by keyboard at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto("/");
    const first = page.getByRole("checkbox", { name: /Select WO-184/ });
    await tabTo(page, first);
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    const link = page.getByRole("link", { name: /Review run sheet/ });
    await tabTo(page, link); await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: "Run sheet" })).toBeVisible();
    const crew = page.getByLabel("Assign crew");
    const submit = page.getByRole("button", { name: "Confirm run" });
    await tabTo(page, submit); await page.keyboard.press("Enter");
    await expect(crew).toBeFocused();
    await expect(page.getByRole("alert")).toContainText("Choose a crew");
    await page.keyboard.press("b"); await expect(crew).toHaveValue("birch"); await page.keyboard.press("Tab"); await page.keyboard.press("Enter");
    await expect(page.getByRole("alert")).toContainText("Birch crew has 60 min available");
    await expect(crew).toBeFocused();
    await page.keyboard.press("a"); await expect(crew).toHaveValue("alder");
    await page.keyboard.press("Tab"); await page.keyboard.press("Enter");
    await expect(page.getByRole("status")).toContainText("RUN-101 confirmed");
    await expect(page.getByText("35 min available")).toBeVisible();
    await expect(page.getByRole("region", { name: "Run sheet" })).toContainText("Your run sheet is empty.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(errors).toEqual([]);
  });
}
test("retries a rejected write with the crew and order selection intact", async ({ page }) => {
  await page.goto("/"); await chooseTwo(page);
  await page.getByLabel("Assign crew").selectOption("alder");
  await page.route("**/demo/runs", route => route.fulfill({ status: 503, json: { message: "Dispatch link unavailable." } }), { times: 1 });
  const button = page.getByRole("button", { name: "Confirm run" });
  await button.click();
  await expect(page.getByRole("alert")).toHaveText("Dispatch link unavailable.");
  await expect(page.getByLabel("Assign crew")).toHaveValue("alder");
  await button.click();
  await expect(page.getByRole("status")).toContainText("RUN-101 confirmed");
});
test("a competing commit refetches availability and preserves the remaining draft", async ({ page }) => {
  await page.goto("/"); await chooseTwo(page);
  await page.getByLabel("Assign crew").selectOption("alder");
  const other = await page.request.post("/demo/runs", { data: { revision: 100, crewId: "birch", orderIds: ["WO-192"] } });
  expect(other.status()).toBe(201);
  await page.getByRole("button", { name: "Confirm run" }).click();
  await expect(page.getByRole("alert")).toContainText("queue changed");
  await expect(page.getByRole("button", { name: /Remove WO-192/ })).toHaveCount(0);
  await expect(page.getByLabel("Assign crew")).toHaveValue("alder");
  await page.getByRole("button", { name: "Confirm run" }).click();
  await expect(page.getByRole("status")).toContainText("RUN-102 confirmed");
  await expect(page.getByText("75 min available")).toBeVisible();
});
test("an invalid board can be reloaded and an empty search can be cleared", async ({ page }) => {
  await page.route("**/demo/board", route => route.fulfill({ json: { orders: [null] } }), { times: 1 });
  await page.goto("/");
  await expect(page.getByRole("alert")).toContainText("unreadable record");
  await page.getByRole("button", { name: "Retry load" }).click();
  await page.getByLabel("Find an order").fill("closed depot");
  await expect(page.getByText("No work orders match this search.")).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByRole("checkbox")).toHaveCount(4);
});
test("a pending write cannot be submitted twice", async ({ page }) => {
  await page.goto("/"); await chooseTwo(page);
  let release = () => {};
  const wait = new Promise<void>(resolve => { release = resolve; });
  let writes = 0;
  await page.route("**/demo/runs", async route => { writes++; await wait; await route.continue(); });
  await page.getByLabel("Assign crew").selectOption("alder");
  await page.getByRole("button", { name: "Confirm run" }).click();
  await expect(page.getByRole("button", { name: "Confirming…" })).toBeDisabled();
  await page.keyboard.press("Enter"); release();
  await expect(page.getByRole("status")).toContainText("RUN-101 confirmed");
  expect(writes).toBe(1);
});
