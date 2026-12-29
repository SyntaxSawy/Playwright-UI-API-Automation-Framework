class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameField = page.locator("#loginusername");
    this.passwordField = page.locator("#loginpassword");
    this.loginButton = page.locator('button[onclick="logIn()"]');
  }

  async login(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}

module.exports = LoginPage;
