import mongoose from "mongoose";

const studentProfileSchema = new mongoose.Schema(
   {
      userId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
         required: true
      },

      organizationId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Organization",
         required: true
      },

      classroomId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "ClassRoom",
         required: true
      },

      admissionNumber: {
         type: String,
         required: true,
         trim: true,
         uppercase: true
      },

      rollNumber: {
         type: Number,
         required: true,
         min: 1
      }
   },
   {
      timestamps: true
   }
);

// Admission number must be unique within an organization
studentProfileSchema.index(
   {
      organizationId: 1,
      admissionNumber: 1
   },
   {
      unique: true
   }
);

// Roll number must be unique within the same classroom
studentProfileSchema.index(
   {
      classroomId: 1,
      rollNumber: 1
   },
   {
      unique: true
   }
);

const StudentProfile = mongoose.model(
   "StudentProfile",
   studentProfileSchema
);

export default StudentProfile;