import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface ICohort extends Document {
  orgId: Types.ObjectId;
  name: string;
  description?: string;
  programIds: Types.ObjectId[];
  startDate?: Date;
  endDate?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CohortSchema = new Schema<ICohort>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    programIds: [{ type: Schema.Types.ObjectId, ref: "Program" }],
    startDate: Date,
    endDate: Date,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Cohort: Model<ICohort> =
  mongoose.models.Cohort || mongoose.model<ICohort>("Cohort", CohortSchema);

export default Cohort;
