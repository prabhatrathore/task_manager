import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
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

  @Get('fetch')
  @UseGuards(AuthGuard('jwt'))
  async getAll() {
    return this.taskData.getAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  async getById(@Param('id') id: string) {
    return this.taskData.getByID(id);
  }
  
  @Put('update/:id')
  @UseGuards(AuthGuard('jwt'))
  update(@Param('id') id: string, @Body() body: CreateTaskDto) {
    return this.taskData.updateData(id, body);
  }
}
