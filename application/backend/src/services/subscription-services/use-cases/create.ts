import { ISubscriptionCreateDTO } from "@models/subscription";
import { SubscriptionRepository } from "../repositories";
import { UsersRepository } from "@services/user-services/repositories";
import { StripeClient } from "@config/stripe-client";
import { IResponseFmt, responseFormat } from "@shared/response-format";
import { AppError } from "@shared/app-error";
import { PrismaUsersRepository } from "@services/user-services/repositories/prisma";

export class SubscriptionCreateUseCase {
    constructor(
        private subscriptionsRepository: SubscriptionRepository,
        private stripeClient: StripeClient,
        private usersRepository: UsersRepository
    ) {
        this.subscriptionsRepository = subscriptionsRepository
    }
  
    async execute(data: ISubscriptionCreateDTO): Promise<IResponseFmt | AppError> {
        const user = await this.usersRepository.getUser(data.userId);

        if (!user) {
            throw new AppError("User not found!", 404);
        }

        const stripeCustomer = await this.stripeClient.createCustomer(user.email);

        const subscriptionData: ISubscriptionCreateDTO = {
            ...data,
            stripeCustomerId: stripeCustomer.id,
        };

        const subscription = await this.subscriptionsRepository.createSubscription(subscriptionData);

        if (!subscription) {
            throw new AppError("Failed to create subscription", 500);        
        }
        
        return responseFormat({
            statusCode: 201,
            data: subscription,
            message: "Subscription and Stripe Customer created successfully"
        });
    }
}