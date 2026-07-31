import express from "express";

import { protect }
from "../../middleware/auth.middleware.js";

import { authorizeRoles }
from "../../middleware/role.middleware.js";

import { ROLES }
from "../../constants/roles.js";

import {
   getGradebookController
}
from "./teacherWorkspace.controller.js";

const router =
express.Router();

router.get(

   "/gradebook",

   protect,

   authorizeRoles(
      ROLES.TEACHER
   ),

   getGradebookController
);

export default router;