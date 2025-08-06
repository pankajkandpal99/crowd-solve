import { ISolution } from "../types/model/i-solution-model.js";
import { Schema, model } from "mongoose";

const SolutionSchema = new Schema<ISolution>(
  {
    problemId: {
      type: Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    upvotes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        default: [],
      },
    ],
    isAccepted: {
      type: Boolean,
      default: false,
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
SolutionSchema.index({ problemId: 1 });
SolutionSchema.index({ userId: 1 });

export const Solution = model<ISolution>("Solution", SolutionSchema);
