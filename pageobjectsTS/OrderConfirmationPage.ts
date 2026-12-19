import { type Page, Locator } from "@playwright/test";

export class OrderConfirmationPage {

  page:Page;
  orderId:Locator;
  myOrdersButton:Locator;
  orderTable:Locator;
  orderTableRows:Locator;
  orderDetails:Locator;

  constructor(page:Page) {
    this.page = page;
    this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    this.myOrdersButton = page.locator("button[routerlink*='myorders']");
    this.orderTable = page.locator("tbody");
    this.orderTableRows = page.locator("tbody tr");
    this.orderDetails = page.locator(".col-text");
  }

  async extractOrderDetails() {
    let orderIdText:any;
    orderIdText = await this.orderId.textContent();

    await this.myOrdersButton.click();
    await this.orderTable.waitFor();
    const rows = await this.orderTableRows;

    for (let i = 0; i < (await rows.count()); ++i) {
      let rowOrderId:any;
      rowOrderId = await rows.nth(i).locator("th").textContent();

      if (orderIdText.includes(rowOrderId)) {
        await rows.nth(i).locator("button").first().click();
        break;
      }
    }

    return await this.orderDetails.textContent();
  }
}

