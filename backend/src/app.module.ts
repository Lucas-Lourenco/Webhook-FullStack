import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebhookSchema, Webhook } from './webhook.schema';
@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nest_db'), 
    MongooseModule.forFeature([{ name: Webhook.name, schema: WebhookSchema }])
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}