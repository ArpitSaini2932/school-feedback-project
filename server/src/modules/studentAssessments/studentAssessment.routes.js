import express from "express";

import {
   protect
} from "../../middleware/auth.middleware.js";
 import  {updateAssessmentController} from "./studentAssessment.controller.js"
import {
   authorizeRoles
} from "../../middleware/role.middleware.js";

import {getTeacherDashboardController} from "./studentAssessment.controller.js"
import {getStudentProgressController} from "./studentAssessment.controller.js"
 

import {
   validate
} from "../../middleware/validate.middleware.js";

import {
   ROLES
} from "../../constants/roles.js";

import {
   createAssessmentSchema
} from "../../validations/studentAssessment.validation.js";

import {

   createAssessmentController,

   getStudentAssessmentsController,

   getWeakStudentsController

}
from "./studentAssessment.controller.js";

const router =
express.Router();

router.post(

   "/",

   protect,

   authorizeRoles(
      ROLES.TEACHER
   ),

   validate(
      createAssessmentSchema
   ),

   createAssessmentController
);

router.get(

   "/dashboard",

   protect,

   authorizeRoles(
      ROLES.TEACHER
   ),

   getTeacherDashboardController
);

router.get(

   "/my-progress",

   protect,

   authorizeRoles(
      ROLES.STUDENT
   ),

   getStudentProgressController
);

router.get(

   "/student/:studentId",

   protect,

   authorizeRoles(

      ROLES.TEACHER,

      ROLES.ADMIN,

      ROLES.STUDENT
   ),

   getStudentAssessmentsController
);

router.get(

   "/weak-students",

   protect,

   authorizeRoles(
      ROLES.ADMIN
   ),

   getWeakStudentsController
);


router.put(

   "/:assessmentId",

   protect,

   authorizeRoles(
      ROLES.TEACHER
   ),

   updateAssessmentController
);



export default router;