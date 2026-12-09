import { expect, test } from "@playwright/test";
test("the project mounts its primary content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main").first()).toBeVisible();
});
