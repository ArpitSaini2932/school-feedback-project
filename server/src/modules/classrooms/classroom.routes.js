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
   createClassroomSchema
} from "../../validations/classroom.validation.js";

import {

   createClassroomController,

   getAllClassroomsController,

   getClassroomByIdController,

   getStudentsOfClassroomController

} from "./classroom.controller.js";

const router = express.Router();

router.post(
   "/",
   protect,
   authorizeRoles(ROLES.ADMIN),
   validate(createClassroomSchema),
   createClassroomController
);

router.get(
   "/",
   protect,
   authorizeRoles(ROLES.ADMIN),
   getAllClassroomsController
);

router.get(
   "/:classroomId",
   protect,
   authorizeRoles(ROLES.ADMIN),
   getClassroomByIdController
);

router.get(
   "/:classroomId/students",
   protect,
   authorizeRoles(
      ROLES.ADMIN,
      ROLES.TEACHER
   ),
   getStudentsOfClassroomController
);

export default router;