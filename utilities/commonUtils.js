const fs = require("fs");
const path = require("path");

class CommonUtils {
  constructor(page) {
    this.page = page;
  }

  async wait(milliseconds) {
    await this.page.waitForTimeout(milliseconds);
  }

  async takeScreenshot(name) {
    const screenshotDirectory = path.join(__dirname, "../screenshots");

    // Create screenshots folder if it does not exist
    fs.mkdirSync(screenshotDirectory, { recursive: true });

    const screenshotPath = path.join(screenshotDirectory, `${name}.png`);

    // Capture screenshot and return its buffer
    const screenshot = await this.page.screenshot({
      path: screenshotPath,
      fullPage: true,
    });

    return screenshot;
  }

  async navigate(url) {
    await this.page.goto(url);
  }
}

module.exports = CommonUtils;
