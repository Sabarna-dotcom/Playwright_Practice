import { type Page, Locator } from "@playwright/test";

export class DashboardPage {

  page:Page;
  productTitles:Locator;
  products:Locator;
  cartButton:Locator;
  orderConfirmation:Locator;

  constructor(page:Page) 
  {
    this.page = page;
    this.productTitles = page.locator(".card-body b");
    this.products = page.locator(".card-body");
    this.cartButton = page.locator("[routerlink*='cart']");
    this.orderConfirmation = page.locator("div li");
  }

  async searchProductAddToCart(productName:string) 
  {
    await this.productTitles.first().waitFor();
    const count = await this.products.count();
    for (let i = 0; i < count; ++i) {
      if ((await this.products.nth(i).locator("b").textContent()) === productName) {
        await this.products.nth(i).locator("text=Add To Cart").click();
      }
    }
  }

  async navigateToCart() {
    await this.cartButton.click();
    await this.orderConfirmation.first().waitFor();
  }

}

