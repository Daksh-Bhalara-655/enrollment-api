import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateStudentDto {
  @ApiProperty({
    example: 'Aarav Mehta',
    description: 'Full name of the student',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'aarav.mehta@student.com',
    description: 'Unique student email address',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Computer Science',
    description: 'Student department name',
  })
  @IsString()
  @IsNotEmpty()
  department!: string;
}
