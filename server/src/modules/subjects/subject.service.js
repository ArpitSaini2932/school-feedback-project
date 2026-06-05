import Subject from "../../models/subject.model.js";

const generateCode = (name) => {

   const words =
      name.trim().split(" ");

   if (words.length === 1) {

      return words[0]
         .substring(0, 4)
         .toUpperCase();
   }

   return words
      .map(word => word[0])
      .join("")
      .toUpperCase();
};



export const createSubject =
async (
   subjectData,
   adminUser
) => {

   const code =
      generateCode(
         subjectData.name
      );

   const existingSubject =
      await Subject.findOne({

         organizationId:
            adminUser.organizationId,

         code
      });

   if (existingSubject) {

      throw new Error(
         "Subject already exists"
      );
   }

   return await Subject.create({

      organizationId:
         adminUser.organizationId,

      name:
         subjectData.name,

      code,

      description:
         subjectData.description || ""
   });
};



export const getAllSubjects =
async (organizationId) => {

   return await Subject.find({

      organizationId
   }).sort({
      createdAt: -1
   });
};



export const getSubjectById =
async (
   subjectId,
   organizationId
) => {

   return await Subject.findOne({

      _id: subjectId,

      organizationId
   });
};