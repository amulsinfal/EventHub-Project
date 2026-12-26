const { test, expect } = require('@playwright/test');
const { POManager } = require('../pages/POManager');
const dataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));

test('login with invalid credential', async ({ page }) => {
    const poManager = new POManager(page);
    await poManager.loginPage.navigateToLogin()
    await poManager.loginPage.signIn(dataset.invalidCredential.email, dataset.invalidCredential.password);
    await expect(poManager.loginPage.errorMessage).toBeVisible();
    await expect(poManager.loginPage.errorMessage).toHaveText(dataset.invalidCredential.errorMessage);
    await expect(page).toHaveURL(/\/login/);
    
});