import { prisma } from "@config/prisma.client";
import { SubscriptionRepository } from "@services/subscription-services/repositories";
import { ISubscriptionCreateDTO, ISubscriptionResponseDTO, ISubscriptionUpdateDTO  } from "@models/subscription";

export class PrismaSubscriptionRepository implements SubscriptionRepository {
    async createSubscription(data: ISubscriptionCreateDTO): Promise<ISubscriptionResponseDTO> {
        const subscription = await prisma.subscription.create({
            data: {
                userId: data.userId,
                stripeCustomerId: data.stripeCustomerId,
                status: data.status
            },
            select: SAFE_SUBSCRIPTION_SELECT
        })
        return subscription
    }
    
    async getSubscription(id: string): Promise<ISubscriptionResponseDTO | null> {
        const subscription = await prisma.subscription.findUnique({
            where: {id},
            select: SAFE_SUBSCRIPTION_SELECT
        }) 
        return subscription
    }

    async updateSubscription(id: string, data: ISubscriptionUpdateDTO): Promise<ISubscriptionResponseDTO |  null> {
        const subscription = await prisma.subscription.update({
            where: {id},
            data: {
                stripeCustomerId: data.stripeCustomerId,
                typebotUrl: data.typebotUrl,
                evolutionApiKey: data.evolutionApiKey,
                status: data.status
            },
            select: SAFE_SUBSCRIPTION_SELECT

        })
        return subscription
    }

    async deleteSubscription(id: string): Promise<void> {
        await prisma.subscription.delete({
            where: {id}
        }) 
    }

}

// Set safe selection to return just wanted data
const SAFE_SUBSCRIPTION_SELECT = {
    id: true,
    status: true,
    typebotUrl: true,
    evolutionApiKey: true
};