import {

   createSubject,

   getAllSubjects,

   getSubjectById

} from "./subject.service.js";

import {
   sendResponse
} from "../../utils/response.js";



export const createSubjectController =
async (req, res) => {

   try {

      const subject =
         await createSubject(
            req.body,
            req.user
         );

      sendResponse(
         res,
         201,
         true,
         "Subject created successfully",
         subject
      );

   } catch (error) {

      res.status(400).json({

         success: false,

         message:
            error.message
      });
   }
};



export const getAllSubjectsController =
async (req, res) => {

   try {

      const subjects =
         await getAllSubjects(

            req.user.organizationId
         );

      sendResponse(
         res,
         200,
         true,
         "Subjects fetched successfully",
         subjects
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message:
            error.message
      });
   }
};



export const getSubjectByIdController =
async (req, res) => {

   try {

      const subject =
         await getSubjectById(

            req.params.subjectId,

            req.user.organizationId
         );

      if (!subject) {

         return res.status(404).json({

            success: false,

            message:
               "Subject not found"
         });
      }

      sendResponse(
         res,
         200,
         true,
         "Subject fetched successfully",
         subject
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message:
            error.message
      });
   }
};