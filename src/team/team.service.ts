import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Team, TeamDocument } from './team.schema';
import { Model } from 'mongoose';

@Injectable()
export class TeamService {
  constructor(@InjectModel(Team.name) private TeamModel: Model<TeamDocument>) {}

  async createTask(data: Partial<Team>): Promise<Team> {
    const obj = new this.TeamModel(data);
    return obj.save();
  }

  async getAll(): Promise<Team[]> {
    return this.TeamModel.find().exec();
  }

  async getByID(id: string): Promise<Team | null> {
    console.log(id, 'ooooooooooooooo');
    let obj = this.TeamModel?.findById(id).exec();
    return obj;
  }
}
