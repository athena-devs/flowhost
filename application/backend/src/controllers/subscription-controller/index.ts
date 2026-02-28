import { VerifyData } from "@shared/zod";
import { Request, Response } from "express";
import { SubscriptionFactory } from "@services/subscription-services/use-cases/factories";

export class SubscriptionController {
    private readonly data : VerifyData
    private readonly factory:  SubscriptionFactory

    constructor( 
        data: VerifyData = new VerifyData(), factory: SubscriptionFactory = new SubscriptionFactory
    ) {
        this.data = data
        this.factory = factory
    }
    
    createSubscription = async (request: Request, response: Response) => {
        const createSubscription = this.factory.makeSubscriptionCreateUseCase()
        const parsedSubscription = this.data.verifySubscriptionCreate(request.body)
        const subscription = await createSubscription.execute(parsedSubscription)
        
        return response.status(201).send(subscription)
    }

    getSubscription = async (request: Request, response: Response) => {
        const getSubscription = this.factory.makeSubscriptionGetUseCase()
        const { id } = this.data.verifyId(request.params.id)
        const subscription = await getSubscription.execute(id)
        
        return response.status(200).send(subscription)
    }

    updateSubscription = async (request: Request, response: Response) => {
        const updateSubscription = this.factory.makeSubscriptionUpdateUseCase()
        const parsedSubscription = this.data.verifySubscriptionUpdate(request.body)
        const { id } = this.data.verifyId(request.params.id)
        const subscription = await updateSubscription.execute(id, parsedSubscription)
        
        return response.status(200).send(subscription)
    }

    deleteSubscription = async (request: Request, response: Response) => {
        const deleteSubscription = this.factory.makeSubscriptionDeleteUseCase()
        const { id } = this.data.verifyId(request.params.id)

        await deleteSubscription.execute(id)
        return response.status(204).send()
    }
}