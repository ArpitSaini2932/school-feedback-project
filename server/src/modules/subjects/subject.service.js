import Subject from "../../models/subject.model.js";


// CREATE SUBJECT

export const createSubject = async (
   subjectData,
   adminUser
) => {

   const existingSubject =
      await Subject.findOne({

         organizationId:
            adminUser.organizationId,

         $or: [
            {
               code:
                  subjectData.code
                     .trim()
                     .toUpperCase()
            },
            {
               name:
                  subjectData.name
                     .trim()
            }
         ]

      });

   if (existingSubject) {
      throw new Error(
         "Subject already exists."
      );
   }

   return await Subject.create({

      organizationId:
         adminUser.organizationId,

      name:
         subjectData.name.trim(),

      code:
         subjectData.code
            .trim()
            .toUpperCase(),

      description:
         subjectData.description?.trim() || ""

   });

};


// GET ALL SUBJECTS

export const getAllSubjects =
async (organizationId) => {

   return await Subject.find({
      organizationId
   }).sort({
      name: 1
   });

};


// GET SUBJECT

export const getSubjectById =
async (
   subjectId,
   organizationId
) => {

   const subject =
      await Subject.findOne({

         _id: subjectId,

         organizationId

      });

   if (!subject) {
      throw new Error(
         "Subject not found."
      );
   }

   return subject;
};