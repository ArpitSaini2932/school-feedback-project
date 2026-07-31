import FeedbackForm from "../../models/feedbackForm.model.js";
import Question from "../../models/question.model.js";


// CREATE FEEDBACK FORM

export const createFeedbackForm = async (
   formData,
   adminUser
) => {

   const title =
      formData.title.trim();

   const existingForm =
      await FeedbackForm.findOne({

         organizationId:
            adminUser.organizationId,

         title,

         isActive: true

      });

   if (existingForm) {

      throw new Error(
         "Feedback form already exists."
      );

   }


   const questions =
      await Question.find({

         _id: {
            $in: formData.questions
         },

         organizationId:
            adminUser.organizationId,

         isActive: true

      });

   if (

      questions.length !==
      formData.questions.length

   ) {

      throw new Error(
         "Invalid question selection."
      );

   }


   return await FeedbackForm.create({

      organizationId:
         adminUser.organizationId,

      title,

      description:
         formData.description?.trim() || "",

      questions:
         formData.questions

   });

};


// GET ALL FEEDBACK FORMS

export const getAllFeedbackForms = async (
   organizationId
) => {

   return await FeedbackForm.find({

      organizationId,

      isActive: true

   })

   .populate(

      "questions",

      "questionText type"

   )

   .sort({

      createdAt: -1

   });

};


// GET SINGLE FEEDBACK FORM

export const getFeedbackFormById = async (

   formId,

   organizationId

) => {

   const form =
      await FeedbackForm.findOne({

         _id: formId,

         organizationId,

         isActive: true

      })

      .populate(

         "questions",

         "questionText type"

      );


   if (!form) {

      throw new Error(
         "Feedback form not found."
      );

   }


   return form;

};


// DEACTIVATE FEEDBACK FORM

export const deactivateFeedbackForm = async (

   formId,

   organizationId

) => {

   const form =
      await FeedbackForm.findOneAndUpdate(

         {

            _id: formId,

            organizationId,

            isActive: true

         },

         {

            isActive: false

         },

         {

            new: true

         }

      );

   if (!form) {

      throw new Error(
         "Feedback form not found."
      );

   }

   return form;

};