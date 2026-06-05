import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
   {
      organizationId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Organization",
         required: true
      },

      name: {
         type: String,
         required: true,
         trim: true
      },

      code: {
         type: String,
         required: true,
         uppercase: true,
         trim: true
      },

      description: {
         type: String,
         default: ""
      }
   },
   {
      timestamps: true
   }
);

subjectSchema.index(
   {
      organizationId: 1,
      code: 1
   },
   {
      unique: true
   }
);

const Subject = mongoose.model(
   "Subject",
   subjectSchema
);

export default Subject;