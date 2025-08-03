import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'kanu@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Beesocial123!' })
  @IsString()
  @MinLength(6)
  password: string;
}