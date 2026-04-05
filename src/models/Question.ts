import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IQuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface IQuestion extends Document {
  orgId: Types.ObjectId;
  questionBankId: Types.ObjectId;
  type: "mcq_single" | "mcq_multiple";
  text: string;
  options: IQuestionOption[];
  explanation?: string;
  points: number;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const QuestionSchema = new Schema<IQuestion>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    questionBankId: { type: Schema.Types.ObjectId, ref: "QuestionBank", required: true, index: true },
    type: {
      type: String,
      enum: ["mcq_single", "mcq_multiple"],
      default: "mcq_single",
    },
    text: { type: String, required: true },
    options: [
      {
        id: { type: String, required: true },
        text: { type: String, required: true },
        isCorrect: { type: Boolean, required: true },
      },
    ],
    explanation: String,
    points: { type: Number, default: 1 },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

QuestionSchema.index({ orgId: 1, tags: 1 });

const Question: Model<IQuestion> =
  mongoose.models.Question ||
  mongoose.model<IQuestion>("Question", QuestionSchema);

export default Question;
