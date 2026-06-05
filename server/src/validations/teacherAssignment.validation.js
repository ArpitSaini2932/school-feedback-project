import { z } from "zod";

export const createTeacherAssignmentSchema =
z.object({

   teacherId:
      z.string().min(1),

   subjectId:
      z.string().min(1),

   classroomId:
      z.string().min(1),

   academicYear:
      z.string().min(4)
});