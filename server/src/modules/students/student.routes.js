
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
   createStudentSchema
} from "../../validations/student.validation.js";

import {

   createStudentController,

   getStudentByIdController,

   getAllStudentsController

} from "./student.controller.js";

const router = express.Router();



// CREATE STUDENT

router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   validate(
      createStudentSchema
   ),

   createStudentController
);



// GET ALL STUDENTS

router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getAllStudentsController
);



// GET SINGLE STUDENT

router.get(

   "/:studentId",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getStudentByIdController
);

export default router;

