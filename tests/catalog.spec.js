const { test, expect } = require('@playwright/test');
const { customTest } = require('../fixtures/CustomFixtures.js')

customTest('Verify all event titles and Book now button', async ({ poManager, testData }) => {
    await poManager.loginPage.navigateToLogin();
    await poManager.loginPage.signIn(testData.loginData.validCredential.email, testData.loginData.validCredential.password);
    await poManager.homePage.clickOnEvents();

    await poManager.eventsPage.searchEvent(testData.eventData.searchText);
    await poManager.eventsPage.selectCategory(testData.eventData.category);
    await poManager.eventsPage.selectCity(testData.eventData.city);

    await expect(poManager.eventsPage.eventCard).toHaveCount(1);
    await poManager.eventsPage.clickClearFilter();

    expect(await poManager.eventsPage.getEventCount()).toBeGreaterThanOrEqual(3);

    const eventCardCount = await poManager.eventsPage.eventCard.count();
    for (let i = 0; i <= eventCardCount - 1; i++) {
        await expect(poManager.eventsPage.eventTitle.nth(i)).not.toBeEmpty();
        await expect(poManager.eventsPage.bookNowButton.nth(i)).toBeVisible();
    }

});