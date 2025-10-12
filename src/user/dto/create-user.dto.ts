import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsOptional()
  // @IsNumber()
  teamId?: string;

  @IsOptional()
  // @IsNumber()
  taskId?: string;
}

export class AssignTaskToUserDto {
  @IsOptional()
  taskId?: string;
}

