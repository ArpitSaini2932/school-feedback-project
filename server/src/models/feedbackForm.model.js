import mongoose from "mongoose";

const feedbackFormSchema =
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

      description: {
         type: String,
         default: ""
      },

      questions: [
         {
            type:
               mongoose.Schema.Types.ObjectId,

            ref: "Question"
         }
      ],

      isActive: {
         type: Boolean,
         default: true
      }
   },
   {
      timestamps: true
   }
);

const FeedbackForm =
mongoose.model(
   "FeedbackForm",
   feedbackFormSchema
);

export default FeedbackForm;