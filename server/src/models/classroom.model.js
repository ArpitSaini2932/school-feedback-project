import mongoose from "mongoose";

const classroomSchema = new mongoose.Schema(
   {
      organizationId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Organization",
         required: true
      },

      className: {
         type: String,
         required: true,
         trim: true
      },

      section: {
         type: String,
         required: true,
         trim: true,
         uppercase: true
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

classroomSchema.index(
   {
      organizationId: 1,
      className: 1,
      section: 1,
      academicYear: 1
   },
   {
      unique: true
   }
);

const ClassRoom = mongoose.model(
   "ClassRoom",
   classroomSchema
);

export default ClassRoom;