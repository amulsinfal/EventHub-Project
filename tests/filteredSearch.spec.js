const { test, expect } = require('@playwright/test');
const { customTest } = require('../fixtures/CustomFixtures.js')

customTest('Search an Event', async ({ poManager, testData }) => {
    await poManager.getLoginPage().navigateToLogin();
    await poManager.getLoginPage().signIn(testData.loginData.validCredential.email, testData.loginData.validCredential.password);
    await poManager.getHomePage().clickOnEvents();

    await poManager.getEventsPage().searchEvent(testData.eventData.searchText);
    await poManager.getEventsPage().selectCategory(testData.eventData.category);
    await poManager.getEventsPage().selectCity(testData.eventData.city);

    await expect(poManager.getEventsPage().eventCard).toHaveCount(1);
    const titleOnCard = await poManager.eventsPage.getEventTitle();
    await expect(poManager.getEventsPage().eventTitle).toHaveText(testData.eventData.expectedTitle);
    await expect(poManager.getEventsPage().eventPrice).toBeVisible();
    const ticketPriceOnCard = await poManager.getEventsPage().getEventPrice();
    await expect(poManager.getEventsPage().eventSeat).toBeVisible();

    await poManager.getEventsPage().clickBookNow(testData.eventData.expectedTitle);
    expect(poManager.getEventsPage().getPageURL()).toMatch(/\/events/);

    await expect(poManager.getEventDetailsPage().eventTitle).toHaveText(titleOnCard);
    expect(await poManager.getEventDetailsPage().getEventPrice()).toBe(ticketPriceOnCard);
});