import { z } from "zod";

export const createTeacherSchema =
z.object({

   fullName:
      z.string()
      .min(3)
      .max(100),

   email:
      z.string()
      .email(),

   password:
      z.string()
      .min(6)
      .max(50),

   employeeId:
      z.string()
      .min(2)
      .max(30),

   qualification:
      z.string()
      .min(2)
      .max(100),

   experienceYears:
      z.number()
      .min(0)
      .max(50)

});