import mongoose from "mongoose";

const studentProfileSchema =
   new mongoose.Schema(
      {
         userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
         },

         organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization"
         },

         admissionNumber: String,

         classId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Class"
         },

         sectionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Section"
         },

         rollNumber: Number
      },
      {
         timestamps: true
      }
   );

const StudentProfile =
   mongoose.model(
      "StudentProfile",
      studentProfileSchema
   );

export default StudentProfile;