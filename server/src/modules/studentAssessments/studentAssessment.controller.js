import {
   createAssessment,
   getStudentAssessments,
   getWeakStudents,
   updateAssessment,
   getTeacherDashboard,
   getStudentProgress
} from "./studentAssessment.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE ASSESSMENT

export const createAssessmentController = async (
   req,
   res
) => {

   try {

      const assessment =
         await createAssessment(
            req.body,
            req.user
         );

      return sendResponse(
         res,
         201,
         true,
         "Assessment created successfully",
         assessment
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


// GET STUDENT ASSESSMENTS

export const getStudentAssessmentsController = async (
   req,
   res
) => {

   try {

      const assessments =
         await getStudentAssessments(
            req.params.studentId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Assessments fetched successfully",
         assessments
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


// GET WEAK STUDENTS

export const getWeakStudentsController = async (
   req,
   res
) => {

   try {

      const students =
         await getWeakStudents(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Weak students fetched successfully",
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


// UPDATE ASSESSMENT

export const updateAssessmentController = async (
   req,
   res
) => {

   try {

      const assessment =
         await updateAssessment(
            req.params.assessmentId,
            req.body,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Assessment updated successfully",
         assessment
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


// TEACHER DASHBOARD

export const getTeacherDashboardController = async (
   req,
   res
) => {

   try {

      const dashboard =
         await getTeacherDashboard(
            req.user
         );

      return sendResponse(
         res,
         200,
         true,
         "Dashboard fetched successfully",
         dashboard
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


// STUDENT PROGRESS

export const getStudentProgressController = async (
   req,
   res
) => {

   try {

      const progress =
         await getStudentProgress(
            req.user
         );

      return sendResponse(
         res,
         200,
         true,
         "Student progress fetched successfully",
         progress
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