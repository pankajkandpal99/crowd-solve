import { ObjectId } from "mongoose";
import { ISolution } from "./i-solution-model.js";
import { IUser } from "./i-user-model.js";

export interface IComment extends Document {
  _id?: ObjectId;
  solutionId: ISolution["_id"];
  userId: IUser["_id"];
  text: string;
  createdAt?: Date;
  updatedAt?: Date;
}
