import { Body, Controller, Get, Post, Put, Delete, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { Webhook } from './webhook.schema';
import * as z from 'zod';
import { ZodValidationPipe } from './zod-validation.pipe';
import { ApiProperty, ApiTags } from '@nestjs/swagger';

const WebhookSchemaValidation = z.object({
  phone: z.string().min(10, 'Phone number is too short').max(12, 'Phone number is too long').regex(/^[0-9]+$/, "Phone number must contain only digits"),
  message: z.string().trim().min(1,'Message cannot be empty').max(60, 'Message is too long'),
});

class WebhookBody {
  @ApiProperty()
  phone: string;
  @ApiProperty()
  message: string;
}
@ApiTags('Gerenciador de webhooks')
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
  async processWebhook(
    @Body(new ZodValidationPipe(WebhookSchemaValidation)) body: WebhookBody
  ) {
    return this.appService.processWebhook(body);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(WebhookSchemaValidation)) body: WebhookBody
  ) {
    return this.appService.update(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.appService.delete(id);
  }
}