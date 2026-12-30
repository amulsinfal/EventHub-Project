const base = require('@playwright/test');
const { POManager } = require('../pages/POManager');

exports.customTest = base.test.extend({

    poManager: async ({page}, use) =>{
        const poManager = new POManager(page);
        await use(poManager);
    }

});