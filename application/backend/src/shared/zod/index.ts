import { z } from "zod";
import { IUserCreateDTO, IUser, IUserResponseDTO, IUserUpdateDTO } from "@models/user";
import { 
    ISubscriptionCreateDTO, 
    ISubscriptionUpdateDTO, 
    ISubscriptionRequestDTO, 
    ISubscriptionResponseDTO 
} from "@models/subscription";
import { IRequestDTO } from "@models/auth";

export class VerifyData {

    // USER
   
    verifyUserCreate(user: IUserCreateDTO) {
        const schema = z.object({
            name: z.string().max(50),
            email: z.string().email().max(25),
            password: z.string().min(6).max(25)
        });
        
        return schema.parse(user);
    }

    verifyUserUpdate(user: IUserUpdateDTO) {
        const schema = z.object({
            name: z.string().max(50).optional(),
            email: z.email().max(25).optional(),
            password: z.string().min(6).max(25).optional()
        });
        
        return schema.parse(user);
    }

    verifyUserRequest(user: IUser) {
        const schema = z.object({
            email: z.email().max(25),
            password: z.string().min(6).max(25)
        });
        
        return schema.parse(user);
    }

    verifyUserResponse(user: IUserResponseDTO) {
        const schema = z.object({
            id: z.uuid(),
            name: z.string().max(50),
            email: z.email().max(25),
        });
        
        return schema.parse(user);
    }

    verifyGoogleLogin(code: IRequestDTO){
        const schema = z.object({
            code: z.string().min(1)
        });

        return schema.parse(code);
    }

    verifyToken(code: IRequestDTO){
        const schema = z.object({
            code: z.jwt({ alg: "HS256" })
        });

        return schema.parse(code);
    }

    // SUBSCRIPTION

    verifySubscriptionCreate(subscription: ISubscriptionCreateDTO) {
        const schema = z.object({
            userId: z.uuid(),
            stripeCustomerId: z.string().optional(),
            status: z.string().default("pending")
        });

        return schema.parse(subscription);
    }

    verifySubscriptionUpdate(subscription: ISubscriptionUpdateDTO) {
        const schema = z.object({
            stripeCustomerId: z.string().optional(),
            status: z.string().optional(),
            typebotUrl: z.url("URL must be valid").optional(),
            evolutionApiKey: z.string().min(10).optional()
        });

        return schema.parse(subscription);
    }

    verifySubscriptionRequest(subscription: ISubscriptionRequestDTO) {
        const schema = z.object({
            stripeCustomerId: z.string().min(1)
        });

        return schema.parse(subscription);
    }

    verifySubscriptionResponse(subscription: ISubscriptionResponseDTO) {
        const schema = z.object({
            id: z.string().uuid(),
            status: z.string(),
            typebotUrl: z.url().nullable(),
            evolutionApiKey: z.string().nullable()
        });

        return schema.parse(subscription);
    }

    // GENERIC

    verifyId(id: string | string[]) {
        const schema = z.object({
            id: z.uuid()
        });

        return schema.parse({ id });
    }

    verifyEmail(email: string) {
        const schema = z.object({
            email: z.email()
        });

        return schema.parse({ email });
    }
}