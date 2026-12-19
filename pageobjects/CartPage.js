class CartPage {

    constructor(page) {
        this.page = page
        this.checkoutButton = page.locator("text=Checkout");
    }

    async checkProductAndGoToCheckout() {
        await this.checkoutButton.click();
    }

}

module.exports = { CartPage }