import { Model } from 'mongoose';
import { Webhook } from './webhook.schema';
export declare class AppService {
    private webhookModel;
    constructor(webhookModel: Model<Webhook>);
    getHello(): string;
    getStatus(): string;
    processWebhook(data: any): Promise<Webhook>;
    findAll(): Promise<Webhook[]>;
}
