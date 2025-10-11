import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as mongoose from 'mongoose'; // Import mongoose for Mixed type

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: false }) // Optional array of mixed (JSON-like) objects
  teamId?: string;

  @Prop({ required: false }) // Optional array of mixed (JSON-like) objects
  taskId?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
