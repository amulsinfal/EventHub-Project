const base = require('@playwright/test');
const { POManager } = require('../pages/POManager');
const loginDataset = JSON.parse(JSON.stringify(require("../utils/loginTestData.json")));
const eventsDataset = JSON.parse(JSON.stringify(require("../utils/eventsTestData.json")));
const bookingDataset = JSON.parse(JSON.stringify(require("../utils/bookingTestData.json")));

exports.customTest = base.test.extend({

    poManager: async ({ page }, use) => {
        const poManager = new POManager(page);
        await use(poManager);
    },

    testData: async ({ }, use) => {
        await use({ loginData: loginDataset, eventData: eventsDataset, bookingData: bookingDataset, });
    }

});