import { AppService } from './app.service';
import { Webhook } from './webhook.schema';
import * as z from 'zod';
declare const WebhookSchemaValidation: z.ZodObject<{
    phone: z.ZodString;
    message: z.ZodString;
}, z.core.$strip>;
type WebhookBody = z.infer<typeof WebhookSchemaValidation>;
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    getStatus(): string;
    getAllMessages(): Promise<Webhook[]>;
    processWebhook(body: WebhookBody): Promise<Webhook>;
    update(id: string, body: WebhookBody): Promise<(import("mongoose").Document<unknown, {}, Webhook, {}, import("mongoose").DefaultSchemaOptions> & Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, Webhook, {}, import("mongoose").DefaultSchemaOptions> & Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
export {};
