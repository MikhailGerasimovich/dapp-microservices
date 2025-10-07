import { Inject, Injectable } from '@nestjs/common';
import * as Minio from 'minio';

@Injectable()
export class MinioService {
  constructor(
    @Inject('MINIO_CLIENT') private readonly minioClient: Minio.Client,
  ) {}

  async uploadFile(file: Express.Multer.File): Promise<string> {
    const fileName = `${Date.now()}-${file.originalname}`;

    let fileBuffer: Buffer;
    if (
      file.buffer &&
      typeof file.buffer === 'object' &&
      'data' in file.buffer
    ) {
      fileBuffer = Buffer.from(file.buffer.data as string);
    } else if (file.buffer instanceof Buffer) {
      fileBuffer = file.buffer;
    } else {
      throw new Error('Invalid file buffer format');
    }

    try {
      await this.minioClient.putObject(
        process.env.MINIO_BUCKET!,
        fileName,
        fileBuffer,
        fileBuffer.length,
        {
          'Content-Type': file.mimetype,
        },
      );

      return `http://${process.env.MINIO_ENDPOINT}:${process.env.MINIO_PORT}/${process.env.MINIO_BUCKET}/${fileName}`;
    } catch (error) {
      throw new Error(`Failed to upload file: ${error.message}`);
    }
  }
}
