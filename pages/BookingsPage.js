class BookingsPage {

    constructor(page) {
        this.page = page;
        this.bookingCard = page.locator('#booking-card');
        this.bookingRef = this.bookingCard.locator('.booking-ref');
        this.myBookingsHeader = page.getByRole('heading', {name: 'My Bookings'});
    }

    getBookingReference(bookRef) {
        return this.bookingRef.filter({ hasText: bookRef })
    }

    getBookingStatus(bookRef) {
        return this.bookingCard.filter({ hasText: bookRef }).locator('span').nth(1);
    }

    async getTicketCount(bookRef) {
        return (await this.bookingCard.filter({ hasText: bookRef }).locator('.flex.flex-wrap').filter({ hasText: 'ticket' }).locator('span').nth(1).textContent())?.trim().split(' ')[1]
    }

    getEventTitle(bookRef) {
        return this.bookingCard.filter({ hasText: bookRef }).getByRole('heading');
    }

    async clickViewDetails(bookRef) {
        await this.bookingCard.filter({ hasText: bookRef }).getByRole('button', { name: 'View Details' }).click();
        await this.page.waitForLoadState('networkidle');
    }

}

module.exports = { BookingsPage }