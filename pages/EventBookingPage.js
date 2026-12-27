class EventBookingPage {

    constructor(page) {
        this.page = page;
        this.eventTitle = page.locator('.grid h1');
        this.eventPrice = page.locator('.grid .flex p').filter({ hasText: '$' });
    }

    async getEventPrice() {
        return Number((await this.eventPrice.textContent())?.replace(/[$,]/g, '').trim());
    }

}

module.exports = { EventBookingPage };