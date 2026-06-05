
import {

   createStudent,

   getStudentByIdService,

   getAllStudentsService

} from "./student.service.js";

import {
   sendResponse
} from "../../utils/response.js";



// CREATE STUDENT

export const createStudentController =
async (req, res) => {

   try {

      const student =
         await createStudent(

            req.body,

            req.user
         );

      sendResponse(

         res,

         201,

         true,

         "Student created successfully",

         student
      );

   } catch (error) {

      res.status(400).json({

         success: false,

         message: error.message
      });
   }
};



// GET SINGLE STUDENT

export const getStudentByIdController =
async (req, res) => {

   try {

      const student =
         await getStudentByIdService(

            req.params.studentId,

            req.user.organizationId
         );

      if (!student) {

         return res.status(404).json({

            success: false,

            message:
               "Student not found"
         });
      }

      res.status(200).json({

         success: true,

         data: student
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};



// GET ALL STUDENTS

export const getAllStudentsController =
async (req, res) => {

   try {

      const students =
         await getAllStudentsService(

            req.user.organizationId
         );

      res.status(200).json({

         success: true,

         data: students
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};
