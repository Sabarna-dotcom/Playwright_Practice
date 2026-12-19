import { Given, When, Then, } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/hooks';


Given('a login to application with {string} and {string}', async function ( this: CustomWorld, username: string, password: string ) {

        await this.poManager.getLoginPage().GoToLoginPage();
        await this.poManager.getLoginPage().validLogin(username, password);
    }
);


When('Add {string} to cart', async function ( this: CustomWorld, productName: string ) {

        await this.poManager.getDashboardPage().searchProductAddToCart(productName);
        await this.poManager.getDashboardPage().navigateToCart();
    }
);


Then('Go to Checkout', async function (this: CustomWorld) {
        
        await this.poManager.getCartPage().checkProductAndGoToCheckout();
    }
);


Then('Enter valid details and Place the Order with country {string}',async function ( this: CustomWorld, country: string ) {

        await this.poManager.getCheckoutPage().placeOrder(country);
    }
);


Then('Verify order confirmation message is displayed and extract the order details', async function (this: CustomWorld) {

        await this.poManager.getOrderConfirmationPage().extractOrderDetails();
    }
);
