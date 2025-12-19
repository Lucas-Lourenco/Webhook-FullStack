import { AppService } from './app.service';
import { Webhook } from './webhook.schema';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    getStatus(): string;
    getAllMessages(): Promise<Webhook[]>;
    processWebhook(body: any): Promise<Webhook>;
}
