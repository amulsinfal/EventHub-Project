const { expect } = require('@playwright/test');
const { customTest } = require('../fixtures/CustomFixtures.js')
const bookingDataset = JSON.parse(JSON.stringify(require("../utils/bookingTestData.json")));

for (const data of bookingDataset) {
    customTest(`verify booking of tickets for ${data.title}`, async ({ poManager, testData }) => {
        await poManager.loginPage.navigateToLogin();
        await poManager.loginPage.signIn(testData.loginData.validCredential.email, testData.loginData.validCredential.password);
        await poManager.homePage.clickOnEvents();
        await poManager.eventsPage.searchEvent(data.searchText)
        await poManager.eventsPage.selectCategory(data.category);
        await poManager.eventsPage.selectCity(data.city);
        await poManager.eventsPage.clickBookNow(data.title);
        await poManager.eventDetailsPage.fillBookingForm(data.quantity, data.customer.name, data.customer.email, data.customer.phone);
        await poManager.eventDetailsPage.clickConfirmBookingButton();

        // Asserting: Booking Confirmed  
        await expect(poManager.eventDetailsPage.BookingConfirmed).toBeVisible();
        // Asserting: booking reference is shown, 
        await expect(poManager.eventDetailsPage.bookingRef).toBeVisible();
        // Asserting: Customer name is same as in json.
        await expect(poManager.eventDetailsPage.customer).toHaveText(data.customer.name);
        // Asserting: Ticket quantity is same as in json.
        await expect(poManager.eventDetailsPage.ticket).toHaveText(String(data.quantity));
        // Asserting:  Total equals price per ticket × quantity
        const pricePerTicket = await poManager.eventDetailsPage.getEventPrice();
        const ticketQuantity = data.quantity;
        const expectedTotal = pricePerTicket * ticketQuantity;
        const actualTotal = await poManager.eventDetailsPage.getTotalPrice();
        expect(actualTotal).toBe(expectedTotal);

        // Storing the booking details:
        const storedBookingRef = await poManager.eventDetailsPage.getBookingReference();
        const storedBookedTicketCount = await poManager.eventDetailsPage.getBookedTicketQuantity();

        // Opening My Bookings Link
        await poManager.eventDetailsPage.clickMyBookingsLink();
        // Find the card by the stored reference
        await expect(poManager.bookingsPage.getBookingReference(storedBookingRef)).toBeVisible();
        // Asserting: status confirmed
        await expect( poManager.bookingsPage.getBookingStatus(storedBookingRef)).toHaveText('confirmed')
        // Asserting: the event title
        await expect( poManager.bookingsPage.getEventTitle(storedBookingRef)).toHaveText(data.title)
        // Asserting: the ticket count
        expect(await poManager.bookingsPage.getTicketCount(storedBookingRef)).toEqual(String(storedBookedTicketCount))

        // Opening booking details page
        await poManager.bookingsPage.clickViewDetails(storedBookingRef);
        // Asserting: the reference 
        await expect(poManager.bookingDetailsPage.bookingRef).toHaveText(storedBookingRef);
        // Asserting: the customer email
        await expect(poManager.bookingDetailsPage.customerEmail).toHaveText(data.customer.email);
        // Asserting: total paid.
        expect(await poManager.bookingDetailsPage.getTotalPaid()).toEqual(expectedTotal);

        // Checking eligibility for refund?
        await poManager.bookingDetailsPage.clickCheckEligibilityForRefundLink();
        await expect(poManager.bookingDetailsPage.refundMessage).toContainText(data.expectedRefund, { timeout: 10000 });

        // Cancelling the booking 
        await poManager.bookingDetailsPage.clickCancelBooking();
        // Confirming cancellation
        await poManager.bookingDetailsPage.confirmCancel();
        // Asserting: the Message. 
        await expect(poManager.bookingDetailsPage.confirmMessage).toHaveText('Booking cancelled successfully');
        // Asserting:  Reference no longer appears in My Bookings.
        await expect(poManager.bookingsPage.getBookingReference(storedBookingRef)).not.toBeVisible();

    });
}