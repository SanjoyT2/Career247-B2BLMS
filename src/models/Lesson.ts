import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface ILesson extends Document {
  orgId: Types.ObjectId;
  moduleId: Types.ObjectId;
  title: string;
  description?: string;
  type: "text" | "video" | "mixed";
  durationMin?: number;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const LessonSchema = new Schema<ILesson>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    moduleId: { type: Schema.Types.ObjectId, ref: "Module", required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    type: {
      type: String,
      enum: ["text", "video", "mixed"],
      default: "text",
    },
    durationMin: Number,
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

LessonSchema.index({ moduleId: 1, sortOrder: 1 });

const Lesson: Model<ILesson> =
  mongoose.models.Lesson || mongoose.model<ILesson>("Lesson", LessonSchema);

export default Lesson;
