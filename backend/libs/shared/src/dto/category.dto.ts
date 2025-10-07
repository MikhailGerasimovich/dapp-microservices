import { ApiProperty } from '@nestjs/swagger';

export class CategoryDTO {
  @ApiProperty({
    description: 'The ID of the category',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'The name of the category',
    example: 'Electronics',
  })
  name: string;
}
