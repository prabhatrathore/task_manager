import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from './task.schema';
import { Model } from 'mongoose';
import { User, UserDocument } from 'src/user/user.schema';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private TaskModel: Model<TaskDocument>,
    @InjectModel(User.name) private UserModel: Model<UserDocument>,
  ) {}

  async createTask(data: Partial<Task>): Promise<Task> {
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
      let users = await this.UserModel.find({ _id: { $in: memberIds } }).exec();

      // 5. Update each user with this task’s ID
      await Promise.all(
        users.map(async (user) => {
          (user as any).taskId = savedData._id; // assuming user schema has "teamId"
          await user.save();
        }),
      );
    }
    return savedData;
  }

  async getAll(): Promise<Task[]> {
    return this.TaskModel.find().exec();
  }

  async getByID(id: string): Promise<Task | null> {
    console.log(id, 'ooooooooooooooo');
    let obj = this.TaskModel?.findById(id).exec();

    // console.log(obj, 'obobobo');
    return obj;
  }
  //   private data = [
  //     { id: 2, name: 'task1', team_member: [{ id: 1 }, { id: 2 }] },
  //   ];

  //   getAllData() {
  //    return this.data;
  //   }
  //   getById(id: number) {
  //     const find = this.data?.find((a) => a?.id == id);
  //     if (!find) {
  //       throw new NotFoundException('data not found');
  //     }
  //     return find;
  //   }

  //post
  //   createData(data:{name:String,age:number}){
  //     const newData={
  //         ...data
  //     }
  //     return newData
  //   }

  //   //put
  //   updateData(id:number,data:{name:string,age:number}){
  //     const find=this.data.findIndex((a)=>a?.id==id)
  //     return find
  //   }
}
