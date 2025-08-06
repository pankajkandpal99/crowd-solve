import { z } from "zod";

export const fileValidator = z
  .object({
    fieldname: z.string(),
    filename: z.string(),
    encoding: z.string(),
    mimetype: z.string(),
    size: z.number(),
    destination: z.string().optional(),
    path: z.string().optional(),
    buffer: z.instanceof(Buffer).optional(),
  })
  .passthrough();
