import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config'; // 1. Importe o ConfigModule
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebhookSchema, Webhook } from './webhook.schema';

@Module({
  imports: [
    // 2. Configure o ConfigModule para ler o seu arquivo .env
    ConfigModule.forRoot({
      isGlobal: true, 
    }),

    // 3. Corrigido: MongooseModule precisa da URL do Banco, não da Porta
    MongooseModule.forRoot(process.env.DATABASE_URL as string), 

    MongooseModule.forFeature([{ name: Webhook.name, schema: WebhookSchema }])
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}