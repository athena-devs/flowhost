import { Router } from "express";
import { userRoutes, userUnprotectedRoutes } from "@routes/user-routes";
import { subscriptionRoutes } from "@routes/subscription-routes";
import { authRoutes } from "@routes/auth-routes";

export const appRouter = Router()
appRouter.use('/flowhost/users', userUnprotectedRoutes)
appRouter.use('/flowhost/users', userRoutes)
appRouter.use('/flowhost/subscription', subscriptionRoutes)
appRouter.use('/flowhost/auth', authRoutes)
