import {
  BadRequestException,
  Body,
  Controller,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { AssignTaskToUserDto, CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('user')
export class UserController {
  constructor(private usersService: UserService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() createUserDto: CreateUserDto) {
    console.log(createUserDto, 'createUserDtocreateUserDto');
    return this.usersService.createUser(createUserDto);
  }

  @Put('assign_task_to_user/:id')
  async updateUser(
    @Param('id') id: string,
    @Body() assignTaskToUserDto: AssignTaskToUserDto,
  ) {
    try {
      // console.log(id, 'iiiiiiiiiiiiiii', assignTaskToUserDto);
      return  this.usersService.updateUser(id, assignTaskToUserDto);
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to update user');
    }
  }
}
