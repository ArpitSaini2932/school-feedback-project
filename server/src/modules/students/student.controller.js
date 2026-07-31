import {
   createStudent,
   getStudentByIdService,
   getAllStudentsService
} from "./student.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE STUDENT

export const createStudentController = async (
   req,
   res
) => {

   try {

      const student =
         await createStudent(
            req.body,
            req.user
         );

      return sendResponse(
         res,
         201,
         true,
         "Student created successfully",
         student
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


// GET SINGLE STUDENT

export const getStudentByIdController = async (
   req,
   res
) => {

   try {

      const student =
         await getStudentByIdService(
            req.params.studentId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Student fetched successfully",
         student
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


// GET ALL STUDENTS

export const getAllStudentsController = async (
   req,
   res
) => {

   try {

      const students =
         await getAllStudentsService(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Students fetched successfully",
         students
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