# EventHub Project
EventHub is a real event-ticketing platform for playwright automation practice. This project is a playwright automation framework, to test a live e-ticketing test cases.

---

### Tech & Tools:
* **Automation Framework:** Playwright
* **Language:** JavaScript / TypeScript
* **Runtime:** Node.js
* **Design Pattern:** Page Object Model (POM)
* **CI/CD:** GitHub Actions
* **IDE:** Visual Studio Code

---

## Project Architecture & Folder Structure:   
This project follows the **Page Object Model (POM)** design pattern to separate page locators and user actions from test scripts.  
  
<img width="316" height="444" alt="image" src="https://github.com/user-attachments/assets/b500e8ae-ce76-448c-9d07-d81e1844c097" />

---

### Directory Breakdown
* **`pages/`**: Contains Page Object classes representing individual web pages and components:
  * `LoginPage.js` – Locators and methods for user authentication.
  * `HomePage.js` – Locators and methods for browsing and interacting with events.
  * `POManager.js` – Central manager that initializes and provides access to all Page Object instances.
* **`tests/`**: Contains the Playwright test suites (`*.spec.js`).
  * `validLogin.spec.js` – Validates successful user login with valid credentials.
  * `invalidLogin.spec.js` – Verifies error handling and validation messages for invalid login attempts.
  * `guard.spec.js` – Tests automatic redirection to the login page for unauthenticated users.
* **`utils/`**: Contains external test data files (`*.json`).
* **`.github/workflows/`**: Contains GitHub Actions CI/CD pipeline configurations for automated test execution.
* **`playwright.config.js`**: Global Playwright configuration file (browsers, timeouts, reporters, and environment settings).

---

### Installation & Setup
1. **Clone the repository:**
   ```bash
   git clone https://github.com/amulsinfal/EventHub-Project.git
   ```

2. **Navigate to the project directory:**
   ```
   cd EventHub-Project
   ```

3. **Install dependencies and Playwright browsers:**
   ```
   npm install
   npx playwright install
   ```

---

## Running Tests

* **Run all tests (headless mode):**
  ```
  npx playwright test
  ```

* **Run tests in headed mode (with browser UI):**
  ```
  npx playwright test --headed
  ```

* **Run tests using Playwright UI Mode:**
  ```
  npx playwright test --ui
  ```

* **View the HTML test report:**
  ```
  npx playwright show-report
  ```


