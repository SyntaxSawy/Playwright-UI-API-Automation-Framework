const { test, expect } = require("@playwright/test");
const CommonUtils = require("../../utilities/commonUtils");

// Store browser logs separately for each page
const executionLogs = new WeakMap();

test.beforeAll(async () => {
  console.log("Starting UI Test Suite");
});

test.afterAll(async () => {
  console.log("UI Test Suite Completed");
});

test.beforeEach(async ({ page }) => {
  console.log("Starting a new test");

  const logs = [];

  page.on("console", (message) => {
    logs.push(`[Browser ${message.type()}] ${message.text()}`);
  });

  page.on("pageerror", (error) => {
    logs.push(`[Page Error] ${error.message}`);
  });

  page.on("requestfailed", (request) => {
    logs.push(`[Request Failed] ${request.method()} ${request.url()}`);
  });

  executionLogs.set(page, logs);
});

test.afterEach(async ({ page }, testInfo) => {
  const logs = executionLogs.get(page) || [];

  // Add test execution details
  logs.push(`Test Name: ${testInfo.title}`);
  logs.push(`Test Status: ${testInfo.status}`);
  logs.push(`Execution Time: ${testInfo.duration} ms`);

  // Capture screenshot if test fails
  if (testInfo.status !== "passed" && !page.isClosed()) {
    try {
      const utils = new CommonUtils(page);

      const screenshot = await utils.takeScreenshot(
        `failure-${testInfo.title.replace(/[^a-zA-Z0-9-]/g, "-")}-worker-${testInfo.workerIndex}-retry-${testInfo.retry}`,
      );

      // Attach screenshot to Allure report
      await testInfo.attach("Failure Screenshot", {
        body: screenshot,
        contentType: "image/png",
      });

      logs.push("Failure screenshot captured and attached to report.");
    } catch (error) {
      logs.push(`Screenshot Error: ${error.message}`);
    }
  }

  // Add error details if test failed
  if (testInfo.error) {
    logs.push(`Failure Details: ${testInfo.error.message}`);
  }

  // Attach execution logs to Allure report
  await testInfo.attach("Execution Logs", {
    body: Buffer.from(logs.join("\n"), "utf-8"),
    contentType: "text/plain",
  });

  console.log("Execution logs attached to report");
});

test("Hooks verification test", async ({ page }) => {
  await page.goto("https://www.demoblaze.com/");

  await expect(page).toHaveTitle("STORE");
});
