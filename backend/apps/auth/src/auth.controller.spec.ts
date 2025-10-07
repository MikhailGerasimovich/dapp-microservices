import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { CreateUserDTO, LoginUserDTO } from '@lib/shared';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;

  const mockAuthService = {
    register: jest.fn().mockResolvedValue({
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    }),
    login: jest.fn().mockResolvedValue({
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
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

    const result = await controller.register(user);

    expect(result).toBeDefined();
    expect(result.accessToken).toBeDefined();
    expect(result.accessToken).toBe('mock-access-token');
    expect(result.refreshToken).toBeDefined();
    expect(result.refreshToken).toBe('mock-refresh-token');
    expect(mockAuthService.register).toHaveBeenCalledWith(user);
  });

  it('should login a user', async () => {
    const user: LoginUserDTO = {
      email: 'test@test.com',
      password: 'test',
    };

    const result = await controller.login(user);

    expect(result).toBeDefined();
    expect(result.accessToken).toBeDefined();
    expect(result.accessToken).toBe('mock-access-token');
    expect(result.refreshToken).toBeDefined();
    expect(result.refreshToken).toBe('mock-refresh-token');
    expect(mockAuthService.login).toHaveBeenCalledWith(user);
  });
});
