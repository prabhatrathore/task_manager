import { IsArray, IsInt, IsJSON, IsOptional, IsString } from 'class-validator';

export class CreateTeamDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsArray()
  team_member?: Array<any>; // Or define a specific interface for member items if structured

}
