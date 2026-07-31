import express from "express";

import cors from "cors";

import helmet from "helmet";

import rateLimit
from "express-rate-limit";

import questionRoutes
from "./modules/questions/question.routes.js";

import subjectRoutes
from "./modules/subjects/subject.routes.js";

import classroomRoutes
from "./modules/classrooms/classroom.routes.js";

import teacherAssignmentRoutes
from "./modules/teacherAssignments/teacherAssignment.routes.js";

import routes
from "./routes/index.js";

import feedbackCampaignRoutes
from "./modules/feedbackCampaigns/feedbackCampaign.routes.js";

import feedbackSubmissionRoutes
from "./modules/feedbackSubmissions/feedbackSubmission.routes.js";

import studentAssessmentRoutes
from "./modules/studentAssessments/studentAssessment.routes.js";

import teacherWorkspaceRoutes
from "./modules/teacherWorkspace/teacherWorkspace.routes.js";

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

app.use(
   "/api/v1/questions",
   questionRoutes
);

import feedbackFormRoutes
from "./modules/feedbackForms/feedbackForm.routes.js";

app.use(
   "/api/v1/feedback-forms",
   feedbackFormRoutes
);


app.use(
   "/api/v1/feedback-campaigns",
   feedbackCampaignRoutes
);

app.use(
   "/api/v1/feedback-submissions",
   feedbackSubmissionRoutes
);

app.use(
   "/api/v1/student-assessments",
   studentAssessmentRoutes
);

app.use(

   "/api/v1/teacher-workspace",

   teacherWorkspaceRoutes
);




export default app;