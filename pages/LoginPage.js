class LoginPage {

    constructor(page) {
        this.page = page;
        this.emailField = page.getByRole('textbox', { name: 'Email', exact: true });
        this.passwordField = page.getByRole('textbox', { name: 'Password', exact: true });
        this.signInButton = page.getByRole('button', { name: 'Sign In', exact: true });
        this.errorMessage = page.locator('.pointer-events-auto p.leading-snug');
    }

    async signIn(email, password) {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async navigateToLogin() {
        await this.page.goto('/login');
    }
}

module.exports = {LoginPage};