import { test as base, request, Page, APIRequestContext } from '@playwright/test';
import { APIUtils } from './APIUtils';

// Login payload
interface LoginPayload {
    userEmail: string;
    userPassword: string;
}

// Order payload
interface OrderPayload {
    orders: {
        country: string;
        productOrderedId: string;
    }[];
}

// API response
interface CreateOrderResponse {
    token: string;
    orderId: string;
}

// Custom fixtures
interface MyFixtures {
    authenticatedPage: Page;
    createOrder: CreateOrderResponse;
}

// Login credentials
const email = 'rssarkar26@gmail.com';
const password = 'Test@123';

const loginPayload: LoginPayload = {
    userEmail: email,
    userPassword: password
};

const orderPayload: OrderPayload = {
    orders: [
        {
            country: 'India',
            productOrderedId: '6960eac0c941646b7a8b3e68'
        }
    ]
};

// Extend Playwright test
export const customtest = base.extend<MyFixtures>({

    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        const userEmail = page.locator('#userEmail');
        const userPassword = page.locator('#userPassword');
        const loginButton = page.locator("[value='Login']");

        await page.goto('https://rahulshettyacademy.com/client');

        await userEmail.fill(email);
        await userPassword.fill(password);

        await loginButton.click();

        await page.waitForLoadState('networkidle');

        await use(page);

        await context.close();
    },

    createOrder: async ({}, use) => {

        const apiContext: APIRequestContext = await request.newContext();

        try {
            const apiUtils = new APIUtils(apiContext, loginPayload);

            const response: CreateOrderResponse =
                await apiUtils.createOrder(orderPayload);

            await use(response);

        } finally {
            await apiContext.dispose();
        }
    }
});
