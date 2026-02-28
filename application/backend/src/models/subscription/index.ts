export interface ISubscription {
    id: string;
    stripeCustomerId: string | null;
    status: string;
    typebotUrl: string | null;
    evolutionApiKey: string | null;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ISubscriptionCreateDTO {
    userId: string;
    stripeCustomerId?: string; 
    status?: string;
}

export interface ISubscriptionUpdateDTO {
    stripeCustomerId?: string;
    status?: string;
    typebotUrl?: string;
    evolutionApiKey?: string;
}

export interface ISubscriptionRequestDTO {
    stripeCustomerId: string;
}

export interface ISubscriptionResponseDTO {
    id: string;
    status: string;
    typebotUrl: string | null;
    evolutionApiKey: string | null;
}