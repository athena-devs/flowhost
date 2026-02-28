import { Request, Response } from "express";
import { SubscriptionFactory } from "@services/subscription-services/use-cases/factories";
import { StripeHelper } from "@shared/stripe";

export class WebhookController {
    private readonly factory:  SubscriptionFactory
    private readonly stripeHelper: StripeHelper

    constructor(){
        this.factory = new SubscriptionFactory
        this.stripeHelper = new StripeHelper
    }

    handleStripeWebhook = async (request: Request, response: Response) => {
        try {
            const checkoutData = this.stripeHelper.extractCheckoutData(request);

            if (checkoutData?.subscriptionId) {
                const updateSubscription = this.factory.makeSubscriptionUpdateUseCase();
                
                await updateSubscription.execute(checkoutData.subscriptionId, {
                    status: 'active',
                    stripeCustomerId: checkoutData.stripeCustomerId
                });
            }

            return response.status(200).send({ received: true });

        } catch (error: any) {
            return response.status(400).send(`Webhook Error: ${error.message}`);
        }
    }
}