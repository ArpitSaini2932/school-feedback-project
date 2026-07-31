import { z } from "zod";

export const createSubjectSchema = z
   .object({

      name: z
         .string()
         .trim()
         .min(2, "Subject name must be at least 2 characters.")
         .max(100, "Subject name cannot exceed 100 characters."),

      code: z
         .string()
         .trim()
         .min(2, "Subject code is required.")
         .max(20, "Subject code cannot exceed 20 characters.")
         .regex(
            /^[A-Za-z0-9]+$/,
            "Subject code can contain only letters and numbers."
         )
         .transform((value) => value.toUpperCase()),

      description: z
         .string()
         .trim()
         .max(500, "Description cannot exceed 500 characters.")
         .optional()

   })
   .strict();