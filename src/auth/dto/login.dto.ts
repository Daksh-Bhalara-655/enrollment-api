import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'admin@college.com',
    description: 'Registered admin email address',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'StrongPassword123',
    description: 'Admin account password',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password!: string;
}
