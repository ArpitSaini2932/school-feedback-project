import { z } from "zod";

export const createTeacherAssignmentSchema =
z.object({

   teacherId: z
      .string()
      .trim()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid teacher ID."
      ),

   subjectId: z
      .string()
      .trim()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid subject ID."
      ),

   classroomId: z
      .string()
      .trim()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid classroom ID."
      ),

   academicYear: z
      .string()
      .trim()
      .regex(
         /^\d{4}-\d{4}$/,
         "Academic year must be in YYYY-YYYY format."
      )

}).strict();