import mongoose from "mongoose";

const teacherProfileSchema =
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

         employeeId: String,

         qualification: String
      },
      {
         timestamps: true
      }
   );

const TeacherProfile =
   mongoose.model(
      "TeacherProfile",
      teacherProfileSchema
   );

export default TeacherProfile;