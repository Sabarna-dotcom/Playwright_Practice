import { Before, After, setWorldConstructor, World, setDefaultTimeout, BeforeStep, AfterStep, Status, type ITestCaseHookParameter} from '@cucumber/cucumber';
import { chromium, type Browser, type Page } from '@playwright/test';
import { POManager } from '../../pageobjectsTS/PoManager';



// Default timeout: 60 seconds
setDefaultTimeout(60 * 1000);


// Custom World
export class CustomWorld extends World {

    browser!: Browser;
    page!: Page;
    poManager!: POManager;

}

setWorldConstructor(CustomWorld);


// Before Hook: Launch Browser and Initialize Page Objects
Before(async function (this: CustomWorld) {

    this.browser = await chromium.launch({
        headless: false
    });

    this.page = await this.browser.newPage();

    this.poManager = new POManager(this.page);

});


// After Hook: Close Browser
After(async function (this: CustomWorld) {

    if (this.browser) {
        await this.browser.close();
    }

});

BeforeStep(async function (this: CustomWorld) {
    console.log('Before Step Hook: Preparing for the next step...');
});

AfterStep(async function ( {result}: ITestCaseHookParameter ) {

    if (result?.status === Status.FAILED) {
        await this.page.screenshot({ path: `screenshots/step-failure-${Date.now()}.png` });
    }
    
});

