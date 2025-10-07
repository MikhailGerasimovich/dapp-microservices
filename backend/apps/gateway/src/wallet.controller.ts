import { AuthenticatedRequest, AuthGuard, ConnectWalletDTO } from '@lib/shared';
import {
  Body,
  Controller,
  Inject,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth('Bearer')
@UseGuards(AuthGuard)
@Controller('wallet')
export class WalletController {
  constructor(
    @Inject('WALLET_SERVICE') private readonly walletService: ClientProxy,
  ) {}

  @Patch('connect')
  async connectWallet(
    @Req() req: AuthenticatedRequest,
    @Body() body: ConnectWalletDTO,
  ) {
    return this.walletService.send('connectWallet', {
      userId: req.user.id,
      walletAddress: body.walletAddress,
    });
  }

  @Patch('disconnect')
  async disconnectWallet(@Req() req: AuthenticatedRequest) {
    return this.walletService.send('disconnectWallet', {
      userId: req.user.id,
    });
  }
}
