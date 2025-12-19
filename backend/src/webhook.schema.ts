import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Webhook extends Document {
  @Prop()
  phone: string;

  @Prop()
  message: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}


export const WebhookSchema = SchemaFactory.createForClass(Webhook);