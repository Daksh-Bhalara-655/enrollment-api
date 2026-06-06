import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({
    example: 'Data Structures',
    description: 'Course title',
  })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({
    example: 'Core computer science course covering trees, graphs, and hashing.',
    description: 'Course description',
  })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({
    example: 40,
    description: 'Maximum number of students allowed in the course',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  maxCapacity!: number;
}
