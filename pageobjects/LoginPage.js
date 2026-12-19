class LoginPage {

    constructor(page) 
    {
        this.page = page;
        this.userEmail = page.locator("#userEmail");
        this.userPassword = page.locator("#userPassword");
        this.signInButton = page.locator("[value='Login']");
    }

    async GoToLoginPage()
    {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async validLogin(email, password)
    {
        await this.userEmail.fill(email);
        await this.userPassword.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState("networkidle");
    }
}

module.exports = { LoginPage };