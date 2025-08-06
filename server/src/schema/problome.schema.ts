import { fileValidator } from "../lib/file-validator.js";
import { z } from "zod";

const baseProblemSchema = z
  .object({
    _id: z.string().optional(),
    title: z
      .string()
      .min(10, "Title must be at least 10 characters")
      .max(100, "Title cannot exceed 100 characters"),
    description: z
      .string()
      .min(20, "Description must be at least 20 characters")
      .max(1000, "Description cannot exceed 1000 characters"),
    location: z.object({
      address: z.string().optional(),
      coordinates: z.tuple([z.number(), z.number()]).optional(),
    }),
    // image: z
    //   .object({
    //     originalname: z.string(),
    //     mimetype: z.string().regex(/^image\/(jpeg|png|webp)$/),
    //     size: z.number().max(10 * 1024 * 1024), // 10MB max
    //     buffer: z.instanceof(Buffer),
    //     filename: z.string().optional(), // For stored files
    //     path: z.string().optional(), // For stored files
    //   })
    //   .optional(),

    image: fileValidator.optional(),

    status: z.enum(["open", "resolved"]).default("open"),
    upvotes: z.number().int().min(0).default(0),
    uploadPath: z.string().optional(),
    createdAt: z.date().optional(),
    updatedAt: z.date().optional(),
  })
  .strict();

export const problomeSchema = baseProblemSchema;
export const problomeUpdateSchema = baseProblemSchema.partial().strict();

export type ProblemSchemaType = z.infer<typeof problomeSchema>;
