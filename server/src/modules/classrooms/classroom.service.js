import ClassRoom from "../../models/classroom.model.js";
import StudentProfile from "../../models/studentProfile.model.js";


// CREATE CLASSROOM

export const createClassroom = async (
   classroomData,
   adminUser
) => {

   const existingClassroom =
      await ClassRoom.findOne({

         organizationId:
            adminUser.organizationId,

         className:
            classroomData.className.trim(),

         section:
            classroomData.section.trim(),

         academicYear:
            classroomData.academicYear
      });

   if (existingClassroom) {
      throw new Error(
         "Classroom already exists."
      );
   }

   return await ClassRoom.create({

      organizationId:
         adminUser.organizationId,

      className:
         classroomData.className.trim(),

      section:
         classroomData.section.trim(),

      academicYear:
         classroomData.academicYear
   });

};


// GET ALL

export const getAllClassrooms =
async (organizationId) => {

   return await ClassRoom.find({
      organizationId
   }).sort({
      className: 1,
      section: 1
   });

};


// GET ONE

export const getClassroomById =
async (
   classroomId,
   organizationId
) => {

   const classroom =
      await ClassRoom.findOne({

         _id: classroomId,

         organizationId
      });

   if (!classroom) {
      throw new Error(
         "Classroom not found."
      );
   }

   return classroom;
};


// GET STUDENTS

export const getStudentsOfClassroom =
async (
   classroomId,
   organizationId
) => {

   await getClassroomById(
      classroomId,
      organizationId
   );

   return await StudentProfile
      .find({

         classroomId,

         organizationId
      })
      .populate(
         "userId",
         "fullName email"
      )
      .sort({
         rollNumber: 1
      });

};