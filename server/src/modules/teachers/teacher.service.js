
import bcrypt from "bcryptjs";

import User
from "../../models/user.model.js";

import TeacherProfile
from "../../models/teacherProfile.model.js";

import {
   ROLES
} from "../../constants/roles.js";



// CREATE TEACHER

export const createTeacher =
async (
   teacherData,
   adminUser
) => {

   const existingUser =
      await User.findOne({

         email:
         teacherData.email
      });

   if (existingUser) {

      throw new Error(
         "User already exists"
      );
   }

   const hashedPassword =
      await bcrypt.hash(

         teacherData.password,

         10
      );

   const user =
      await User.create({

         fullName:
            teacherData.fullName,

         email:
            teacherData.email,

         password:
            hashedPassword,

         role:
            ROLES.TEACHER,

         organizationId:
            adminUser.organizationId
      });

   const profile =
      await TeacherProfile.create({

         userId:
            user._id,

         organizationId:
            adminUser.organizationId,

         employeeId:
            teacherData.employeeId,

         qualification:
            teacherData.qualification,

         experienceYears:
            teacherData.experienceYears
      });

   return {
      user,
      profile
   };
};



// GET SINGLE TEACHER

export const getTeacherByIdService =
async (
   teacherId,
   organizationId
) => {

   const teacher =
      await TeacherProfile.findOne({

         _id: teacherId,

         organizationId
      }).populate(

         "userId",

         "-password"
      );

   return teacher;
};



// GET ALL TEACHERS

export const getAllTeachersService =
async (organizationId) => {

   const teachers =
      await TeacherProfile.find({

         organizationId
      }).populate(

         "userId",

         "-password"
      );

   return teachers;
};

