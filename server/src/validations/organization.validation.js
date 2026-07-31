import { z } from "zod";

export const createOrganizationSchema = z
   .object({
      name: z
         .string()
         .trim()
         .min(3, "Organization name must be at least 3 characters.")
         .max(100, "Organization name cannot exceed 100 characters."),

      code: z
         .string()
         .trim()
         .min(2, "Organization code must be at least 2 characters.")
         .max(10, "Organization code cannot exceed 10 characters.")
         .regex(
            /^[A-Za-z0-9]+$/,
            "Organization code can contain only letters and numbers."
         )
         .transform((value) => value.toUpperCase()),

      email: z
         .string()
         .trim()
         .toLowerCase()
         .email("Please enter a valid email address."),

      phone: z
         .string()
         .trim()
         .regex(
            /^\+?[0-9]{10,15}$/,
            "Please enter a valid phone number."
         ),

      address: z
         .string()
         .trim()
         .min(5, "Address must be at least 5 characters.")
         .max(200, "Address cannot exceed 200 characters.")
   })
   .strict();