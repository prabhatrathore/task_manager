import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './user.schema';
import { PassportModule } from '@nestjs/passport';
import { AuthModule } from 'src/auth/auth.module';
import { Task, TaskSchema } from 'src/task/task.schema';

@Module({
   imports: [
      MongooseModule.forFeature([{ name: User.name, schema: UserSchema },{ name: Task.name, schema: TaskSchema }]),
      PassportModule,
      AuthModule,
    ],
  providers: [UserService],
  controllers: [UserController]
})
export class UserModule {}
