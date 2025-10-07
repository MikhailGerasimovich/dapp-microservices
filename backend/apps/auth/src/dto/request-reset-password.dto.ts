import { ApiProperty } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';

export class RequestResetPasswordDTO {
  @ApiProperty({
    description: 'The email of the user',
    example: 'test@gmail.com',
  })
  @IsEmail()
  email: string;
}
