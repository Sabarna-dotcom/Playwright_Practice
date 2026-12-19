const { customtest } = require("../utils/test-base");
const { POManager } = require("../pageobjects/POManager");
const { expect } = require("@playwright/test")

customtest("Place order custom feature test", async ({ page,testDataforOrder }) => {
  const PoManager = new POManager(page);

  await PoManager.getLoginPage().GoToLoginPage();
  await PoManager.getLoginPage().validLogin(testDataforOrder.email, testDataforOrder.password);

  await PoManager.getDashboardPage().searchProductAddToCart(testDataforOrder.productName);
  await PoManager.getDashboardPage().navigateToCart();

  await PoManager.getCartPage().checkProductAndGoToCheckout();

  await PoManager.getCheckoutPage().placeOrder(testDataforOrder.country);

  expect(
    await PoManager.getOrderConfirmationPage().extractOrderDetails(),
  ).toBeTruthy();
});
