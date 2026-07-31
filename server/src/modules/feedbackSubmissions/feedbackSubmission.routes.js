import express from "express";

import {
   protect
}
from "../../middleware/auth.middleware.js";

import {
   authorizeRoles
}
from "../../middleware/role.middleware.js";

import {
   validate
}
from "../../middleware/validate.middleware.js";

import {
   ROLES
}
from "../../constants/roles.js";

import {
   submitFeedbackSchema
}
from "../../validations/feedbackSubmission.validation.js";

import {

   submitFeedbackController,

   getMySubmissionsController,

   getCampaignSubmissionsController

}
from "./feedbackSubmission.controller.js";

const router =
express.Router();



router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.STUDENT
   ),

   validate(
      submitFeedbackSchema
   ),

   submitFeedbackController
);



router.get(

   "/me",

   protect,

   authorizeRoles(
      ROLES.STUDENT
   ),

   getMySubmissionsController
);



router.get(

   "/campaign/:campaignId",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getCampaignSubmissionsController
);

export default router;