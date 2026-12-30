class EventsPage {

    constructor(page) {
        this.page = page;
        this.searchBox = this.page.getByPlaceholder('Search events, venues…');
        this.categoryDropdown = this.page.getByRole('combobox').nth(0);
        this.cityDropdown = this.page.getByRole('combobox').nth(1);
        this.clearFilterButton = this.page.getByRole('button', { name: 'Clear filters', exact: true });
        this.eventCard = this.page.getByTestId('event-card');
        this.eventPrice = this.eventCard.locator('.flex.items-center p').filter({ hasText: '$' });
        this.eventSeat = this.eventCard.locator('.flex.items-center span').filter({ hasText: 'seat' });
        this.eventTitle = this.eventCard.getByRole('heading');
        this.bookNowButton = this.eventCard.getByRole('link', { name: 'Book Now', exact: true });
    }

    async searchEvent(searchText) {
        await this.searchBox.fill(searchText);
    }

    async selectCategory(categoryOption) {
        await this.categoryDropdown.selectOption(categoryOption);
    }

    async selectCity(cityOption) {
        await this.cityDropdown.selectOption(cityOption);
    }

    async clickClearFilter() {
        await this.clearFilterButton.click();
    }

    async getEventTitle() {
        return this.eventCard.getByRole('heading').textContent();
    }

    async getEventPrice() {
        return Number((await this.eventPrice.textContent())?.replace(/[$,]/g, '').trim());
    }

    async clickBookNow(eventTitle) {
        await this.eventCard.first().waitFor({ state: 'visible' });
        await this.eventCard.filter({ has: this.page.getByRole('heading', { name: eventTitle, exact: true }) }).getByRole('link', { name: 'Book Now', exact: true }).click();
        await this.page.waitForLoadState('networkidle');
    }

    async getEventCount() {
        await this.eventCard.last().waitFor({ state: 'visible' });
        return await this.eventCard.count();
    }

    getPageURL() {
        return this.page.url();
    }
}

module.exports = { EventsPage };