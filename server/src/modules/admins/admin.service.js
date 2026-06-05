
import bcrypt from "bcryptjs";

import User
from "../../models/user.model.js";

import {
   ROLES
} from "../../constants/roles.js";



// CREATE ADMIN

export const createAdmin =
async (adminData) => {

   const existingUser =
      await User.findOne({

         email:
         adminData.email
      });

   if (existingUser) {

      throw new Error(
         "User already exists"
      );
   }

   const hashedPassword =
      await bcrypt.hash(

         adminData.password,

         10
      );

   const admin =
      await User.create({

         fullName:
            adminData.fullName,

         email:
            adminData.email,

         password:
            hashedPassword,

         role:
            ROLES.ADMIN,

         organizationId:
            adminData.organizationId
      });

   return admin;
};



// GET SINGLE ADMIN

export const getAdminByIdService =
async (adminId) => {

   return await User.findOne({

      _id: adminId,

      role: ROLES.ADMIN

   }).select("-password");
};



// GET ALL ADMINS

export const getAllAdminsService =
async () => {

   return await User.find({

      role: ROLES.ADMIN

   }).select("-password");
};
