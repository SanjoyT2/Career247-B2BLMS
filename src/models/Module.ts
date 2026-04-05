import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IModule extends Document {
  orgId: Types.ObjectId;
  programId: Types.ObjectId;
  title: string;
  description?: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const ModuleSchema = new Schema<IModule>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    programId: { type: Schema.Types.ObjectId, ref: "Program", required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ModuleSchema.index({ programId: 1, sortOrder: 1 });

const Module: Model<IModule> =
  mongoose.models.Module || mongoose.model<IModule>("Module", ModuleSchema);

export default Module;
