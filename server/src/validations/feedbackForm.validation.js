import { z } from "zod";

export const createFeedbackFormSchema =
z.object({

   title: z
      .string()
      .trim()
      .min(
         3,
         "Title must be at least 3 characters."
      )
      .max(
         200,
         "Title cannot exceed 200 characters."
      ),

   description: z
      .string()
      .trim()
      .max(
         500,
         "Description cannot exceed 500 characters."
      )
      .optional(),

   questions: z
      .array(

         z.string().regex(
            /^[0-9a-fA-F]{24}$/,
            "Invalid question ID."
         )

      )
      .min(
         1,
         "At least one question is required."
      )

}).strict();