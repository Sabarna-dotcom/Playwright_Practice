const { test } = require('@playwright/test');

exports.customtest = test.extend(
    {
        testDataforOrder: {
            email: "rssarkar26@gmail.com",
            password: "Test@123",
            productName: "ZARA COAT 3",
            country: "Ind"
        }
    }
)