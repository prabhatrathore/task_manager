import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Team, TeamDocument } from './team.schema';
import { Model } from 'mongoose';
import { User, UserDocument } from 'src/user/user.schema';

@Injectable()
export class TeamService {
  constructor(
    @InjectModel(Team.name) private TeamModel: Model<TeamDocument>,
    @InjectModel(User.name) private UserModel: Model<UserDocument>,
  ) {}

  async createTeam(data: Partial<Team>): Promise<Team> {
    try {
      let findExist = await this.TeamModel?.findOne({
        name: data?.name,
      }).exec();
      if (findExist && findExist?.name) {
        throw new BadRequestException('Team already exist');
      }
      // 2. Create new team document
      const team = new this.TeamModel(data);
      const savedTeam = await team.save();

      // extract userId
      let memberIds = data?.team_member?.map((a, b) => a?.user_id);
      let users = await this.UserModel.find({ _id: { $in: memberIds } }).exec();
      
      // 5. Update each user with this team’s ID
      await Promise.all(
        users.map(async (user) => {
          (user as any).teamId = savedTeam._id; // assuming user schema has "teamId"
          await user.save();
        }),
      );
      return savedTeam;
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to update user');
    }
  }

  async getAll(): Promise<Team[]> {
    return this.TeamModel.find().exec();
  }

  async getByID(id: string): Promise<Team | null> {
    console.log(id, 'ooooo');
    let obj = this.TeamModel?.findById(id).exec();
    return obj;
  }
}
