import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IEnrollment extends Document {
  orgId: Types.ObjectId;
  userId: Types.ObjectId;
  cohortId: Types.ObjectId;
  status: "active" | "completed" | "withdrawn" | "suspended";
  enrolledAt: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EnrollmentSchema = new Schema<IEnrollment>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    cohortId: { type: Schema.Types.ObjectId, ref: "Cohort", required: true, index: true },
    status: {
      type: String,
      enum: ["active", "completed", "withdrawn", "suspended"],
      default: "active",
    },
    enrolledAt: { type: Date, default: Date.now },
    completedAt: Date,
  },
  { timestamps: true }
);

EnrollmentSchema.index({ userId: 1, cohortId: 1 }, { unique: true });

const Enrollment: Model<IEnrollment> =
  mongoose.models.Enrollment ||
  mongoose.model<IEnrollment>("Enrollment", EnrollmentSchema);

export default Enrollment;
