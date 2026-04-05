import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IProgressRecord extends Document {
  orgId: Types.ObjectId;
  userId: Types.ObjectId;
  lessonId: Types.ObjectId;
  status: "not_started" | "in_progress" | "completed";
  progressPercent: number;
  timeSpentSec: number;
  lastAccessedAt?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProgressRecordSchema = new Schema<IProgressRecord>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", required: true },
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },
    progressPercent: { type: Number, default: 0, min: 0, max: 100 },
    timeSpentSec: { type: Number, default: 0 },
    lastAccessedAt: Date,
    completedAt: Date,
  },
  { timestamps: true }
);

ProgressRecordSchema.index({ userId: 1, lessonId: 1 }, { unique: true });
ProgressRecordSchema.index({ orgId: 1, userId: 1 });

const ProgressRecord: Model<IProgressRecord> =
  mongoose.models.ProgressRecord ||
  mongoose.model<IProgressRecord>("ProgressRecord", ProgressRecordSchema);

export default ProgressRecord;
