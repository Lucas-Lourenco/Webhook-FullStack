"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const webhook_schema_1 = require("./webhook.schema");
let AppService = class AppService {
    webhookModel;
    constructor(webhookModel) {
        this.webhookModel = webhookModel;
    }
    getHello() {
        return 'Hello World!';
    }
    getStatus() {
        return 'Service is running and connected to MongoDB.';
    }
    async processWebhook(data) {
        const createdWebhook = new this.webhookModel(data);
        const savedData = await createdWebhook.save();
        console.log('Webhook salvo no MongoDB:', savedData);
        return savedData;
    }
    async findAll() {
        return this.webhookModel.find().exec();
    }
    async update(id, data) {
        return this.webhookModel.findByIdAndUpdate(id, data, { new: true }).exec();
    }
    async delete(id) {
        return this.webhookModel.findByIdAndDelete(id).exec();
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(webhook_schema_1.Webhook.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AppService);
//# sourceMappingURL=app.service.js.map