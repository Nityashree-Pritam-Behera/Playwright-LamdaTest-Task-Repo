# LambdaTest Playwright 101 Automation Framework

## 📌 Overview
This project is a Playwright-based automation framework for testing web applications using the **Page Object Model (POM)** and **custom fixtures** approach. It is designed for scalability and maintainability.

---

## ✅ Features
- Playwright Test Runner integration
- Page Object Model (POM) for better reusability
- Custom fixtures for browser and page management
- Configurable via `playwright.config.js`
- Supports multiple browsers and environments
- Generates HTML reports in `playwright-report`

---

## 📂 Project Structure


---

## ⚙️ Fixtures Explanation
- **browserFixture.js**  
  - Responsible for creating a new browser instance for each test execution.
- **pageFixture.js**  
  - Initializes Page Object classes for all the web pages.
  - Provides reusable page instances for tests.

---

## ✅ Page Object Model (POM)
- Each web page has a dedicated **Page Class** inside `pages/` folder.
- Page classes contain:
  - **Locators** for web elements
  - **Methods** to interact with those elements

Example:
```javascript
class HomePage {
    constructor(page) {
        this.page = page;
        this.inputField = page.locator('#input');
    }
    async enterText(text) {
        await this.inputField.fill(text);
    }
}

1. Install dependencies
npm install

2. Run all tests
npx playwright test

3. Run in headed mode
npx playwright test --headed

4. Open the test report
npx playwright show-report
