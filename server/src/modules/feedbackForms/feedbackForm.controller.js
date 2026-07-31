import {
   createFeedbackForm,
   getAllFeedbackForms,
   getFeedbackFormById,
   deactivateFeedbackForm
} from "./feedbackForm.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE FEEDBACK FORM

export const createFeedbackFormController = async (
   req,
   res
) => {

   try {

      const form =
         await createFeedbackForm(
            req.body,
            req.user
         );

      return sendResponse(
         res,
         201,
         true,
         "Feedback form created successfully",
         form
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


// GET ALL FEEDBACK FORMS

export const getAllFeedbackFormsController = async (
   req,
   res
) => {

   try {

      const forms =
         await getAllFeedbackForms(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Feedback forms fetched successfully",
         forms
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


// GET SINGLE FEEDBACK FORM

export const getFeedbackFormByIdController = async (
   req,
   res
) => {

   try {

      const form =
         await getFeedbackFormById(
            req.params.formId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Feedback form fetched successfully",
         form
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


// DEACTIVATE FEEDBACK FORM

export const deactivateFeedbackFormController = async (
   req,
   res
) => {

   try {

      const form =
         await deactivateFeedbackForm(
            req.params.formId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Feedback form deactivated successfully",
         form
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