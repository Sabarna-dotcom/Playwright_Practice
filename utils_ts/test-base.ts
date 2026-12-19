import { test as baseTest } from "@playwright/test";

interface TestDataForOrder {

    email: string;
    password: string;
    productName: string;
    country: string;

};

export const customtest = baseTest.extend<{testDataforOrder:TestDataForOrder}>(
    {
        testDataforOrder: {
            email: "rssarkar26@gmail.com",
            password: "Test@123",
            productName: "ZARA COAT 3",
            country: "Ind"
        }
    }
)