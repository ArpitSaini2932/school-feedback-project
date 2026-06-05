import {

   createTeacherAssignment,

   getAllTeacherAssignments,

   getTeacherAssignmentById

} from "./teacherAssignment.service.js";

import {
   sendResponse
} from "../../utils/response.js";



export const createTeacherAssignmentController =
async (req, res) => {

   try {

      const assignment =
         await createTeacherAssignment(

            req.body,

            req.user
         );

      sendResponse(
         res,
         201,
         true,
         "Teacher assigned successfully",
         assignment
      );

   } catch (error) {

      res.status(400).json({

         success: false,

         message:
            error.message
      });
   }
};



export const getAllTeacherAssignmentsController =
async (req, res) => {

   try {

      const assignments =
         await getAllTeacherAssignments(

            req.user.organizationId
         );

      sendResponse(
         res,
         200,
         true,
         "Assignments fetched successfully",
         assignments
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message:
            error.message
      });
   }
};



export const getTeacherAssignmentByIdController =
async (req, res) => {

   try {

      const assignment =
         await getTeacherAssignmentById(

            req.params.assignmentId,

            req.user.organizationId
         );

      if (!assignment) {

         return res.status(404).json({

            success: false,

            message:
               "Assignment not found"
         });
      }

      sendResponse(
         res,
         200,
         true,
         "Assignment fetched successfully",
         assignment
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message:
            error.message
      });
   }
};