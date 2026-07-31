import { z } from "zod";

export const createFeedbackCampaignSchema =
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

   formId: z
      .string()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid form ID."
      ),

   teacherAssignmentId: z
      .string()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid teacher assignment ID."
      ),

   startDate: z
      .string()
      .datetime(),

   endDate: z
      .string()
      .datetime()

})
.refine(

   data =>

      new Date(data.endDate) >

      new Date(data.startDate),

   {

      message:
         "End date must be after start date.",

      path:["endDate"]

   }

)
.strict();