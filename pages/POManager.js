const { LoginPage } = require('./LoginPage');
const { HomePage } = require('./HomePage');
const { EventsPage } = require('./EventsPage');
const { EventDetailsPage } = require('./EventDetailsPage');
const { BookingsPage } = require('./BookingsPage');
const { BookingDetailsPage } = require('./BookingDetailsPage');

class POManager {
    
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.homePage = new HomePage(this.page);
        this.eventsPage = new EventsPage(this.page);
        this.eventDetailsPage = new EventDetailsPage(this.page);
        this.bookingsPage = new BookingsPage(this.page);
        this.bookingDetailsPage = new BookingDetailsPage(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getHomePage() {
        return this.homePage;
    }

    getEventsPage() {
        return this.eventsPage;
    }

    getEventDetailsPage() {
        return this.eventDetailsPage;
    }

    getEventBookingPage() {
        return this.bookingsPage;
    }

    getBookingDetailsPage() {
        return this.bookingDetailsPage;
    }

}

module.exports = { POManager };