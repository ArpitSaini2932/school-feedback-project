import { z } from "zod";

import {
   UNDERSTANDING_LEVELS
} from "../constants/understandingLevels.js";

import {
   HOMEWORK_LEVELS
} from "../constants/homeworkLevels.js";

import {
   PARTICIPATION_LEVELS
} from "../constants/participationLevels.js";

export const createAssessmentSchema =
z.object({

   studentId: z
      .string()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid student ID."
      ),

   subjectId: z
      .string()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid subject ID."
      ),

   classroomId: z
      .string()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid classroom ID."
      ),

   assessmentName: z
      .string()
      .trim()
      .min(2)
      .max(100),

   academicYear: z
      .string()
      .regex(
         /^\d{4}-\d{4}$/,
         "Academic year must be in YYYY-YYYY format."
      ),

   marksObtained: z
      .number()
      .min(0),

   totalMarks: z
      .number()
      .positive(),

   understandingLevel: z
      .enum(
         Object.values(
            UNDERSTANDING_LEVELS
         )
      ),

   homeworkLevel: z
      .enum(
         Object.values(
            HOMEWORK_LEVELS
         )
      ),

   participationLevel: z
      .enum(
         Object.values(
            PARTICIPATION_LEVELS
         )
      ),

   strengths: z
      .string()
      .trim()
      .max(500)
      .optional(),

   improvements: z
      .string()
      .trim()
      .max(500)
      .optional(),

   teacherNotes: z
      .string()
      .trim()
      .max(500)
      .optional(),

   guidance: z
      .string()
      .trim()
      .max(500)
      .optional()

})
.refine(
   (data) =>
      data.marksObtained <= data.totalMarks,
   {
      message:
         "Marks obtained cannot exceed total marks.",
      path: ["marksObtained"]
   }
)
.strict();