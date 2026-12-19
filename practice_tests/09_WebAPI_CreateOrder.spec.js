const {test,expect,request} = require('@playwright/test');
import { APiUtils } from './utils/APIUtils';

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

let response;

test.beforeAll(async () => {
 
  const apiContext = await request.newContext();
  const apiUtils = new APiUtils(apiContext,loginPayload);
  response =  await apiUtils.createOrder(orderPayload);

});


test('Client App login', async ({ page }) => 
{
   await page.addInitScript(value => {
      window.localStorage.setItem('token', value);
   }, response.token);
   

   const myOrdersButton = page.locator("button[routerlink*='myorders']");
   const orderTable = page.locator("tbody");
   const orderTableRows = page.locator("tbody tr");
   const orderDetails = page.locator(".col-text");


   await page.goto("https://rahulshettyacademy.com/client");


   await myOrdersButton.click();
   await orderTable.waitFor();
   const rows = await orderTableRows;
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (createOrder.response.orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await orderDetails.textContent();
   await expect(createOrder.response.orderId.includes(orderIdDetails)).toBeTruthy();

});