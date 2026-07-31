import {
   createTeacherAssignment,
   getAllTeacherAssignments,
   getTeacherAssignmentById,
   getMyAssignments
} from "./teacherAssignment.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE

export const createTeacherAssignmentController =
async (req, res) => {

   try {

      const assignment =
         await createTeacherAssignment(
            req.body,
            req.user
         );

      return sendResponse(
         res,
         201,
         true,
         "Teacher assigned successfully",
         assignment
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


// GET ALL

export const getAllTeacherAssignmentsController =
async (req, res) => {

   try {

      const assignments =
         await getAllTeacherAssignments(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Assignments fetched successfully",
         assignments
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


// GET ONE

export const getTeacherAssignmentByIdController =
async (req, res) => {

   try {

      const assignment =
         await getTeacherAssignmentById(
            req.params.assignmentId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Assignment fetched successfully",
         assignment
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


// GET MY ASSIGNMENTS

export const getMyAssignmentsController =
async (req, res) => {

   try {

      const assignments =
         await getMyAssignments(
            req.user
         );

      return sendResponse(
         res,
         200,
         true,
         "Assignments fetched successfully",
         assignments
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