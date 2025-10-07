import { PipeTransform, Injectable } from '@nestjs/common';

@Injectable()
export class NumberTransformPipe implements PipeTransform {
  private readonly numberFields = ['categoryId', 'step', 'startPrice'];

  transform(value: any) {
    if (value && typeof value === 'object') {
      for (const field of this.numberFields) {
        if (value[field] !== undefined && value[field] !== null) {
          const numValue = Number(value[field]);
          if (!isNaN(numValue)) {
            value[field] = numValue;
          }
        }
      }
    }
    return value;
  }
}
