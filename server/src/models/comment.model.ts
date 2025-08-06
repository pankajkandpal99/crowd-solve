import { IComment } from "../types/model/i-comment-model.js";
import { Schema, model } from "mongoose";

const CommentSchema = new Schema<IComment>(
  {
    solutionId: {
      type: Schema.Types.ObjectId,
      ref: "Solution",
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: [1000, "Comment cannot exceed 1000 characters"],
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
    toJSON: {
      transform: (doc, ret) => {
        delete ret.__v; // Remove version key
        return ret;
      },
    },
  }
);

// Indexes for better query performance
CommentSchema.index({ solutionId: 1 }); // For fetching all comments on a solution
CommentSchema.index({ userId: 1 }); // For user activity tracking

export const Comment = model<IComment>("Comment", CommentSchema);
