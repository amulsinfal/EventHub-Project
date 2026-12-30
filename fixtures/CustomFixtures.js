const base = require('@playwright/test');
const { POManager } = require('../pages/POManager');
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const eventsDataset = JSON.parse(JSON.stringify(require("../utils/eventsTestData.json")));
const bookingDataset = JSON.parse(JSON.stringify(require("../utils/bookingTestData.json")));

exports.customTest = base.test.extend({
    //Add a signedInPage fixture that opens a new browser context from the saved state, 
    // hands its page to the test, and closes the context in teardown
    signedInPage: async ({ browser}, use)=>{
        const context = await browser.newContext({ storageState: './playwright/.auth/state.json'})
        const page = await context.newPage();
        await use(page);
        await context.close();
    },

    poManager: async ({ signedInPage }, use) => {
        const poManager = new POManager(signedInPage);
        await use(poManager);
    },

    testData: async ({ }, use) => {
        await use({ loginData: loginDataset, eventData: eventsDataset, bookingData: bookingDataset, });
    }

});