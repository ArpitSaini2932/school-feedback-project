import TeacherAssignment
from "../../models/teacherAssignment.model.js";

import TeacherProfile
from "../../models/teacherProfile.model.js";

import Subject
from "../../models/subject.model.js";

import ClassRoom
from "../../models/classroom.model.js";



export const createTeacherAssignment =
async (
   assignmentData,
   adminUser
) => {

   const {
      teacherId,
      subjectId,
      classroomId,
      academicYear
   } = assignmentData;

   const teacher =
      await TeacherProfile.findOne({

         _id: teacherId,

         organizationId:
            adminUser.organizationId
      });

   if (!teacher) {

      throw new Error(
         "Teacher not found"
      );
   }

   const subject =
      await Subject.findOne({

         _id: subjectId,

         organizationId:
            adminUser.organizationId
      });

   if (!subject) {

      throw new Error(
         "Subject not found"
      );
   }

   const classroom =
      await ClassRoom.findOne({

         _id: classroomId,

         organizationId:
            adminUser.organizationId
      });

   if (!classroom) {

      throw new Error(
         "Classroom not found"
      );
   }

   const existingAssignment =
      await TeacherAssignment.findOne({

         teacherId,
         subjectId,
         classroomId,
         academicYear
      });

   if (existingAssignment) {

      throw new Error(
         "Assignment already exists"
      );
   }

   return await TeacherAssignment.create({

      organizationId:
         adminUser.organizationId,

      teacherId,

      subjectId,

      classroomId,

      academicYear
   });
};



export const getAllTeacherAssignments =
async (organizationId) => {

   return await TeacherAssignment
      .find({
         organizationId
      })
      .populate({
         path: "teacherId",
         populate: {
            path: "userId",
            select:
               "fullName email"
         }
      })
      .populate("subjectId")
      .populate("classroomId");
};



export const getTeacherAssignmentById =
async (
   assignmentId,
   organizationId
) => {

   return await TeacherAssignment
      .findOne({

         _id: assignmentId,

         organizationId
      })
      .populate({
         path: "teacherId",
         populate: {
            path: "userId",
            select:
               "fullName email"
         }
      })
      .populate("subjectId")
      .populate("classroomId");
};



export const getMyAssignments =
async (teacherUser)=>{

   const teacher =
   await TeacherProfile.findOne({

      userId:
         teacherUser._id,

      organizationId:
         teacherUser.organizationId
   });

   if(!teacher){

      throw new Error(
         "Teacher not found"
      );
   }

   return await TeacherAssignment
   .find({

      teacherId:
         teacher._id,

      organizationId:
         teacherUser.organizationId,

      isActive:true
   })

   .populate(
      "subjectId",
      "name code"
   )

   .populate(
      "classroomId",
      "className section academicYear"
   )

   .sort({

      academicYear:-1,

      createdAt:-1
   });

};



