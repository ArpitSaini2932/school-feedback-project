import { z } from "zod";

export const submitFeedbackSchema =
z.object({

   campaignId: z
      .string()
      .trim()
      .regex(
         /^[0-9a-fA-F]{24}$/,
         "Invalid campaign ID."
      ),

   responses: z
      .array(

         z.object({

            questionId: z
               .string()
               .trim()
               .regex(
                  /^[0-9a-fA-F]{24}$/,
                  "Invalid question ID."
               ),

            answer: z.union([

               z.string()
                  .trim()
                  .max(1000),

               z.number(),

               z.boolean()

            ])

         })
         .strict()

      )

      .min(
         1,
         "At least one response is required."
      )

})
.refine(

   data => {

      const ids =
         data.responses.map(

            response =>
               response.questionId

         );

      return new Set(ids).size === ids.length;

   },

   {

      message:
         "Duplicate questions are not allowed.",

      path:["responses"]

   }

)
.strict();