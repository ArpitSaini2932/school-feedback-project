import Question
from "../../models/question.model.js";



export const createQuestion =
async (
   questionData,
   adminUser
) => {

   const existingQuestion =
      await Question.findOne({

         organizationId:
            adminUser.organizationId,

         questionText:
            questionData.questionText
      });

   if (existingQuestion) {

      throw new Error(
         "Question already exists"
      );
   }

   return await Question.create({

      organizationId:
         adminUser.organizationId,

      questionText:
         questionData.questionText,

      type:
         questionData.type
   });
};



export const getAllQuestions =
async (organizationId) => {

   return await Question.find({

      organizationId,

      isActive: true
   });
};



export const getQuestionById =
async (
   questionId,
   organizationId
) => {

   return await Question.findOne({

      _id: questionId,

      organizationId,

      isActive: true
   });
};



export const deactivateQuestion =
async (
   questionId,
   organizationId
) => {

   return await Question.findOneAndUpdate(

      {
         _id: questionId,

         organizationId
      },

      {
         isActive: false
      },

      {
         new: true
      }
   );
};