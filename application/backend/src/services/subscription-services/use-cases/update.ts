import { AppError } from "@shared/app-error";
import { SubscriptionRepository } from "../repositories";
import { IResponseFmt, responseFormat } from "@shared/response-format";
import { ISubscriptionUpdateDTO } from "@models/subscription";

export class SubscriptionUpdateUseCase {
    constructor(private subscriptionsRepository: SubscriptionRepository) {
        this.subscriptionsRepository = subscriptionsRepository
    }
  
    async execute(id: string, data:  ISubscriptionUpdateDTO): Promise<IResponseFmt | AppError> {
        const subscription = await this.subscriptionsRepository.getSubscription(id)

        if (!subscription) {
            throw new AppError("Subscription not found!", 404)        
        }

        const dataToUpdate = { ...data }
        
        const payload = await this.subscriptionsRepository.updateSubscription(id, dataToUpdate)
        
        return responseFormat({
            data: payload, 
            message: "Subscription updated",
            statusCode: 200

        })
    }
}