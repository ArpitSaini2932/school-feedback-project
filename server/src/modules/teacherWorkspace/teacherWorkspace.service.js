import TeacherProfile from "../../models/teacherProfile.model.js";

import TeacherAssignment from "../../models/teacherAssignment.model.js";

import StudentProfile from "../../models/studentProfile.model.js";

import StudentAssessment from "../../models/studentAssessment.model.js";



export const getGradebook =
async (

   teacherUser,

   assignmentId,

   assessmentName

)=>{

   // Find logged in teacher

   const teacher =
   await TeacherProfile.findOne({

      userId:
         teacherUser._id,

      organizationId:
         teacherUser.organizationId
   });

   if(!teacher){

      throw new Error(
         "Teacher not found"
      );
   }

   // Verify assignment

   const assignment =
   await TeacherAssignment
   .findOne({

      _id:
         assignmentId,

      teacherId:
         teacher._id,

      organizationId:
         teacherUser.organizationId,

      isActive:true
   });

   if(!assignment){

      throw new Error(
         "Assignment not found"
      );
   }

   // Fetch students

   const students =
   await StudentProfile
   .find({

      classroomId:
         assignment.classroomId,

      organizationId:
         teacherUser.organizationId

   })

   .populate(

      "userId",

      "fullName"

   )

   .sort({

      rollNumber:1
   });

   // Existing assessments

   const assessments =
   await StudentAssessment
   .find({

      classroomId:
         assignment.classroomId,

      subjectId:
         assignment.subjectId,

      assessmentName,

      academicYear:
         assignment.academicYear,

      organizationId:
         teacherUser.organizationId
   });

   // Convert assessments into Map

   const assessmentMap =
   new Map();

   assessments.forEach(

      assessment=>{

         assessmentMap.set(

            assessment.studentId.toString(),

            assessment
         );

      }

   );

   // Merge

   const gradebook =

   students.map(

      student=>{

         const existingAssessment =

         assessmentMap.get(

            student._id.toString()
         );

         return{

            studentId:
               student._id,

            rollNumber:
               student.rollNumber,

            fullName:
               student.userId.fullName,

            assessed:
               !!existingAssessment,

            assessment:
               existingAssessment
         };

      }

   );

   return{

      classroomId:
         assignment.classroomId,

      subjectId:
         assignment.subjectId,

      academicYear:
         assignment.academicYear,

      assessmentName,

      students:
         gradebook
   };

};