import { PipeTransform, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import * as z from 'zod';

export class ZodValidationPipe implements PipeTransform {
  
  constructor(private schema: z.ZodTypeAny) {}

  transform(value: any, metadata: ArgumentMetadata) {
    try {

      return this.schema.parse(value);
    } catch (error: any) {
     
      const errorMessage = error.issues?.[0]?.message || 'Validation failed';
      
      console.error('Erro de validação capturado no Pipe:', errorMessage);
      
      throw new BadRequestException(`Validation error: ${errorMessage}`);
    }
  }
}