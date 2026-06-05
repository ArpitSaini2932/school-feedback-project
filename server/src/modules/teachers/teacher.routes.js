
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
   createTeacherSchema
} from "../../validations/teacher.validation.js";

import {

   createTeacherController,

   getTeacherByIdController,

   getAllTeachersController

} from "./teacher.controller.js";

const router = express.Router();



// CREATE TEACHER

router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   validate(
      createTeacherSchema
   ),

   createTeacherController
);



// GET ALL TEACHERS

router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getAllTeachersController
);



// GET SINGLE TEACHER

router.get(

   "/:teacherId",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getTeacherByIdController
);

export default router;

