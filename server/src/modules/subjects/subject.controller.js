import {
   createSubject,
   getAllSubjects,
   getSubjectById
} from "./subject.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE SUBJECT

export const createSubjectController = async (
   req,
   res
) => {

   try {

      const subject = await createSubject(
         req.body,
         req.user
      );

      return sendResponse(
         res,
         201,
         true,
         "Subject created successfully",
         subject
      );

   } catch (error) {

      return sendResponse(
         res,
         400,
         false,
         error.message
      );
   }
};


// GET ALL SUBJECTS

export const getAllSubjectsController = async (
   req,
   res
) => {

   try {

      const subjects =
         await getAllSubjects(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Subjects fetched successfully",
         subjects
      );

   } catch (error) {

      return sendResponse(
         res,
         500,
         false,
         error.message
      );
   }
};


// GET SINGLE SUBJECT

export const getSubjectByIdController = async (
   req,
   res
) => {

   try {

      const subject =
         await getSubjectById(
            req.params.subjectId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Subject fetched successfully",
         subject
      );

   } catch (error) {

      return sendResponse(
         res,
         404,
         false,
         error.message
      );
   }
};