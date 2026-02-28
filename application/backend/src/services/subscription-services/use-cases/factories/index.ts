import { StripeClient } from "@config/stripe-client";
import { PrismaSubscriptionRepository } from "@services/subscription-services/repositories/prisma";
import { SubscriptionCreateUseCase, SubscriptionGetUseCase, SubscriptionDeleteUseCase, SubscriptionUpdateUseCase } from "@services/subscription-services/use-cases";
import { PrismaUsersRepository } from "@services/user-services/repositories/prisma";
import { tracer } from "@shared/tracer";

export class SubscriptionFactory{
    private prismaSubscriptionRepository  = new PrismaSubscriptionRepository()
    private prismaUsersRepository = new PrismaUsersRepository()
    private stripeClient = new StripeClient()
    
    makeSubscriptionCreateUseCase() {
        const subscriptionsCreateUseCase = new SubscriptionCreateUseCase(
            this.prismaSubscriptionRepository,
            this.stripeClient,
            this.prismaUsersRepository
        )
        
        return tracer("subscriptions-create-use-case", subscriptionsCreateUseCase)
    }
    
    makeSubscriptionUpdateUseCase() {
        const  subscriptionsUpdateUseCase = new SubscriptionUpdateUseCase(this.prismaSubscriptionRepository)
        return tracer("subscriptions-update-use-case", subscriptionsUpdateUseCase)
    }
    
    makeSubscriptionGetUseCase() {
        const  subscriptionsGetUseCase = new SubscriptionGetUseCase(this.prismaSubscriptionRepository)
        return tracer("subscriptions-get-use-case", subscriptionsGetUseCase)
    }

    makeSubscriptionDeleteUseCase() {
        const  subscriptionsDeleteUseCase = new SubscriptionDeleteUseCase(this.prismaSubscriptionRepository)
        return tracer("subscriptions-delete-use-case", subscriptionsDeleteUseCase)
    }
}