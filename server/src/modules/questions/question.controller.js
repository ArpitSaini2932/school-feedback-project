import {
   createQuestion,
   getAllQuestions,
   getQuestionById,
   deactivateQuestion
} from "./question.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE QUESTION

export const createQuestionController = async (
   req,
   res
) => {

   try {

      const question =
         await createQuestion(
            req.body,
            req.user
         );

      return sendResponse(
         res,
         201,
         true,
         "Question created successfully",
         question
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


// GET ALL QUESTIONS

export const getAllQuestionsController = async (
   req,
   res
) => {

   try {

      const questions =
         await getAllQuestions(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Questions fetched successfully",
         questions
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


// GET QUESTION BY ID

export const getQuestionByIdController = async (
   req,
   res
) => {

   try {

      const question =
         await getQuestionById(
            req.params.questionId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Question fetched successfully",
         question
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


// DEACTIVATE QUESTION

export const deactivateQuestionController = async (
   req,
   res
) => {

   try {

      const question =
         await deactivateQuestion(
            req.params.questionId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Question deactivated successfully",
         question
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