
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
   createAdminSchema
} from "../../validations/admin.validation.js";

import {

   createAdminController,

   getAdminByIdController,

   getAllAdminsController

} from "./admin.controller.js";

const router = express.Router();



// CREATE ADMIN

router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.SUPER_ADMIN
   ),

   validate(
      createAdminSchema
   ),

   createAdminController
);



// GET ALL ADMINS

router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.SUPER_ADMIN
   ),

   getAllAdminsController
);



// GET SINGLE ADMIN

router.get(

   "/:adminId",

   protect,

   authorizeRoles(
      ROLES.SUPER_ADMIN
   ),

   getAdminByIdController
);

export default router;
