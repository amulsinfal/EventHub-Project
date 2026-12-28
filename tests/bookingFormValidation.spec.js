const { test, expect } = require('@playwright/test');
const { POManager } = require('../pages/POManager');
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const eventsDataset = JSON.parse(JSON.stringify(require("../utils/eventsTestData.json")));

test('booking with empty data', async ({ page }) => {
    const poManager = new POManager(page);
    await poManager.loginPage.navigateToLogin();
    await poManager.loginPage.signIn(loginDataset.validCredential.email, loginDataset.validCredential.password);
    await poManager.homePage.clickOnEvents();
    await poManager.eventsPage.searchEvent(eventsDataset.searchText);
    await poManager.eventsPage.selectCategory(eventsDataset.category);
    await poManager.eventsPage.selectCity(eventsDataset.city);
    await expect(poManager.eventsPage.eventCard).toHaveCount(1);
    await poManager.eventsPage.clickBookNow();
    // Clicking Confirm Booking
    await poManager.eventDetailsPage.clickConfirmBookingButton();
    // Asserting: validation message for Name
    await expect(await poManager.eventDetailsPage.invalidName).toBeVisible();
    // Asserting: validation message for Email
    await expect(await poManager.eventDetailsPage.invalidEmail).toBeVisible();
    // Asserting: validation message for Phone
    await expect(await poManager.eventDetailsPage.invalidPhone).toBeVisible();
    // Asserting: Booking Confirmation not shown 
    await expect(poManager.eventDetailsPage.BookingConfirmed).not.toBeVisible();

})