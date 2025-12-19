import { Body, Controller, Get, Post, BadRequestException } from '@nestjs/common';
import { AppService } from './app.service';
import { Webhook } from './webhook.schema'; 
import * as z from 'zod';

const WebhookSchemaValidation = z.object({
  phone: z.string().min(10, 'Phone number is too short').max(12, 'Phone number is too long'),
  message: z.string().nonempty('Message cannot be empty'),
});

type WebhookBody = z.infer<typeof WebhookSchemaValidation>;

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('status')
  getStatus(): string {
    return this.appService.getStatus();
  }

  
  @Get('all')
  async getAllMessages(): Promise<Webhook[]> {
    return this.appService.findAll();
  }

  @Post('webhook')
  async processWebhook(@Body() body: any): Promise<Webhook> { 
    try {
      const validatedData = WebhookSchemaValidation.parse(body);
      
      const result = await this.appService.processWebhook(validatedData);

      return result;
    } catch (error) {
      // Se o erro for do Zod, aparece a mensagem amigável que definimos.
      const errorMessage = error.issues?.[0]?.message || 'Data validation failed';
      console.log('Validation error:', errorMessage);
      throw new BadRequestException('Validation error: ' + errorMessage);
    }
  }
}