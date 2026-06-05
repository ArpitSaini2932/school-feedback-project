
import bcrypt from "bcryptjs";

import User
from "../../models/user.model.js";

import StudentProfile
from "../../models/studentProfile.model.js";

import {
   ROLES
} from "../../constants/roles.js";



// CREATE STUDENT

export const createStudent =
async (
   studentData,
   adminUser
) => {

   const existingUser =
      await User.findOne({

         email:
         studentData.email
      });

   if (existingUser) {

      throw new Error(
         "User already exists"
      );
   }

   const hashedPassword =
      await bcrypt.hash(

         studentData.password,

         10
      );

   const user =
      await User.create({

         fullName:
            studentData.fullName,

         email:
            studentData.email,

         password:
            hashedPassword,

         role:
            ROLES.STUDENT,

         organizationId:
            adminUser.organizationId
      });

   const profile =
      await StudentProfile.create({

         userId:
            user._id,

         organizationId:
            adminUser.organizationId,

         rollNumber:
            studentData.rollNumber,

         className:
            studentData.className,

         section:
            studentData.section
      });

   return {
      user,
      profile
   };
};



// GET SINGLE STUDENT

export const getStudentByIdService =
async (
   studentId,
   organizationId
) => {

   const student =
      await StudentProfile.findOne({

         _id: studentId,

         organizationId
      }).populate(

         "userId",

         "-password"
      );

   return student;
};



// GET ALL STUDENTS

export const getAllStudentsService =
async (organizationId) => {

   const students =
      await StudentProfile.find({

         organizationId
      }).populate(

         "userId",

         "-password"
      );

   return students;
};
