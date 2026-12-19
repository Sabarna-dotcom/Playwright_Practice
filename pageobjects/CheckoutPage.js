class CheckoutPage {

  constructor(page) 
  {
    this.page = page;
    this.countrySelector = page.locator("[placeholder*='Country']");
    this.countryDropdown = page.locator(".ta-results");
    this.emailLabel = page.locator(".user__name label");
    this.placeOrderButton = page.locator(".action__submit");
    this.orderSuccessMessage = page.locator(".hero-primary");
  }

  async placeOrder(country) {
    const delayed = 100;
    await this.countrySelector.pressSequentially(country, { delay: delayed });
    await this.countryDropdown.waitFor();

    const optionsCount = await this.countryDropdown.locator("button").count();

    for (let i = 0; i < optionsCount; ++i) {
      const text = await this.countryDropdown.locator("button").nth(i).textContent();
      if (text.trim() === "India") {
        await this.countryDropdown.locator("button").nth(i).click();
        break;
      }
    }

    await this.placeOrderButton.click();
  }
}

module.exports = { CheckoutPage }