import { Controller, Get, Inject, Req, UseGuards } from '@nestjs/common';
import { AuthGuard, AuthenticatedRequest, UserDTO } from '@lib/shared';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@ApiBearerAuth('Bearer')
@UseGuards(AuthGuard)
@Controller('user')
export class UserController {
  constructor(
    @Inject('USER_SERVICE') private readonly userService: ClientProxy,
  ) {}

  @Get('me')
  async getMe(@Req() req: AuthenticatedRequest): Promise<UserDTO> {
    return await firstValueFrom(this.userService.send('getUser', req.user.id));
  }
}
