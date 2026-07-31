import {

   submitFeedback,

   getMySubmissions,

   getCampaignSubmissions

}
from "./feedbackSubmission.service.js";

import {
   sendResponse
}
from "../../utils/response.js";



export const submitFeedbackController =
async (req,res)=>{

   try{

      const feedback =
      await submitFeedback(
         req.body,
         req.user
      );

      sendResponse(
         res,
         201,
         true,
         "Feedback submitted",
         feedback
      );

   }catch(error){

      res.status(400).json({

         success:false,

         message:error.message
      });
   }
};



export const getMySubmissionsController =
async(req,res)=>{

   const submissions =
   await getMySubmissions(
      req.user
   );

   sendResponse(
      res,
      200,
      true,
      "Submissions fetched",
      submissions
   );
};



export const getCampaignSubmissionsController =
async(req,res)=>{

   const submissions =
   await getCampaignSubmissions(

      req.params.campaignId,

      req.user.organizationId
   );

   sendResponse(
      res,
      200,
      true,
      "Campaign submissions fetched",
      submissions
   );
};