import mongoose from "mongoose";

const feedbackSubmissionSchema =
new mongoose.Schema(
{
   organizationId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Organization",
      required:true
   },

   campaignId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"FeedbackCampaign",
      required:true
   },

   studentId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"StudentProfile",
      required:true
   },

   responses:[
      {
         questionId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Question",
            required:true
         },

         answer:{
            type:mongoose.Schema.Types.Mixed,
            required:true
         }
      }
   ],

   submittedAt:{
      type:Date,
      default:Date.now
   }
},
{
   timestamps:true
}
);

feedbackSubmissionSchema.index(
{
   campaignId:1,
   studentId:1
},
{
   unique:true
}
);

const FeedbackSubmission =
mongoose.model(
   "FeedbackSubmission",
   feedbackSubmissionSchema
);

export default FeedbackSubmission;