
import { APIRequestContext, APIResponse } from '@playwright/test';

export interface LoginPayload {
    userEmail: string;
    userPassword: string;
}

export interface OrderPayload {
    orders: {
        country: string;
        productOrderedId: string;
    }[];
}

export interface CreateOrderResponse {
    token: string;
    orderId: string;
}

export class APIUtils {

    private apiContext: APIRequestContext;
    private loginPayload: LoginPayload;

    constructor(
        apiContext: APIRequestContext,
        loginPayload: LoginPayload
    ) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken(): Promise<string> {

        const loginResponse: APIResponse = await this.apiContext.post(
            'https://rahulshettyacademy.com/api/ecom/auth/login',
            {
                data: this.loginPayload
            }
        );

        if (!loginResponse.ok()) {
            throw new Error(`Login failed: ${loginResponse.status()}`);
        }

        const loginResponseJson: { token: string } =
            await loginResponse.json();

        const token: string = loginResponseJson.token;

        return token;
    }

    async createOrder(
        orderPayload: OrderPayload
    ): Promise<CreateOrderResponse> {

        const response: CreateOrderResponse = {
            token: await this.getToken(),
            orderId: ''
        };

        const orderResponse: APIResponse = await this.apiContext.post(
            'https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data: orderPayload,
                headers: {
                    Authorization: response.token,
                    'Content-Type': 'application/json'
                }
            }
        );

        if (!orderResponse.ok()) {
            throw new Error(`Order creation failed: ${orderResponse.status()}`);
        }

        const orderResponseJson: { orders: string[] } =
            await orderResponse.json();

        if (!orderResponseJson.orders?.[0]) {
            throw new Error('Order ID not found in API response');
        }

        response.orderId = orderResponseJson.orders[0];

        return response;
    }
}
