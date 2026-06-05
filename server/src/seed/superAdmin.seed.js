import bcrypt from "bcryptjs";

import mongoose from "mongoose";

import dotenv from "dotenv";

dotenv.config();

import { ROLES }
from "../constants/roles.js";

import User from "../models/user.model.js";

await mongoose.connect(
   process.env.MONGO_URI
);

const createSuperAdmin =
async () => {

   const existing =
      await User.findOne({
         email:
         "arpitadmin@example.com"
      });

   if (existing) {

      console.log(
         "Super admin already exists"
      );

      process.exit();
   }

   const hashedPassword =
      await bcrypt.hash(
         "123456",
         10
      );

   await User.create({

      fullName: "arpit",

      email:
      "arpitadmin@example.com",

      password:
      hashedPassword,

      role:
      ROLES.SUPER_ADMIN,

      organizationId:
      null
   });

   console.log(
      "Super admin created"
   );

   process.exit();
};

createSuperAdmin();