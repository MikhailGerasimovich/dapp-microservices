import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthModule } from './../src/auth.module';
import { CreateUserDTO } from '@lib/shared';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, of } from 'rxjs';

describe('AuthController (e2e)', () => {
  let app: INestApplication;
  let client: ClientProxy;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        AuthModule,
        ClientsModule.register([
          {
            name: 'USER_SERVICE',
            transport: Transport.RMQ,
            options: {
              urls: [process.env.RABBITMQ_URL ?? 'amqp://localhost:5672'],
              queue: 'user',
              queueOptions: {
                durable: false,
              },
            },
          },
        ]),
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    client = app.get('USER_SERVICE');

    await app.init();
    await client.connect();
  });

  afterEach(async () => {
    await client.close();
    await app.close();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData: CreateUserDTO = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'password123',
        dateOfBirth: new Date('1990-01-01'),
        country: 'USA',
        gender: 'male',
        allowAdvertising: true,
      };

      jest
        .spyOn(client, 'send')
        .mockImplementation((pattern: string, data: any) => {
          if (pattern === 'findOne') {
            return of(null);
          }
          if (pattern === 'createUser') {
            return of({
              id: 1,
              ...data,
              createdAt: new Date(),
              updatedAt: new Date(),
            });
          }
          return of(null);
        });

      const result = await firstValueFrom(client.send('register', userData));

      console.log(result);

      expect(result).toBeDefined();
      expect(result.accessToken).toBeDefined();
      expect(result.refreshToken).toBeDefined();
      expect(typeof result.accessToken).toBe('string');
      expect(typeof result.refreshToken).toBe('string');
      expect(result.accessToken.length).toBeGreaterThan(0);
      expect(result.refreshToken.length).toBeGreaterThan(0);
    });
  });
});
