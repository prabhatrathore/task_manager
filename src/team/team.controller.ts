import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { TeamService } from './team.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateTeamDto } from './dto/team-dto';

@Controller('team')
export class TeamController {
  constructor(private readonly teamData: TeamService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async addTask(@Body() data: CreateTeamDto) {
    return this.teamData.createTeam(data);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async getData() {
    return this.teamData.getAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  async getById(@Param('id') id: string) {
    console.log(id, 'ididididi');
    return this.teamData.getByID(id);
  }
}
