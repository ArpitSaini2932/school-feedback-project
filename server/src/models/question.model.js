import mongoose from "mongoose";

import {
   QUESTION_TYPES
} from "../constants/questionTypes.js";

const questionSchema =
new mongoose.Schema(
   {
      organizationId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Organization",
         required: true
      },

      questionText: {
         type: String,
         required: true,
         trim: true
      },

      type: {
         type: String,

         enum: Object.values(
            QUESTION_TYPES
         ),

         required: true
      },

      isActive: {
         type: Boolean,
         default: true
      }
   },
   {
      timestamps: true
   }
);

const Question =
mongoose.model(
   "Question",
   questionSchema
);

export default Question;