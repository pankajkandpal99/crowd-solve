import { ObjectId } from "mongoose";
import { IProblem } from "./i-problome-model.js";
import { IUser } from "./i-user-model.js";

export interface ISolution extends Document {
  _id?: ObjectId;
  problemId: IProblem["_id"];
  userId: IUser["_id"];
  description: string;
  upvotes: IUser["_id"][];
  createdAt?: Date;
  updatedAt?: Date;
  isAccepted?: boolean;
}
