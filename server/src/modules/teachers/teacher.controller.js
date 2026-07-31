import {
   createTeacher,
   getTeacherByIdService,
   getAllTeachersService
} from "./teacher.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE TEACHER

export const createTeacherController = async (
   req,
   res
) => {

   try {

      const teacher =
         await createTeacher(
            req.body,
            req.user
         );

      return sendResponse(
         res,
         201,
         true,
         "Teacher created successfully",
         teacher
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


// GET SINGLE TEACHER

export const getTeacherByIdController = async (
   req,
   res
) => {

   try {

      const teacher =
         await getTeacherByIdService(
            req.params.teacherId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Teacher fetched successfully",
         teacher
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


// GET ALL TEACHERS

export const getAllTeachersController = async (
   req,
   res
) => {

   try {

      const teachers =
         await getAllTeachersService(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Teachers fetched successfully",
         teachers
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