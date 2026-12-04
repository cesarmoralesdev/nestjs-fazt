import { ArgumentMetadata, HttpException, HttpStatus, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ValidauserPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    console.log('value', value);
    // const ageNumber = parseInt(value.age.toString(), 10);  //no se usa parseInt porque si convertimos "36dffsdf" sale 36
    // para solucionar lo antrerior usamos Number, que en el mismo caso, muestra NaN
    const ageNumber = Number(value.age.toString());
    if (isNaN(ageNumber)) {
      throw new HttpException('Age must be a number', HttpStatus.BAD_REQUEST);
    }
    return { ...value, age: ageNumber };
  }
}
