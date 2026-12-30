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
  
<img width="322" height="821" alt="image" src="https://github.com/user-attachments/assets/95ca0272-7f9a-4f0e-bcc5-a0489cee048b" />

---

### Directory Breakdown
* **`pages/`**: Contains Page Object classes representing individual web pages and components:
  * `LoginPage.js` – Locators and methods for user authentication.
  * `HomePage.js` – Locators and methods for browsing and interacting with events.
  * `EventsPage.js` – Locators and methods for Search box, category/city dropdowns, filter resets, and event card details.
  * `POManager.js` – Central manager that initializes and provides access to all Page Object instances.
  * `EventDetailsPage.js` –  Locators and methods for customer inputs, confirmation checks, and form validation errors.
  * `BookingsPage.js` – Locators and methods for finding booking cards by reference ID, card status, title, and seat count.
  * `BookingDetailsPage.js` – Locators and methods for checking payment totals, refund eligibility, and cancel bookings.
* **`tests/`**: Contains the Playwright test suites (`*.spec.js`).
  * `validLogin.spec.js` – Validates successful user login with valid credentials.
  * `invalidLogin.spec.js` – Verifies error handling and validation messages for invalid login attempts.
  * `guard.spec.js` – Tests automatic redirection to the login page for unauthenticated users.
  * `filteredSearch.spec.js` – Filters a specific event and verifies matching title and price on the booking page.
  * `catalog.spec.js` – Searches/filters events, clears filters, and checks all displayed event cards.
  * `bookTickes.spec.js` – Runs data-driven end-to-end bookings, verifies confirmation and detail screens, checks refunds, and cancels created bookings.
  * `bookingFormValidation.spec.js` – Submits an empty booking form and verifies error messages without creating a booking.
  * `bookings.spec.js` – Opens `/bookings` directly via `signedInPage` and verifies the My Bookings view without visiting `/login`.
  * `auth.setup.js` – Authenticates once before the test suite runs and saves storage state to `.auth/state.json`.
* **`utils/`**: Contains external test data files (`*.json`).
  * `loginTestData.json` – Valid and invalid user credentials.
  * `eventsTestData.json` – Search keywords, category/city filters, and expected event details.
  * `bookingTestData.json` – Stores event search filters, ticket quantities, customer details, and expected refund results.
* **fixtures/** : Contains custom Playwright test fixtures extending the base `test` object:
    - CustomFixtures.js – contains the `poManager` fixture that initializes `POManager` instance and is directly sent to test specs, contains the `testData` fixture that loads test data from `utils/` and is directly sent to the test specs,
    contains `signedInPage` browser context loaded from `.auth/state.json` that closes on teardown.
* **.auth/** : Stores the reusable browser session (`state.json`) generated once before UI tests run (excluded from version control via `.gitignore`).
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


