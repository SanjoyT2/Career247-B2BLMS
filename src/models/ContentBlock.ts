import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IContentBlock extends Document {
  lessonId: Types.ObjectId;
  type: "rich_text" | "video" | "image" | "file";
  content: Record<string, unknown>;
  // content shape depends on type:
  // rich_text: { html: string }
  // video: { url: string, title?: string }
  // image: { url: string, alt?: string, caption?: string }
  // file: { url: string, filename: string, size?: number }
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const ContentBlockSchema = new Schema<IContentBlock>(
  {
    lessonId: { type: Schema.Types.ObjectId, ref: "Lesson", required: true, index: true },
    type: {
      type: String,
      enum: ["rich_text", "video", "image", "file"],
      required: true,
    },
    content: { type: Schema.Types.Mixed, required: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ContentBlockSchema.index({ lessonId: 1, sortOrder: 1 });

const ContentBlock: Model<IContentBlock> =
  mongoose.models.ContentBlock ||
  mongoose.model<IContentBlock>("ContentBlock", ContentBlockSchema);

export default ContentBlock;
