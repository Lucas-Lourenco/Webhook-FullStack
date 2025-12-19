import { PipeTransform, ArgumentMetadata } from '@nestjs/common';
import * as z from 'zod';
export declare class ZodValidationPipe implements PipeTransform {
    private schema;
    constructor(schema: z.ZodTypeAny);
    transform(value: any, metadata: ArgumentMetadata): unknown;
}
