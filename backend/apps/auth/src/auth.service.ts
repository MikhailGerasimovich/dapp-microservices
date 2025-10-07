import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ApiResponse } from '@nestjs/swagger';
import { ApiOperation } from '@nestjs/swagger';
import { generateResetCode } from './utils';
import { MailerService } from '@nestjs-modules/mailer';
import {
  ConfirmResetCodeDTO,
  RequestResetPasswordDTO,
  ResetPasswordDTO,
} from './dto';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { CreateUserDTO, LoginUserDTO } from '@lib/shared';
import { firstValueFrom, lastValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  constructor(
    @Inject('USER_SERVICE') private userService: ClientProxy,
    private jwtService: JwtService,
    private mailerService: MailerService,
  ) {}

  private async generateAccessToken(userId: number): Promise<string> {
    return this.jwtService.signAsync({ id: userId }, { expiresIn: '15m' });
  }

  private async generateRefreshToken(userId: number): Promise<string> {
    return this.jwtService.signAsync({ id: userId }, { expiresIn: '7d' });
  }

  async register(data: CreateUserDTO) {
    const user = await firstValueFrom(
      this.userService.send('findOne', { email: data.email }),
    );

    if (user) {
      throw new RpcException({
        statusCode: HttpStatus.CONFLICT,
        message: 'User already exists',
      });
    }

    const { password, ...rest } = data;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
      const newUser = await firstValueFrom(
        this.userService.send('createUser', {
          ...rest,
          password: hashedPassword,
        }),
      );
      const accessToken = await this.generateAccessToken(newUser.id);
      const refreshToken = await this.generateRefreshToken(newUser.id);

      return { accessToken, refreshToken };
    } catch (error) {
      throw new RpcException(error);
    }
  }

  async login(data: LoginUserDTO) {
    const user = await firstValueFrom(
      this.userService.send('findOne', { email: data.email }),
    );

    if (!user) {
      throw new RpcException({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'User does not exist',
      });
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new RpcException({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Invalid email or password',
      });
    }

    const accessToken = await this.generateAccessToken(user.id);
    const refreshToken = await this.generateRefreshToken(user.id);

    return { accessToken, refreshToken };
  }

  async requestResetPassword({ email }: RequestResetPasswordDTO) {
    const user = await firstValueFrom(
      this.userService.send('findOne', { email }),
    );
    if (!user)
      throw new RpcException({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'User does not exist',
      });

    const resetCode = generateResetCode();
    await firstValueFrom(
      this.userService.send('updateUser', {
        id: user.id,
        data: {
          resetPasswordCode: resetCode,
          resetPasswordCodeExpiresAt: new Date(Date.now() + 10 * 60 * 1000),
        },
      }),
    );

    await this.mailerService.sendMail({
      to: email,
      subject: 'Password Reset',
      template: 'reset-password',
      context: { resetCode },
    });

    return { message: 'Password reset code sent successfully' };
  }

  async confirmResetCode({ email, code }: ConfirmResetCodeDTO) {
    const user = await firstValueFrom(
      this.userService.send('findOne', { email }),
    );
    if (!user) {
      throw new RpcException({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'User does not exist',
      });
    }

    let errorText: string | null = null;

    switch (true) {
      case user.resetPasswordCode !== code:
        errorText = 'Invalid reset code';
        break;
      case user.resetPasswordCodeExpiresAt &&
        user.resetPasswordCodeExpiresAt < new Date():
        errorText = 'Reset code expired';
        break;
    }

    await firstValueFrom(
      this.userService.send('updateUser', {
        id: user.id,
        data: {
          resetPasswordCode: null,
          resetPasswordCodeExpiresAt: null,
        },
      }),
    );
    if (errorText) {
      throw new RpcException({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: errorText,
      });
    }

    return { message: 'Reset code confirmed successfully' };
  }

  async resetPassword({ email, password }: ResetPasswordDTO) {
    const user = await firstValueFrom(
      this.userService.send('findOne', { email }),
    );
    if (!user)
      throw new RpcException({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'User does not exist',
      });
    const hashedPassword = await bcrypt.hash(password, 10);
    this.userService.emit('updateUser', {
      id: user.id,
      data: {
        password: hashedPassword,
      },
    });
  }

  @ApiOperation({ summary: 'Refresh access token' })
  @ApiResponse({
    status: 200,
    description: 'Access token refreshed successfully',
  })
  @ApiResponse({ status: 401, description: 'Invalid refresh token' })
  async refreshToken(refreshToken: string) {
    if (!refreshToken) {
      throw new RpcException({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Invalid refresh token',
      });
    }

    try {
      const decoded = this.jwtService.verify(refreshToken);
      const accessToken = await this.generateAccessToken(decoded.id);
      const newRefreshToken = await this.generateRefreshToken(decoded.id);

      return { accessToken, refreshToken: newRefreshToken };
    } catch {
      throw new RpcException({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Invalid refresh token',
      });
    }
  }
}
