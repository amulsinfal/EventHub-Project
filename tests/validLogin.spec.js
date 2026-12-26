const { test, expect } = require('@playwright/test');
const {POManager} = require('../pages/POManager');
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));

test('login with valid credential', async({page}) =>{
    const poManager = new POManager(page);
    await poManager.loginPage.navigateToLogin();
    await poManager.loginPage.signIn(loginDataset.validCredential.email, loginDataset.validCredential.password);
    await expect(poManager.homePage.pageHeader).toBeVisible();
    await expect(poManager.homePage.userEmail).toHaveText(loginDataset.validCredential.email);
    await expect(poManager.homePage.logoutButton).toBeVisible();
});