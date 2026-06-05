import express from "express";

import cors from "cors";

import helmet from "helmet";

import rateLimit
from "express-rate-limit";

import subjectRoutes
from "./modules/subjects/subject.routes.js";

import classroomRoutes
from "./modules/classrooms/classroom.routes.js";

import teacherAssignmentRoutes
from "./modules/teacherAssignments/teacherAssignment.routes.js";

import routes
from "./routes/index.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(helmet());

const limiter = rateLimit({

   windowMs:
      15 * 60 * 1000,

   max: 100,

   message:
      "Too many requests"
});

app.use(limiter);

app.use("/api/v1", routes);

app.use(
   "/api/v1/subjects",
   subjectRoutes
);

app.use(
   "/api/v1/classrooms",
   classroomRoutes
);

app.use(
   "/api/v1/teacher-assignments",
   teacherAssignmentRoutes
);

export default app;