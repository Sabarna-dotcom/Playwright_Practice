const { test, expect, request } = require("@playwright/test");

const { customtest } = require("./utils/fixtures");

customtest("Fixture Demo", async ({ authenticatedPage, createOrder }) => {
  const myOrdersButton = authenticatedPage.locator("button[routerlink*='myorders']");
  const orderTable = authenticatedPage.locator("tbody");
  const orderTableRows = authenticatedPage.locator("tbody tr");
  const orderDetails = authenticatedPage.locator(".col-text");

  await authenticatedPage.goto("https://rahulshettyacademy.com/client");

  await myOrdersButton.click();
  await orderTable.waitFor();
  const rows = await orderTableRows;

  for (let i = 0; i < (await rows.count()); ++i) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();
    if (createOrder.orderId.includes(rowOrderId)) {
      await rows.nth(i).locator("button").first().click();
      break;
    }
  }
  const orderIdDetails = await orderDetails.textContent();
  await expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
});
