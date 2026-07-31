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
   createFeedbackFormSchema
} from "../../validations/feedbackForm.validation.js";

import {

   createFeedbackFormController,

   getAllFeedbackFormsController,

   getFeedbackFormByIdController,

   deactivateFeedbackFormController

} from "./feedbackForm.controller.js";

const router = express.Router();



router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   validate(
      createFeedbackFormSchema
   ),

   createFeedbackFormController
);



router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getAllFeedbackFormsController
);



router.get(

   "/:formId",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getFeedbackFormByIdController
);



router.patch(

   "/:formId/deactivate",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   deactivateFeedbackFormController
);

export default router;