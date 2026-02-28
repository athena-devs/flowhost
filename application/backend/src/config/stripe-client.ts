import { env } from "@shared/env";
import Stripe from "stripe";

export class StripeClient {
    private stripe: Stripe

    constructor() {
        this.stripe = new Stripe(env.STRIPE_SECRET_KEY, {
            // @ts-ignore
            apiVersion: "2026-02-25.clover",
            typescript: true,
            appInfo: {
                name: 'FlowHost',
                version: '1.0.0'
            }
        })
    }

    async createCustomer(email: string) {
        const params: Stripe.CustomerCreateParams = {
            description: "Customer created",
            email: email,  
        }

        const customer = await this.stripe.customers.create(params)
        
        return customer
    }

    constructEvent(payload: Buffer | string, signature: string) {
        return this.stripe.webhooks.constructEvent(
            payload,
            signature,
            env.STRIPE_WEBHOOK_SECRET
        );
    }
}