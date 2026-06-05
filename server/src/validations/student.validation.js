import { z } from "zod";

export const createStudentSchema =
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

   rollNumber:
      z.string()
      .min(1)
      .max(20),

   className:
      z.string()
      .min(1)
      .max(20),

   section:
      z.string()
      .min(1)
      .max(5)

});