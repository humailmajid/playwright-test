const { test, expect } = require("@playwright/test");

test("Google search test", async ({ page }) => {
  await page.goto("https://google.com");

  await page.fill('[name="q"]', "PlayWright testing");
  await page.press('[name="q"]', "Enter");

  await expect(page).toHaveURL(/.*search/);
});

test("Wikipedia", async ({ page }) => {
  await page.goto("https://www.wikipedia.org");
  await page.click("text=english");
  await expect(page).toHaveTitle(/Wikipedia/);
});

test("take screenshot", async ({ page }) => {
  await page.goto("https://playwright.dev");
  await page.screenshot({ path: "playwirght-screenshot.png" });

  console.log("Screenshot Saved");
});


test("shopilam test", async ({ page }) => {
  await page.goto("https://shopilam.com/");
  await page.getByRole("link", { name: "Get Started For Free" }).click();
  await page.getByRole("textbox", { name: "Name" }).click();
  await page.getByRole("textbox", { name: "Name" }).fill("test1");
  await page
    .locator("label")
    .filter({ hasText: "Phone Number" })
    .locator("span")
    .nth(1)
    .click();
  await page
    .getByRole("textbox", { name: "Phone Number Pakistan Flag" })
    .fill("034575785545");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("tst1@gmail.com");
  await page.getByRole("textbox", { name: "Email" }).press("Tab");
  await page
    .getByRole("textbox", { name: "Password", exact: true })
    .fill("test123");
  await page
    .getByRole("textbox", { name: "Password", exact: true })
    .press("Tab");
  await page
    .locator("label")
    .filter({ hasText: /^Password$/ })
    .getByRole("button")
    .click();
  await page
    .locator("label")
    .filter({ hasText: /^Password$/ })
    .getByRole("button")
    .click();
  await page
    .getByRole("textbox", { name: "Password", exact: true })
    .fill("test1234");
  await page
    .locator("label")
    .filter({ hasText: "Confirm Password" })
    .locator("span")
    .nth(1)
    .click();
  await page
    .getByRole("textbox", { name: "Confirm Password" })
    .fill("test1234");
  await page.getByRole("button", { name: "Sign Up" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("tst@gmail.com");
  await page.getByRole("textbox", { name: "Email" }).press("Enter");
  await page.getByRole("textbox", { name: "Email" }).press("Tab");
  await page.getByRole("textbox", { name: "Password" }).fill("test123");
  await page.getByRole("button").filter({ hasText: /^$/ }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("test1234");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page
    .locator("label")
    .filter({ hasText: "Password" })
    .locator("span")
    .nth(1)
    .click();
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.getByRole("button", { name: "Skip & Exit" }).click();
  await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  await page.getByRole("button", { name: "Skip" }).click();
  await page.getByRole("link", { name: "• Show Case" }).click();
  await page
    .locator(
      ".rizzui-button.inline-flex.font-medium.items-center.justify-center.active\\:enabled\\:translate-y-px.focus\\:outline-none.focus-visible\\:ring-\\[1\\.8px\\].focus-visible\\:ring-offset-2.ring-offset-background.transition-colors.duration-200.px-4"
    )
    .first()
    .click();
  await page.getByRole("button", { name: "Order Now" }).click();
  await page
    .locator("label")
    .filter({ hasText: "Name *" })
    .locator("span")
    .nth(2)
    .click();
  await page.getByRole("textbox", { name: "Name *" }).fill("test3");
  await page
    .locator("label")
    .filter({ hasText: "Phone Number *" })
    .locator("span")
    .nth(2)
    .click();
  await page
    .getByRole("textbox", { name: "Phone Number * Pakistan Flag" })
    .fill("t");
  await page
    .locator("label")
    .filter({ hasText: "Phone Number *" })
    .locator("span")
    .nth(2)
    .click();
  await page
    .getByRole("textbox", { name: "Phone Number * Pakistan Flag" })
    .fill("033543543543");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("tst1@gmail.com");
  await page.getByRole("button", { name: "Enter your city" }).click();
  await page.getByText("Adda Thikriwala").click();
  await page.getByRole("textbox", { name: "Address *" }).click();
  await page.getByRole("textbox", { name: "Address *" }).fill("testdgfdg");
  await page
    .locator("div")
    .filter({
      hasText: /^Shipping Address is the same as Billing AddressAdd Tag$/,
    })
    .locator("span")
    .nth(2)
    .click();
  await page.getByPlaceholder("Enter tags").fill("dfsdf");
  await page.getByRole("button", { name: "Add Tag" }).click();
  await page.getByRole("button", { name: "Payment Method COD" }).click();
  await page.getByRole("option", { name: "COD" }).click();
  await page.getByPlaceholder("0").click();
  await page.getByPlaceholder("0").fill("45");
  await page.getByRole("button", { name: "Create Order" }).click();
  await page.getByRole("button", { name: "Expand row" }).click();
  await page.getByRole("link", { name: "• My Listing" }).click();
  await page
    .getByRole("cell", { name: "Select all rows" })
    .getByRole("img")
    .click();
  await page
    .getByRole("cell", { name: "Select all rows" })
    .getByRole("img")
    .click();
  await page
    .getByRole("row", { name: "Select row Clock Tower" })
    .getByRole("button")
    .first()
    .click();
  await page.getByRole("link", { name: "Back to home" }).click();
  await page
    .locator("div")
    .filter({ hasText: /^Market Place$/ })
    .click();
  await page.getByRole("link", { name: "• Seller Products" }).click();
  await page
    .getByRole("row", { name: "Select row Clock Tower" })
    .getByRole("button")
    .nth(1)
    .click();
});


test("todo", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/#/");
  await page.getByRole("textbox", { name: "What needs to be done?" }).click();
  await page
    .getByRole("textbox", { name: "What needs to be done?" })
    .fill("first task");
  await page
    .getByRole("textbox", { name: "What needs to be done?" })
    .press("Enter");
  await page
    .getByRole("textbox", { name: "What needs to be done?" })
    .fill("second task");
  await page
    .getByRole("textbox", { name: "What needs to be done?" })
    .press("Enter");
  await page
    .getByRole("textbox", { name: "What needs to be done?" })
    .fill("third task");
  await page
    .getByRole("textbox", { name: "What needs to be done?" })
    .press("Enter");
  await page
    .getByRole("listitem")
    .filter({ hasText: "third task" })
    .getByLabel("Toggle Todo")
    .check();
  await page.getByRole("link", { name: "Active" }).click();
});