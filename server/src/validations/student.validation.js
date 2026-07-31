import { z } from "zod";

export const createStudentSchema = z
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

      admissionNumber: z
         .string()
         .trim()
         .min(2, "Admission number is required.")
         .max(30, "Admission number cannot exceed 30 characters."),

      rollNumber: z
         .coerce
         .number()
         .int("Roll number must be a whole number.")
         .positive("Roll number must be greater than 0."),

      classroomId: z
         .string()
         .trim()
         .regex(
            /^[0-9a-fA-F]{24}$/,
            "Invalid classroom ID."
         )

   })
   .strict();