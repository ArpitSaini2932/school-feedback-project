import { z } from "zod";

export const createSubjectSchema =
z.object({

   name: z
      .string()
      .min(2, "Subject name is required")
      .max(100),

   description: z
      .string()
      .optional()
});