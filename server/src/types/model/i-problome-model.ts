import { ObjectId } from "mongoose";
import { IUser } from "./i-user-model.js";

type GeoLocation = {
  type: string;
  coordinates: [number, number];
  address?: string;
};

export interface IProblem extends Omit<Document, "location"> {
  _id?: ObjectId;
  userId: IUser["_id"];
  title: string;
  description: string;
  location: GeoLocation;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;
  status?: "open" | "resolved";
  upvotes?: number;
  solutions?: ObjectId[];
}
