const { test, expect } = require("@playwright/test");

let webContext;
const email = "rssarkar26@gmail.com";
const password = "Test@123";

test.beforeAll(async ({ browser }) => {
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
  await context.storageState({ path: "state.json" });

  webContext = await browser.newContext({ storageState: "state.json" });
});

test("Client App login", async ({}) => {
  const productName = "ZARA COAT 3";
  const country = "Ind";
  const delayed = 100;

  const page = await webContext.newPage();

  await page.goto("https://rahulshettyacademy.com/client");

  const products = page.locator(".card-body");
  const productTitles = page.locator(".card-body b");
  const cartButton = page.locator("[routerlink*='cart']");
  const checkoutButton = page.locator("text=Checkout");
  const countrySelector = page.locator("[placeholder*='Country']");
  const countryDropdown = page.locator(".ta-results");
  const orderConfirmation = page.locator("div li");
  const productCard = page.locator(`h3:has-text("${productName}")`);
  const emailLabel = page.locator(".user__name label");
  const placeOrderButton = page.locator(".action__submit");
  const orderSuccessMessage = page.locator(".hero-primary");
  const orderId = page.locator(".em-spacer-1 .ng-star-inserted");
  const myOrdersButton = page.locator("button[routerlink*='myorders']");
  const orderTable = page.locator("tbody");
  const orderTableRows = page.locator("tbody tr");
  const orderDetails = page.locator(".col-text");

  await productTitles.first().waitFor();

  const count = await products.count();

  for (let i = 0; i < count; ++i) {
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      await products.nth(i).locator("text=Add To Cart").click();
    }
  }

  await cartButton.click();
  await orderConfirmation.first().waitFor();
  const isProductVisible = await productCard.isVisible();

  await expect(isProductVisible).toBeTruthy();

  await checkoutButton.click();
  await countrySelector.pressSequentially(country, { delay: delayed });
  await countryDropdown.waitFor();

  const optionsCount = await countryDropdown.locator("button").count();

  for (let i = 0; i < optionsCount; ++i) {
    const text = await countryDropdown.locator("button").nth(i).textContent();
    if (text.trim() === "India") {
      await countryDropdown.locator("button").nth(i).click();
      break;
    }
  }

  await expect(await emailLabel).toHaveText(email);

  await placeOrderButton.click();

  await expect(await orderSuccessMessage).toHaveText(
    " Thankyou for the order. ",
  );
  const orderIdText = await orderId.textContent();
  console.log(orderIdText);

  await myOrdersButton.click();
  await orderTable.waitFor();
  const rows = await orderTableRows;

  for (let i = 0; i < (await rows.count()); ++i) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();
    console.log(rowOrderId, orderIdText);
    if (orderIdText.includes(rowOrderId)) {
      await rows.nth(i).locator("button").first().click();
      break;
    }
  }
  const orderIdDetails = await orderDetails.textContent();
  await expect(orderIdText.includes(orderIdDetails)).toBeTruthy();
});
