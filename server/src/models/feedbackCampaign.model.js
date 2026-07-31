   import mongoose from "mongoose";

   import {
      CAMPAIGN_STATUS
   } from "../constants/campaignStatus.js";

   const feedbackCampaignSchema =
   new mongoose.Schema(
      {
         organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
            required: true
         },

         title: {
            type: String,
            required: true,
            trim: true
         },

         formId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "FeedbackForm",
            required: true
         },

         teacherAssignmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "TeacherAssignment",
            required: true
         },

         startDate: {
            type: Date,
            required: true
         },

         endDate: {
            type: Date,
            required: true
         },

         status: {
            type: String,

            enum:
               Object.values(
                  CAMPAIGN_STATUS
               ),

            default:
               CAMPAIGN_STATUS.DRAFT
         },

         isActive: {
            type: Boolean,
            default: true
         },

         createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
         }
      },
      {
         timestamps: true
      }
   );

   const FeedbackCampaign =
   mongoose.model(
      "FeedbackCampaign",
      feedbackCampaignSchema
   );

   export default FeedbackCampaign;