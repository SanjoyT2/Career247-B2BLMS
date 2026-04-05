import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IAiConversation extends Document {
  orgId: Types.ObjectId;
  userId: Types.ObjectId;
  title?: string;
  context?: {
    programId?: Types.ObjectId;
    moduleId?: Types.ObjectId;
    lessonId?: Types.ObjectId;
  };
  createdAt: Date;
  updatedAt: Date;
}

const AiConversationSchema = new Schema<IAiConversation>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: String,
    context: {
      programId: { type: Schema.Types.ObjectId, ref: "Program" },
      moduleId: { type: Schema.Types.ObjectId, ref: "Module" },
      lessonId: { type: Schema.Types.ObjectId, ref: "Lesson" },
    },
  },
  { timestamps: true }
);

AiConversationSchema.index({ orgId: 1, userId: 1 });

const AiConversation: Model<IAiConversation> =
  mongoose.models.AiConversation ||
  mongoose.model<IAiConversation>("AiConversation", AiConversationSchema);

export default AiConversation;
