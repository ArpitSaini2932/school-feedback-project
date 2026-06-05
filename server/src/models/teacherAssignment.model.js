import mongoose from "mongoose";

const teacherAssignmentSchema =
new mongoose.Schema(
   {
      organizationId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Organization",
         required: true
      },

      teacherId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "TeacherProfile",
         required: true
      },

      subjectId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Subject",
         required: true
      },

      classroomId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "ClassRoom",
         required: true
      },

      academicYear: {
         type: String,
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

teacherAssignmentSchema.index(
   {
      teacherId: 1,
      subjectId: 1,
      classroomId: 1,
      academicYear: 1
   },
   {
      unique: true
   }
);

const TeacherAssignment =
mongoose.model(
   "TeacherAssignment",
   teacherAssignmentSchema
);

export default TeacherAssignment;