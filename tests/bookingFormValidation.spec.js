const { expect } = require('@playwright/test');
const { customTest } = require ('../fixtures/CustomFixtures.js')

customTest('booking with empty data', async ({ signedInPage, poManager, testData }) => {
    // await poManager.loginPage.navigateToLogin();
    // await poManager.loginPage.signIn(testData.loginData.validCredential.email, testData.loginData.validCredential.password);
    // await poManager.homePage.clickOnEvents();

    signedInPage.goto('/');
    await poManager.homePage.clickOnEvents();
    await poManager.eventsPage.searchEvent(testData.eventData.searchText);
    await poManager.eventsPage.selectCategory(testData.eventData.category);
    await poManager.eventsPage.selectCity(testData.eventData.city);
    await expect(poManager.eventsPage.eventCard).toHaveCount(1);
    await poManager.eventsPage.clickBookNow();
    // Clicking Confirm Booking
    await poManager.eventDetailsPage.clickConfirmBookingButton();
    // Asserting: validation message for Name
    await expect(poManager.eventDetailsPage.invalidName).toBeVisible();
    // Asserting: validation message for Email
    await expect(poManager.eventDetailsPage.invalidEmail).toBeVisible();
    // Asserting: validation message for Phone
    await expect(poManager.eventDetailsPage.invalidPhone).toBeVisible();
    // Asserting: Booking Confirmation not shown 
    await expect(poManager.eventDetailsPage.BookingConfirmed).not.toBeVisible();

})