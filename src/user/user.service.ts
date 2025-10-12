import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './user.schema';
import { Model } from 'mongoose';
import { Task, TaskDocument } from 'src/task/task.schema';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private UserModel: Model<UserDocument>,
    @InjectModel(Task.name) private TaskModel: Model<TaskDocument>,
  ) {}

  async createUser(data: Partial<User>): Promise<User> {
    try {
      //check exist
      let findUser = await this.UserModel?.findOne({ name: data?.name }).exec();
      console.log(findUser, 'findddddd');
      if (findUser && findUser?._id) {
        throw new BadRequestException('User already exist');
      }
      const obj = new this.UserModel(data);

      return obj.save();
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to update user');
    }
  }

  async updateUser(
    id: string,
    updateData: Partial<User>,
  ): Promise<User | null> {
    try {
      console.log(id, updateData);
      let findTask = await this.TaskModel?.findOne({
        _id: updateData?.taskId,
      }).exec();
      if (!findTask) {
        throw new BadRequestException('Task not found');
      }
      let findUserInTask = findTask?.assignee?.find((a) => a.user_id == id);
      let temp = findTask?.assignee;
      if (!findUserInTask) {
        temp?.push({ user_id: id });
      }
      // console.log(
      //   temp,
      //   'teeeeee',
      //   findUserInTask,
      //   'findUserInTaskfindUserInTask',
      // );
      await this.TaskModel?.findOneAndUpdate(
        { _id: findTask?._id },
        { assignee: temp },
      ).exec();
      //findUser
      let dbUserObj = await this.UserModel?.findOne({ _id: id }).exec();

      let userObj = await this.UserModel?.findOneAndUpdate(
        { _id: id },
        { taskId: updateData?.taskId },
        { new: true },
      ).exec();

      //removing previous taskid
      if (
        dbUserObj?.taskId &&
        dbUserObj?.taskId?.length > 5 &&
        dbUserObj?.taskId != updateData?.taskId
      ) {
        let taskObj = await this.TaskModel?.findOne({
          _id: dbUserObj?.taskId,
        }).exec();
        if (taskObj) {
          let filterdata = taskObj?.assignee?.filter((a) => a?.user_id != id);
          // console.log(filterdata, 'filterdatafilterdata');
          
          await this.TaskModel?.findOneAndUpdate(
            { _id: dbUserObj?.taskId },
            { assignee: filterdata },
          ).exec();
        }
      }
      return userObj;
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to update user');
    }
  }

  // async assign_taask_to_user(data: Partial<User>): Promise<User> {
  //   let findUser = await this.UserModel?.findOne({ _id: data?.id }).exec();
  //   if (!findUser) {
  //     throw new BadRequestException('User not found');
  //   }
  //   let findTask = await this.TaskModel?.findOne({ _id: data?.id }).exec();
  //   if (!findUser) {
  //     throw new BadRequestException('User not found');
  //   }

  //   return findUser;
  // }
}
