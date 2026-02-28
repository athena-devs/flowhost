import { Router } from "express";
import { tryCatch } from "@middlewares/try-catch";
import { WebhookController } from "@controllers/webhook-controller";

export const webhookRoutes = Router();
const webhookController = new WebhookController();

webhookRoutes.post('/', tryCatch(webhookController.handleStripeWebhook));