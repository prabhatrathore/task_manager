import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as mongoose from 'mongoose'; // Import mongoose for Mixed type

export type TaskDocument = Task & Document;

@Schema({ timestamps: true })
export class Task {
  // @Prop({ required: false })
  // _id: string;
  
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  due_date: string;

  @Prop({ required: true })
  status: string;

  @Prop({ type: [mongoose.Schema.Types.Mixed], required: false }) // Optional array of mixed (JSON-like) objects
  assignee?: Array<any>; // TypeScript type hint for optional array
}

export const TaskSchema = SchemaFactory.createForClass(Task);
