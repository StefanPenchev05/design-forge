import { expect, test } from "@playwright/test";

test("local sign-in retains invalid input, reports busy and opens the journal", async ({
  page,
}) => {
  await page.goto("/examples/account");
  const email = page.getByLabel("Email address");
  const password = page.getByLabel("Password", { exact: true });
  const submit = page.getByRole("button", { name: "Sign in", exact: true });
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.method()));
  await submit.click();
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription(/Enter an email address/);
  await email.fill("listener@example.test");
  await password.fill("wrong-demo-value");
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await password.press("Enter");
  await expect(page.getByRole("button", { name: "Submitting…" })).toBeDisabled();
  await expect(page.getByRole("alert")).toContainText("Sign-in failed");
  await expect(email).toHaveValue("listener@example.test");
  await expect(password).toHaveValue("wrong-demo-value");
  await password.fill("side-a");
  await password.press("Enter");
  await expect(page.getByRole("heading", { name: "Your listening journal" })).toBeFocused();
  expect(requests).not.toContain("POST");
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length, location.search]),
  ).toEqual([0, 0, ""]);
  await page.getByRole("link", { name: "Sign out of demo" }).click();
  await expect(page.getByLabel("Password", { exact: true })).toHaveValue("");
});

test("recovery supports correction, busy feedback and returning to sign in", async ({ page }) => {
  await page.goto("/examples/account");
  await page.getByRole("link", { name: "Forgot your password?" }).click();
  const email = page.getByLabel("Email address");
  await email.fill("incomplete");
  await email.press("Enter");
  await expect(email).toBeFocused();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await email.fill("listener@example.test");
  await email.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Submitting your request.");
  await expect(page.getByRole("heading", { name: "Recovery request complete" })).toBeFocused();
  await expect(page.getByText(/No email was sent/)).toBeVisible();
  await page.getByRole("link", { name: "Return to sign in" }).click();
  await expect(page.getByRole("heading", { name: "Sign in to Spool" })).toBeVisible();
});

test("reading navigation reaches the named section and the credited source survives an image failure", async ({
  page,
}) => {
  await page.goto("/examples/");
  await page.getByRole("link", { name: /Common Ground/ }).click();
  const image = page.getByRole("img", { name: /turquoise river/ });
  await expect(image).toBeVisible();
  await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBe(1350);
  await page.getByRole("link", { name: "Look for a missing bend" }).click();
  await expect(page).toHaveURL(/#bend$/);
  await expect(page.getByRole("heading", { name: "Look for a missing bend" })).toBeInViewport();
  await page.route(/mississippi-.*\.webp$/, (route) => route.abort());
  await page.reload();
  await expect(page.getByText(/satellite image is unavailable/)).toBeAttached();
  await expect(page.getByRole("link", { name: /View the original Landsat image/ })).toHaveAttribute(
    "href",
    "https://science.nasa.gov/resource/meandering-mississippi/",
  );
});

test("shared field validates, recovers and announces the saved title", async ({ page }) => {
  await page.goto("/examples/components");
  const title = page.getByLabel("Recording title");
  const clear = page.getByRole("button", { name: "Clear saved title" });
  await expect(clear).toBeDisabled();
  await page.getByRole("button", { name: "Save title" }).click();
  await expect(title).toBeFocused();
  await expect(title).toHaveAccessibleDescription(/Give this recording a title/);
  await title.fill("Rain on the footbridge");
  await title.press("Enter");
  await expect(page.getByRole("status")).toContainText("Saving");
  await expect(page.getByRole("status")).toHaveText(
    "Saved “Rain on the footbridge” for this preview.",
  );
  await clear.click();
  await expect(title).toHaveValue("");
  await expect(title).toBeFocused();
  await expect(clear).toBeDisabled();
});

test("preview destinations reflow at small widths and the account action stays reachable at short heights", async ({
  page,
}) => {
  for (const width of [320, 510, 720, 721, 768, 1440]) {
    await page.setViewportSize({ width, height: width === 721 ? 360 : 800 });
    for (const path of [
      "/examples/",
      "/examples/account",
      "/examples/field-note",
      "/examples/components",
    ]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${path} at ${width}`,
      ).toBe(true);
      if (path.endsWith("account")) {
        const submit = page.getByRole("button", { name: "Sign in", exact: true });
        await submit.scrollIntoViewIfNeeded();
        await expect(submit).toBeInViewport();
      }
    }
  }
});
