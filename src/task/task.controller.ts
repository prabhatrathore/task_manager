import { Body, Controller, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-dto';
import { Task } from './task.schema';
import { AuthGuard } from '@nestjs/passport';

@Controller('task')
export class TaskController {
  constructor(private readonly taskData: TaskService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async addTask(@Body() data: CreateTaskDto) {
      return this.taskData.createTask(data);
    }
    
    @Get()
    @UseGuards(AuthGuard('jwt'))
    async getData() {
        return this.taskData.getAll();
    }
    @Get(':id')
    @UseGuards(AuthGuard('jwt'))
  async getById( @Param('id') id :string) {
    console.log(id,"ididididi")
    return this.taskData.getByID(id);
  }

  //   @Get()
  //   getAll() {
  //     return this.taskData.getAllData();
  //   }

  //   @Get(':id')
  //   getById(@Param('id') id: string) {
  //     return this.taskData.getById(Number(id));
  //   }

  // //   @Post()
  // //   create(@Body() body: { name: string; age: number }) {
  // //     return this.taskData.createData(body);
  // //   }

  //   @Put()
  //   update(@Param('id') id: string, @Body() body: { name: string; age: number }) {
  //     return this.taskData.updateData(Number(id), body);
  //   }
}
