import { StripeClient } from "@config/stripe-client";
import { Request } from "express";

export class StripeHelper {
    private stripeClient: StripeClient;

    constructor() {
        this.stripeClient = new StripeClient();
    }

    public extractCheckoutData(request: Request) {
        const signature = request.headers['stripe-signature'] as string;
        
        if (!signature) {
            throw new Error("Missing stripe-signature header");
        }

        const event = this.stripeClient.constructEvent(request.body, signature);

        if (event.type === 'checkout.session.completed') {
            const session = event.data.object as any;
            
            return {
                subscriptionId: session.client_reference_id as string | undefined,
                stripeCustomerId: session.customer as string
            };
        }

        return null; 
    }
}