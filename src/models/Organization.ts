import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOrganization extends Document {
  name: string;
  slug: string;
  customDomain?: string;
  plan: "starter" | "professional" | "enterprise";
  maxUsers: number;
  isActive: boolean;
  branding: {
    logoUrl?: string;
    faviconUrl?: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    fontFamily: string;
  };
  guardrails: {
    blockedTopics: string[];
    maxMessagesPerDay: number;
    requireCurriculumContext: boolean;
    systemPrompt?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const OrganizationSchema = new Schema<IOrganization>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    customDomain: { type: String, sparse: true },
    plan: {
      type: String,
      enum: ["starter", "professional", "enterprise"],
      default: "starter",
    },
    maxUsers: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true },
    branding: {
      logoUrl: String,
      faviconUrl: String,
      primaryColor: { type: String, default: "#2563EB" },
      secondaryColor: { type: String, default: "#7C3AED" },
      accentColor: { type: String, default: "#F59E0B" },
      fontFamily: { type: String, default: "Inter" },
    },
    guardrails: {
      blockedTopics: { type: [String], default: [] },
      maxMessagesPerDay: { type: Number, default: 100 },
      requireCurriculumContext: { type: Boolean, default: true },
      systemPrompt: String,
    },
  },
  { timestamps: true }
);

const Organization: Model<IOrganization> =
  mongoose.models.Organization ||
  mongoose.model<IOrganization>("Organization", OrganizationSchema);

export default Organization;
