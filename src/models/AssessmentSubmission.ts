import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface ISubmissionAnswer {
  questionId: string;
  selectedOptionIds: string[];
}

export interface IAssessmentSubmission extends Document {
  orgId: Types.ObjectId;
  assessmentId: Types.ObjectId;
  userId: Types.ObjectId;
  attemptNum: number;
  answers: ISubmissionAnswer[];
  score?: number; // percentage 0-100
  earnedPoints?: number;
  totalPoints?: number;
  status: "in_progress" | "submitted" | "graded";
  startedAt: Date;
  submittedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AssessmentSubmissionSchema = new Schema<IAssessmentSubmission>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    assessmentId: { type: Schema.Types.ObjectId, ref: "Assessment", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    attemptNum: { type: Number, default: 1 },
    answers: [
      {
        questionId: { type: String, required: true },
        selectedOptionIds: { type: [String], default: [] },
      },
    ],
    score: Number,
    earnedPoints: Number,
    totalPoints: Number,
    status: {
      type: String,
      enum: ["in_progress", "submitted", "graded"],
      default: "in_progress",
    },
    startedAt: { type: Date, default: Date.now },
    submittedAt: Date,
  },
  { timestamps: true }
);

AssessmentSubmissionSchema.index({ userId: 1, assessmentId: 1 });
AssessmentSubmissionSchema.index({ orgId: 1, assessmentId: 1 });

const AssessmentSubmission: Model<IAssessmentSubmission> =
  mongoose.models.AssessmentSubmission ||
  mongoose.model<IAssessmentSubmission>("AssessmentSubmission", AssessmentSubmissionSchema);

export default AssessmentSubmission;
