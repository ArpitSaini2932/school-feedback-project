import { z } from "zod";

export const createQuestionSchema =
z.object({

   questionText:
      z.string()
      .min(5)
      .max(500),

   type:
      z.enum([
         "RATING",
         "TEXT",
         "YES_NO"
      ])
});