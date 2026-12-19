import { Given, When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/hooks';


Given('Click login with credentials {string} and {string}', async function ( this: CustomWorld, username: string, password: string ) {
        await this.poManager.getLoginPage().GoToLoginPage();
        await this.poManager.getLoginPage().login(username, password);
});

Then('Verify Error message is displayed', async function () {
        await this.poManager.getLoginPage().verifyErrorMessage();
});