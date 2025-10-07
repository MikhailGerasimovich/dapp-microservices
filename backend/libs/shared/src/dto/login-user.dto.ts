import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginUserDTO {
  @ApiProperty({ description: 'User email', example: 'test@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'User password', example: '12345678' })
  @IsString()
  @MinLength(8)
  password: string;
}
