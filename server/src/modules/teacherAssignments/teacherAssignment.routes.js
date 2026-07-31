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
   createTeacherAssignmentSchema
} from "../../validations/teacherAssignment.validation.js";

import {

   createTeacherAssignmentController,

   getAllTeacherAssignmentsController,

   getTeacherAssignmentByIdController,
   getMyAssignmentsController

} from "./teacherAssignment.controller.js";

const router = express.Router();

router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   validate(
      createTeacherAssignmentSchema
   ),

   createTeacherAssignmentController
);

router.get(

   "/",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getAllTeacherAssignmentsController
);

router.get(

   "/my-assignments",

   protect,

   authorizeRoles(
      ROLES.TEACHER
   ),

   getMyAssignmentsController
);

router.get(

   "/:assignmentId",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getTeacherAssignmentByIdController
);



export default router;