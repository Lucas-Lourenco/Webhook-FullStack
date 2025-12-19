import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Webhook } from './webhook.schema';

@Injectable()
export class AppService {
  constructor(
    @InjectModel(Webhook.name) private webhookModel: Model<Webhook>,
  ) { }

  getHello(): string {
    return 'Hello World!';
  }

  getStatus(): string {
    return 'Service is running and connected to MongoDB.';
  }

  // data: any aqui é seguro pois já foi validado pelo Zod no Controller
  async processWebhook(data: any): Promise<Webhook> {
    const createdWebhook = new this.webhookModel(data);
    const savedData = await createdWebhook.save();
    console.log('Webhook salvo no MongoDB:', savedData);
    return savedData;
  }

  async findAll(): Promise<Webhook[]> {
    return this.webhookModel.find().exec();
  }

  async update(id: string, data: any) {
    return this.webhookModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string) {
    return this.webhookModel.findByIdAndDelete(id).exec();
  }
}