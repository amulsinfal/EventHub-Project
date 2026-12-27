const { test, expect } = require('@playwright/test');
const { POManager } = require('../pages/POManager');
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const eventsDataset = JSON.parse(JSON.stringify(require("../utils/eventsTestData.json")));

test('Search an Event', async ({ page }) => {
    const poManager = new POManager(page);
    await poManager.loginPage.navigateToLogin();
    await poManager.loginPage.signIn(loginDataset.validCredential.email, loginDataset.validCredential.password);
    await poManager.homePage.clickOnEvents();

    await poManager.eventsPage.searchEvent(eventsDataset.searchText);
    await poManager.eventsPage.selectCategory(eventsDataset.category);
    await poManager.eventsPage.selectCity(eventsDataset.city);

    await expect(poManager.eventsPage.eventCard).toHaveCount(1);
    const titleOnCard = await poManager.eventsPage.getEventTitle();
    await expect(poManager.eventsPage.eventTitle).toHaveText(eventsDataset.expectedTitle);
    await expect(poManager.eventsPage.eventPrice).toBeVisible();
    const ticketPriceOnCard  = await poManager.eventsPage.getEventPrice();
    await expect(poManager.eventsPage.eventSeat).toBeVisible();

    await poManager.eventsPage.clickBookNow(eventsDataset.expectedTitle);
    await expect(page).toHaveURL(/\/events/);

    await expect(poManager.eventBookingPage.eventTitle).toHaveText(titleOnCard);
    expect(await poManager.eventBookingPage.getEventPrice()).toBe(ticketPriceOnCard);
});