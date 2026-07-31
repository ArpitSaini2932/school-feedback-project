import bcrypt from "bcryptjs";

import User from "../../models/user.model.js";
import Organization from "../../models/organization.model.js";

import { ROLES } from "../../constants/roles.js";


// CREATE ADMIN

export const createAdmin = async (adminData) => {

   const organization =
      await Organization.findById(
         adminData.organizationId
      );

   if (!organization) {
      throw new Error(
         "Organization not found."
      );
   }

   const existingUser =
      await User.findOne({
         email:
            adminData.email
               .toLowerCase()
               .trim()
      });

   if (existingUser) {
      throw new Error(
         "User already exists."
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
            adminData.email
               .toLowerCase()
               .trim(),

         password:
            hashedPassword,

         role:
            ROLES.ADMIN,

         organizationId:
            adminData.organizationId,

         isActive: true
      });

   return await User.findById(
      admin._id
   );
};


// GET SINGLE ADMIN

export const getAdminByIdService =
async (adminId) => {

   const admin =
      await User.findOne({

         _id: adminId,

         role: ROLES.ADMIN

      }).select("-password");

   if (!admin) {
      throw new Error(
         "Admin not found."
      );
   }

   return admin;
};


// GET ALL ADMINS

export const getAllAdminsService =
async () => {

   return await User.find({

      role: ROLES.ADMIN

   })
      .select("-password")
      .sort({
         fullName: 1
      });

};