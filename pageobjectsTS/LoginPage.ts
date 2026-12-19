import { type Page, Locator } from "@playwright/test";

export class LoginPage {

    page:Page;
    userEmail:Locator;
    userPassword:Locator;
    signInButton:Locator;
    errorMessage:Locator;


    constructor(page:Page) 
    {
        this.page = page;
        this.userEmail = page.locator("#userEmail");
        this.userPassword = page.locator("#userPassword");
        this.signInButton = page.locator("[value='Login']");
        this.errorMessage = page.getByText(/Incorrect/i);
    }

    async GoToLoginPage()
    {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async login(email:string, password:string) 
    {
        await this.userEmail.fill(email);
        await this.userPassword.fill(password);
        await this.signInButton.click();
    }

    async validLogin(email:string, password:string)
    {
        await this.userEmail.fill(email);
        await this.userPassword.fill(password);
        await this.signInButton.click();
    }

    async verifyErrorMessage()
    {
        await this.errorMessage.waitFor({state:"visible"});
    }
}

