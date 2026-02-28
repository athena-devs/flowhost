import { SubscriptionController } from "@controllers/subscription-controller";
import { tryCatch } from "@middlewares/try-catch";
import { Router } from "express";

const subscription = new SubscriptionController()

export const subscriptionUnprotectedRoutes = Router()
.post('/', tryCatch(subscription.createSubscription))

