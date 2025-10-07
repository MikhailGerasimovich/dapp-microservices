import {
  BadRequestException,
  ConflictException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  PrismaService,
  CreateUserDTO,
  UserDTO,
  MapperService,
} from '@lib/shared';
import { Prisma, User } from '@prisma/client';
import { calculateAge } from './utils';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class UserService {
  constructor(
    private readonly mapper: MapperService,
    private prisma: PrismaService,
  ) {}

  async createUser(data: CreateUserDTO): Promise<User> {
    const user = await this.findOne({ email: data.email });
    if (user) {
      throw new RpcException({
        statusCode: HttpStatus.CONFLICT,
        message: 'User already exists',
      });
    }

    if (calculateAge(data.dateOfBirth) < 18) {
      throw new RpcException({
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'User must be at least 18 years old',
      });
    }

    return this.prisma.user.create({
      data,
    });
  }

  async findOne(where: Prisma.UserWhereUniqueInput): Promise<User | null> {
    return await this.prisma.user.findUnique({ where });
  }

  async getUser(id: number): Promise<UserDTO> {
    const user = await this.findOne({ id });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.mapper.toUserDTO(user);
  }

  async updateUser(
    userId: number,
    data: Prisma.UserUpdateInput,
  ): Promise<User> {
    if (!userId) {
      throw new RpcException({
        message: 'User ID is required',
        statusCode: 400,
      });
    }
    return this.prisma.user.update({
      where: { id: userId },
      data,
    });
  }
}
