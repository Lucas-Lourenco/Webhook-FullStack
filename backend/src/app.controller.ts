import { Body, Controller, Get, Post, Put, Delete, Param, UsePipes } from '@nestjs/common';
import { AppService } from './app.service';
import { Webhook } from './webhook.schema';
import * as z from 'zod';
import { ZodValidationPipe } from './zod-validation.pipe';

const WebhookSchemaValidation = z.object({
  phone: z.string().min(10, 'Phone number is too short').max(12, 'Phone number is too long').regex(/^[0-9]+$/, "Phone number must contain only digits"),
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
  @UsePipes(new ZodValidationPipe(WebhookSchemaValidation))
  async processWebhook(@Body() body: WebhookBody) {
    return this.appService.processWebhook(body);
  }

  @Put(':id')
  @UsePipes(new ZodValidationPipe(WebhookSchemaValidation))
  async update(@Param('id') id: string, @Body() body: WebhookBody) {
    return this.appService.update(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.appService.delete(id);
  }
}