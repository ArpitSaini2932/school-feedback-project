import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
   {
      organizationId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Organization",
         default: null
      },

      role: {
         type: String,
         enum: [
            "super_admin",
            "admin",
            "teacher",
            "student",
            "parent"
         ],
         required: true
      },

      fullName: {
         type: String,
         required: true
      },

      email: {
         type: String,
         required: true,
         unique: true
      },

      password: {
   type: String,
   required: true,
   select: false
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

const User = mongoose.model("User", userSchema);

export default User;