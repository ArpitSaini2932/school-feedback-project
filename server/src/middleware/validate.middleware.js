import { sendResponse }
from "../utils/response.js";

export const validate =
(schema) =>
(req, res, next) => {

   const result =
      schema.safeParse(req.body);

   if (!result.success) {

      return sendResponse(
         res,
         400,
         false,
         result.error.issues[0].message
      );
   }

   next();
};