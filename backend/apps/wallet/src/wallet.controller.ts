import { WalletService } from './wallet.service';
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @MessagePattern('connectWallet')
  async connectWallet(
    @Payload()
    { userId, walletAddress }: { userId: number; walletAddress: string },
  ) {
    return this.walletService.connectWallet(userId, walletAddress);
  }

  @MessagePattern('disconnectWallet')
  async disconnectWallet(@Payload() { userId }: { userId: number }) {
    return this.walletService.disconnectWallet(userId);
  }
}
