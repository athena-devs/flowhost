import { AppError } from "@shared/app-error";
import { SubscriptionRepository } from "../repositories";
import { IResponseFmt, responseFormat } from "@shared/response-format";

export class SubscriptionGetUseCase {
    constructor(private subscriptionsRepository: SubscriptionRepository) {
        this.subscriptionsRepository = subscriptionsRepository
    }
  
    async execute(id: string): Promise<IResponseFmt | AppError> {
        const payload = await this.subscriptionsRepository.getSubscription(id)
        
        if (!payload) {
            throw new AppError("Subscription not found!", 404)
        }

        return responseFormat({
            data: payload, 
            message: "Subscription retrivied succesfully",
            statusCode: 200

        })
    }
}