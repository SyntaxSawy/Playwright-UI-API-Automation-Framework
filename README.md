# Software Testing Automation Framework

## 1. Project Overview

This project is an automated software testing framework developed using Playwright with JavaScript.

The framework performs:

- UI automation testing of the DemoBlaze website.
- API automation testing using JSONPlaceholder.
- Data-driven testing using JSON and XML.
- Automated test reporting using Allure.

## 2. Technologies Used

- JavaScript
- Node.js
- Playwright
- Allure Reporting
- AJV (JSON Schema Validation)
- Fast XML Parser
- JSON
- XML

## 3. Project Structure

```text
Software-Testing-Project/
│
├── pages/
│   ├── HomePage.js
│   └── LoginPage.js
│
├── tests/
│   ├── UI/
│   │   ├── homepage.spec.js
│   │   ├── login.spec.js
│   │   └── hooks.spec.js
│   │
│   └── API/
│       ├── api.spec.js
│       └── xmlData.js
│
├── test-data/
│   ├── loginData.json
│   ├── apiData.json
│   ├── apiData.xml
│   └── postSchema.json
│
├── utilities/
│   └── commonUtils.js
│
├── screenshots/
│
├── playwright.config.js
├── package.json
├── README.md
└── ARCHITECTURE.md
```

## 4. Installation and Setup

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## 5. Running Tests

Run all test cases:

```bash
npx playwright test
```

Run UI tests only:

```bash
npx playwright test tests/UI
```

Run API tests only:

```bash
npx playwright test tests/API
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

## 6. UI Automation Testing

The UI automation tests use the DemoBlaze website.

Test coverage includes:

- Homepage verification.
- Login functionality.
- Element visibility verification.
- Page Object Model (POM).
- JSON-based login test data.
- Test hooks (beforeAll, afterAll, beforeEach, afterEach).

## 7. API Automation Testing

The API automation tests use JSONPlaceholder.

The following HTTP methods are tested:

- GET: Fetch all posts.
- POST: Create a new post.
- PUT: Update an existing post.
- PATCH: Partially update a post.
- DELETE: Delete a post.

API validations include:

- HTTP response status codes.
- Response body validation.
- Response headers.
- Response time.
- JSON Schema validation using AJV.

## 8. Test Data Management

The framework uses JSON and XML files to manage test data.

**JSON files:**

- loginData.json: Login credentials.
- apiData.json: API request payloads and test data.
- postSchema.json: JSON response schema validation.

**XML files:**

- apiData.xml: API base URL, endpoints, and expected HTTP status codes.

XML data is read and parsed using Fast XML Parser.

## 9. Page Object Model (POM)

The Page Object Model is implemented to separate page elements and actions from test cases.

- HomePage.js: Contains homepage elements and navigation actions.
- LoginPage.js: Contains login page elements and login functionality.

This approach improves code reusability and maintainability.

## 10. Utilities and Test Hooks

The CommonUtils.js file contains reusable methods such as:

- Navigation.
- Wait functionality.
- Screenshot capturing.

Playwright hooks are implemented to manage test execution:

- beforeAll
- afterAll
- beforeEach
- afterEach

Failure screenshots are captured to help identify test failures.

## 11. Allure Reporting

Allure is used to generate test execution reports.

Generate the Allure report:

```bash
npx allure generate allure-results --clean -o allure-report
```

Open the report:

```bash
npx allure open allure-report
```

The report provides test execution summaries, passed and failed test cases, and execution details.

## 12. Important Note

JSONPlaceholder is a fake REST API designed for testing and development purposes.

POST, PUT, PATCH, and DELETE requests return simulated responses. Changes are not permanently saved on the server.

## 13. Conclusion

This project demonstrates UI and API automation using Playwright and JavaScript. It implements POM, reusable utilities, test hooks, JSON/XML-based test data management, JSON Schema validation, and Allure reporting.
