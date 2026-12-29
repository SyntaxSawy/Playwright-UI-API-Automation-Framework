flowchart TD
A[Test Execution - Playwright] --> B[UI Test Suite]
A --> C[API Test Suite]

    B --> D[HomePage.js]
    B --> E[LoginPage.js]

    D --> F[DemoBlaze Website]
    E --> F

    C --> G[JSONPlaceholder API]

    D --> H[Utilities Layer]
    E --> H

    H --> I[Screenshot]
    H --> J[Common Waits]
    H --> K[Navigation]

    L[JSON Test Data] --> B
    L --> C

    A --> M[Hooks]
    M --> N[BeforeAll / BeforeEach]
    M --> O[AfterEach / AfterAll]

    A --> P[Allure Reporting]
