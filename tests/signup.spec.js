const { test, expect } = require("@playwright/test");

test("Shopilam homepage loads successfully", async ({ page }) => {
  await page.goto("https://shopilam.com");

  await expect(page).toHaveTitle(/Shopilam/);

  const url = page.url();
  expect(url).toContain("shopilam.com");
});

test("Sign up", async ({ page }) => {
  await page.goto("https://shopilam.com");

  await page.click("text=Get Started");

  await expect(page).toHaveTitle(/Shopilam/);
});
