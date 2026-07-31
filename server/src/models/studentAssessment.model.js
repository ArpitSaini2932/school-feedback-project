import mongoose from "mongoose";

import {
   UNDERSTANDING_LEVELS
} from "../constants/understandingLevels.js";

import {
   HOMEWORK_LEVELS
} from "../constants/homeworkLevels.js";

import {
   PARTICIPATION_LEVELS
} from "../constants/participationLevels.js";

const studentAssessmentSchema =
new mongoose.Schema({

   organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true
   },

   studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentProfile",
      required: true
   },

   subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true
   },

   classroomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClassRoom",
      required: true
   },

   teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TeacherProfile",
      required: true
   },

   assessmentName: {
      type: String,
      required: true,
      trim: true
   },

   academicYear: {
      type: String,
      required: true
   },

   marksObtained: {
      type: Number,
      required: true
   },

   totalMarks: {
      type: Number,
      required: true
   },

   percentage: {
      type: Number,
      required: true
   },

   understandingLevel: {
      type: String,
      enum: Object.values(
         UNDERSTANDING_LEVELS
      ),
      required: true
   },

   homeworkLevel: {
      type: String,
      enum: Object.values(
         HOMEWORK_LEVELS
      ),
      required: true
   },

   participationLevel: {
      type: String,
      enum: Object.values(
         PARTICIPATION_LEVELS
      ),
      required: true
   },

   strengths: {
      type: String,
      default: ""
   },

   improvements: {
      type: String,
      default: ""
   },

   teacherNotes: {
      type: String,
      default: ""
   },

   guidance: {
      type: String,
      default: ""
   }

}, {
   timestamps: true
});

const StudentAssessment =
mongoose.model(
   "StudentAssessment",
   studentAssessmentSchema
);

export default StudentAssessment;