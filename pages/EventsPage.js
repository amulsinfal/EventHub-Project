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
        this.bookNowButton = this.eventCard.getByRole('link', { name: 'Book Now', exact: true })
    }

    async searchEvent(searchText) {
        await this.searchBox.fill(searchText);
        await this.page.waitForLoadState('networkidle');
    }

    async selectCategory(categoryOption) {
        await this.categoryDropdown.selectOption(categoryOption);
        await this.page.waitForLoadState('networkidle');
    }

    async selectCity(cityOption) {
        await this.cityDropdown.selectOption(cityOption);
        await this.page.waitForLoadState('networkidle');
    }

    async clickClearFilter() {
        await this.clearFilterButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async getEventTitle() {
        return this.eventCard.getByRole('heading').textContent();
    }

    async getEventPrice() {
        return Number((await this.eventPrice.textContent())?.replace(/[$,]/g, '').trim());
    }

    async clickBookNow(eventTitle) {
        await this.eventCard.filter({has: this.page.getByRole('heading', { name: eventTitle })}).getByRole('link', { name: 'Book Now', exact: true }).click();
    }

    async getEventCount(){
        await this.eventCard.last().waitFor({state:'visible'});
        return await this.eventCard.count();
    }

}

module.exports = { EventsPage };