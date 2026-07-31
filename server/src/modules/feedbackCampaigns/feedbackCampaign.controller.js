import {
   createFeedbackCampaign,
   getAllCampaigns,
   getCampaignById,
   activateCampaign,
   closeCampaign,
   getActiveCampaigns
} from "./feedbackCampaign.service.js";

import {
   sendResponse
} from "../../utils/response.js";


// CREATE CAMPAIGN

export const createFeedbackCampaignController = async (
   req,
   res
) => {

   try {

      const campaign =
         await createFeedbackCampaign(
            req.body,
            req.user
         );

      return sendResponse(
         res,
         201,
         true,
         "Feedback campaign created successfully",
         campaign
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


// GET ALL CAMPAIGNS

export const getAllCampaignsController = async (
   req,
   res
) => {

   try {

      const campaigns =
         await getAllCampaigns(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Feedback campaigns fetched successfully",
         campaigns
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


// GET SINGLE CAMPAIGN

export const getCampaignByIdController = async (
   req,
   res
) => {

   try {

      const campaign =
         await getCampaignById(
            req.params.campaignId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Feedback campaign fetched successfully",
         campaign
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


// ACTIVATE CAMPAIGN

export const activateCampaignController = async (
   req,
   res
) => {

   try {

      const campaign =
         await activateCampaign(
            req.params.campaignId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Feedback campaign activated successfully",
         campaign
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


// CLOSE CAMPAIGN

export const closeCampaignController = async (
   req,
   res
) => {

   try {

      const campaign =
         await closeCampaign(
            req.params.campaignId,
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Feedback campaign closed successfully",
         campaign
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


// GET ACTIVE CAMPAIGNS

export const getActiveCampaignsController = async (
   req,
   res
) => {

   try {

      const campaigns =
         await getActiveCampaigns(
            req.user.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Active feedback campaigns fetched successfully",
         campaigns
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