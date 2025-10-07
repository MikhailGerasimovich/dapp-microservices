import { ApiProperty } from '@nestjs/swagger';

export class UserDTO {
  @ApiProperty({ description: 'User ID' })
  id: number;

  @ApiProperty({ description: 'User first name' })
  firstName: string;

  @ApiProperty({ description: 'User last name', nullable: true })
  lastName: string | null;

  @ApiProperty({ description: 'User email' })
  email: string;

  @ApiProperty({ description: 'User date of birth' })
  dateOfBirth: Date;

  @ApiProperty({ description: 'User country' })
  country: string | null;

  @ApiProperty({ description: 'User gender' })
  gender: string;

  @ApiProperty({ description: 'User wallet address' })
  walletAddress: string | null;
}
