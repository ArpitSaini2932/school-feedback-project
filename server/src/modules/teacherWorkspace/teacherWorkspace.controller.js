import {
   getGradebook
} from "./teacherWorkspace.service.js";

import {
   sendResponse
} from "../../utils/response.js";



export const getGradebookController =
async (req, res) => {

   try {

      const {

         assignmentId,

         assessmentName

      } = req.query;

      // Validate query parameters

      if (!assignmentId) {

         return sendResponse(

            res,

            400,

            false,

            "assignmentId is required"
         );
      }

      if (!assessmentName) {

         return sendResponse(

            res,

            400,

            false,

            "assessmentName is required"
         );
      }

      const gradebook =
      await getGradebook(

         req.user,

         assignmentId,

         assessmentName
      );

      return sendResponse(

         res,

         200,

         true,

         "Gradebook fetched successfully",

         gradebook
      );

   }

   catch (error) {

      return sendResponse(

         res,

         500,

         false,

         error.message
      );

   }

};