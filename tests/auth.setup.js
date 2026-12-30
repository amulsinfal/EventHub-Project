const { test, expect } = require('@playwright/test');
import path from 'path';
const { POManager } = require('../pages/POManager');
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const authFile = path.join(__dirname, '../playwright/.auth/state.json');

test('Initial Login', async ({ page }) => {
    // Perform authentication steps.
    const poManager = new POManager(page);
    await poManager.loginPage.navigateToLogin();
    await poManager.loginPage.signIn(loginDataset.validCredential.email, loginDataset.validCredential.password);
    await expect(poManager.homePage.pageHeader).toBeVisible();
    await expect(poManager.homePage.userEmail).toHaveText(loginDataset.validCredential.email);
    await expect(poManager.homePage.logoutButton).toBeVisible();
    // End of authentication steps.
    await page.context().storageState({ path: authFile });
});