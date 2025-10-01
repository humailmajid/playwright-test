import { test, expect } from "@playwright/test";

test("EXERCISE 2: Practice on GitHub", async ({ page }) => {
  await page.goto("https://github.com");

  // Open the search box
  await page.getByRole("button", { name: /search or jump to/i }).click();

  // Type "playwright"
  await page.getByRole("combobox").fill("playwright");

  // Submit the search and wait for navigation
  await Promise.all([
    page.waitForNavigation({ waitUntil: "domcontentloaded" }),
    page.keyboard.press("Enter"),
  ]);

  // Wait for the main search results container
  await page.waitForSelector('main[aria-label="Search results"]');

  // Count repository results (new GitHub UI)
  const repoResults = page.locator(
    'main[aria-label="Search results"] div[data-testid^="search-result"]'
  );
  const count = await repoResults.count();
  expect(count).toBeGreaterThan(0);
});
