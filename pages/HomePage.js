class HomePage{

    constructor(page){
        this.page = page;
        this.pageHeader = page.getByRole('heading' , { name : 'Discover & Book Amazing Events'});
        this.userEmail = page.getByTestId('user-email-display');
        this.logoutButton = page.getByRole('button', {name : 'Logout'});
        this.eventsLink = page.getByRole('link' , { name : 'Events', exact: true});
    }

    async clickOnEvents(){
        await this.eventsLink.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {HomePage};