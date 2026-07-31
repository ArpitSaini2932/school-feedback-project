import express from "express";

import {
   protect
} from "../../middleware/auth.middleware.js";

import {
   authorizeRoles
} from "../../middleware/role.middleware.js";

import {
   validate
} from "../../middleware/validate.middleware.js";

import {
   ROLES
} from "../../constants/roles.js";

import {
   createQuestionSchema
} from "../../validations/question.validation.js";

import {

   createQuestionController,

   getAllQuestionsController,

   getQuestionByIdController,

   deactivateQuestionController

} from "./question.controller.js";

const router = express.Router();



router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   validate(
      createQuestionSchema
   ),

   createQuestionController
);



router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getAllQuestionsController
);



router.get(

   "/:questionId",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getQuestionByIdController
);



router.patch(

   "/:questionId/deactivate",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   deactivateQuestionController
);

export default router;