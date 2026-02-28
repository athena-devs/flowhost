import { env } from '@shared/env'
import express from 'express'
import cors from "cors"
import { appRouter } from './routes/index'
import { errorHandler } from '@middlewares/error-handler'
import { rateLimiter } from "@middlewares/rate-limiter";
import { notFound } from '@middlewares/not-found'
import { webhookRoutes } from '@routes/subscription-routes'

const app = express()
app.set('trust proxy', 1);
app.use(rateLimiter.global)
app.use('/flowhost/stripe', express.raw({ type: 'application/json' }), webhookRoutes)
app.use(express.json())
app.use(cors({
    origin: env.CORS_ORIGIN,
    credentials: true
}));
app.use(appRouter)
app.use(errorHandler)
app.use(notFound)

export { app }