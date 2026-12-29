const { test, expect } = require("@playwright/test");
const HomePage = require("../../pages/HomePage");

test("Verify DemoBlaze homepage", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();

  await expect(page).toHaveTitle("STORE");

  await expect(homePage.logo).toBeVisible();

  await expect(homePage.loginButton).toBeVisible();

  await expect(homePage.signupButton).toBeVisible();

  await expect(homePage.cartButton).toBeVisible();
});
