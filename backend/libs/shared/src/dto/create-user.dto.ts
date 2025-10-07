import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDate,
  IsEmail,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateUserDTO {
  @ApiProperty({ description: 'User first name' })
  @IsString()
  firstName: string;

  @ApiProperty({ description: 'User last name', nullable: true })
  @IsString()
  @IsOptional()
  lastName: string | null;

  @ApiProperty({ description: 'User email' })
  @IsEmail({}, { message: 'Email is not valid' })
  email: string;

  @ApiProperty({ description: 'User password' })
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @ApiProperty({ description: 'User date of birth' })
  @Type(() => Date)
  @IsDate()
  dateOfBirth: Date;

  @ApiProperty({ description: 'User country' })
  @IsString()
  @IsOptional()
  country: string | null;

  @ApiProperty({ description: 'User gender' })
  @IsString()
  gender: string;

  @ApiProperty({ description: 'User allow advertising' })
  @IsBoolean()
  allowAdvertising: boolean;
}
