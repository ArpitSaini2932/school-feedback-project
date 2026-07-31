import { z } from "zod";

export const createTeacherSchema = z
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

      employeeId: z
         .string()
         .trim()
         .min(2, "Employee ID must be at least 2 characters.")
         .max(30, "Employee ID cannot exceed 30 characters."),

      qualification: z
         .string()
         .trim()
         .min(2, "Qualification is required.")
         .max(100, "Qualification cannot exceed 100 characters."),

      experienceYears: z
         .number()
         .int("Experience must be a whole number.")
         .min(0, "Experience cannot be negative.")
         .max(50, "Experience cannot exceed 50 years.")
   })
   .strict();