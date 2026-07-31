import FeedbackSubmission
from "../../models/feedbackSubmission.model.js";

import FeedbackCampaign
from "../../models/feedbackCampaign.model.js";

import StudentProfile
from "../../models/studentProfile.model.js";

import {
   CAMPAIGN_STATUS
}
from "../../constants/campaignStatus.js";



export const submitFeedback =
async (
   feedbackData,
   studentUser
) => {

   const campaign =
      await FeedbackCampaign.findOne({

         _id:
            feedbackData.campaignId,

         organizationId:
            studentUser.organizationId,

         status:
            CAMPAIGN_STATUS.ACTIVE
      });

   if(!campaign){

      throw new Error(
         "Campaign not active"
      );
   }

   const student =
      await StudentProfile.findOne({

         userId:
            studentUser._id,

         organizationId:
            studentUser.organizationId
      });

   if(!student){

      throw new Error(
         "Student not found"
      );
   }

   const existingSubmission =
      await FeedbackSubmission.findOne({

         campaignId:
            feedbackData.campaignId,

         studentId:
            student._id
      });

   if(existingSubmission){

      throw new Error(
         "Feedback already submitted"
      );
   }

   return await FeedbackSubmission.create({

      organizationId:
         studentUser.organizationId,

      campaignId:
         feedbackData.campaignId,

      studentId:
         student._id,

      responses:
         feedbackData.responses
   });
};



export const getMySubmissions =
async (
   studentUser
) => {

   const student =
      await StudentProfile.findOne({

         userId:
            studentUser._id
      });

   return await FeedbackSubmission.find({

      studentId:
         student._id

   }).populate(
      "campaignId"
   );
};



export const getCampaignSubmissions =
async (
   campaignId,
   organizationId
) => {

   return await FeedbackSubmission.find({

      campaignId,

      organizationId

   }).populate(
      "studentId"
   );
};