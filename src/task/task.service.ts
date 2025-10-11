import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from './task.schema';
import { Model } from 'mongoose';

@Injectable()
export class TaskService {
  constructor(@InjectModel(Task.name) private TaskModel: Model<TaskDocument>) {}

  async createTask(data: Partial<Task>): Promise<Task> {
    const obj = new this.TaskModel(data);
    return obj.save();
  }

  async getAll(): Promise<Task[]> {
    return this.TaskModel.find().exec();
  }

  async getByID(id: string): Promise<Task | null> {
    console.log(id, 'ooooooooooooooo');
    let obj =  this.TaskModel?.findById(id).exec();
    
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
