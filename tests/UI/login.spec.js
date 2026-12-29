const { test, expect } = require("@playwright/test");
const HomePage = require("../../pages/HomePage");
const LoginPage = require("../../pages/LoginPage");
const loginData = require("../../test-data/loginData.json");

test("Verify DemoBlaze login", async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.open();
  await homePage.clickLogin();

  await expect(loginPage.usernameField).toBeVisible();

  page.once("dialog", async (dialog) => {
    console.log("Login message:", dialog.message());
    await dialog.accept();
  });

  await loginPage.login(
    loginData.validUser.username,
    loginData.validUser.password,
  );
});
