import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ConnectWalletDTO {
  @ApiProperty({
    description: 'The wallet address of the user',
    example: '0x1234567890123456789012345678901234567890',
  })
  @IsNotEmpty()
  @IsString()
  walletAddress: string;
}
