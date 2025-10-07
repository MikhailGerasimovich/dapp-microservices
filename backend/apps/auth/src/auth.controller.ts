import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  RequestResetPasswordDTO,
  ConfirmResetCodeDTO,
  ResetPasswordDTO,
  CreateUserDTO,
  LoginUserDTO,
} from '@lib/shared';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @MessagePattern('register')
  async register(
    @Payload() data: CreateUserDTO,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    return this.authService.register(data);
  }

  @MessagePattern('login')
  async login(
    @Payload() data: LoginUserDTO,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    return this.authService.login(data);
  }

  @MessagePattern('requestResetPassword')
  async requestResetPassword(
    @Payload() data: RequestResetPasswordDTO,
  ): Promise<{ message: string }> {
    return this.authService.requestResetPassword(data);
  }

  @MessagePattern('confirmResetCode')
  async confirmResetCode(
    @Payload() data: ConfirmResetCodeDTO,
  ): Promise<{ message: string }> {
    return this.authService.confirmResetCode(data);
  }

  @MessagePattern('resetPassword')
  async resetPassword(@Payload() data: ResetPasswordDTO): Promise<void> {
    return this.authService.resetPassword(data);
  }

  @MessagePattern('refreshToken')
  async refreshToken(
    @Payload() { refreshToken }: { refreshToken: string },
  ): Promise<{ accessToken: string }> {
    return this.authService.refreshToken(refreshToken);
  }
}
