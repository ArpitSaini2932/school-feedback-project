import { z } from "zod";

export const createAdminSchema = z
   .object({
      fullName: z
         .string()
         .trim()
         .min(3, "Full name must be at least 3 characters.")
         .max(100, "Full name cannot exceed 100 characters."),

      email: z
         .string()
         .trim()
         .toLowerCase()
         .email("Please enter a valid email address."),

      password: z
         .string()
         .min(6, "Password must be at least 6 characters.")
         .max(50, "Password cannot exceed 50 characters."),

      organizationId: z
         .string()
         .trim()
         .regex(
            /^[0-9a-fA-F]{24}$/,
            "Invalid organization ID."
         )
   })
   .strict();