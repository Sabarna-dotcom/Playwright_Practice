import { type Page, Locator } from "@playwright/test";

export class CheckoutPage {

  page:Page;
  countrySelector:Locator;
  countryDropdown:Locator;
  emailLabel:Locator;
  placeOrderButton:Locator;
  orderSuccessMessage:Locator;

  constructor(page:Page) 
  {
    this.page = page;
    this.countrySelector = page.locator("[placeholder*='Country']");
    this.countryDropdown = page.locator(".ta-results");
    this.emailLabel = page.locator(".user__name label");
    this.placeOrderButton = page.locator(".action__submit");
    this.orderSuccessMessage = page.locator(".hero-primary");
  }

  async placeOrder(country:string) {
    const delayed = 100;
    await this.countrySelector.pressSequentially(country, { delay: delayed });
    await this.countryDropdown.waitFor();

    const optionsCount = await this.countryDropdown.locator("button").count();

    for (let i = 0; i < optionsCount; ++i) {
      let text:any;
      text = await this.countryDropdown.locator("button").nth(i).textContent();
      if (text.trim() === "India") {
        await this.countryDropdown.locator("button").nth(i).click();
        break;
      }
    }

    await this.placeOrderButton.click();
  }
}

