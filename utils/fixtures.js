const base = require("@playwright/test");
import { APiUtils } from './APIUtils'
const { request } = require("@playwright/test");

const email = "rssarkar26@gmail.com";
const password = "Test@123";

const loginPayload = {
    userEmail: "rssarkar26@gmail.com", 
    userPassword: "Test@123"
};

const orderPayload = {
    orders:[
      {
         country: "India", 
         productOrderedId: "6960eac0c941646b7a8b3e68"
      }
    ]
};


exports.customtest = base.test.extend({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const userEmail = page.locator("#userEmail");
    const userPassword = page.locator("#userPassword");
    const loginButton = page.locator("[value='Login']");

    await page.goto("https://rahulshettyacademy.com/client");

    await userEmail.fill(email);
    await userPassword.fill(password);
    await loginButton.click();
    await page.waitForLoadState("networkidle");

    await use(page);

    await context.close();
  },
  createOrder: async ({ }, use) => {
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayload);
    let response = await apiUtils.createOrder(orderPayload);
    await use(response);
  }
});
