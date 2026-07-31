import { z } from "zod";

export const createClassroomSchema = z
   .object({
      className: z
         .string()
         .trim()
         .min(1, "Class name is required.")
         .max(20, "Class name cannot exceed 20 characters."),

      section: z
         .string()
         .trim()
         .toUpperCase()
         .min(1, "Section is required.")
         .max(5, "Section cannot exceed 5 characters."),

      academicYear: z
         .string()
         .trim()
         .regex(
            /^\d{4}-\d{4}$/,
            "Academic year must be in the format YYYY-YYYY."
         )
   })
   .strict();