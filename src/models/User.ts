import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IUser extends Document {
  orgId: Types.ObjectId;
  email: string;
  passwordHash?: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  role: "super_admin" | "org_admin" | "manager" | "instructor" | "participant";
  department?: string;
  designation?: string;
  managerId?: Types.ObjectId;
  languagePreference: string;
  status: "active" | "inactive" | "suspended";
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    passwordHash: { type: String },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    avatarUrl: String,
    role: {
      type: String,
      enum: ["super_admin", "org_admin", "manager", "instructor", "participant"],
      default: "participant",
      required: true,
    },
    department: { type: String, trim: true },
    designation: { type: String, trim: true },
    managerId: { type: Schema.Types.ObjectId, ref: "User" },
    languagePreference: { type: String, default: "en" },
    status: {
      type: String,
      enum: ["active", "inactive", "suspended"],
      default: "active",
    },
    lastLoginAt: Date,
  },
  { timestamps: true }
);

// Compound unique index: one email per org
UserSchema.index({ orgId: 1, email: 1 }, { unique: true });

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
