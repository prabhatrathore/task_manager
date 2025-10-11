import { IsArray, IsInt, IsJSON, IsOptional, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  due_date: string;

  @IsString()
  status: string;

  @IsOptional()
  @IsArray()
  assignee?: Array<any>; // Or define a specific interface for member items if structured

  //   @IsInt()
  //   age:number
}
