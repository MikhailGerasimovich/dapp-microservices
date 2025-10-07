import { CreateUserDTO } from '@lib/shared';
import { AuthService } from './auth.service';
import { Test, TestingModule } from '@nestjs/testing';
import { of } from 'rxjs';
import { JwtService } from '@nestjs/jwt';
import { MailerService } from '@nestjs-modules/mailer';
import { RpcException } from '@nestjs/microservices';

describe('AuthService', () => {
  let authService: AuthService;
  let mockUserService;
  let mockJwtService;

  beforeEach(async () => {
    mockUserService = {
      send: jest.fn(),
    };

    mockJwtService = {
      signAsync: jest.fn()
        .mockResolvedValueOnce('mock-token')
        .mockResolvedValueOnce('mock-refresh-token'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: 'USER_SERVICE',
          useValue: mockUserService,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
        {
          provide: MailerService,
          useValue: {
            sendMail: jest.fn(),
          },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  it('should register a user', async () => {
    const user: CreateUserDTO = {
      allowAdvertising: true,
      email: 'test@test.com',
      firstName: 'Test',
      lastName: 'Test',
      password: 'test',
      dateOfBirth: new Date(),
      gender: 'male',
      country: null,
    };

    mockUserService.send.mockImplementation((pattern, data) => {
      if (pattern === 'findOne') {
        return of(null);
      }
      if (pattern === 'createUser') {
        return of({ id: 1, ...data });
      }
      return of(null);
    });

    const result = await authService.register(user);

    expect(result).toBeDefined();
    expect(result.accessToken).toBeDefined();
    expect(result.accessToken).toBe('mock-token');
    expect(result.refreshToken).toBeDefined();
    expect(result.refreshToken).toBe('mock-refresh-token');
    expect(mockUserService.send).toHaveBeenCalledTimes(2);
    expect(mockJwtService.signAsync).toHaveBeenCalledTimes(2);
  });

  it('should throw an error if user already exists', async () => {
    const user: CreateUserDTO = {
      allowAdvertising: true,
      email: 'test@test.com',
      firstName: 'Test',
      lastName: 'Test',
      password: 'test',
      dateOfBirth: new Date(),
      gender: 'male',
      country: null,
    };

    mockUserService.send.mockImplementation((pattern) => {
      if (pattern === 'findOne') {
        return of(user);
      }
      return of(null);
    });

    await expect(authService.register(user)).rejects.toThrow(RpcException);
  });
});
