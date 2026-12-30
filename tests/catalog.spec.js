const { test, expect } = require('@playwright/test');
const { customTest } = require('../fixtures/CustomFixtures.js')
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const eventsDataset = JSON.parse(JSON.stringify(require("../utils/eventsTestData.json")));

customTest('Verify all event titles and Book now button', async ({ poManager }) => {
    //const poManager = new POManager(page);
    await poManager.loginPage.navigateToLogin();
    await poManager.loginPage.signIn(loginDataset.validCredential.email, loginDataset.validCredential.password);
    await poManager.homePage.clickOnEvents();

    await poManager.eventsPage.searchEvent(eventsDataset.searchText);
    await poManager.eventsPage.selectCategory(eventsDataset.category);
    await poManager.eventsPage.selectCity(eventsDataset.city);

    await expect(poManager.eventsPage.eventCard).toHaveCount(1);
    await poManager.eventsPage.clickClearFilter();

    expect(await poManager.eventsPage.getEventCount()).toBeGreaterThanOrEqual(3);

    const eventCardCount = await poManager.eventsPage.eventCard.count();
    for (let i = 0; i <= eventCardCount - 1; i++) {
        await expect(poManager.eventsPage.eventTitle.nth(i)).not.toBeEmpty();
        await expect(poManager.eventsPage.bookNowButton.nth(i)).toBeVisible();
    }

});