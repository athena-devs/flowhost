import {ISubscriptionCreateDTO, ISubscription, ISubscriptionResponseDTO, ISubscriptionUpdateDTO } from "@models/subscription"

export interface SubscriptionRepository {
    createSubscription(data: ISubscriptionCreateDTO): Promise<ISubscriptionResponseDTO>
    getSubscription(id: string): Promise<ISubscriptionResponseDTO | null>
    updateSubscription(id: string, data: ISubscriptionUpdateDTO): Promise<ISubscriptionResponseDTO | null>
    deleteSubscription(id: string | null): Promise<void>
}