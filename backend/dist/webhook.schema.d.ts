import { Document } from 'mongoose';
export declare class Webhook extends Document {
    phone: string;
    message: string;
    createdAt: Date;
}
export declare const WebhookSchema: import("mongoose").Schema<Webhook, import("mongoose").Model<Webhook, any, any, any, Document<unknown, any, Webhook, any, import("mongoose").DefaultSchemaOptions> & Webhook & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any, Webhook>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Webhook, Document<unknown, {}, Webhook, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Webhook & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    phone?: import("mongoose").SchemaDefinitionProperty<string, Webhook, Document<unknown, {}, Webhook, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    message?: import("mongoose").SchemaDefinitionProperty<string, Webhook, Document<unknown, {}, Webhook, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, Webhook, Document<unknown, {}, Webhook, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, Webhook, Document<unknown, {}, Webhook, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Webhook & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Webhook>;
