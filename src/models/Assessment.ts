import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IAssessment extends Document {
  orgId: Types.ObjectId;
  programId?: Types.ObjectId;
  moduleId?: Types.ObjectId;
  title: string;
  description?: string;
  type: "quiz" | "exam" | "practice";
  questionIds: Types.ObjectId[];
  timeLimitMin?: number;
  passingScore: number;
  maxAttempts: number;
  shuffleQuestions: boolean;
  showResults: boolean;
  status: "draft" | "published" | "archived";
  createdBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AssessmentSchema = new Schema<IAssessment>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    programId: { type: Schema.Types.ObjectId, ref: "Program" },
    moduleId: { type: Schema.Types.ObjectId, ref: "Module" },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    type: {
      type: String,
      enum: ["quiz", "exam", "practice"],
      default: "quiz",
    },
    questionIds: [{ type: Schema.Types.ObjectId, ref: "Question" }],
    timeLimitMin: Number,
    passingScore: { type: Number, default: 70 },
    maxAttempts: { type: Number, default: 3 },
    shuffleQuestions: { type: Boolean, default: true },
    showResults: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Assessment: Model<IAssessment> =
  mongoose.models.Assessment ||
  mongoose.model<IAssessment>("Assessment", AssessmentSchema);

export default Assessment;
