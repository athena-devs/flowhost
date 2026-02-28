import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production"]).default("development"),
    PORT: z.coerce.number().default(3333),
    DATABASE_URL: z.string().default(""),
    DB_PASSWORD: z.string().default(""),
    STRIPE_SECRET_KEY: z.string().default(""),
    STRIPE_WEBHOOK_SECRET: z.string().default(""),
    JWT_SECRET: z.string().default(""),
    JWT_EXPIRES_IN: z.coerce.number().default(604800),
    SALT_RESULT: z.coerce.number().default(10),
    MAIL_HOST: z.string(),
    MAIL_PORT: z.coerce.number().default(587),
    MAIL_USER: z.string(),
    MAIL_PASS: z.string(),
    MAIL_FROM: z.string().default("Noreply <noreply@athena-devs.dev>"),
    MAIL_SECURE: z.string().transform((val) => val === 'true').default(false),
    GOOGLE_CLIENT_ID: z.string().default(""),
    GOOGLE_CLIENT_SECRET: z.string().default(""),
    GOOGLE_REDIRECT_URI: z.string().default(""),
    OTLP_SERVICE_NAME: z.string().default("flowhost-backend"),
    OTLP_URL: z.string().default("http://openobserve:5080/api/default/v1/traces"),
    OTLP_AUTH_HEADER: z.string(),
    CORS_ORIGIN: z.string().default("http://localhost:5500")
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
    console.error("Invalid environment variable", z.treeifyError(_env.error))
  
    throw new Error("❌ Invalid environment variables")
  }
  
  export const env = _env.data
