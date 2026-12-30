const { test, expect } = require('@playwright/test');
const { customTest } = require('../fixtures/CustomFixtures.js')
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const eventsDataset = JSON.parse(JSON.stringify(require("../utils/eventsTestData.json")));

customTest('Search an Event', async ({ poManager }) => {
    await poManager.getLoginPage().navigateToLogin();
    await poManager.getLoginPage().signIn(loginDataset.validCredential.email, loginDataset.validCredential.password);
    await poManager.getHomePage().clickOnEvents();

    await poManager.getEventsPage().searchEvent(eventsDataset.searchText);
    await poManager.getEventsPage().selectCategory(eventsDataset.category);
    await poManager.getEventsPage().selectCity(eventsDataset.city);

    await expect(poManager.getEventsPage().eventCard).toHaveCount(1);
    const titleOnCard = await poManager.eventsPage.getEventTitle();
    await expect(poManager.getEventsPage().eventTitle).toHaveText(eventsDataset.expectedTitle);
    await expect(poManager.getEventsPage().eventPrice).toBeVisible();
    const ticketPriceOnCard = await poManager.getEventsPage().getEventPrice();
    await expect(poManager.getEventsPage().eventSeat).toBeVisible();

    await poManager.getEventsPage().clickBookNow(eventsDataset.expectedTitle);
    await expect(poManager.getEventsPage().getPageURL()).toMatch(/\/events/);

    await expect(poManager.getEventDetailsPage().eventTitle).toHaveText(titleOnCard);
    expect(await poManager.getEventDetailsPage().getEventPrice()).toBe(ticketPriceOnCard);
});