import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MinioService } from './minio.service';

@Controller()
export class MinioController {
  constructor(private readonly minioService: MinioService) {}

  @MessagePattern('uploadFile')
  async uploadFile(@Payload() file: Express.Multer.File): Promise<string> {
    return this.minioService.uploadFile(file);
  }
}
