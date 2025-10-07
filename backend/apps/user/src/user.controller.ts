import { Controller } from '@nestjs/common';
import { CreateUserDTO, UserDTO } from '@lib/shared';
import { UserService } from './user.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { Prisma, User } from '@prisma/client';

@Controller()
export class UserController {
  constructor(private userService: UserService) {}

  @MessagePattern('getUser')
  async getUser(@Payload() userId: number): Promise<UserDTO> {
    return this.userService.getUser(userId);
  }

  @MessagePattern('findOne')
  async findOne(
    @Payload() where: Prisma.UserWhereUniqueInput,
  ): Promise<User | null> {
    return await this.userService.findOne(where);
  }

  @MessagePattern('createUser')
  async createUser(@Payload() data: CreateUserDTO): Promise<User> {
    const user = await this.userService.createUser(data);
    console.log(user, 'user');
    return user;
  }

  @MessagePattern('updateUser')
  async updateUser(
    @Payload() data: { id: number; data: Prisma.UserUpdateInput },
  ): Promise<User> {
    return this.userService.updateUser(data.id, data.data);
  }
}
