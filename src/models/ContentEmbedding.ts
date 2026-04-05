import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IContentEmbedding extends Document {
  orgId: Types.ObjectId;
  contentBlockId: Types.ObjectId;
  programId: Types.ObjectId;
  moduleId: Types.ObjectId;
  lessonId: Types.ObjectId;
  chunkText: string;
  embedding: number[]; // 1536-dim vector from OpenAI text-embedding-3-small
  createdAt: Date;
}

const ContentEmbeddingSchema = new Schema<IContentEmbedding>(
  {
    orgId: { type: Schema.Types.ObjectId, ref: "Organization", required: true },
    contentBlockId: { type: Schema.Types.ObjectId, ref: "ContentBlock", required: true },
    programId: { type: Schema.Types.ObjectId, ref: "Program", required: true },
    moduleId: { type: Schema.Types.ObjectId, ref: "Module", required: true },
    lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", required: true },
    chunkText: { type: String, required: true },
    embedding: { type: [Number], required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// Index for filtering — Atlas Vector Search index is created separately in Atlas UI
ContentEmbeddingSchema.index({ orgId: 1, contentBlockId: 1 });

const ContentEmbedding: Model<IContentEmbedding> =
  mongoose.models.ContentEmbedding ||
  mongoose.model<IContentEmbedding>("ContentEmbedding", ContentEmbeddingSchema);

export default ContentEmbedding;
