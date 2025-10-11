import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as mongoose from 'mongoose'; // Import mongoose for Mixed type

export type TaskDocument = Task & Document;

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  name: string;
  description: string;
  due_date: string;
  status: string;

  @Prop({ type: [mongoose.Schema.Types.Mixed], required: false }) // Optional array of mixed (JSON-like) objects
  assignee?: Array<any>; // TypeScript type hint for optional array
}

export const TaskSchema = SchemaFactory.createForClass(Task);
