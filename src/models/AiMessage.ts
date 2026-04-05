import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IRagSource {
  contentBlockId: string;
  chunkText: string;
  score: number;
}

export interface IAiMessage extends Document {
  conversationId: Types.ObjectId;
  role: "user" | "assistant" | "system";
  content: string;
  tokensUsed?: number;
  ragSources?: IRagSource[];
  createdAt: Date;
}

const AiMessageSchema = new Schema<IAiMessage>(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: "AiConversation",
      required: true,
      index: true,
    },
    role: {
      type: String,
      enum: ["user", "assistant", "system"],
      required: true,
    },
    content: { type: String, required: true },
    tokensUsed: Number,
    ragSources: [
      {
        contentBlockId: String,
        chunkText: String,
        score: Number,
      },
    ],
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const AiMessage: Model<IAiMessage> =
  mongoose.models.AiMessage ||
  mongoose.model<IAiMessage>("AiMessage", AiMessageSchema);

export default AiMessage;
