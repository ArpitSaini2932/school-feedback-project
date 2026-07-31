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
   createFeedbackCampaignSchema
} from "../../validations/feedbackCampaign.validation.js";

import {

   createFeedbackCampaignController,

   getAllCampaignsController,

   getCampaignByIdController,

   activateCampaignController,

   closeCampaignController,

   getActiveCampaignsController

} from "./feedbackCampaign.controller.js";

const router =
express.Router();

router.post(
   "/",
   protect,
   authorizeRoles(
      ROLES.ADMIN
   ),
   validate(
      createFeedbackCampaignSchema
   ),
   createFeedbackCampaignController
);

router.get(
   "/",
   protect,
   authorizeRoles(
      ROLES.ADMIN
   ),
   getAllCampaignsController
);

router.get(
   "/active",
   protect,
   getActiveCampaignsController
);

router.get(
   "/:campaignId",
   protect,
   getCampaignByIdController
);

router.patch(
   "/:campaignId/activate",
   protect,
   authorizeRoles(
      ROLES.ADMIN
   ),
   activateCampaignController
);

router.patch(
   "/:campaignId/close",
   protect,
   authorizeRoles(
      ROLES.ADMIN
   ),
   closeCampaignController
);

export default router;