import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MapperModule, PrismaModule } from '@lib/shared';

@Module({
  imports: [PrismaModule, MapperModule],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
