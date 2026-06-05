import ClassRoom
from "../../models/classroom.model.js";



export const createClassroom =
async (
   classroomData,
   adminUser
) => {

   const existingClassroom =
      await ClassRoom.findOne({

         organizationId:
            adminUser.organizationId,

         className:
            classroomData.className,

         section:
            classroomData.section,

         academicYear:
            classroomData.academicYear
      });

   if (existingClassroom) {

      throw new Error(
         "Classroom already exists"
      );
   }

   return await ClassRoom.create({

      organizationId:
         adminUser.organizationId,

      className:
         classroomData.className,

      section:
         classroomData.section,

      academicYear:
         classroomData.academicYear
   });
};



export const getAllClassrooms =
async (organizationId) => {

   return await ClassRoom.find({

      organizationId
   });
};



export const getClassroomById =
async (
   classroomId,
   organizationId
) => {

   return await ClassRoom.findOne({

      _id: classroomId,

      organizationId
   });
};