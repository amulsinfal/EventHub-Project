class EventDetailsPage {

    constructor(page) {
        this.page = page;
        this.eventTitle = page.locator('.grid h1');
        this.eventPrice = page.locator('.flex.items-center').filter({ hasText: 'Book Tickets', exact: true }).locator('span');
        this.increaseTicketButton = page.locator('.space-y-4 button').filter({ hasText: '+' });
        this.decreaseTicketButton = page.locator('.space-y-4 button').filter({ hasText: '-' });
        this.fullNameTextbox = page.getByRole('textbox', { name: 'Full Name*', exact: true });
        this.emailTextbox = page.getByRole('textbox', { name: 'Email*', exact: true });
        this.phoneNumberTextbox = page.getByRole('textbox', { name: 'Phone Number*', exact: true });
        this.bookingTotal = page.locator('.space-y-4 span').nth(8);
        this.confirmBookingButton = page.locator('.space-y-4 button').filter({ hasText: 'Confirm Booking' });
        this.BookingConfirmed = page.getByRole('heading', { name: 'Booking Confirmed!' });
        this.bookingRef = page.locator('.text-center .flex.items-center').filter({ hasText: 'Booking Ref' }).locator('span').nth(1)
        this.customer = page.locator('.text-center .flex.items-center').filter({ hasText: 'Customer' }).locator('span').nth(1)
        this.ticket = page.locator('.text-center .flex.items-center').filter({ hasText: 'Tickets' }).locator('span').nth(1)
        this.total = page.locator('.text-center .flex.items-center').filter({ hasText: 'Total' }).locator('span').nth(1)
        this.viewMyBookings = page.getByRole('button', { name: 'View My Bookings', exact: true });
        this.browseMoreEvents = page.getByRole('button', { name: 'Browse More Events', exact: true });
        this.myBookingLink = page.locator('.flex.items-center').getByRole('link', { name: 'My Bookings', exact: true });
        this.invalidName = page.locator('.space-y-4 p').filter({ hasText: 'Name must be at least 2 chars', exact: true });
        this.invalidEmail = page.locator('.space-y-4 p').filter({ hasText: 'Enter a valid email', exact: true });
        this.invalidPhone = page.locator('.space-y-4 p').filter({ hasText: 'Enter a valid 10-digit phone', exact: true });
    }

    async getBookingReference() {
        return (await this.bookingRef.textContent()).trim();
    }

    async getEventPrice() {
        return Number((await this.eventPrice.textContent())?.replace(/[$,]/g, '').trim());
    }

    async fillBookingForm(quantity, name, email, phoneNumber) {
        for (let i = 1; i < quantity; i++) {
            await this.increaseTicketButton.click();
        }
        await this.fullNameTextbox.fill(name);
        await this.emailTextbox.fill(email);
        await this.phoneNumberTextbox.fill(phoneNumber);
    }

    async clickConfirmBookingButton() {
        await this.confirmBookingButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async getTotalPrice() {
        return Number((await this.total.textContent())?.replace(/[$,]/g, '').trim());
    }

    async clickMyBookingsLink() {
        await this.myBookingLink.click();
        await this.page.waitForLoadState('networkidle');
    }

    async getBookingReference() {
        return (await this.bookingRef.textContent())?.trim();
    }

    async getBookedTicketQuantity() {
        return (await this.ticket.textContent())?.trim();
    }

}

module.exports = { EventDetailsPage };