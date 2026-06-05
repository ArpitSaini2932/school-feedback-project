
import {
   createTeacher,
   getTeacherByIdService,
   getAllTeachersService
} from "./teacher.service.js";

import {
   sendResponse
} from "../../utils/response.js";



// CREATE TEACHER

export const createTeacherController =
async (req, res) => {

   try {

      const teacher =
         await createTeacher(
            req.body,
            req.user
         );

      sendResponse(

         res,

         201,

         true,

         "Teacher created successfully",

         teacher
      );

   } catch (error) {

      res.status(400).json({

         success: false,

         message: error.message
      });
   }
};



// GET SINGLE TEACHER

export const getTeacherByIdController =
async (req, res) => {

   try {

      const teacher =
         await getTeacherByIdService(

            req.params.teacherId,

            req.user.organizationId
         );

      if (!teacher) {

         return res.status(404).json({

            success: false,

            message:
               "Teacher not found"
         });
      }

      res.status(200).json({

         success: true,

         data: teacher
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};



// GET ALL TEACHERS

export const getAllTeachersController =
async (req, res) => {

   try {

      const teachers =
         await getAllTeachersService(

            req.user.organizationId
         );

      res.status(200).json({

         success: true,

         data: teachers
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};

