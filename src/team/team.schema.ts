import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as mongoose from 'mongoose'; // Import mongoose for Mixed type

export type TeamDocument = Team & Document;

@Schema({ timestamps: true })
export class Team {
  @Prop({ required: true })
  name: string;

  @Prop({ type: [mongoose.Schema.Types.Mixed], required: false })
  team_member?: Array<any>; //
}

export const TeamSchema = SchemaFactory.createForClass(Team);
