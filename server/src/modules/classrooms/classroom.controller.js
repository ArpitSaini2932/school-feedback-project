import {
   createClassroom,
   getAllClassrooms,
   getClassroomById,
   getStudentsOfClassroom
} from "./classroom.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE CLASSROOM

export const createClassroomController = async (
   req,
   res
) => {

   try {

      const classroom = await createClassroom(
         req.body,
         req.user
      );

      return sendResponse(
         res,
         201,
         true,
         "Classroom created successfully",
         classroom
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


// GET ALL CLASSROOMS

export const getAllClassroomsController = async (
   req,
   res
) => {

   try {

      const classrooms =
         await getAllClassrooms(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Classrooms fetched successfully",
         classrooms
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


// GET SINGLE CLASSROOM

export const getClassroomByIdController = async (
   req,
   res
) => {

   try {

      const classroom =
         await getClassroomById(
            req.params.classroomId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Classroom fetched successfully",
         classroom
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


// GET STUDENTS OF CLASSROOM

export const getStudentsOfClassroomController =
async (req, res) => {

   try {

      const students =
         await getStudentsOfClassroom(
            req.params.classroomId,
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