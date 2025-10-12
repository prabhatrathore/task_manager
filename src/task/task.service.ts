import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from './task.schema';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from 'src/user/user.schema';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private TaskModel: Model<TaskDocument>,
    @InjectModel(User.name) private UserModel: Model<UserDocument>,
  ) {}

  async createTask(data: Partial<Task>): Promise<Task> {
    try {
      //findexist
      let find = await this.TaskModel.findOne({ name: data?.name }).exec();
      if (find && find?.name) {
        throw new BadRequestException('Task already exist');
      }
      const obj = new this.TaskModel(data);
      let savedData = await obj.save();
      // extract userId
      if (data?.assignee && data?.assignee?.length > 0) {
        let memberIds = data?.assignee?.map((a, b) => a?.user_id);
        let users = await this.UserModel.find({
          _id: { $in: memberIds },
        }).exec();

        // 5. Update each user with this task’s ID
        await Promise.all(
          users.map(async (user) => {
            (user as any).taskId = savedData._id; // assuming user schema has "teamId"
            await user.save();
          }),
        );
      }
      return savedData;
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to update user');
    }
  }

  async getAll(): Promise<Task[]> {
    let get = await this.TaskModel.find().exec();
    // console.log(get,'gete')
    const userIds = get.flatMap(
      (task) => task.assignee?.map((a) => a.user_id) || [],
    );

    //fetch user data
    let findUser = await this.UserModel?.find({ _id: { $in: userIds } }).exec();
    for (let le of get) {
      if (le.assignee) {
        for (let el of le.assignee) {
          let find = findUser?.find((a) => a?._id == el.user_id);
          if (find) {
            el.userObj = find;
          }
        }
      }
    }
    return get;
  }

  async getByID(id: string): Promise<Task | null> {
    console.log(id, 'oooooo');
    let obj = this.TaskModel?.findById(id).exec();

    // console.log(obj, 'obobobo');
    return obj;
  }

  async updateData(id: string, data: Partial<Task>): Promise<Task> {

    let findTask = await this.TaskModel?.findById(id).exec();

    // console.log(findTask, 'fifiifi');
    if (!findTask) {
      throw new BadRequestException('Task not found');
    }
    let obj = {
      name: findTask?.name,
      description: findTask?.description,
      due_date: findTask?.due_date,
      status: findTask?.status,
      assignee: findTask?.assignee,
      ...data,
    };
    // console.log('firsteeeeee', obj);

    this.TaskModel?.findOneAndUpdate({ _id: id }, obj).exec();

    return obj;
  }
}
