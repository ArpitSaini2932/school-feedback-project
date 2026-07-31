import FeedbackCampaign
from "../../models/feedbackCampaign.model.js";

import FeedbackForm
from "../../models/feedbackForm.model.js";

import TeacherAssignment
from "../../models/teacherAssignment.model.js";

import {
   CAMPAIGN_STATUS
} from "../../constants/campaignStatus.js";



export const createFeedbackCampaign =
async (
   campaignData,
   adminUser
) => {

   const form =
      await FeedbackForm.findOne({

         _id:
            campaignData.formId,

         organizationId:
            adminUser.organizationId
      });

   if (!form) {

      throw new Error(
         "Form not found"
      );
   }

   const assignment =
      await TeacherAssignment.findOne({

         _id:
            campaignData.teacherAssignmentId,

         organizationId:
            adminUser.organizationId
      });

   if (!assignment) {

      throw new Error(
         "Teacher assignment not found"
      );
   }

   return await FeedbackCampaign.create({

      organizationId:
         adminUser.organizationId,

      title:
         campaignData.title,

      formId:
         campaignData.formId,

      teacherAssignmentId:
         campaignData.teacherAssignmentId,

      startDate:
         campaignData.startDate,

      endDate:
         campaignData.endDate,

      createdBy:
         adminUser._id,

      status:
         CAMPAIGN_STATUS.DRAFT
   });
};



export const getAllCampaigns =
async (
   organizationId
) => {

   return await FeedbackCampaign
      .find({
         organizationId,
         isActive: true
      })
      .populate("formId")
      .populate({
         path:
            "teacherAssignmentId",

         populate: [
            {
               path:
                  "teacherId"
            },
            {
               path:
                  "subjectId"
            },
            {
               path:
                  "classroomId"
            }
         ]
      });
};



export const getCampaignById =
async (
   campaignId,
   organizationId
) => {

   return await FeedbackCampaign
      .findOne({

         _id:
            campaignId,

         organizationId
      })
      .populate("formId")
      .populate({
         path:
            "teacherAssignmentId",

         populate: [
            {
               path:
                  "teacherId"
            },
            {
               path:
                  "subjectId"
            },
            {
               path:
                  "classroomId"
            }
         ]
      });
};



export const activateCampaign =
async (
   campaignId,
   organizationId
) => {

   return await FeedbackCampaign
      .findOneAndUpdate(

         {
            _id:
               campaignId,

            organizationId
         },

         {
            status:
               CAMPAIGN_STATUS.ACTIVE
         },

         {
            new: true
         }
      );
};



export const closeCampaign =
async (
   campaignId,
   organizationId
) => {

   return await FeedbackCampaign
      .findOneAndUpdate(

         {
            _id:
               campaignId,

            organizationId
         },

         {
            status:
               CAMPAIGN_STATUS.CLOSED
         },

         {
            new: true
         }
      );
};



export const getActiveCampaigns =
async (
   organizationId
) => {

   return await FeedbackCampaign
      .find({

         organizationId,

         status:
            CAMPAIGN_STATUS.ACTIVE,

         isActive: true
      });
};