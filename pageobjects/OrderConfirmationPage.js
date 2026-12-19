class OrderConfirmationPage {
  constructor(page) {
    this.page = page;
    this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    this.myOrdersButton = page.locator("button[routerlink*='myorders']");
    this.orderTable = page.locator("tbody");
    this.orderTableRows = page.locator("tbody tr");
    this.orderDetails = page.locator(".col-text");
  }

  async extractOrderDetails() {
    const orderIdText = await this.orderId.textContent();

    await this.myOrdersButton.click();
    await this.orderTable.waitFor();
    const rows = await this.orderTableRows;

    for (let i = 0; i < (await rows.count()); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();

      if (orderIdText.includes(rowOrderId)) {
        await rows.nth(i).locator("button").first().click();
        break;
      }
    }
    const orderIdDetails = await this.orderDetails.textContent();
    return orderIdDetails;
  }
}

module.exports = { OrderConfirmationPage };
