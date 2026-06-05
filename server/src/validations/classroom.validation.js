import { z } from "zod";

export const createClassroomSchema =
z.object({

   className: z
      .string()
      .min(1, "Class name is required"),

   section: z
      .string()
      .min(1, "Section is required"),

   academicYear: z
      .string()
      .min(4, "Academic year is required")
});