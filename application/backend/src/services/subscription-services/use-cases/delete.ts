import { AppError } from "@shared/app-error";
import { SubscriptionRepository } from "../repositories";
import { IResponseFmt, responseFormat } from "@shared/response-format";

export class SubscriptionDeleteUseCase {
    constructor(private subscriptionsRepository: SubscriptionRepository) {
        this.subscriptionsRepository = subscriptionsRepository
    }
  
    async execute(id: string): Promise<IResponseFmt | AppError> {
        const subscription = await this.subscriptionsRepository.getSubscription(id)

        if (!subscription) {
            throw new AppError("Subscription not found!", 404)        
        }

        const payload = await this.subscriptionsRepository.deleteSubscription(id)
        
        return responseFormat({
            data: payload, 
            message: "Subscription deleted",
            statusCode: 200

        })
    }
}