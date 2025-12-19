import { Model } from 'mongoose';
import { Webhook } from './webhook.schema';
export declare class AppService {
    private webhookModel;
    constructor(webhookModel: Model<Webhook>);
    getHello(): string;
    getStatus(): string;
    processWebhook(data: any): Promise<Webhook>;
    findAll(): Promise<Webhook[]>;
    update(id: string, data: any): Promise<(import("mongoose").Document<unknown, {}, Webhook, {}, import("mongoose").DefaultSchemaOptions> & Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    delete(id: string): Promise<(import("mongoose").Document<unknown, {}, Webhook, {}, import("mongoose").DefaultSchemaOptions> & Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
