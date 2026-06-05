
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
   createOrganizationSchema
} from "../../validations/organization.validation.js";

import {

   createOrganizationController,

   getOrganizationByIdController,

   getAllOrganizationsController

} from "./organization.controller.js";

const router = express.Router();



// CREATE ORGANIZATION

router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.SUPER_ADMIN
   ),

   validate(
      createOrganizationSchema
   ),

   createOrganizationController
);



// GET ALL ORGANIZATIONS

router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.SUPER_ADMIN
   ),

   getAllOrganizationsController
);



// GET SINGLE ORGANIZATION

router.get(

   "/:organizationId",

   protect,

   authorizeRoles(
      ROLES.SUPER_ADMIN
   ),

   getOrganizationByIdController
);

export default router;
