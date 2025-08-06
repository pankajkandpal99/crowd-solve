import { ObjectId } from "mongoose";
import { AuthProvider } from "./i-model.js";
import { ROLE } from "../../config/constants.js";

export interface IUser extends Document {
  _id?: string | ObjectId;
  email?: string;
  password: string;
  phoneNumber?: string;
  role: ROLE;
  username?: string;
  profileImage?: string;
  lastLogin?: Date;
  lastActive?: Date;
  isVerified: boolean;
  provider?: AuthProvider;
  providerId?: string;
  preferences?: Record<string, any>;
  sessions: ObjectId[];
  isGuest: boolean;
  guestId?: string;
  guestExpiresAt?: Date;
}
