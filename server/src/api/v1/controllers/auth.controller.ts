import { compare, hash } from "bcryptjs";
import { env } from "../../../config/env.js";
import { RequestContext } from "../../../middleware/context.js";
import jwt from "jsonwebtoken";
import { User } from "../../../models/user.model.js";
import { HttpResponse } from "../../../utils/service-response.js";
import { ROLE } from "../../../config/constants.js";
import {
  AuthenticationError,
  ConflictError,
} from "../../../error-handler/index.js";

const generateToken = (userId: string, role: ROLE) =>
  jwt.sign({ userId, role }, env.JWT_SECRET, { expiresIn: "7d" });

const hashPassword = (password: string) => hash(password, 12);

export const AuthController = {
  register: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async (session) => {
        const { email, password, phoneNumber } = context.body;

        // Check if email exists (if provided)
        if (email) {
          const existingEmail = await User.findOne({ email }).session(session);
          if (existingEmail) {
            throw new ConflictError("Email already registered", {
              field: "email",
              value: email,
            });
          }
        }

        // Check if phone number exists (if provided)
        if (phoneNumber) {
          const existingUser = await User.findOne({ phoneNumber }).session(
            session
          );
          if (existingUser) {
            throw new ConflictError("Phone number already registered", {
              field: "phoneNumber",
              value: phoneNumber,
            });
          }
        }

        // Ensure at least one of email or phone is provided
        if (!email && !phoneNumber) {
          throw new ConflictError(
            "Either email or phone number must be provided"
          );
        }

        const hashedPassword = await hashPassword(password);

        const user = new User({
          ...(email && { email }),
          ...(phoneNumber && { phoneNumber }),
          password: hashedPassword,
          role: "USER",
        });

        await user.save({ session });

        return {
          id: user._id.toString(),
          role: user.role,
          ...(user.email && { email: user.email }),
          ...(user.phoneNumber && { phoneNumber: user.phoneNumber }),
        };
      });

      return HttpResponse.send(context.res, result, 201);
    } catch (error) {
      throw error;
    }
  },

  login: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async () => {
        const { email, password } = context.body;

        if (!email) {
          throw new AuthenticationError("Email is required for login");
        }

        const user = await User.findOne({ email: email.toLowerCase() }).select(
          "+password"
        );

        if (!user) {
          throw new AuthenticationError("Invalid credentials");
        }

        const isPasswordValid = await compare(password, user.password);
        if (!isPasswordValid) {
          throw new AuthenticationError("Invalid credentials");
        }

        const token = generateToken(user._id.toString(), user.role as ROLE);

        const userObject = user.toObject();
        delete (userObject as { password?: string }).password;
        delete (userObject as { __v?: any }).__v;

        return {
          user: userObject,
          token,
        };
      });

      return HttpResponse.send(context.res, result, 200);
    } catch (error) {
      throw error;
    }
  },
};
