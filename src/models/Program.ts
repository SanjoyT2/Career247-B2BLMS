import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IProgram extends Document {
  orgId: Types.ObjectId;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  status: "draft" | "published" | "archived";
  sortOrder: number;
  createdBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ProgramSchema = new Schema<IProgram>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    thumbnailUrl: String,
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
    sortOrder: { type: Number, default: 0 },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

ProgramSchema.index({ orgId: 1, status: 1 });

const Program: Model<IProgram> =
  mongoose.models.Program || mongoose.model<IProgram>("Program", ProgramSchema);

export default Program;
