import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ timestamps: true })
export class Url {
  @Prop({ type: String, required: true, index: true })
  userId!: string;

  @Prop({ required: true, trim: true })
  originalUrl!: string;

  @Prop({ required: true, unique: true, trim: true })
  shortCode!: string;
}

export type UrlDocument = HydratedDocument<Url>;
export const urlSchema = SchemaFactory.createForClass(Url);
