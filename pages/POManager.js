const { LoginPage } = require('./LoginPage');
const { HomePage } = require('./HomePage');
const { EventsPage } = require('./EventsPage');
const { EventBookingPage } = require('./EventBookingPage');

class POManager {

    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.homePage = new HomePage(this.page);
        this.eventsPage = new EventsPage(this.page);
        this.eventBookingPage = new EventBookingPage(this.page);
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

    getEventBookingPage() {
        return this.eventBookingPage;
    }
}

module.exports = { POManager };