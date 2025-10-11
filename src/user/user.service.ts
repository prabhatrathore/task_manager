import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private UserModel: Model<UserDocument>) {}

  async createUser(data: Partial<User>): Promise<User> {
    //check exist
    let findUser = await this.UserModel?.findOne({ name: data?.name }).exec();
    console.log(findUser, 'findddddd');
    if (findUser && findUser?._id) {
      throw new UnauthorizedException('User already exist');
    }
    // return {name:""};
    const obj = new this.UserModel(data);

    return obj.save();
  }
}
