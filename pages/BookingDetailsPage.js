class BookingDetailsPage {

    constructor(page) {
        this.page = page;
        this.bookingRef = page.locator('.flex.flex-wrap.items-start .flex.items-center span').nth(0);
        this.customerEmail = page.locator('.space-y-3').filter({ has: page.getByText('Email') }).locator('.flex span').nth(3);
        this.totalPaid = page.locator('.space-y-3').filter({ has: page.getByText('Total Paid') }).locator('.flex span').nth(5);
        this.eligibiityCheck = page.getByTestId('check-refund-btn');
        this.refundMessage = page.getByTestId('refund-result');
        this.cancelBooking = page.getByRole('button', { name: 'Cancel Booking', exact: true });
        this.confirmCancelButton = page.getByRole('button', { name: 'Yes, cancel it', exact: true });
        this.cancelBookingDialog = page.getByRole('dialog', { name: 'Cancel this booking?', exact: true });
        this.confirmMessage = page.locator('.pointer-events-auto p.leading-snug');
    }

    async getTotalPaid() {
        return Number((await this.totalPaid.textContent())?.replace(/[$,]/g, '').trim());
    }

    async clickCheckEligibilityForRefundLink() {
        await this.eligibiityCheck.click();
        await this.refundMessage.waitFor({ status: 'visible' });
    }

    async clickCancelBooking() {
        await this.cancelBooking.click();
        await this.cancelBookingDialog.waitFor({ status: 'visible' });
    }

    async confirmCancel() {
        await this.confirmCancelButton.click();
    }

}

module.exports = { BookingDetailsPage }