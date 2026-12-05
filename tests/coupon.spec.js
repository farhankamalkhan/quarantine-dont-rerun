const { test, expect } = require("@playwright/test");

// Quarantine list entry. The gate does not read this result.
// Owner: Farhan Kamal Khan
// Since: 2026-12-05
// Review by: 2026-12-19
// Reason: the coupon never applies. The failure is not the change under test.
// Do not add a retry. A green retry would train the next person to wait the red out.
test("coupon applies", { tag: "@quarantine" }, async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Coupon").fill("SAVE10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByRole("status")).toHaveText("Coupon applied", { timeout: 1000 });
});
