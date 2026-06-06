import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty } from 'class-validator';

export class EnrollStudentDto {
  @ApiProperty({
    example: '665bb384f9e6d7c17dd49c77',
    description: 'Student ObjectId',
  })
  @IsMongoId()
  @IsNotEmpty()
  student!: string;

  @ApiProperty({
    example: '665bb3aaf9e6d7c17dd49c88',
    description: 'Course ObjectId',
  })
  @IsMongoId()
  @IsNotEmpty()
  course!: string;
}
