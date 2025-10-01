const { test, expect } = require("@playwright/test");

test("Shopilam homepage loads successfully", async ({ page }) => {
  await page.goto("https://shopilam.com");

  await expect(page).toHaveTitle(/Shopilam/);

  const url = page.url();
  expect(url).toContain("shopilam.com");
});

test("User login", async ({ page }) => {
  await page.goto("https://shopilam.com/");

  await page.click("text=Login");

  await page.fill('input[type="email"]', "humailmajid@gmail.com");

  await page.fill('input[type="password"]', "humail123");

  await page.click("text=Remember Me");

  await page.click('button:has-text("Sign in")');

  await expect(page).toHaveURL(/dashboard|account|profile/);
});
