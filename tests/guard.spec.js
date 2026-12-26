const {test, expect} = require('@playwright/test');

test('login page is displayed', async ({page}) =>{
    await page.goto('/bookings');
    await expect(page).toHaveURL(/\/login/);
})