const { test, expect } = require("@playwright/test");
const { POManager } = require("../pageobjects/POManager");
const dataset = JSON.parse(
  JSON.stringify(require("../testdata/placeOrderTestData.json")),
);

for(const data of dataset) {
  test(`Place order for product : ${data.productName}`, async ({ page }) => {
    const PoManager = new POManager(page);

    await PoManager.getLoginPage().GoToLoginPage();
    await PoManager.getLoginPage().validLogin(data.email, data.password);

    await PoManager.getDashboardPage().searchProductAddToCart(
      data.productName,
    );
    await PoManager.getDashboardPage().navigateToCart();

    await PoManager.getCartPage().checkProductAndGoToCheckout();

    await PoManager.getCheckoutPage().placeOrder(data.country);

    expect(
      await PoManager.getOrderConfirmationPage().extractOrderDetails(),
    ).toBeTruthy();
  });
}
