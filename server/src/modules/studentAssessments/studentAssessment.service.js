import StudentAssessment from "../../models/studentAssessment.model.js";
import TeacherProfile from "../../models/teacherProfile.model.js";
import StudentProfile from "../../models/studentProfile.model.js";
import TeacherAssignment from "../../models/teacherAssignment.model.js";


// CREATE ASSESSMENT

export const createAssessment = async (
   assessmentData,
   teacherUser
) => {

   // Find logged in teacher

   const teacher =
      await TeacherProfile.findOne({

         userId: teacherUser._id,

         organizationId:
            teacherUser.organizationId

      });

   if (!teacher) {

      throw new Error(
         "Teacher not found."
      );

   }


   // Verify assignment

   const assignment =
      await TeacherAssignment.findOne({

         organizationId:
            teacherUser.organizationId,

         teacherId:
            teacher._id,

         classroomId:
            assessmentData.classroomId,

         subjectId:
            assessmentData.subjectId,

         academicYear:
            assessmentData.academicYear,

         isActive: true

      });

   if (!assignment) {

      throw new Error(
         "You are not assigned to this classroom and subject."
      );

   }


   // Verify student belongs to classroom

   const student =
      await StudentProfile.findOne({

         _id:
            assessmentData.studentId,

         classroomId:
            assessmentData.classroomId,

         organizationId:
            teacherUser.organizationId

      });

   if (!student) {

      throw new Error(
         "Student not found in this classroom."
      );

   }


   // Prevent duplicate assessment

   const existingAssessment =
      await StudentAssessment.findOne({

         organizationId:
            teacherUser.organizationId,

         studentId:
            assessmentData.studentId,

         subjectId:
            assessmentData.subjectId,

         assessmentName:
            assessmentData.assessmentName,

         academicYear:
            assessmentData.academicYear

      });

   if (existingAssessment) {

      throw new Error(
         "Assessment already exists."
      );

   }


   // Calculate percentage

   const percentage = Number(

      (
         (
            assessmentData.marksObtained /
            assessmentData.totalMarks
         ) * 100
      ).toFixed(2)

   );


   // Create assessment

   const assessment =
      await StudentAssessment.create({

         organizationId:
            teacherUser.organizationId,

         teacherId:
            teacher._id,

         studentId:
            assessmentData.studentId,

         subjectId:
            assessmentData.subjectId,

         classroomId:
            assessmentData.classroomId,

         assessmentName:
            assessmentData.assessmentName,

         academicYear:
            assessmentData.academicYear,

         marksObtained:
            assessmentData.marksObtained,

         totalMarks:
            assessmentData.totalMarks,

         percentage,

         understandingLevel:
            assessmentData.understandingLevel,

         homeworkLevel:
            assessmentData.homeworkLevel,

         participationLevel:
            assessmentData.participationLevel,

         strengths:
            assessmentData.strengths || "",

         improvements:
            assessmentData.improvements || "",

         teacherNotes:
            assessmentData.teacherNotes || "",

         guidance:
            assessmentData.guidance || ""

      });


   return await StudentAssessment
      .findById(assessment._id)

      .populate({
         path: "teacherId",
         populate: {
            path: "userId",
            select: "fullName email"
         }
      })

      .populate(
         "studentId"
      )

      .populate(
         "subjectId",
         "name code"
      )

      .populate(
         "classroomId",
         "className section academicYear"
      );

};

// GET STUDENT ASSESSMENTS

export const getStudentAssessments = async (
   studentId,
   organizationId
) => {

   return await StudentAssessment
      .find({

         studentId,

         organizationId

      })

      .populate(
         "subjectId",
         "name code"
      )

      .populate({
         path: "teacherId",

         populate: {

            path: "userId",

            select:
               "fullName email"

         }

      })

      .sort({

         createdAt: -1

      });

};


// GET WEAK STUDENTS

export const getWeakStudents = async (
   organizationId
) => {

   return await StudentAssessment
      .find({

         organizationId,

         understandingLevel: {

            $in: [

               "WEAK",

               "CRITICAL"

            ]

         }

      })

      .populate({

         path: "studentId",

         populate: {

            path: "userId",

            select:
               "fullName email"

         }

      })

      .populate(
         "subjectId",
         "name code"
      )

      .populate(
         "classroomId",
         "className section"
      )

      .sort({

         createdAt: -1

      });

};


// UPDATE ASSESSMENT

export const updateAssessment = async (

   assessmentId,

   updateData,

   organizationId

) => {

   const allowedFields = [

      "marksObtained",

      "totalMarks",

      "understandingLevel",

      "homeworkLevel",

      "participationLevel",

      "strengths",

      "improvements",

      "teacherNotes",

      "guidance"

   ];


   const updates = {};


   allowedFields.forEach(field => {

      if (updateData[field] !== undefined) {

         updates[field] =
            updateData[field];

      }

   });


   if (

      updates.marksObtained !== undefined ||

      updates.totalMarks !== undefined

   ) {

      const assessment =
         await StudentAssessment.findOne({

            _id:
               assessmentId,

            organizationId

         });

      if (!assessment) {

         throw new Error(
            "Assessment not found."
         );

      }

      const marksObtained =

         updates.marksObtained ??

         assessment.marksObtained;


      const totalMarks =

         updates.totalMarks ??

         assessment.totalMarks;


      updates.percentage = Number(

         (

            (
               marksObtained /

               totalMarks

            ) * 100

         ).toFixed(2)

      );

   }


   const assessment =
      await StudentAssessment.findOneAndUpdate(

         {

            _id:
               assessmentId,

            organizationId

         },

         updates,

         {

            new: true,

            runValidators: true

         }

      )

      .populate({

         path: "teacherId",

         populate: {

            path: "userId",

            select:
               "fullName email"

         }

      })

      .populate(
         "studentId"
      )

      .populate(
         "subjectId",
         "name code"
      )

      .populate(
         "classroomId",
         "className section academicYear"
      );


   if (!assessment) {

      throw new Error(
         "Assessment not found."
      );

   }


   return assessment;

};

// GET TEACHER DASHBOARD

export const getTeacherDashboard = async (
   teacherUser
) => {

   const teacher =
      await TeacherProfile.findOne({

         userId:
            teacherUser._id,

         organizationId:
            teacherUser.organizationId

      });

   if (!teacher) {

      throw new Error(
         "Teacher not found."
      );

   }


   const assessments =
      await StudentAssessment.find({

         teacherId:
            teacher._id,

         organizationId:
            teacherUser.organizationId

      });


   const totalAssessments =
      assessments.length;


   const totalStudents =
      new Set(

         assessments.map(

            assessment =>
               assessment.studentId.toString()

         )

      ).size;


   const weakStudents =
      assessments.filter(

         assessment =>

            ["WEAK", "CRITICAL"]
               .includes(
                  assessment.understandingLevel
               )

      ).length;


   const averagePercentage =

      totalAssessments > 0

      ?

      Number(

         (

            assessments.reduce(

               (sum, assessment) =>

                  sum +
                  assessment.percentage,

               0

            )

            /

            totalAssessments

         ).toFixed(2)

      )

      :

      0;


   const recentAssessments =
      await StudentAssessment.find({

         teacherId:
            teacher._id,

         organizationId:
            teacherUser.organizationId

      })

      .sort({

         createdAt: -1

      })

      .limit(5)

      .populate({

         path: "studentId",

         populate: {

            path: "userId",

            select:
               "fullName"

         }

      })

      .populate(
         "subjectId",
         "name code"
      )

      .populate(
         "classroomId",
         "className section"
      );


   return {

      totalStudents,

      totalAssessments,

      weakStudents,

      averagePercentage,

      recentAssessments

   };

};



// GET STUDENT PROGRESS

export const getStudentProgress = async (
   studentUser
) => {

   const student =
      await StudentProfile.findOne({

         userId:
            studentUser._id,

         organizationId:
            studentUser.organizationId

      });

   if (!student) {

      throw new Error(
         "Student not found."
      );

   }


   const assessments =
      await StudentAssessment.find({

         studentId:
            student._id,

         organizationId:
            studentUser.organizationId

      })

      .populate(
         "subjectId",
         "name code"
      )

      .sort({

         createdAt: 1

      });


   const grouped = {};


   assessments.forEach(

      assessment => {

         const subject =

            assessment.subjectId?.name ||

            "Unknown";


         if (!grouped[subject]) {

            grouped[subject] = [];

         }


         grouped[subject].push({

            assessmentId:
               assessment._id,

            assessmentName:
               assessment.assessmentName,

            marksObtained:
               assessment.marksObtained,

            totalMarks:
               assessment.totalMarks,

            percentage:
               assessment.percentage,

            understandingLevel:
               assessment.understandingLevel,

            homeworkLevel:
               assessment.homeworkLevel,

            participationLevel:
               assessment.participationLevel,

            strengths:
               assessment.strengths,

            improvements:
               assessment.improvements,

            guidance:
               assessment.guidance,

            teacherNotes:
               assessment.teacherNotes,

            date:
               assessment.createdAt

         });

      }

   );


   return grouped;

};