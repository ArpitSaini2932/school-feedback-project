import express from "express";
import authRoutes from "../modules/auth/auth.routes.js";
import organizationRoutes from "../modules/organizations/organization.routes.js";
import studentRoutes from "../modules/students/student.routes.js";
import teacherRoutes from "../modules/teachers/teacher.routes.js";
import adminRoutes from "../modules/admins/admin.routes.js";


const router = express.Router();

router.use("/auth", authRoutes);

router.use(
   "/organizations",
   organizationRoutes
);

router.use(
   "/students",
   studentRoutes
);

router.use(
   "/teachers",
   teacherRoutes
);

router.use(
   "/admins", 
   adminRoutes
);

export default router;