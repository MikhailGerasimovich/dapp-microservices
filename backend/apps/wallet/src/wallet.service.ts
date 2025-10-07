import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class WalletService {
  constructor(
    @Inject('USER_SERVICE') private readonly userService: ClientProxy,
  ) {}
  async connectWallet(userId: number, walletAddress: string) {
    console.log(walletAddress, 'connectWallet');
    return await firstValueFrom(
      this.userService.send('updateUser', {
        id: userId,
        data: {
          walletAddress,
        },
      }),
    );
  }

  async disconnectWallet(userId: number) {
    return await firstValueFrom(
      this.userService.send('updateUser', {
        id: userId,
        data: {
          walletAddress: null,
        },
      }),
    );
  }
}
