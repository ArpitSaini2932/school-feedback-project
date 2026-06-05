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
   createSubjectSchema
} from "../../validations/subject.validation.js";

import {

   createSubjectController,

   getAllSubjectsController,

   getSubjectByIdController

} from "./subject.controller.js";

const router = express.Router();



router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   validate(
      createSubjectSchema
   ),

   createSubjectController
);



router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getAllSubjectsController
);



router.get(

   "/:subjectId",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getSubjectByIdController
);

export default router;