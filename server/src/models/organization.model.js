import mongoose from "mongoose";

const organizationSchema = new mongoose.Schema(
   {
      name: String, 
      code: String
   },
   {
      timestamps: true
   }
);

const Organization = mongoose.model(
   "Organization",
   organizationSchema
);

export default Organization;