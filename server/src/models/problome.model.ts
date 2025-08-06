import { IProblem } from "../types/model/i-problome-model.js";
import { Schema, model } from "mongoose";

const ProblemSchema = new Schema<IProblem>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        required: true,
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: (value: number[]) => value.length === 2,
          message: "Coordinates must be an array of [longitude, latitude]",
        },
      },
      address: String,
    },
    image: {
      type: String,
    },
    status: {
      type: String,
      enum: ["open", "resolved"],
      default: "open",
    },
    upvotes: {
      type: Number,
      default: 0,
    },
    solutions: [
      {
        type: Schema.Types.ObjectId,
        ref: "Solution",
      },
    ],
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Create geospatial index for location queries
ProblemSchema.index({ location: "2dsphere" });

export const Problem = model<IProblem>("Problem", ProblemSchema);
