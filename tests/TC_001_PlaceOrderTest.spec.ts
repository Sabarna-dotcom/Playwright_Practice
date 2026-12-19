
import { test, expect } from '@playwright/test';
import { POManager } from '../pageobjectsTS/PoManager';
import testData from '../testdata/placeOrderTestData.json';

// Define test data interface
interface PlaceOrderData {
    email: string;
    password: string;
    productName: string;
    country: string;
}

// Type the dataset
const dataset: PlaceOrderData[] = testData;

for (const data of dataset) {

    test(`Place order for product: ${data.productName}`, async ({ page }) => {

        const poManager = new POManager(page);

        // Login
        await poManager.getLoginPage().GoToLoginPage();

        await poManager.getLoginPage().validLogin(
            data.email,
            data.password
        );

        // Search product and add to cart
        await poManager.getDashboardPage().searchProductAddToCart(
            data.productName
        );

        await poManager.getDashboardPage().navigateToCart();

        // Verify product and checkout
        await poManager.getCartPage().checkProductAndGoToCheckout();

        // Place order
        await poManager.getCheckoutPage().placeOrder(data.country);

        // Verify order confirmation
        expect(
            await poManager.getOrderConfirmationPage().extractOrderDetails()
        ).toBeTruthy();

    });
}
