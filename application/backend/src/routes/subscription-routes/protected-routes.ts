import { SubscriptionController } from "@controllers/subscription-controller";
import { auth } from "@middlewares/auth";
import { tryCatch } from "@middlewares/try-catch";
import { Router } from "express";

const subscription = new SubscriptionController()

export const subscriptionRoutes = Router()

subscriptionRoutes.use(auth)
.get('/:id', tryCatch(subscription.getSubscription))
.patch('/:id', tryCatch(subscription.updateSubscription))
.delete('/:id', tryCatch(subscription.deleteSubscription))