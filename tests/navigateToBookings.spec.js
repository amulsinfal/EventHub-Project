const { expect } = require('@playwright/test');
const { customTest } = require('../fixtures/CustomFixtures.js');

customTest('navigate to My Bookings page', async ({ signedInPage, poManager }) => {
    await signedInPage.goto('/bookings');
    await expect(poManager.bookingsPage.myBookingsHeader).toHaveText('My Bookings');
})