import bcrypt from "bcryptjs";

import User from "../../models/user.model.js";
import StudentProfile from "../../models/studentProfile.model.js";
import ClassRoom from "../../models/classroom.model.js";

import {
   ROLES
} from "../../constants/roles.js";


// CREATE STUDENT

export const createStudent = async (
   studentData,
   adminUser
) => {

   // Check classroom exists

   const classroom =
      await ClassRoom.findOne({

         _id:
            studentData.classroomId,

         organizationId:
            adminUser.organizationId

      });

   if (!classroom) {

      throw new Error(
         "Classroom not found."
      );
   }


   // Check email

   const existingUser =
      await User.findOne({

         email:
            studentData.email
               .trim()
               .toLowerCase()

      });

   if (existingUser) {

      throw new Error(
         "User already exists."
      );
   }


   // Check admission number

   const existingAdmission =
      await StudentProfile.findOne({

         organizationId:
            adminUser.organizationId,

         admissionNumber:
            studentData
               .admissionNumber
               .trim()
               .toUpperCase()

      });

   if (existingAdmission) {

      throw new Error(
         "Admission number already exists."
      );
   }


   // Check roll number

   const existingRoll =
      await StudentProfile.findOne({

         classroomId:
            studentData.classroomId,

         rollNumber:
            studentData.rollNumber

      });

   if (existingRoll) {

      throw new Error(
         "Roll number already exists in this classroom."
      );
   }


   // Hash password

   const hashedPassword =
      await bcrypt.hash(
         studentData.password,
         10
      );


   // Create user

   const user =
      await User.create({

         fullName:
            studentData.fullName.trim(),

         email:
            studentData.email
               .trim()
               .toLowerCase(),

         password:
            hashedPassword,

         role:
            ROLES.STUDENT,

         organizationId:
            adminUser.organizationId

      });


   // Create profile

   const profile =
      await StudentProfile.create({

         userId:
            user._id,

         organizationId:
            adminUser.organizationId,

         classroomId:
            studentData.classroomId,

         admissionNumber:
            studentData
               .admissionNumber
               .trim()
               .toUpperCase(),

         rollNumber:
            studentData.rollNumber

      });


   // Fetch user without password

   const studentUser =
      await User.findById(
         user._id
      ).select("-password");


   return {

      user:
         studentUser,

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

         _id:
            studentId,

         organizationId

      })
      .populate(
         "userId",
         "-password"
      )
      .populate(
         "classroomId"
      );

   if (!student) {

      throw new Error(
         "Student not found."
      );
   }

   return student;

};


// GET ALL STUDENTS

export const getAllStudentsService =
async (organizationId) => {

   return await StudentProfile.find({

      organizationId

   })
      .populate(
         "userId",
         "-password"
      )
      .populate(
         "classroomId"
      )
      .sort({

         rollNumber: 1

      });

};