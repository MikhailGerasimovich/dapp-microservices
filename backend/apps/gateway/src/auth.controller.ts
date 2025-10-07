import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Inject,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  ConfirmResetCodeDTO,
  CreateUserDTO,
  LoginUserDTO,
  RefreshTokenGuard,
  RequestResetPasswordDTO,
  ResetPasswordDTO,
} from '@lib/shared';
import { firstValueFrom } from 'rxjs';
import { Response, Request } from 'express';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authService: ClientProxy,
  ) {}

  @Post('register')
  async register(
    @Body() data: CreateUserDTO,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ accessToken: string }> {
    const { accessToken, refreshToken } = await firstValueFrom(
      this.authService.send('register', data),
    );
    this.setRefreshTokenCookie(res, refreshToken);
    return { accessToken };
  }

  @Post('login')
  async login(
    @Body() data: LoginUserDTO,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ accessToken: string }> {
    const { accessToken, refreshToken } = await firstValueFrom(
      this.authService.send('login', data),
    );
    this.setRefreshTokenCookie(res, refreshToken);
    return { accessToken };
  }

  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('refreshToken');
    return { message: 'Logged out successfully' };
  }

  @ApiBearerAuth('Bearer')
  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RefreshTokenGuard)
  async refreshToken(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ accessToken: string }> {
    const { accessToken, refreshToken } = await firstValueFrom(
      this.authService.send('refreshToken', {
        refreshToken: req.cookies.refreshToken,
      }),
    );

    this.setRefreshTokenCookie(res, refreshToken);
    return { accessToken };
  }

  @Post('request-reset-password')
  async requestResetPassword(@Body() data: RequestResetPasswordDTO) {
    return this.authService.send('requestResetPassword', data);
  }

  @Post('confirm-reset-code')
  async confirmResetCode(@Body() data: ConfirmResetCodeDTO) {
    return this.authService.send('confirmResetCode', data);
  }

  @Post('reset-password')
  async resetPassword(@Body() data: ResetPasswordDTO) {
    return this.authService.emit('resetPassword', data);
  }

  private setRefreshTokenCookie(res: Response, token: string) {
    res.cookie('refreshToken', token, {
      httpOnly: true,
      secure: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }
}
