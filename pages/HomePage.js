class HomePage {
  constructor(page) {
    this.page = page;

    this.logo = page.locator("#nava");
    this.loginButton = page.locator("#login2");
    this.signupButton = page.locator("#signin2");
    this.cartButton = page.locator("#cartur");
  }

  async open() {
    await this.page.goto("https://www.demoblaze.com/");
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async clickSignup() {
    await this.signupButton.click();
  }

  async openCart() {
    await this.cartButton.click();
  }
}

module.exports = HomePage;
